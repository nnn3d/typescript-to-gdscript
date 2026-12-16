import ts from 'typescript';

import type { GodotClassRegistry } from '../../typings/godot-registry.ts';
import type { ResolvedExternalPackage } from '../../external-packages/index.ts';
import { classifyTypeReferenceName } from './gd-names.ts';
import { isReferenceType } from './reference-type.ts';

export { isReferenceType };

/**
 * Pre-derived lookup sets for `in`-operator diagnostics and variant/class type
 * checks. Built once per converter run from the Godot class registry.
 */
export interface DiagnosticsTypeInfo {
  /** All variant/value type constructors (Vector2, Color, Packed*Array, Dictionary, ...). */
  constructors: Set<string>;
  /** Subset of {@link constructors} whose names match `Packed*Array`. */
  packedArrayTypes: Set<string>;
  /** Constructors banned from `in` RHS (excludes allowed containers and packed arrays). */
  bannedInTypes: Set<string>;
}

/**
 * Context passed through the transformation pipeline.
 */
export interface TransformContext {
  /** TypeScript program */
  program: ts.Program;
  /** TypeScript type checker */
  checker: ts.TypeChecker;
  /** Current source file being transformed */
  sourceFile: ts.SourceFile;
  /** File path of the source */
  filePath: string;
  /** Diagnostics / warnings collected during transformation */
  diagnostics: TransformDiagnostic[];
  /** Pre-derived sets of Godot variant types (for `in`-operator and param diagnostics). */
  diagInfo: DiagnosticsTypeInfo;
  /**
   * TypeScript source root. Used by import-resolution code to mirror
   * relative paths into the GDScript output tree.
   */
  tsDir: string;
  /** GDScript output root (equals {@link tsDir} in the `gdSubdir` layout). */
  gdDir: string;
  /** Subfolder of each `.ts` folder that holds its `.gd`; see `tsToGdPath`. */
  gdSubdir?: string;
  /**
   * Godot project root. `res://` paths emitted by `preload(...)` and
   * `extends "res://..."` are taken relative to this directory.
   */
  projectRoot: string;
  /** Emit package-internal imports as relative paths. */
  lib: boolean;
  /** Shared packages mounted below projectRoot/tstogd_modules. */
  externalPackages: ResolvedExternalPackage[];
  /**
   * Godot class registry. Used to recognise Godot built-in types (classes,
   * value-type constructors, global enums) by name when classifying TS type
   * annotations — see {@link tsTypeNodeToGdType}. May be `undefined` when the
   * registry could not be resolved, in which case classification can only
   * emit types it proves are classes/enums via the checker and drops every
   * other name (Godot built-ins can no longer be recognised by name).
   */
  registry?: GodotClassRegistry;
}

// ─── Anonymous class naming ─────────────────────────────────

/**
 * Sentinel TS class name used for anonymous addon scripts (a `.gd`
 * file under `addons/` with no `class_name` declaration). `$` is not
 * a valid GDScript identifier character, so this name can never
 * collide with a real GD class. Each addon `.ts` is its own ES
 * module, so multiple files exporting `_$CLASS$_` don't collide
 * either — consumers of the addon's `.gd.d.ts` see the class via the
 * `import type { _$CLASS$_ as ScriptClass }` alias.
 *
 * Non-addon anonymous classes use {@link gdFilenameToAnonymousClassName}
 * instead — the filename-derived form is friendlier when users actually
 * read the generated TS source. Addons are auto-generated and read
 * mostly through their `.gd.d.ts` shadows, so the sentinel is fine.
 */
export const ANONYMOUS_ADDON_CLASS_NAME = '_$CLASS$_';

/**
 * Derive the TS class name for a `.gd` file that has no `class_name`
 * declaration. The convention: the leading underscore marks the class as
 * "module-scoped / anonymous in GD", and the body is the file's basename
 * converted to UpperCamelCase. Same on both conversion directions, so
 * round-tripping is stable.
 *
 * Examples:
 *   - `some_class.gd`  → `_SomeClass`
 *   - `Anonym.gd`      → `_Anonym`
 *   - `enemy.gd`       → `_Enemy`
 *   - `nested/foo.gd`  → `_Foo`  (path is ignored — only basename matters)
 */
export function gdFilenameToAnonymousClassName(filePath: string): string {
  // Strip directories (handle both / and \) and the .gd extension.
  const base = filePath.replace(/\\/g, '/').split('/').pop() ?? filePath;
  const stem = base.replace(/\.gd$/i, '');
  return '_' + toUpperCamelCase(stem);
}

/**
 * Convert a snake_case / kebab-case / dot.separated identifier to
 * UpperCamelCase. Already-PascalCase names pass through unchanged
 * (preserves embedded acronyms). Leading non-alphanumeric chars and
 * an empty result are coerced to `Anonym` so callers always get a
 * usable identifier.
 */
function toUpperCamelCase(name: string): string {
  // Split on any run of non-alphanumeric chars. Empty parts dropped.
  const parts = name.split(/[^a-zA-Z0-9]+/).filter((p) => p.length > 0);
  if (parts.length === 0) return 'Anonym';
  // For each part, uppercase the first char and keep the rest as-is —
  // that way `MyClass` stays `MyClass` (don't lowercase mid-word).
  return parts.map((p) => p[0]!.toUpperCase() + p.slice(1)).join('');
}

/**
 * True when a class name follows the "anonymous" convention — single
 * leading underscore that is NOT the `G_` global-class escape. Used
 * everywhere we need to decide whether to emit `class_name` (in TS→GD)
 * or `declare global` (in typings generation).
 */
export function isAnonymousClassName(name: string): boolean {
  return name.startsWith('_');
}

/**
 * One-way fallback applied during GD→TS conversion only: a GD
 * `class_name _Foo` would collide with the anonymous-class convention
 * (where `_`-prefixed TS names mean "no `class_name` in GD"), so the
 * TS shadow class is renamed to `G_Foo`. The TS→GD direction does NOT
 * un-escape — `G_Foo` in TS source emits `class_name G_Foo` in the
 * generated `.gd` verbatim. The escape happens at most once, when
 * generating addon shadows or running `initial-convert-gd-to-ts`; afterwards `G_Foo`
 * is the canonical identifier on both sides.
 */
export function escapeUnderscoreClassName(gdClassName: string): string {
  return gdClassName.startsWith('_')
    ? 'G_' + gdClassName.slice(1)
    : gdClassName;
}

/**
 * Diagnostic severity levels.
 *
 * - `error` — conversion failure (invalid/unsupported syntax). Blocks .gd
 *   output (unless `--emit-on-error`). Blocks Godot validation.
 * - `type-error` — semantic/type issue, but GD emission produced valid output.
 *   .gd IS written. Counted as an error by `convert`/`watch` and the ts-plugin.
 *   Godot validation still runs.
 * - `warning` — non-blocking advisory. Shown as WARN everywhere.
 * - `info` — debug-level; filtered out in most consumers.
 */
export type DiagnosticSeverity = 'error' | 'type-error' | 'warning' | 'info';

export interface TransformDiagnostic {
  message: string;
  severity: DiagnosticSeverity;
  file: string;
  /** 1-based line number (matches editor/CLI `line:col` convention). */
  line: number;
  /**
   * 1-based column number. Producers that obtain a 0-based character
   * index (TypeScript `getLineAndCharacterOfPosition`, tree-sitter
   * `startPosition.column`) MUST add `+1` before storing here.
   * Consumers that need a 0-based offset (e.g. TypeScript
   * `getPositionOfLineAndCharacter` in the ts-plugin) subtract `1`
   * on the way out.
   */
  column: number;
}

/**
 * True for severities that should surface as lint / ts-plugin errors (exit code 1 for CLI lint, red squiggle in the IDE).
 * Both `error` and `type-error` are user-facing errors; only `error` blocks
 * emission/Godot validation. Use {@link isConversionErrorSeverity} for that.
 */
export function isReportableErrorSeverity(sev: DiagnosticSeverity): boolean {
  return sev === 'error' || sev === 'type-error';
}

/**
 * True only for real conversion errors — the converter could not emit valid
 * GDScript. These block `.gd` write (unless `--emit-on-error`) AND block
 * Godot validation (unless `--godot-validate-on-error`).
 */
export function isConversionErrorSeverity(sev: DiagnosticSeverity): boolean {
  return sev === 'error';
}

export interface TransformResult {
  /** Generated GDScript code */
  code: string;
  /** Source map JSON (if generated) */
  sourceMap?: string;
  /** Diagnostics from transformation */
  diagnostics: TransformDiagnostic[];
}

/**
 * Checks if a TypeScript type is the `int` alias.
 */
export function isIntType(type: ts.Type, checker: ts.TypeChecker): boolean {
  const symbol = type.getSymbol() ?? type.aliasSymbol;
  return symbol?.getName() === 'int';
}

/**
 * Checks if a TypeScript type is the `float` alias.
 */
export function isFloatType(type: ts.Type, checker: ts.TypeChecker): boolean {
  const symbol = type.getSymbol() ?? type.aliasSymbol;
  return symbol?.getName() === 'float';
}

/**
 * Converts a TypeScript type to its GDScript type annotation string.
 * Returns null if the type should be omitted.
 *
 * NOTE: unlike {@link tsTypeNodeToGdType}, this `ts.Type`-based variant does
 * NOT classify reference types — it returns the symbol name verbatim for any
 * class-like type, so an `object`/`interface`/unknown type would leak a bogus
 * annotation. It is currently unused for emission (kept only for its own
 * recursion). Do not wire it into an emit path without adding the same
 * class/enum/registry classification `classifyTypeReferenceName` applies.
 */
export function tsTypeToGdType(
  type: ts.Type,
  checker: ts.TypeChecker,
): string | null {
  // Check for int/float aliases
  if (isIntType(type, checker)) return 'int';
  if (isFloatType(type, checker)) return 'float';

  // number -> float
  if (type.getFlags() & ts.TypeFlags.Number) return 'float';

  // string
  if (type.getFlags() & ts.TypeFlags.String) return 'String';

  // boolean
  if (type.getFlags() & ts.TypeFlags.Boolean) return 'bool';

  // void
  if (type.getFlags() & ts.TypeFlags.Void) return 'void';

  // null
  if (type.getFlags() & ts.TypeFlags.Null) return 'null';

  // Array<T> -> Array[T]
  if (checker.isArrayType(type)) {
    const typeArgs = (type as ts.TypeReference).typeArguments;
    if (typeArgs && typeArgs.length > 0) {
      const elementType = tsTypeToGdType(typeArgs[0]!, checker);
      return elementType ? `Array[${elementType}]` : 'Array';
    }
    return 'Array';
  }

  // Function/callable types
  if (
    type.getCallSignatures().length > 0 &&
    !type.getConstructSignatures().length
  ) {
    const symbol = type.getSymbol();
    if (!symbol || symbol.getName() === '__type') return 'Callable';
  }

  // Class types
  const symbol = type.getSymbol();
  if (symbol) {
    const name = symbol.getName();
    // Skip TSOnly wrapped types
    if (name === 'TSOnly') return null;
    // Dictionary
    if (name === 'Dictionary') return 'Dictionary';
    return name;
  }

  // Union/intersection types -> omit (unsupported in GDScript)
  if (type.isUnion() || type.isIntersection()) return null;

  return null;
}

/**
 * Converts a TypeScript type annotation node to GDScript type string.
 */
export function tsTypeNodeToGdType(
  typeNode: ts.TypeNode | undefined,
  checker: ts.TypeChecker,
  sourceFile: ts.SourceFile,
  className?: string,
  registry?: GodotClassRegistry,
): string | null {
  if (!typeNode) return null;

  // Check for literal type names like `int` and `float`
  if (ts.isTypeReferenceNode(typeNode)) {
    let name = typeNode.typeName.getText(sourceFile);
    // Strip own class name prefix: `MyClass.State` → `State`. Same for
    // anonymous classes (`_FilenameClass.State` → `State`).
    if (className && name.startsWith(className + '.')) {
      name = name.slice(className.length + 1);
    }
    if (name === 'int' || name === 'float') return name;
    if (name === 'TSOnly') return null;
    if (name === 'Signal') return 'Signal';
    if (name === 'gd.AnyArity') return 'Callable';
    // `Promise<T>` is a TS-only async wrapper. GDScript's `await` resumes with
    // the raw value, so for type purposes `Promise<T>` ≡ `T`. Unwrap and recurse.
    // `Promise` (no arg) and `Promise<void>` degrade to no return type.
    if (name === 'Promise') {
      const arg = typeNode.typeArguments?.[0];
      if (!arg) return null;
      if (arg.kind === ts.SyntaxKind.VoidKeyword) return null;
      return tsTypeNodeToGdType(arg, checker, sourceFile, className, registry);
    }
    const gdType =
      classifyTypeReferenceName(typeNode, name, checker, registry) ??
      literalBaseGdType(checker.getTypeFromTypeNode(typeNode));
    // `Array<T>` is the type `T[]` spells, so both take the typed-array
    // path. Checked on the classified name, so a user's own `Array` keeps
    // whatever the classifier said.
    if (gdType === 'Array' && typeNode.typeArguments?.length === 1) {
      return typedArrayGdType(
        typeNode.typeArguments[0]!,
        checker,
        sourceFile,
        className,
        registry,
      );
    }
    return gdType;
  }

  // Keyword types
  if (typeNode.kind === ts.SyntaxKind.NumberKeyword) return 'float';
  if (typeNode.kind === ts.SyntaxKind.StringKeyword) return 'String';
  if (typeNode.kind === ts.SyntaxKind.BooleanKeyword) return 'bool';
  if (typeNode.kind === ts.SyntaxKind.VoidKeyword) return 'void';
  if (typeNode.kind === ts.SyntaxKind.NullKeyword) return 'null';
  // `unknown` / `any` → omit annotation. GD's `Variant` is just "untyped",
  // and the no-annotation form is the idiomatic way to express that.
  if (typeNode.kind === ts.SyntaxKind.UnknownKeyword) return null;
  if (typeNode.kind === ts.SyntaxKind.AnyKeyword) return null;

  // Array type: T[] -> Array[T]
  if (ts.isArrayTypeNode(typeNode)) {
    return typedArrayGdType(
      typeNode.elementType,
      checker,
      sourceFile,
      className,
      registry,
    );
  }

  // Function type: () => void -> Callable
  if (ts.isFunctionTypeNode(typeNode)) {
    return 'Callable';
  }

  // Union types: GDScript has no union syntax. `T | null` (or `null | T`)
  // is `nullableGdType`. Anything more complex — multiple non-null members,
  // intersections — has no GD equivalent and is omitted.
  if (ts.isUnionTypeNode(typeNode)) {
    const nullable = typeNode.types.some(
      (t) =>
        isNullLiteralTypeNode(t) || t.kind === ts.SyntaxKind.UndefinedKeyword,
    );
    const base = nullable
      ? null
      : literalBaseGdType(checker.getTypeFromTypeNode(typeNode));
    if (base) return base;
    const nonNull = typeNode.types.filter((t) => !isNullLiteralTypeNode(t));
    if (nonNull.length === 1 && nonNull.length !== typeNode.types.length) {
      return nullableGdType(
        nonNull[0],
        checker,
        sourceFile,
        className,
        registry,
      );
    }
    return null;
  }
  if (ts.isIntersectionTypeNode(typeNode)) {
    return null;
  }

  // Literal types, template literals, `keyof`, `typeof`: typed as their base.
  return literalBaseGdType(checker.getTypeFromTypeNode(typeNode));
}

/**
 * The type of a variable that holds a `T` or `null`: `T` only when it is a
 * reference type — a class (Node, Resource, a user class), the only kind of
 * typed GDScript variable that accepts null. A value type (int, String,
 * Vector2, a typed Array, an enum, …) rejects null, so its annotation is
 * dropped and the untyped variable holds the null. Without a registry the two
 * can't be told apart: dropped too.
 */
export function nullableGdType(
  typeNode: ts.TypeNode | undefined,
  checker: ts.TypeChecker,
  sourceFile: ts.SourceFile,
  className?: string,
  registry?: GodotClassRegistry,
): string | null {
  if (!typeNode) return null;
  const gdType = tsTypeNodeToGdType(
    typeNode,
    checker,
    sourceFile,
    className,
    registry,
  );
  if (!gdType || !registry) return null;
  // A parameter may already spell `T | null` when its default is null.
  // Inspect T itself so a qualified inner class keeps its class symbol.
  const type = checker.getNonNullableType(
    checker.getTypeFromTypeNode(typeNode),
  );
  if (type.flags & ts.TypeFlags.EnumLike) return null;
  // A dotted name is an inner class or an enum, which only the checker tells.
  const isReference = gdType.includes('.')
    ? !!((type.symbol?.flags ?? 0) & ts.SymbolFlags.Class)
    : isReferenceType(gdType, registry);
  return isReference ? gdType : null;
}

/**
 * `Array[T]` for an element type GDScript can name, else a plain `Array`.
 * GDScript has no nested typed collections, so an array of arrays stops at
 * `Array[Array]`.
 */
function typedArrayGdType(
  element: ts.TypeNode,
  checker: ts.TypeChecker,
  sourceFile: ts.SourceFile,
  className?: string,
  registry?: GodotClassRegistry,
): string {
  const elementType = tsTypeNodeToGdType(
    element,
    checker,
    sourceFile,
    className,
    registry,
  );
  if (!elementType) return 'Array';
  return `Array[${elementType.startsWith('Array[') ? 'Array' : elementType}]`;
}

/**
 * `String` for a type made only of strings, `bool` for one made only of
 * booleans: literals (`'a'`, `true`), unions and aliases of them, template
 * literals, `keyof`. GDScript types such a value as its base type. Number
 * literals get nothing, since `1 | 2` doesn't say whether it is an int or a
 * float, and a string enum is an enum, not a String.
 */
function literalBaseGdType(type: ts.Type): 'String' | 'bool' | null {
  const parts = type.isUnion() ? type.types : [type];
  const all = (flag: ts.TypeFlags) =>
    parts.every((t) => t.flags & flag && !(t.flags & ts.TypeFlags.EnumLike));
  if (all(ts.TypeFlags.StringLike)) return 'String';
  if (all(ts.TypeFlags.BooleanLike)) return 'bool';
  return null;
}

/** True for the `null` keyword wrapped in a `LiteralTypeNode`. */
function isNullLiteralTypeNode(node: ts.TypeNode): boolean {
  return (
    ts.isLiteralTypeNode(node) &&
    node.literal.kind === ts.SyntaxKind.NullKeyword
  );
}
