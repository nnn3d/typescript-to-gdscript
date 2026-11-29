import type { Command } from 'commander';
import { writeFileSync, mkdirSync } from 'fs';
import { resolve, dirname } from 'path';
import { convertTsToGd } from '../converter/ts-to-gd/index.ts';
import { createTsProgram } from '../parser/typescript/index.ts';
import { resolveConfig, resolveLintGodotPath } from '../config/index.ts';
import { tsToGdPath } from '../config/gd-paths.ts';
import { ProjectCache } from '../cache/index.ts';
import { isConversionErrorSeverity } from '../converter/common/index.ts';
import type { TransformDiagnostic } from '../converter/common/index.ts';
import { debugLog, resolveFiles, generateAllTypings } from './helpers.ts';
import {
  collectProjectDiagnostics,
  printDiagnostics,
  summarizeDiagnostics,
  hasReportableErrors,
} from '../checker/index.ts';
import {
  linkExternalPackages,
  resolveExternalPackages,
} from '../external-packages/index.ts';

export function registerConvertCommand(program: Command): void {
  program
    .command('convert')
    .description(
      'Convert TypeScript file(s) to GDScript. If no files given, converts all .ts files in tsDir. ' +
        'Converts every file fresh by default — correct even when types in other files changed; ' +
        'pass --use-cache to skip content-unchanged files (faster, may serve stale output). ' +
        'After writing, runs full diagnostic check (TS + converter + Godot) unless --no-check is set.',
    )
    .argument('[files...]', 'TypeScript files or glob patterns to convert')
    .option('--ts-dir <dir>', 'TypeScript source directory')
    .option('--gd-dir <dir>', 'GDScript output directory')
    .option(
      '--gd-subdir <name>',
      'Write each .gd into this subfolder of its .ts folder (instead of --gd-dir)',
    )
    .option('--root-dir <dir>', 'Root directory', '.')
    .option('--tsconfig <path>', 'Path to tsconfig.json')
    .option(
      '--godot-path <path>',
      'Path to Godot executable (default: godotPath, GODOT_PATH, then godot on PATH)',
    )
    .option('--project-root <dir>', 'Godot project root for validation')
    .option(
      '--use-cache',
      'Skip conversion for files with a fresh cache entry. Fast, but can keep ' +
        'stale .gd output when types in imported files or global typings changed ' +
        '(freshness is judged by file content only)',
      false,
    )
    .option('--no-cache', 'Disable cache entirely (no reads, no writes)')
    .option(
      '--emit-on-error',
      'Emit output files even when conversion errors occur',
      false,
    )
    .option(
      '--no-emit',
      'Dry-run: convert in memory, check for stale outputs, do not write files',
    )
    .option('--no-check', 'Skip the post-convert diagnostic check (TS + Godot)')
    .action(async (files: string[], opts) => {
      const cfg = resolveConfig({
        overrides: {
          rootDir: opts.rootDir,
          tsDir: opts.tsDir,
          gdDir: opts.gdDir,
          gdSubdir: opts.gdSubdir,
          tsconfig: opts.tsconfig,
          godotPath: opts.godotPath,
        },
      });
      const projectRoot = opts.projectRoot
        ? resolve(opts.projectRoot)
        : cfg.rootDir;
      // commander: --no-emit sets opts.emit = false, --no-check sets opts.check = false
      const noEmit: boolean = opts.emit === false;
      const noCheck: boolean = opts.check === false;
      const packageOptions = {
        rootDir: cfg.rootDir,
        projectRoot,
        externalPackages: cfg.externalPackages,
      };
      const externalPackages = noEmit
        ? resolveExternalPackages(packageOptions)
        : linkExternalPackages(packageOptions);

      const resolvedFiles = resolveFiles(
        files.length > 0 ? files : undefined,
        '.ts',
        cfg.tsDir,
        cfg.rootDir,
        cfg.ignore,
      );

      if (resolvedFiles.length === 0) {
        console.log('No TypeScript files found to convert.');
        return;
      }

      // Cache is write-only by default: every run converts fresh (correct even
      // when types in OTHER files changed — content hashes can't see that),
      // but results are still recorded so the watcher / ts-plugin / check
      // phase can reuse them. `--use-cache` opts into the read-side skip;
      // `--no-cache` disables the cache entirely.
      const cache =
        opts.cache !== false ? new ProjectCache(cfg.cacheDir) : null;
      const useCacheReads: boolean = opts.useCache === true && cache !== null;

      debugLog(
        `${noEmit ? 'Checking' : 'Converting'} ${resolvedFiles.length} file(s)...`,
      );

      let hasErrors = false;
      let skipped = 0;
      let addonDiagnostics: TransformDiagnostic[] = [];

      // Typings come first: conversion reads types from them (an autoload, a
      // scene's nodes, a script's statics on its instances), so a program
      // built before them converts a fresh checkout — or anything whose
      // typings just changed — against missing or stale declarations, and
      // writes a different `.gd` than the next run. They are made from the
      // `.ts` sources, scenes and project.godot, never from the `.gd` output.
      // `--no-cache` means no reads and no writes for typings too — the
      // addon cache in particular, since cached addon declarations don't
      // see changes outside `addons/` and `--no-cache` is the way around it.
      if (!noEmit) {
        addonDiagnostics = generateAllTypings({
          ...cfg,
          tsFiles: resolvedFiles,
          cache: cache ?? undefined,
        });
      }

      // Build the ts.Program once and share it across the write loop and the
      // post-convert checker — avoids re-parsing every .ts file twice.
      debugLog(`Building shared ts.Program (${resolvedFiles.length} file(s))`);
      const sharedProgram = createTsProgram({
        rootDir: cfg.tsDir,
        files: resolvedFiles.filter((f) => !f.endsWith('.d.ts')),
        tsConfigPath: cfg.tsconfig ? resolve(cfg.tsconfig) : undefined,
      });

      if (!noEmit) {
        // ── Write mode ───────────────────────────────────��─────
        for (const filePath of resolvedFiles) {
          const outputPath = tsToGdPath(filePath, cfg);

          if (useCacheReads && cache?.isTsToGdFresh(filePath, outputPath)) {
            debugLog(`Skipped (cache): ${outputPath}`);
            skipped++;
            continue;
          }

          if (useCacheReads && cache?.hasFreshCachedGd(filePath)) {
            const promoted = cache.promoteCachedGd(filePath, outputPath);
            if (promoted && cache.isTsToGdFresh(filePath, outputPath)) {
              debugLog(`Promoted (cache-folder): ${outputPath}`);
              skipped++;
              continue;
            }
          }

          const result = convertTsToGd({
            filePath,
            rootDir: cfg.tsDir,
            tsDir: cfg.tsDir,
            gdDir: cfg.gdDir,
            gdSubdir: cfg.gdSubdir,
            projectRoot,
            lib: cfg.lib,
            externalPackages,
            tsConfigPath: cfg.tsconfig ? resolve(cfg.tsconfig) : undefined,
            sourceMap: true,
            program: sharedProgram,
          });

          // When the post-convert checker runs, it will print converter diagnostics
          // (from cache or fresh re-convert). Only print here when --no-check is set,
          // so users with --no-check still see errors.
          if (noCheck) {
            for (const diag of result.diagnostics) {
              if (diag.severity === 'info') continue;
              console.error(
                `[CONV:${diag.severity}] ${diag.file}:${diag.line}:${diag.column} - ${diag.message}`,
              );
            }
          }

          if (
            result.diagnostics.some((d) =>
              isConversionErrorSeverity(d.severity),
            )
          ) {
            hasErrors = true;
            if (!opts.emitOnError) continue;
          }

          mkdirSync(dirname(outputPath), { recursive: true });
          writeFileSync(outputPath, result.code);
          debugLog(`Written: ${outputPath}`);

          if (cache && result.sourceMap) {
            cache.updateTsToGd(
              filePath,
              outputPath,
              result.sourceMap,
              result.diagnostics,
              {
                gdContent: result.code,
              },
            );
          }
        }

        if (skipped > 0) debugLog(`Skipped ${skipped} unchanged file(s)`);

        if (cache) {
          const currentFiles = new Set(
            resolvedFiles.map((f) => f.replace(/\\/g, '/')),
          );
          cache.cleanStale(currentFiles);
          cache.save();
        }
      }

      // ── Diagnostic check ────────────────────────────────────
      if (!noCheck) {
        debugLog('Starting diagnostic check phase');
        const godotPath = resolveLintGodotPath(cfg);
        debugLog(
          `Diagnostic check: godotPath=${godotPath ?? '(skipped)'}, tsConfig=${cfg.tsconfig ?? '(none)'}, projectRoot=${projectRoot}`,
        );

        const checkResult = await collectProjectDiagnostics({
          tsDir: cfg.tsDir,
          gdDir: cfg.gdDir,
          gdSubdir: cfg.gdSubdir,
          projectRoot,
          lib: cfg.lib,
          externalPackages,
          tsFiles: resolvedFiles.filter((f) => !f.endsWith('.d.ts')),
          tsConfigPath: cfg.tsconfig ? resolve(cfg.tsconfig) : undefined,
          cache,
          godotPath,
          cacheDir: cfg.cacheDir,
          noEmit,
          program: sharedProgram,
          onDebug: debugLog,
        });

        printDiagnostics(checkResult.tsDiagnostics, 'TS');
        printDiagnostics(checkResult.converterDiagnostics, 'CONV');
        printDiagnostics(checkResult.godotDiagnostics, 'GD');
        printDiagnostics(addonDiagnostics, 'ADDON');

        // Addon diagnostics deliberately don't feed `hasReportableErrors`:
        // they're always warnings, because the user can't fix third-party
        // addon code and a broken one shouldn't block their build.
        if (hasReportableErrors(checkResult)) hasErrors = true;

        const summary = summarizeDiagnostics(checkResult, addonDiagnostics);
        if (summary) {
          console.log('\nCheck complete:');
          console.log(summary);
        } else {
          console.log('\nCheck complete: no issues found.');
        }
      } else {
        // Addon diagnostics come from typings generation, not the check
        // phase, so `--no-check` must not swallow them along with it.
        printDiagnostics(addonDiagnostics, 'ADDON');
      }

      if (hasErrors) process.exit(1);
    });
}
