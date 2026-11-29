/**
 * Shared CLI helpers used by multiple commands.
 */

import { readdirSync, statSync, existsSync, writeFileSync, globSync } from 'fs';
import { join, resolve } from 'path';
import { shouldIgnore } from '../config/index.ts';
import { generateTypings } from '../typings/scenes.ts';
import { generateAddonTypings } from '../typings/addons.ts';
import type { ProjectCache } from '../cache/index.ts';
import { TSTOGD_MODULES_DIR } from '../external-packages/index.ts';
import type { TransformDiagnostic } from '../converter/common/index.ts';

/**
 * CLI-scoped debug flag. Set once at CLI startup by the `preAction` hook in
 * `src/cli/index.ts` and read by `debugLog()` and `isDebugEnabled()`.
 *
 * This is intentional module state — it is NOT a library-level singleton. The
 * flag is local to the short-lived CLI process; library code (`generateTypings`,
 * `Watcher`, etc.) accepts an explicit `onDebug` callback instead of reading
 * this flag, so test isolation is not affected.
 */
let _debugEnabled = false;

export function setDebugEnabled(enabled: boolean): void {
  _debugEnabled = enabled;
}

export function isDebugEnabled(): boolean {
  return _debugEnabled;
}

/** Print a message only when --debug is enabled. CLI-scoped (see {@link _debugEnabled}). */
export function debugLog(message: string): void {
  if (_debugEnabled) {
    console.log(message);
  }
}

/** Recursively find all .ts files (excluding .d.ts, node_modules, hidden dirs, and ignored patterns) */
export function findTsFiles(
  dir: string,
  rootDir: string,
  ignore: string[],
): string[] {
  const results: string[] = [];
  try {
    for (const entry of readdirSync(dir)) {
      if (
        entry.startsWith('.') ||
        entry === 'node_modules' ||
        entry === 'addons' ||
        entry === TSTOGD_MODULES_DIR
      )
        continue;
      const fullPath = join(dir, entry);
      if (shouldIgnore(fullPath, rootDir, ignore)) continue;
      if (statSync(fullPath).isDirectory()) {
        results.push(...findTsFiles(fullPath, rootDir, ignore));
      } else if (entry.endsWith('.ts') && !entry.endsWith('.d.ts')) {
        results.push(fullPath);
      }
    }
  } catch {
    // skip inaccessible
  }
  return results;
}

/** Recursively find all .gd files (excluding node_modules, hidden dirs, and ignored patterns) */
export function findGdFiles(
  dir: string,
  rootDir: string,
  ignore: string[],
): string[] {
  const results: string[] = [];
  try {
    for (const entry of readdirSync(dir)) {
      if (
        entry.startsWith('.') ||
        entry === 'node_modules' ||
        entry === 'addons' ||
        entry === TSTOGD_MODULES_DIR
      )
        continue;
      const fullPath = join(dir, entry);
      if (shouldIgnore(fullPath, rootDir, ignore)) continue;
      if (statSync(fullPath).isDirectory()) {
        results.push(...findGdFiles(fullPath, rootDir, ignore));
      } else if (entry.endsWith('.gd')) {
        results.push(fullPath);
      }
    }
  } catch {
    // skip inaccessible
  }
  return results;
}

/** Recursively find all .gd files inside the addons/ directory */
export function findAddonGdFiles(rootDir: string, ignore: string[]): string[] {
  const addonsDir = join(rootDir, 'addons');
  if (!existsSync(addonsDir)) return [];
  return findGdFilesRecursive(addonsDir, rootDir, ignore);
}

function findGdFilesRecursive(
  dir: string,
  rootDir: string,
  ignore: string[],
): string[] {
  const results: string[] = [];
  try {
    for (const entry of readdirSync(dir)) {
      if (
        entry.startsWith('.') ||
        entry === 'node_modules' ||
        entry === TSTOGD_MODULES_DIR
      )
        continue;
      const fullPath = join(dir, entry);
      if (shouldIgnore(fullPath, rootDir, ignore)) continue;
      if (statSync(fullPath).isDirectory()) {
        results.push(...findGdFilesRecursive(fullPath, rootDir, ignore));
      } else if (entry.endsWith('.gd')) {
        results.push(fullPath);
      }
    }
  } catch {
    // skip inaccessible
  }
  return results;
}

/**
 * Resolve file arguments: if patterns are provided, expand them via glob;
 * otherwise return all files of the given extension in the source directory.
 */
export function resolveFiles(
  patterns: string[] | undefined,
  ext: '.ts' | '.gd',
  sourceDir: string,
  rootDir: string,
  ignore: string[],
): string[] {
  if (patterns && patterns.length > 0) {
    const files: string[] = [];
    for (const pattern of patterns) {
      const matches = globSync(pattern, {
        cwd: process.cwd(),
      }).map((m: string) => resolve(m));
      for (const match of matches) {
        const m = match.replace(/\\/g, '/');
        if (ext === '.ts' && m.endsWith('.d.ts')) continue;
        if (m.endsWith(ext) && !shouldIgnore(resolve(m), rootDir, ignore)) {
          files.push(resolve(m));
        }
      }
    }
    return files;
  }
  return ext === '.ts'
    ? findTsFiles(sourceDir, rootDir, ignore)
    : findGdFiles(sourceDir, rootDir, ignore);
}

/** Generate class typings (globals.d.ts) and scene typings (scene-typings.d.ts) */
export function generateAllTypings(cfg: {
  rootDir: string;
  tsDir: string;
  gdDir: string;
  gdSubdir?: string;
  typingsDir: string;
  scenesDir: string;
  ignore: string[];
  projectFile: string;
  tsconfig?: string;
  tsFiles?: string[];
  /** The caller's own instance when it has one: `save()` writes the whole
   *  manifest, so a second instance over the same dir drops its entries. */
  cache?: ProjectCache;
  godotTypingsDir?: string;
  /** See `ConverterOptions.generateGlobalClassTypes`. */
  converterOptions?: { generateGlobalClassTypes?: boolean };
}): TransformDiagnostic[] {
  const tsFiles =
    cfg.tsFiles ?? findTsFiles(cfg.tsDir, cfg.rootDir, cfg.ignore);
  if (tsFiles.length === 0) return [];

  const cache = cfg.cache;

  const writtenFiles = generateTypings({
    rootDir: cfg.rootDir,
    tsDir: cfg.tsDir,
    gdDir: cfg.gdDir,
    gdSubdir: cfg.gdSubdir,
    files: tsFiles,
    outputDir: cfg.typingsDir,
    scenesDir: cfg.scenesDir,
    tsConfigPath: cfg.tsconfig ? resolve(cfg.tsconfig) : undefined,
    ignore: cfg.ignore,
    projectFile: cfg.projectFile,
    cache,
    onDebug: debugLog,
    godotTypingsDir: cfg.godotTypingsDir,
    generateGlobalClassTypes: cfg.converterOptions?.generateGlobalClassTypes,
  });

  const addonResult = generateAddonTypings({
    rootDir: cfg.rootDir,
    outputDir: cfg.typingsDir,
    ignore: cfg.ignore,
    cache,
    onDebug: debugLog,
    tsConfigPath: cfg.tsconfig ? resolve(cfg.tsconfig) : undefined,
  });

  debugLog(
    `Generated ${writtenFiles.length + addonResult.writtenFiles.length} typings files in ${cfg.typingsDir}`,
  );

  return addonResult.diagnostics;
}

/** Helper functions for generate-gdscript-global-typings command */

/**
 * Write the entry-point `index.d.ts` referencing the static `globals/`
 * folder and the generated `classes/` folder. Used as a fallback when
 * the static files cannot be located (e.g. running outside an
 * installed package layout); the normal path is to copy the canonical
 * `index.d.ts` from the package's bundled `typings/` so the file
 * stays in sync with the bundled `globals/` folder.
 */
export function writeTypingsIndexDts(typingsDir: string): void {
  const content = `/// <reference path="globals/globals.d.ts" />\n/// <reference path="globals/gd-helpers.d.ts" />\n/// <reference path="classes/index.d.ts" />\n`;
  writeFileSync(join(typingsDir, 'index.d.ts'), content);
}
