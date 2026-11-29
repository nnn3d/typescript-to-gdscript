---
title: 'CLI Reference'
description: 'full reference for every tstogd CLI command and its flags.'
---

> Brief: full reference for every `tstogd` CLI command and its flags.

The CLI binary is `tstogd`. A global `--debug` flag (placed before the subcommand) enables verbose info/debug messages on any command, and `-V` / `--version` prints the installed `tstogd` version.

> **You usually only need `convert` and `watch`.** Both convert your TypeScript _and_ regenerate every typing (scene, script, resource, addon) _and_ run the diagnostic check in a single pass — there is no separate "generate typings" step to remember. The remaining commands (`generate-typings`, `generate-addon-typings`, `validate-gd`, `clear-cache`, …) cover one-off setup, migration, or custom Godot builds; a typical project never runs them directly.

> **Config keys vs flags.** Names like `tsDir`, `gdDir`, `typingsDir`, `rootDir`, `scenesDir`, and `godotPath` referenced below are fields read from **`tstogd.json`** (see [Configuration](/typescript-to-gdscript/reference/configuration/#tstogdjson) for defaults and the full schema). Most commands accept matching CLI flags (`--ts-dir`, `--gd-dir`, …) that override the config value for that run. When this page says e.g. "reads from `gdDir`", it means the value resolved from `tstogd.json` (or its overriding flag).

## Command index

| Command                                                                        | Purpose                                                     |
| ------------------------------------------------------------------------------ | ----------------------------------------------------------- |
| [`init`](#tstogd-init)                                                         | Interactive project setup                                   |
| [`convert`](#tstogd-convert)                                                   | Convert TS → GD                                             |
| [`watch`](#tstogd-watch)                                                       | Watch TS files and auto-convert                             |
| [`validate-gd`](#tstogd-validate-gd)                                           | Run Godot CLI validation on `.gd` files, remap errors to TS |
| [`clear-cache`](#tstogd-clear-cache)                                           | Clear conversion cache                                      |
| [`initial-convert-gd-to-ts`](#tstogd-initial-convert-gd-to-ts)                 | One-shot bulk GD → TS migration                             |
| [`generate-typings`](#tstogd-generate-typings)                                 | Generate scene/script typings                               |
| [`generate-gdscript-global-typings`](#tstogd-generate-gdscript-global-typings) | Generate Godot engine class typings from XML docs           |
| [`generate-addon-typings`](#tstogd-generate-addon-typings)                     | Generate typings for addon GDScript files                   |
| [`open-editor`](#tstogd-open-editor)                                           | Open `.gd` as its `.ts` source in an editor                 |

## `tstogd init`

Initialize a Godot project for typescript-to-gdscript. Walks through an interactive setup:

```bash
tstogd init
```

The command will:

1. **Create `tstogd.json`** — asks for TypeScript source directory, GDScript output directory, and typings directory.
2. **Create `tsconfig.json`** (optional, asks first) — from a template with proper settings for Godot development (`noLib`, strict mode, typings reference, `typescript-to-gdscript/ts-plugin` enabled under `compilerOptions.plugins` for live IDE diagnostics)
3. **Install npm packages** (optional, asks first) — TypeScript as a dev dependency via `npm install --save-dev`, limited to the supported range (`>=5.5.0 <6`), since a bare `typescript` would install the latest major. If `package.json` doesn't exist, offers to create a minimal one.
4. **Create `node_modules/.gdignore`** (optional, asks first) — to exclude node_modules from Godot's file scanner. Only offered when `node_modules` already exists.
5. **Add `node_modules/` to `.gitignore`** (optional, asks first) — creates the file or appends to it if the rule isn't already present.
6. **Add a tstogd section to `AGENTS.md`** (optional, asks first) — tells AI agents to read `node_modules/typescript-to-gdscript/SYNTAX.md` before they touch a script. Creates the file or appends to it if the section isn't already there. The guide ships with the package, so it matches the installed version.

Each step is skipped if its target file already exists (the existing file is preserved).

## `tstogd convert`

Convert TypeScript files to GDScript. A full `tstogd convert` run is self-contained: it **regenerates all scene/script/resource/addon typings** (the same output as `generate-typings` + `generate-addon-typings`), converts, and then runs the diagnostic check described below. You do not need to call the typings commands separately. The typings come first because conversion reads types from them (an autoload, a scene's nodes), so a fresh checkout converts the same as every later run.

Before conversion, the command synchronizes shared-package links in `tstogd_modules`. See [Shared packages](/typescript-to-gdscript/reference/configuration/#shared-packages).

```bash
tstogd convert src/Player.ts --gd-dir scripts/
```

Source maps are stored in the cache directory (not alongside `.gd` files).

By default every file is converted fresh on each run — correct even when the
output depends on types from _other_ files (imports, scene typings, global
classes) that changed since the last run. Results are still written to the
cache so `watch` and the IDE plugin can reuse them.

Options:

- `--ts-dir <dir>` — TypeScript source directory (overrides `tsDir` from `tstogd.json`)
- `--gd-dir <dir>` — GDScript output directory (overrides `gdDir` from `tstogd.json`)
- `--gd-subdir <name>` — Put each `.gd` in this subfolder of its `.ts` folder (overrides `gdSubdir`; replaces the config's `gdDir`)
- `--root-dir <dir>` — Root directory (default: `.`)
- `--tsconfig <path>` — Path to tsconfig.json
- `--use-cache` — Skip conversion for files with a fresh cache entry (fast, but may keep stale `.gd` output when types in imported files or global typings changed)
- `--no-cache` — Disable cache entirely (no reads, no writes)
- `--emit-on-error` — Emit output files even when conversion errors occur (errors inlined as `# ERROR:` comments)

### Diagnostic modes

After converting, `convert` runs a full three-source diagnostic check unless disabled, and also reports problems found while generating addon typings:

| Source     | Label             | Notes                                                                                                                                                             |
| ---------- | ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| TypeScript | `[TS:severity]`   | Semantic + syntactic errors (requires `--tsconfig`; noise codes TS2434/2435/2449 and the super-call codes TS2377/17009 suppressed)                                |
| Converter  | `[CONV:severity]` | Errors and warnings from the TS→GD transformer                                                                                                                    |
| Godot      | `[GD:severity]`   | Every generated script, compiled in one headless Godot run that doesn't start the project (Godot from `godotPath`, `GODOT_PATH` or `PATH`; needs `project.godot`) |
| Addons     | `[ADDON:warning]` | Problems in the generated addon typings — always warnings, never fail the run                                                                                     |

Extra flags:

- `--no-emit` — Dry-run: convert in memory, report stale `.gd` outputs, do not write files. Godot validates existing `.gd` files on disk. Note: for files flagged as stale, Godot errors are reported at `.gd` positions (no source-map remap to `.ts` — the in-memory map doesn't match what's on disk).
- `--no-check` — Skip the post-convert diagnostic check (write files only). Addon warnings still print: they come from typings generation, not the check.
- `--godot-path <path>` — Path to Godot executable (default: `godotPath`, then `GODOT_PATH`, then `godot` on `PATH`)
- `--project-root <dir>` — Godot project root for shared-package links and validation

```bash
# Normal convert + full check
tstogd convert

# Dry-run: see all errors without writing
tstogd convert --no-emit

# Fast: convert only, no check
tstogd convert --no-check
```

## `tstogd watch`

The long-running version of `convert`, and the only command most projects keep running. It watches not just `.ts` files but also `.tscn` scenes, `.tres`/`.res` resources, common asset files, and `project.godot` — so editing your scene tree in Godot **regenerates the affected scene typings live**. Each batch updates the affected typings first, then reconverts the changed `.ts` (with source maps); after the batch settles (~1s debounce) it runs a full diagnostic check and clears the console before printing results.

The command synchronizes shared-package links before it starts the watcher. The watcher always ignores `tstogd_modules` as input.

```bash
tstogd watch --ts-dir src --gd-dir scripts
```

Source maps are stored in the cache directory.

> **Self-healing:** an edit in one file can change the correct output of _other_ files (shared types, scene typings). When that happens, it surfaces as new errors in the per-cycle check, and `watch` reconverts those files automatically. Stale output that causes no error may still linger, so run `tstogd convert` after a session for a guaranteed full refresh.

Options:

- `--root-dir <dir>` — Root directory to watch (default: `.`)
- `--ts-dir <dir>` — TypeScript source directory (overrides `tsDir` from `tstogd.json`)
- `--gd-dir <dir>` — GDScript output directory (overrides `gdDir` from `tstogd.json`)
- `--gd-subdir <name>` — Put each `.gd` in this subfolder of its `.ts` folder (overrides `gdSubdir`; replaces the config's `gdDir`)
- `--tsconfig <path>` — Path to tsconfig.json
- `--typings-dir <path>` — Directory for all generated typings (overrides `typingsDir` from `tstogd.json`; relative to `rootDir`)
- `--godot-path <path>` — Path to Godot executable (default: `godotPath`, then `GODOT_PATH`, then `godot` on `PATH`)
- `--project-root <dir>` — Godot project root for shared-package links and validation
- `--emit-on-error` — Emit output files even when conversion errors occur
- `--no-check` — Disable the debounced full-project diagnostic check

## `tstogd validate-gd`

Run Godot's `--check-only` validator on one or more `.gd` files (or `.ts` files — they auto-resolve to the corresponding `.gd`) and remap any errors back to TypeScript line/column via the cached source maps.

```bash
tstogd validate-gd scripts/Player.gd
tstogd validate-gd src/Player.ts    # auto-resolves to scripts/Player.gd
```

Options:

- `--godot-path <path>` — Path to Godot executable (otherwise resolved via `godotPath` / `GODOT_PATH`)
- `--project-root <dir>` — Godot project root, must contain `project.godot` (default: `.`)

Exits non-zero if any error-severity diagnostic is reported. Output format: `[ERROR|WARN|INFO] <file>:<line>:<col> - <message>`.

## `tstogd clear-cache`

Clear the conversion cache. Useful when cache becomes stale or after upgrading the converter.

```bash
tstogd clear-cache
```

The cache directory itself is kept — only its contents are reset, so a running IDE or `tstogd watch` picks up the clear instead of writing its own copy back.

Options:

- `--force` — also remove `cache.json.tmp-*` files. These are normally left alone because a temp file is usually another process saving right now, and deleting one can make that save write the old cache back. Use `--force` with no `tstogd` running to collect temp files a crashed process left behind — a plain run names them when it finds any.

## `tstogd initial-convert-gd-to-ts`

One-shot bulk **GD → TS** conversion for migrating an existing GDScript project. Reads `.gd` files from `gdDir` and writes mirrored `.ts` files into `tsDir` (both `tstogd.json` keys), preserving the directory structure. Refuses to overwrite existing `.ts` files unless `--force` is passed.

```bash
# Convert every .gd under gdDir → mirrored .ts under tsDir
tstogd initial-convert-gd-to-ts

# Convert specific files
tstogd initial-convert-gd-to-ts scripts/Player.gd scripts/enemies/*.gd
```

Arguments / options:

- `[files...]` — GDScript files or glob patterns to convert. Omit to convert every `.gd` under `gdDir`.
- `--gd-dir <dir>` — GDScript **source** directory to read from (overrides `gdDir` from `tstogd.json`; config default `scripts`).
- `--gd-subdir <name>` — Read each `.gd` from this subfolder of its module folder instead (overrides `gdSubdir`). Only `.gd` files inside such a folder are converted.
- `--ts-dir <dir>` — TypeScript **output** directory to write to (overrides `tsDir` from `tstogd.json`; config default `src`).
- `--root-dir <dir>` — Root directory, base for the two dirs above (default: `.`).
- `--registry <path>` — Path to `godot-class-registry.json` (overrides `tstogd.json` and the bundled registry).
- `--unsafe-use-any` — Use `any` instead of `unknown` for unresolvable types. Less strict, more error-prone.
- `--emit-on-error` — Write output files even when conversion errors occur (errors inlined as comments).
- `-f, --force` — Overwrite existing `.ts` outputs. Without it, files whose `.ts` already exists are skipped and the command exits non-zero.

**Where files come from and go:** input is resolved relative to `gdDir`; each `<gdDir>/path/to/x.gd` is written to `<tsDir>/path/to/x.ts`. With `gdSubdir`, `<dir>/gd/x.gd` is written to `<dir>/x.ts`. A `.gd` with no place in the layout (outside `gdDir`, or outside a `gdSubdir` folder) is skipped with a warning, and is an error when passed as an argument. Full details + the post-conversion helpers in [GD-to-TS migration](/typescript-to-gdscript/guide/migrating-from-gdscript/).

## `tstogd generate-typings`

> **Usually automatic.** `convert` and `watch` run this on every conversion, so you normally never call it directly. Reach for it standalone only to regenerate typings _without_ converting — e.g. a CI step, or after editing scenes outside a running watcher.

Generate scene/script typings — per-file `.gd.d.ts` / `.tscn.d.ts`, `_resources.d.ts`, and `_index.d.ts` — so `get_node()`, `get_parent()`, group queries, autoloads, and `res://` paths are typed from your `.tscn` / `.gd` / `.tres` files. Scans `tsDir` (the `tstogd.json` key) when no files are given.

```bash
tstogd generate-typings
```

Options:

- `[files...]` — TypeScript source files or glob patterns (default: all `.ts` under `tsDir` from `tstogd.json`).
- `-o, --output <path>` — Output `.d.ts` directory (overrides the resolved `typingsDir` from `tstogd.json`).
- `--typings-dir <path>` — Directory for generated typings (overrides `typingsDir` from `tstogd.json`; relative to `rootDir`).
- `--root-dir <dir>` — Root directory (default: `.`).
- `--tsconfig <path>` — Path to `tsconfig.json`.

Full output-tree layout and the global project types in [Typings](/typescript-to-gdscript/reference/typings/#tstogd-generate-typings).

## `tstogd generate-gdscript-global-typings`

Generate the bundled Godot **engine class** typings (`classes/` + `godot-class-registry.json`) from Godot's XML docs. Needed only when regenerating typings for a new Godot version — the package ships pre-generated typings.

```bash
tstogd generate-gdscript-global-typings \
  --output-dir typings \
  --godot-source vendor/godot
```

Options:

- `--godot-source <dir>` — A Godot source tree. Reads its whole class reference, as Godot's own documentation build does: `doc/classes/`, every `modules/<module>/doc_classes/` (where much of the API lives — `RegEx`, CSG, `GridMap`, the multiplayer nodes, …) and every `platform/<platform>/doc_classes/`.
- `--docs-dir <dirs...>` — Extra Godot XML doc directories, for a layout `--godot-source` doesn't describe. Later dirs override earlier ones for same-named classes. Place this flag **last** (variadic — it consumes following positionals).
- One of the two is required.
- `--output-dir <dir>` — Root typings output directory (default: `typings`).
- `--override-dir <dir>` — User override directory for `.d.ts` files + `non-nullable.json` (combined with bundled defaults).
- `--no-default-overrides` — Disable the bundled default overrides.

Details in [Typings](/typescript-to-gdscript/reference/typings/#tstogd-generate-gdscript-global-typings).

## `tstogd generate-addon-typings`

Generate typings for third-party GDScript addons under `addons/`. Writes a declaration (`.d.ts`) for each addon `.gd`, plus a `.gd.d.ts` with global class declarations so addon classes are usable from your TypeScript. Details in [Typings](/typescript-to-gdscript/reference/typings/#tstogd-generate-addon-typings).

```bash
tstogd generate-addon-typings
```

Options:

- `-o, --output <path>` — Output directory for generated typings.
- `--root-dir <dir>` — Root directory (default: `.`).

Run automatically by `convert` (every run), `watch` (first run), and `initial-convert-gd-to-ts` — you rarely need it standalone. Details in [Typings](/typescript-to-gdscript/reference/typings/#tstogd-generate-addon-typings).

## `tstogd open-editor`

Open a `.gd` file in an external editor as its corresponding `.ts` source, remapping the GD line/column to TS via the cached source map. Designed for Godot's external-editor integration (double-click a script → opens the `.ts`).

```bash
tstogd open-editor -f "{file}" -l {line} -c {col} -p "{project}" -e "code --goto {tsFile}:{tsLine}:{tsCol}"
```

Options:

- `-f, --file <path>` — **Required.** GDScript file path (absolute or `res://`).
- `-e, --editor-cmd <cmd>` — **Required.** Editor command template. Placeholders: `{tsFile}`, `{tsLine}`, `{tsCol}` (remapped via source map).
- `-l, --line <n>` — GDScript line number from Godot (default: `1`).
- `-c, --col <n>` — GDScript column number from Godot (default: `1`).
- `-p, --project <dir>` — Godot project directory (where `tstogd.json` lives).

Godot editor-settings configuration and per-editor command examples in [IDE integration](/typescript-to-gdscript/reference/ide-integration/#tstogd-open-editor).

## See also

- [GD-to-TS migration](/typescript-to-gdscript/guide/migrating-from-gdscript/) — `initial-convert-gd-to-ts` and the post-conversion helpers
- [Typings](/typescript-to-gdscript/reference/typings/) — `generate-typings`, `generate-gdscript-global-typings`, `generate-addon-typings`
- [IDE integration](/typescript-to-gdscript/reference/ide-integration/) — `open-editor` and editor configuration
