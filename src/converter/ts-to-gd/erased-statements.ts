import ts from 'typescript';
import { hasDeclareModifier } from '../common/gd-names.ts';
import type { TransformerDelegate } from './transformer-types.ts';

/**
 * File-scope statements that put nothing into the `.gd`: imports (handled
 * up front by `processImports`), re-exports, types, and `declare …`, which
 * TypeScript itself emits nothing for.
 */
export function isErasedFileStatement(stmt: ts.Statement): boolean {
  return (
    ts.isImportDeclaration(stmt) ||
    ts.isExportDeclaration(stmt) ||
    ts.isExportAssignment(stmt) ||
    ts.isTypeAliasDeclaration(stmt) ||
    ts.isInterfaceDeclaration(stmt) ||
    ts.isEmptyStatement(stmt) ||
    hasDeclareModifier(stmt)
  );
}

/**
 * A file without an `export class` has no script for its code to go
 * into. One holding only erased statements (a types module) is fine;
 * anything else would be dropped from the `.gd` without a trace.
 */
export function reportCodeWithoutScriptClass(
  sf: ts.SourceFile,
  t: TransformerDelegate,
): void {
  for (const stmt of sf.statements) {
    if (isErasedFileStatement(stmt)) continue;
    t.addDiagnostic(
      stmt,
      'error',
      'This file has no `export class`, so it has no GDScript script and this statement would be dropped. ' +
        'Add the script class (`export class Name extends Node`), or keep only types and `declare` here.',
    );
  }
}
