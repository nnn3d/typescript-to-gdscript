import { watch, type FSWatcher } from 'chokidar';
import { extname, resolve, relative, join } from 'path';
import { tmpdir } from 'os';
import { createHash } from 'crypto';
import ts from 'typescript';
import { convertTsToGd } from '../converter/ts-to-gd/index.ts';
import { createTsProgram } from '../parser/typescript/index.ts';
import { validateGdFiles } from '../godot-validate/index.ts';
import { generateTypings, generateFileTypings } from '../typings/scenes.ts';
import { generateAddonTypings } from '../typings/addons.ts';
import { shouldIgnore } from '../config/index.ts';
import { tsToGdPath, type GdLayout } from '../config/gd-paths.ts';
import { ProjectCache } from '../cache/index.ts';
import { isConversionErrorSeverity } from '../converter/common/index.ts';
import { writeFileSync, mkdirSync, readFileSync, existsSync } from 'fs';
import { dirname } from 'path';
import { CheckRunner } from './check.ts';
import { TSTOGD_MODULES_DIR } from '../external-packages/index.ts';
import type { WatcherOptions } from './types.ts';
import {
  CHECK_DEBOUNCE_MS,
  DEBOUNCE_MS,
  RESOURCE_EXTENSIONS,
  WATCHED_EXTENSIONS,
} from './constants.ts';

export type { WatcherOptions } from './types.ts';

export class Watcher {
  private options: WatcherOptions;
  private fsWatcher: FSWatcher | null = null;
  private cache: ProjectCache;
  private tsFiles: Set<string> = new Set();
  private tsDir: string;
  private layout: GdLayout;
  private initialTypingsGenerated = false;
  private initialScanDone = false;

  // ── Program reuse ─────────────────────────────────────────
  private cachedProgram: ts.Program | null = null;

  // ── Debounced conversion queue ────────────────────────────
  private pendingTsFiles: Set<string> = new Set();
  private pendingNonTsFiles: string[] = [];
  private debounceTimer: ReturnType<typeof setTimeout> | null = null;

  // ── Debounced full-project check ──────────────────────────
  private checkDebounceTimer: ReturnType<typeof setTimeout> | null = null;

  // ── Check + error-driven self-heal (see check.ts / heal.ts) ──
  private checkRunner: CheckRunner;

  // ── Initial scan counters ─────────────────────────────────
  private initialConverted = 0;
  private initialSkipped = 0;
  private initialErrors = 0;

  private cacheDir: string;

  constructor(options: WatcherOptions) {
    this.options = options;
    this.tsDir = options.tsDir ?? options.rootDir;
    const gdDir = options.gdDir ?? options.outputDir ?? this.tsDir;
    this.layout = { tsDir: this.tsDir, gdDir, gdSubdir: options.gdSubdir };
    this.cacheDir =
      options.cacheDir ??
      join(
        tmpdir(),
        `tstogd-cache-${createHash('sha256').update(resolve(options.rootDir)).digest('hex').slice(0, 16)}`,
      );
    // `watch: true` keeps the manifest in sync with writes from the
    // parallel ts-plugin (inside tsserver). Without it, both sides hold
    // independent in-memory snapshots and their views of the cache drift.
    this.cache = new ProjectCache(this.cacheDir, { watch: true });

    this.checkRunner = new CheckRunner({
      ...this.layout,
      projectRoot: options.projectRoot ?? options.rootDir,
      lib: options.lib,
      externalPackages: options.externalPackages,
      cacheDir: this.cacheDir,
      tsConfigPath: options.tsConfigPath,
      godotPath: options.godotPath,
      emitOnError: options.emitOnError,
      debug: options.debug,
      cache: this.cache,
      getTsFiles: () => this.tsFiles,
      getProgram: () => this.cachedProgram,
      setProgram: (p) => {
        this.cachedProgram = p;
      },
      requestRecheck: () => this.scheduleCheck(),
      log: (file, message, severity) => this.log(file, message, severity),
      debugLog: (message) => this.debugLog(message),
    });
  }

  start(): void {
    // Chokidar v4 does not support glob patterns — watch directories and filter via ignored.
    const watchedDirs =
      this.tsDir === this.options.rootDir
        ? [this.options.rootDir]
        : [this.tsDir, this.options.rootDir];

    this.fsWatcher = watch(watchedDirs, {
      ignored: (path, stats) => {
        const base = path.split(/[/\\]/).pop() ?? '';
        if (
          base.startsWith('.') ||
          base === 'node_modules' ||
          base === 'addons' ||
          base === TSTOGD_MODULES_DIR ||
          base === 'dist'
        )
          return true;
        if (!stats?.isFile()) return false;
        if (path.endsWith('.d.ts')) return true;
        if (base === 'project.godot') return false;
        const dotIdx = base.lastIndexOf('.');
        const ext = dotIdx >= 0 ? base.slice(dotIdx) : '';
        return !WATCHED_EXTENSIONS.has(ext);
      },
      persistent: true,
      ignoreInitial: false,
    });

    this.fsWatcher
      .on('add', (path) => this.handleFile(resolve(path)))
      .on('change', (path) => this.handleFile(resolve(path)))
      .on('unlink', (path) => this.handleRemove(resolve(path)))
      .on('ready', () => {
        // Flush pending conversions from the initial scan (before marking scan as done,
        // so counters are tracked correctly)
        this.flushPending();
        this.initialScanDone = true;
        // Clean stale cache entries now that all files have been scanned
        const currentTsFiles = new Set(
          [...this.tsFiles].map((f) => f.replace(/\\/g, '/')),
        );
        this.cache.cleanStale(currentTsFiles);
        this.cache.save();
        // Print summary
        const parts: string[] = [];
        if (this.initialConverted > 0)
          parts.push(`${this.initialConverted} converted`);
        if (this.initialSkipped > 0)
          parts.push(`${this.initialSkipped} cached`);
        if (this.initialErrors > 0)
          parts.push(`${this.initialErrors} error(s)`);
        const summary =
          parts.length > 0 ? parts.join(', ') : 'no .ts files found';
        console.log(
          `Initial scan complete: ${summary}. Watching for changes...`,
        );
      });
  }

  async stop(): Promise<void> {
    if (this.debounceTimer) clearTimeout(this.debounceTimer);
    if (this.checkDebounceTimer) clearTimeout(this.checkDebounceTimer);
    // Wait for an in-flight check (which may be heal-writing files)
    // before tearing anything down.
    await this.checkRunner.dispose();
    await this.fsWatcher?.close();
    this.cache.save();
    await this.cache.close();
    console.log('Watcher stopped.');
  }

  // ── Event handlers ────────────────────────────────────────

  private handleFile(filePath: string): void {
    const ext = extname(filePath);
    if (shouldIgnore(filePath, this.options.rootDir, this.options.ignore ?? []))
      return;

    if (ext === '.ts' && !filePath.endsWith('.d.ts')) {
      this.tsFiles.add(filePath);
      this.pendingTsFiles.add(filePath);
      // Invalidate cached program — a TS file changed
      this.cachedProgram = null;
      this.scheduleFlush();
    } else if (
      RESOURCE_EXTENSIONS.has(ext) ||
      filePath.endsWith('project.godot')
    ) {
      this.pendingNonTsFiles.push(filePath);
      this.scheduleFlush();
    }
  }

  private handleRemove(filePath: string): void {
    this.tsFiles.delete(filePath);
    this.pendingTsFiles.delete(filePath);
    this.cachedProgram = null;
    this.cache.save();
  }

  // ── Debounced batch processing ────────────────────────────

  private scheduleFlush(): void {
    // During initial scan, don't debounce — we flush in the ready handler
    if (!this.initialScanDone) return;
    if (this.debounceTimer) clearTimeout(this.debounceTimer);
    this.debounceTimer = setTimeout(() => this.flushPending(), DEBOUNCE_MS);
  }

  private flushPending(): void {
    if (this.debounceTimer) {
      clearTimeout(this.debounceTimer);
      this.debounceTimer = null;
    }

    const tsToConvert = [...this.pendingTsFiles];
    const nonTsChanged = [...this.pendingNonTsFiles];
    this.pendingTsFiles.clear();
    this.pendingNonTsFiles.length = 0;

    // Regenerate typings for all changed files (TS + non-TS) in one batch,
    // BEFORE converting: conversion reads types from them (see `convert`).
    // A program built earlier holds the old declarations, so it goes too —
    // the check reuses it, and a scene or project.godot change converts
    // nothing that would replace it.
    const allChanged = [...tsToConvert, ...nonTsChanged];
    if (allChanged.length > 0) {
      this.regenerateTypingsFor(allChanged);
      this.cachedProgram = null;
    }

    // Convert TS files (batch — one Program for all)
    if (tsToConvert.length > 0) {
      this.convertBatch(tsToConvert);
    }

    // Always schedule the diagnostic check — even when no files needed
    // re-conversion (warm-cache initial scan) the user still wants to
    // see the project-wide error state.
    this.scheduleCheck();
  }

  // ── Batch conversion with Program reuse ───────────────────

  private convertBatch(filePaths: string[]): void {
    // Separate cached vs. stale files
    const toConvert: Array<{ filePath: string; outputPath: string }> = [];
    for (const filePath of filePaths) {
      const outputPath = tsToGdPath(filePath, this.layout);

      if (this.cache.isTsToGdFresh(filePath, outputPath)) {
        if (!this.initialScanDone) this.initialSkipped++;
        this.log(filePath, 'Unchanged (cached)', 'debug');
        continue;
      }

      // Promote from cache-folder if a previous plugin/convert run already
      // produced the right bytes for the current source — saves a full
      // re-conversion + Godot validation.
      if (this.cache.hasFreshCachedGd(filePath)) {
        const promoted = this.cache.promoteCachedGd(filePath, outputPath);
        if (promoted && this.cache.isTsToGdFresh(filePath, outputPath)) {
          if (!this.initialScanDone) this.initialSkipped++;
          this.log(filePath, 'Promoted (cache-folder)', 'debug');
          continue;
        }
      }

      toConvert.push({ filePath, outputPath });
    }

    if (toConvert.length === 0) return;

    // Create or reuse the ts.Program for all conversions in this batch.
    // Pass oldProgram so TypeScript reuses SourceFiles for unchanged files.
    const oldProgram = this.cachedProgram ?? undefined;
    const program = createTsProgram({
      rootDir: this.tsDir,
      files: [...this.tsFiles],
      tsConfigPath: this.options.tsConfigPath,
      oldProgram,
    });
    this.cachedProgram = program;

    this.debugLog(
      `Converting ${toConvert.length} file(s) with ${oldProgram ? 'reused' : 'new'} program`,
    );

    for (const { filePath, outputPath } of toConvert) {
      this.convertSingleFile(filePath, outputPath, program);
    }
  }

  private scheduleCheck(): void {
    if (this.options.noCheck) return;
    if (this.checkDebounceTimer) clearTimeout(this.checkDebounceTimer);
    this.debugLog(
      `Scheduling diagnostic check (${CHECK_DEBOUNCE_MS}ms debounce)`,
    );
    this.checkDebounceTimer = setTimeout(
      () => this.runCheck(),
      CHECK_DEBOUNCE_MS,
    );
  }

  private runCheck(): void {
    this.checkDebounceTimer = null;
    this.checkRunner.run();
  }

  private convertSingleFile(
    filePath: string,
    outputPath: string,
    program: ts.Program,
  ): void {
    // This file's diagnostics may legitimately change this cycle (it was
    // edited) — exclude it from the heal pass's suspect detection.
    this.checkRunner.noteConverted(filePath);

    const result = convertTsToGd({
      filePath,
      rootDir: this.tsDir,
      ...this.layout,
      projectRoot: this.options.projectRoot ?? this.options.rootDir,
      lib: this.options.lib,
      externalPackages: this.options.externalPackages,
      sourceMap: true,
      program,
    });

    for (const d of result.diagnostics) {
      // Map type-error → warning for log colouring; watch treats type-errors as non-blocking.
      const logSeverity = d.severity === 'type-error' ? 'warning' : d.severity;
      this.log(
        d.file,
        `[${d.severity}] ${d.message} (${d.line}:${d.column})`,
        logSeverity,
      );
    }

    if (result.diagnostics.some((d) => isConversionErrorSeverity(d.severity))) {
      if (!this.initialScanDone) this.initialErrors++;
      if (!this.options.emitOnError) return;
    }

    // Write output — only when the bytes actually changed, so Godot
    // doesn't reimport identical files and file watchers don't churn.
    const normalizeEol = (s: string): string => s.replace(/\r\n/g, '\n');
    const diskContent = existsSync(outputPath)
      ? readFileSync(outputPath, 'utf-8')
      : null;
    const outputUnchanged =
      diskContent !== null &&
      normalizeEol(diskContent) === normalizeEol(result.code);
    if (!outputUnchanged) {
      mkdirSync(dirname(outputPath), { recursive: true });
      writeFileSync(outputPath, result.code);
    }

    // Update cache. `gdContent` populates `<cacheDir>/gd-output/` so a
    // later run (or the plugin) can reuse the exact bytes via promote.
    // When the write was skipped, hash the bytes actually on disk — a
    // CRLF .gd would never look fresh against the LF `result.code` hash.
    if (result.sourceMap) {
      this.cache.updateTsToGd(
        filePath,
        outputPath,
        result.sourceMap,
        result.diagnostics,
        {
          gdContent: outputUnchanged ? diskContent! : result.code,
        },
      );
    }
    this.cache.save();

    if (!this.initialScanDone) {
      this.initialConverted++;
    }
    this.log(
      filePath,
      `Converted -> ${relative(this.options.rootDir, outputPath) || outputPath}`,
      'info',
    );

    // Validate with Godot if configured (identical bytes → identical
    // validation result, so skip when nothing was written)
    if (this.options.godotPath && !outputUnchanged) {
      const projectRoot = this.options.projectRoot ?? this.options.rootDir;
      validateGdFiles({
        gdFiles: [outputPath],
        projectRoot,
        godotPath: this.options.godotPath,
        cacheDir: this.cacheDir,
      })
        .then((validateResult) => {
          for (const d of validateResult.diagnostics) {
            this.log(
              d.file || filePath,
              `[${d.severity}] ${d.message} (${d.line}:${d.column})`,
              d.severity,
            );
          }
        })
        .catch((err: Error) => {
          this.log(
            filePath,
            `Godot validation failed: ${err.message}`,
            'warning',
          );
        });
    }
  }

  // ── Typings regeneration ──────────────────────────────────

  private debugLog(message: string): void {
    if (this.options.debug) {
      console.log(message);
    }
  }

  private regenerateTypingsFor(changedFiles: string[]): void {
    if (!this.options.typingsDir) return;
    const typingsDir = this.options.typingsDir;
    const onDebug = this.options.debug
      ? (msg: string) => this.debugLog(msg)
      : undefined;

    // First run: full generation (all scripts, scenes, resources, index, addons)
    if (!this.initialTypingsGenerated) {
      this.initialTypingsGenerated = true;
      generateTypings({
        rootDir: this.options.rootDir,
        ...this.layout,
        files: [...this.tsFiles],
        outputDir: typingsDir,
        scenesDir: this.options.scenesDir ?? this.options.rootDir,
        tsConfigPath: this.options.tsConfigPath,
        ignore: this.options.ignore,
        projectFile: this.options.projectFile,
        cache: this.cache,
        onDebug,
        godotTypingsDir: this.options.godotTypingsDir,
        generateGlobalClassTypes: this.options.generateGlobalClassTypes,
      });
      const addonResult = generateAddonTypings({
        rootDir: this.options.rootDir,
        outputDir: typingsDir,
        ignore: this.options.ignore,
        cache: this.cache,
        onDebug,
        tsConfigPath: this.options.tsConfigPath,
      });
      // Addon problems go through the watcher's own log rather than the
      // CLI's `printDiagnostics`, and stay warnings — a third-party addon
      // the user can't fix must not look like a failure of their build.
      for (const d of addonResult.diagnostics) {
        // Position as the other watcher messages give it, when there is
        // one: a diagnostic mapped back to the addon's `.gd` has none.
        const at = d.line > 0 ? ` (${d.line}:${d.column})` : '';
        this.log(d.file, `[ADDON] ${d.message}${at}`, d.severity);
      }
      return;
    }

    // Incremental: regenerate typings for all changed files in one batch
    generateFileTypings(changedFiles, [...this.tsFiles], {
      rootDir: this.options.rootDir,
      ...this.layout,
      outputDir: typingsDir,
      tsConfigPath: this.options.tsConfigPath,
      scenesDir: this.options.scenesDir ?? this.options.rootDir,
      ignore: this.options.ignore,
      projectFile: this.options.projectFile,
      cache: this.cache,
      generateGlobalClassTypes: this.options.generateGlobalClassTypes,
    });
  }

  // ── Logging ───────────────────────────────────────────────

  private log(file: string, message: string, severity: string): void {
    if (severity === 'debug' && !this.options.debug) return;
    if (this.options.onDiagnostic) {
      this.options.onDiagnostic(file, message, severity);
    } else {
      const prefix =
        severity === 'error'
          ? 'ERROR'
          : severity === 'warning'
            ? 'WARN'
            : 'INFO';
      console.log(
        `[${prefix}] ${relative(this.options.rootDir, file)}: ${message}`,
      );
    }
  }
}
