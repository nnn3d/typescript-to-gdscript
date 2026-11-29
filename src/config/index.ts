import { readFileSync, existsSync } from 'fs';
import { join, resolve, dirname, relative, basename } from 'path';
import { tmpdir } from 'os';
import { fileURLToPath } from 'url';
import { minimatch } from 'minimatch';
import { GodotClassRegistry } from '../typings/godot-registry.ts';
import { TSTOGD_MODULES_DIR } from '../external-packages/index.ts';
import { gdSubdirError } from './gd-paths.ts';

// ─── Config Types ─────────────────────────────────────────────

export interface TsToGdConfig {
  /** Root directory (base for relative paths). Defaults to config file directory or CWD. */
  rootDir?: string;
  /** TypeScript source directory (relative to rootDir or absolute). Defaults to `"src"`. */
  tsDir?: string;
  /** GDScript output directory (relative to rootDir or absolute). Defaults to `"scripts"`. */
  gdDir?: string;
  /** Write each `.gd` into this subfolder of its `.ts` folder instead of a separate tree. One folder name; excludes `gdDir`. */
  gdSubdir?: string;
  /** Directory for all generated typings (globals.d.ts, scene-typings.d.ts). Relative to rootDir. Defaults to "_gdtots". */
  typingsDir?: string;
  /** Directory to scan for .tscn scene files (relative to rootDir). Defaults to rootDir. */
  scenesDir?: string;
  /** Path to tsconfig.json */
  tsconfig?: string;
  /** Path to Godot executable for GDScript validation */
  godotPath?: string;
  /** Glob patterns for files/folders to exclude from all conversions and typings generation. */
  exclude?: string[];
  /** Path to project.godot file (relative to rootDir). Defaults to "project.godot". */
  projectFile?: string;
  /** Disable Godot executable validation (CLI `convert` post-write check + the ts-plugin's async Godot pass). When false (default), an error is raised if Godot is not found. */
  disableGodotLint?: boolean;
  /** Cache directory. Default: `node_modules/.cache/typescript-to-gdscript` or temp dir. */
  cacheDir?: string;
  /** Path to Godot engine typings (classes, gd-helpers, globals). Default: `node_modules/typescript-to-gdscript/typings`. */
  godotTypingsDir?: string;
  /** Converter behavior tweaks. */
  converterOptions?: ConverterOptions;
  /** Build this project as a reusable package with relative GDScript imports. */
  lib?: boolean;
  /** Shared tstogd projects that need an explicit source path or mount name. */
  externalPackages?: ExternalPackageConfig[];
}

export interface ExternalPackageConfig {
  /** npm package name or path to a tstogd library. */
  from: string;
  /** Optional path below tstogd_modules. Defaults to the package name. */
  to?: string;
}

/**
 * Knobs that change how the converter and typings generator emit code.
 * All fields are optional; omitted fields fall back to the defaults
 * documented per-field below.
 */
export interface ConverterOptions {
  /**
   * When true, every non-anonymous TypeScript class is emitted into the
   * global TS scope (`declare global { class X extends ScriptClass }`),
   * matching pre-refactor behavior. When false (default), classes are
   * module-scoped and consumers must `import` them — this drives the
   * TS→GD converter to emit `const X = preload("res://…")` for
   * renamed/anonymous imports and to skip-emit imports of globally
   * available GD classes.
   *
   * Addons (GD→TS conversion) always generate global types regardless
   * of this flag — addons are consumed as a unit and need to be visible
   * without explicit imports.
   */
  generateGlobalClassTypes?: boolean;
}

// ─── Resolved Config ─────────────────────────────────────────

export interface ResolvedConfig {
  rootDir: string;
  tsDir: string;
  /** Where `.gd` live; equals `tsDir` in the `gdSubdir` layout. */
  gdDir: string;
  /** Set in the subdir layout: see `TsToGdConfig.gdSubdir` and `tsToGdPath`. */
  gdSubdir?: string;
  /** Absolute path to the directory for all generated typings (globals.d.ts, scene-typings.d.ts). */
  typingsDir: string;
  scenesDir: string;
  tsconfig?: string;
  godotPath?: string;
  /** Glob patterns for files/folders to ignore. */
  ignore: string[];
  /** Absolute path to project.godot file. */
  projectFile: string;
  /** Disable Godot executable validation. */
  disableGodotLint: boolean;
  /** Build this project as a reusable package with relative imports. */
  lib: boolean;
  /** Explicit shared package mappings. */
  externalPackages: ExternalPackageConfig[];
  /** Absolute path to cache directory. */
  cacheDir: string;
  /** Absolute path to Godot engine typings directory. */
  godotTypingsDir: string;
  /**
   * Resolved converter knobs. Always present (defaults filled in by
   * `resolveConfig`); see `ConverterOptions` for per-field semantics.
   */
  converterOptions: ResolvedConverterOptions;
}

/** Same shape as `ConverterOptions` but with all fields required. */
export interface ResolvedConverterOptions {
  generateGlobalClassTypes: boolean;
}

/**
 * Loads tstogd.json and resolves all paths to absolute.
 * CLI flags can override any field via the `overrides` parameter.
 * Returns fully resolved config with absolute paths.
 */
/** CLI-only overrides that don't come from tstogd.json */
export interface ConfigOverrides extends Partial<TsToGdConfig> {
  /** GDScript output directory (CLI-only, not stored in tstogd.json) */
  gdDir?: string;
  /** Generate source maps (CLI-only flag, always true for lint + ts-plugin) */
  sourceMap?: boolean;
}

export function resolveConfig(options?: {
  configDir?: string;
  overrides?: ConfigOverrides;
}): ResolvedConfig {
  const searchDir = options?.configDir ?? process.cwd();
  const loaded = loadConfig(searchDir);
  const config = loaded?.config ?? null;
  // Use the directory where tstogd.json was found (not the search start dir)
  const baseDir = loaded?.configDir ?? searchDir;
  const overrides = options?.overrides ?? {};

  // Merge: CLI overrides > config > defaults
  const rootDir = resolve(baseDir, overrides.rootDir ?? config?.rootDir ?? '.');
  const tsDir = resolve(rootDir, overrides.tsDir ?? config?.tsDir ?? 'src');
  const layout = resolveGdLayout(overrides, config);
  const gdDir = layout.gdSubdir
    ? tsDir
    : resolve(rootDir, layout.gdDir ?? 'scripts');
  const typingsDir = resolve(
    rootDir,
    overrides.typingsDir ?? config?.typingsDir ?? '_gdtots',
  );
  const scenesDir = resolve(
    rootDir,
    overrides.scenesDir ?? config?.scenesDir ?? '.',
  );

  const ignore = overrides.exclude ?? config?.exclude ?? [];
  const projectFile = resolve(
    rootDir,
    overrides.projectFile ?? config?.projectFile ?? 'project.godot',
  );
  const cacheDir = resolve(
    rootDir,
    overrides.cacheDir ??
      config?.cacheDir ??
      (existsSync(join(rootDir, 'node_modules'))
        ? join('node_modules', '.cache', 'typescript-to-gdscript')
        : join(tmpdir(), 'typescript-to-gdscript', basename(rootDir))),
  );
  const godotTypingsDir = config?.godotTypingsDir
    ? resolve(baseDir, config.godotTypingsDir)
    : (findPackageTypingsDir(rootDir) ?? getPackageTypingsDir());
  return {
    rootDir,
    tsDir,
    gdDir,
    ...(layout.gdSubdir ? { gdSubdir: layout.gdSubdir } : {}),
    typingsDir,
    scenesDir,
    ignore,
    projectFile,
    tsconfig:
      overrides.tsconfig ??
      config?.tsconfig ??
      (existsSync(join(rootDir, 'tsconfig.json'))
        ? join(rootDir, 'tsconfig.json')
        : undefined),
    godotPath: overrides.godotPath ?? config?.godotPath,
    disableGodotLint: config?.disableGodotLint ?? false,
    lib: overrides.lib ?? config?.lib ?? false,
    externalPackages:
      overrides.externalPackages ?? config?.externalPackages ?? [],
    cacheDir,
    godotTypingsDir,
    converterOptions: {
      generateGlobalClassTypes:
        overrides.converterOptions?.generateGlobalClassTypes ??
        config?.converterOptions?.generateGlobalClassTypes ??
        false,
    },
  };
}

/**
 * Pick the `.gd` layout: a layout flag on the CLI replaces the config file's
 * layout; within one source, `gdDir` and `gdSubdir` exclude each other.
 */
function resolveGdLayout(
  overrides: ConfigOverrides,
  config: TsToGdConfig | null,
): { gdDir?: string; gdSubdir?: string } {
  const fromCli =
    overrides.gdDir !== undefined || overrides.gdSubdir !== undefined;
  const source = fromCli ? overrides : (config ?? {});
  const [dirName, subdirName] = fromCli
    ? ['--gd-dir', '--gd-subdir']
    : ['tstogd.json: "gdDir"', '"gdSubdir"'];
  if (source.gdDir !== undefined && source.gdSubdir !== undefined) {
    throw new Error(`${dirName} and ${subdirName} cannot both be set`);
  }
  if (source.gdSubdir !== undefined) {
    const error = gdSubdirError(source.gdSubdir);
    if (error)
      throw new Error(
        `${fromCli ? '--gd-subdir' : 'tstogd.json: "gdSubdir"'} ${error}`,
      );
  }
  return { gdDir: source.gdDir, gdSubdir: source.gdSubdir };
}

// ─── Ignore Patterns ─────────────────────────────────────────

/**
 * Tests whether a file path matches any of the ignore glob patterns.
 * Paths are compared relative to rootDir using forward slashes.
 */
export function shouldIgnore(
  filePath: string,
  rootDir: string,
  patterns: string[],
): boolean {
  const rel = relative(rootDir, filePath).replace(/\\/g, '/');
  if (rel === TSTOGD_MODULES_DIR || rel.startsWith(`${TSTOGD_MODULES_DIR}/`)) {
    return true;
  }
  if (patterns.length === 0) return false;
  return patterns.some((pattern) => minimatch(rel, pattern, { dot: true }));
}

const CONFIG_FILENAME = 'tstogd.json';

/**
 * Loads tstogd.json from the given directory (defaults to CWD).
 * Returns null if not found.
 */
interface LoadConfigResult {
  config: TsToGdConfig;
  /** Absolute path to the directory containing tstogd.json */
  configDir: string;
}

/**
 * Loads tstogd.json by walking up from the given directory (defaults to CWD).
 * Returns null if not found in any ancestor directory.
 */
export function loadConfig(dir?: string): LoadConfigResult | null {
  let searchDir = resolve(dir ?? process.cwd());
  for (;;) {
    const configPath = join(searchDir, CONFIG_FILENAME);
    if (existsSync(configPath)) {
      const raw = readFileSync(configPath, 'utf-8');
      return { config: JSON.parse(raw) as TsToGdConfig, configDir: searchDir };
    }
    const parent = dirname(searchDir);
    if (parent === searchDir) break; // filesystem root
    searchDir = parent;
  }
  return null;
}

// ─── Registry Resolution ──────────────────────────────────────

/**
 * Walk up from rootDir looking for node_modules/typescript-to-gdscript/typings.
 * Returns the path via node_modules (preserving symlink structure) or undefined.
 */
function findPackageTypingsDir(rootDir: string): string | undefined {
  let dir = rootDir;
  for (let i = 0; i < 10; i++) {
    const candidate = join(
      dir,
      'node_modules',
      'typescript-to-gdscript',
      'typings',
    );
    if (existsSync(join(candidate, 'index.d.ts'))) return candidate;
    const parent = dirname(dir);
    if (parent === dir) break;
    dir = parent;
  }
  return undefined;
}

/**
 * Get the path to the package's bundled typings directory.
 * Works whether running from src/ (ts-node) or dist/ (compiled).
 * Resolves symlinks — use findPackageTypingsDir() for node_modules paths.
 */
function getPackageTypingsDir(): string {
  // This file is at src/config/index.ts or dist/config/index.js
  // Package root is two levels up
  const thisDir = dirname(fileURLToPath(import.meta.url));
  const packageRoot = resolve(thisDir, '..', '..');
  return join(packageRoot, 'typings');
}

/**
 * Resolves the bundled registry JSON path.
 * The registry lives directly in typings/godot-class-registry.json.
 */
function getBundledRegistryPath(): string | null {
  const typingsDir = getPackageTypingsDir();
  const registryPath = join(typingsDir, 'godot-class-registry.json');
  if (existsSync(registryPath)) return registryPath;
  return null;
}

// ─── Godot Path Resolution ────────────────────────────────────

export interface ResolveGodotPathOptions {
  /** Explicit path from CLI flag (highest priority) */
  godotPath?: string;
  /** Directory to search for tstogd.json (defaults to CWD) */
  configDir?: string;
}

/**
 * Resolves the Godot executable path with the following priority:
 * 1. Explicit --godot-path CLI flag
 * 2. godotPath from tstogd.json
 * 3. GODOT_PATH environment variable
 * 4. "godot" on system PATH
 */
export function resolveGodotPath(options?: ResolveGodotPathOptions): string {
  if (options?.godotPath) return resolve(options.godotPath);

  const loaded = loadConfig(options?.configDir);
  if (loaded?.config.godotPath) {
    return resolve(loaded.configDir, loaded.config.godotPath);
  }

  if (process.env.GODOT_PATH) return process.env.GODOT_PATH;

  return 'godot';
}

/**
 * The Godot executable for the Godot check that follows a conversion, or
 * `undefined` when the project turned the check off (`disableGodotLint`).
 * `convert` and `watch` both use it, so the two never find Godot differently.
 */
export function resolveLintGodotPath(
  cfg: Pick<ResolvedConfig, 'godotPath' | 'disableGodotLint'>,
): string | undefined {
  return cfg.disableGodotLint
    ? undefined
    : resolveGodotPath({ godotPath: cfg.godotPath });
}

// ─── Registry Resolution ──────────────────────────────────────

export interface ResolveRegistryOptions {
  /** Explicit registry path from CLI flag (highest priority) */
  registryPath?: string;
  /** Directory to search for tstogd.json (defaults to CWD) */
  configDir?: string;
}

/**
 * Resolves the GodotClassRegistry with the following priority:
 * 1. Explicit --registry CLI path
 * 2. Bundled typings/godot-class-registry.json
 */
export function resolveRegistry(
  options?: ResolveRegistryOptions,
): GodotClassRegistry {
  // 1. Explicit CLI path
  if (options?.registryPath) {
    return GodotClassRegistry.fromJsonFile(resolve(options.registryPath));
  }

  // 2. Bundled registry
  const bundledPath = getBundledRegistryPath();
  if (bundledPath) return GodotClassRegistry.fromJsonFile(bundledPath);

  throw new Error(
    'Could not find Godot class registry. Provide --registry flag ' +
      'or ensure typings/godot-class-registry.json exists in the package.',
  );
}
