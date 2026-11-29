import ts from 'typescript';
import { createTsProgram } from '../../parser/typescript/index.ts';
import { resolveRegistry } from '../../config/index.ts';
import type { TransformResult } from '../common/index.ts';
import { TsToGdTransformer } from './transformer.ts';
import { buildDiagnosticsTypeInfo } from './diagnostics.ts';
import type { ResolvedExternalPackage } from '../../external-packages/index.ts';
import type { GodotClassRegistry } from '../../typings/godot-registry.ts';

export interface ConvertOptions {
  /** Path to the TypeScript file */
  filePath: string;
  /** Root directory of the project */
  rootDir: string;
  /**
   * TypeScript source root (where consumer `.ts` files live). Used to
   * compute the mirrored `.gd` path for imported classes when emitting
   * `const X = preload("res://…")` and `extends "res://…"`. Defaults to
   * `rootDir` (TS and GD trees share the same root).
   */
  tsDir?: string;
  /**
   * GDScript output root. Combined with `tsDir` to mirror the relative
   * tree structure when computing import paths. Defaults to `rootDir`.
   */
  gdDir?: string;
  /** Write each `.gd` into this subfolder of its `.ts` folder (see `tsToGdPath`). */
  gdSubdir?: string;
  /**
   * Godot project root — `res://` paths in emitted `preload(...)` and
   * `extends "res://..."` are taken relative to this directory. Defaults
   * to `rootDir`.
   */
  projectRoot?: string;
  /** Emit imports within this project as relative GDScript paths. */
  lib?: boolean;
  /** Shared packages mounted below projectRoot/tstogd_modules. */
  externalPackages?: ResolvedExternalPackage[];
  /** Path to tsconfig.json */
  tsConfigPath?: string;
  /** Whether to generate source maps */
  sourceMap?: boolean;
  /** Pre-created TypeScript program (for batch mode) */
  program?: ts.Program;
  /**
   * Godot class registry. Resolved from the bundled typings when absent;
   * the browser playground passes one because it has no filesystem.
   */
  registry?: GodotClassRegistry;
}

export function convertTsToGd(options: ConvertOptions): TransformResult {
  const program =
    options.program ??
    createTsProgram({
      rootDir: options.rootDir,
      files: [options.filePath],
      tsConfigPath: options.tsConfigPath,
    });

  const sourceFile = program.getSourceFile(options.filePath);
  if (!sourceFile) {
    return {
      code: '',
      diagnostics: [
        {
          message: `File not found: ${options.filePath}`,
          severity: 'error',
          file: options.filePath,
          line: 0,
          column: 0,
        },
      ],
    };
  }

  // Registry is optional — if unavailable, diagnostics fall back to primitive checks only.
  let registry = options.registry;
  if (!registry) {
    try {
      registry = resolveRegistry();
    } catch {
      /* registry unavailable */
    }
  }
  const diagInfo = buildDiagnosticsTypeInfo(registry);

  const transformer = new TsToGdTransformer(
    {
      program,
      checker: program.getTypeChecker(),
      sourceFile,
      filePath: options.filePath,
      diagnostics: [],
      diagInfo,
      registry,
      tsDir: options.tsDir ?? options.rootDir,
      gdDir: options.gdDir ?? options.rootDir,
      gdSubdir: options.gdSubdir,
      projectRoot: options.projectRoot ?? options.rootDir,
      lib: options.lib ?? false,
      externalPackages: options.externalPackages ?? [],
    },
    {
      sourceMap: options.sourceMap ?? false,
    },
  );

  return transformer.transform();
}
