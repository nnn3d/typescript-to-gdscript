/**
 * Scans the converted `.ts` files for script classes: name, anonymity, file-
 * scope enums and inner classes, type parameters, namespace types. Split out
 * of `scene-utils.ts` for the 500-line cap.
 */

import ts from 'typescript';
import { namespaceTypeNames } from './namespace-types.ts';
import type { GodotClassRegistry } from './godot-registry.ts';
import type {
  EnumInfo,
  EnumMemberInfo,
  InnerClassInfo,
  ScriptInfo,
} from './scene-utils.ts';
import {
  ANONYMOUS_ADDON_CLASS_NAME,
  isAnonymousClassName,
} from '../converter/common/index.ts';
import { hasDeclareModifier } from '../converter/common/gd-names.ts';

/**
 * Check if a class declaration extends Node (directly or transitively).
 * Walks the heritage chain through both TS types and the Godot class registry.
 */
/** Get the `extends` class name from a class declaration's heritage clause. */
function getExtendsName(decl: ts.ClassDeclaration): string | undefined {
  const clause = decl.heritageClauses?.find(
    (c) => c.token === ts.SyntaxKind.ExtendsKeyword,
  );
  if (!clause || clause.types.length === 0) return undefined;
  const expr = clause.types[0]!.expression;
  if (ts.isIdentifier(expr)) return expr.text;
  return expr.getText();
}

/** Find a class declaration by name in any source file of the program. */
function findClassInProgram(program: ts.Program, name: string): ts.ClassDeclaration | undefined {
  for (const sf of program.getSourceFiles()) {
    if (sf.isDeclarationFile) continue;
    for (const stmt of sf.statements) {
      if (ts.isClassDeclaration(stmt) && stmt.name?.text === name) return stmt;
    }
  }
  return undefined;
}

function classExtendsNode(
  classDecl: ts.ClassDeclaration,
  checker: ts.TypeChecker,
  program: ts.Program,
  registry?: GodotClassRegistry,
): boolean {
  const visited = new Set<string>();

  // Strategy 1: Walk the TS type checker's base type chain
  let current: ts.Type | undefined = checker.getTypeAtLocation(classDecl);
  while (current) {
    const name = current.getSymbol()?.getName();
    if (!name || visited.has(name)) break;
    visited.add(name);
    if (name === 'Node') return true;

    // If this class is known to the Godot registry, walk the registry chain
    if (registry?.hasClass(name)) {
      return registryExtendsNode(name, registry);
    }

    const baseTypes = (current as ts.InterfaceType).getBaseTypes?.();
    if (!baseTypes || baseTypes.length === 0) break;
    current = baseTypes[0];
  }

  // Strategy 2: If type checker couldn't resolve (no tsconfig / no Godot typings),
  // walk heritage clauses syntactically and search all source files for the base class.
  {
    let baseName = getExtendsName(classDecl);
    const syntacticVisited = new Set<string>();
    while (baseName) {
      if (syntacticVisited.has(baseName)) break;
      syntacticVisited.add(baseName);
      if (baseName === 'Node') return true;
      if (registry?.hasClass(baseName)) return registryExtendsNode(baseName, registry);

      // Search all source files for a class with this name
      const baseDecl = findClassInProgram(program, baseName);
      if (!baseDecl) break;
      baseName = getExtendsName(baseDecl);
    }
  }

  return false;
}

/** Walk the Godot registry inheritance chain to check if a class extends Node. */
function registryExtendsNode(name: string, registry: GodotClassRegistry): boolean {
  let gdClass: string | null = name;
  while (gdClass) {
    if (gdClass === 'Node') return true;
    const info = registry.getClass(gdClass);
    gdClass = info?.inherits ?? null;
  }
  return false;
}

export function scanTsFilesForClasses(
  program: ts.Program,
  files: string[],
  /** The res:// path of the `.gd` script a scanned `.ts` file stands for. */
  scriptResPathOf: (tsPath: string) => string,
  scriptClassMap: Map<string, ScriptInfo>,
  registry?: GodotClassRegistry,
  /**
   * When `true`, the addon-specific anonymity rule applies: only the
   * sentinel `_$CLASS$_` counts as anonymous. Other `_`-prefixed names
   * (e.g. `class_name _Foo` in a third-party addon) are treated as
   * NAMED classes and emitted into `declare global`. Outside addon
   * mode the legacy rule still applies — any `_`-prefixed name is
   * anonymous (filename-derived).
   */
  isAddon: boolean = false,
): void {
  const checker = program.getTypeChecker();

  for (const filePath of files) {
    const sourceFile = program.getSourceFile(filePath);
    if (!sourceFile) continue;

    // Walk file-scope statements ONCE per file to collect enums and
    // non-exported classes (the new file-scope forms that lift into
    // the script class). The legacy `static X = gd.enum(...)` /
    // `static X = class {}` forms are converter errors and not
    // detected here.
    const fileScopeEnums: EnumInfo[] = [];
    const fileScopeInnerClasses: InnerClassInfo[] = [];
    // `declare …` emits no GDScript, so it is no part of the script.
    const statements = sourceFile.statements.filter(
      (s) => !hasDeclareModifier(s),
    );
    for (const stmt of statements) {
      if (ts.isEnumDeclaration(stmt)) {
        const members: EnumMemberInfo[] = [];
        let autoValue = 0;
        for (const m of stmt.members) {
          if (!m.name || !ts.isIdentifier(m.name)) continue;
          if (m.initializer && ts.isNumericLiteral(m.initializer)) {
            const val = parseInt(m.initializer.text, 10);
            members.push({ name: m.name.text, value: val });
            autoValue = val + 1;
          } else {
            members.push({ name: m.name.text, value: autoValue++ });
          }
        }
        if (members.length > 0) {
          fileScopeEnums.push({ name: stmt.name.text, members });
        }
        continue;
      }
      if (ts.isClassDeclaration(stmt) && stmt.name) {
        const isExported = stmt.modifiers?.some(
          (m) => m.kind === ts.SyntaxKind.ExportKeyword,
        );
        if (isExported) continue; // script class \u2014 collected separately
        let extendsName: string | undefined;
        if (stmt.heritageClauses) {
          for (const clause of stmt.heritageClauses) {
            if (clause.token === ts.SyntaxKind.ExtendsKeyword && clause.types.length > 0) {
              extendsName = clause.types[0]!.expression.getText(sourceFile);
            }
          }
        }
        fileScopeInnerClasses.push({ name: stmt.name.text, extendsName });
      }
    }

    for (const statement of statements) {
      if (!ts.isClassDeclaration(statement) || !statement.name) continue;
      const className = statement.name.text;

      // Attach the file-scope collections to every class entry. Files
      // with multiple `class` declarations share the same file-scope
      // lifts (only the script class actually owns them, but the
      // typings generator uses these to emit `namespace ClassName {
      // type EnumName = ...; type InnerClassName = ... }`).
      const enums = fileScopeEnums;
      const innerClasses = fileScopeInnerClasses;

      const scriptResPath = scriptResPathOf(filePath);

      scriptClassMap.set(scriptResPath, {
        className,
        // Anonymity rule:
        //   - Non-addon: `_`-prefix marks anonymous (filename-derived
        //     `_FilenameInUpperCamel`). The legacy `__CLASS__`
        //     sentinel is gone.
        //   - Addon: only the literal `_$CLASS$_` sentinel is
        //     anonymous. Real `class_name _Foo` survives verbatim and
        //     is emitted as a global named class — addon class names
        //     are external and consumers reference them by their real
        //     name, so the `G_` escape is bypassed in addon mode.
        isAnonymous: isAddon
          ? className === ANONYMOUS_ADDON_CLASS_NAME
          : isAnonymousClassName(className),
        tsAbsPath: filePath,
        enums,
        innerClasses,
        extendsNode: classExtendsNode(statement, checker, program, registry),
        typeParameters: (statement.typeParameters ?? []).map((p) => ({
          name: p.name.text,
          hasDefault: p.default !== undefined,
        })),
        namespaceTypes: namespaceTypeNames(sourceFile, className),
      });
    }
  }
}
