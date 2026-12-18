import ts from 'typescript';
import { dirname, isAbsolute, relative } from 'path';
import {
  godotEnumIdentifier,
  NATIVE_ENUM_NAMESPACE,
} from '../../../typings/class-enums.ts';
import { sanitizeClassName } from '../../../typings/type-mapping.ts';
import { isNativeEnumNamespace } from '../../common/native-enum-types.ts';

/**
 * The checker may print the original enum instead of its public type alias.
 * Rewrite qualified names in the type syntax, leaving literal types intact.
 */
export function publicEnumTypeText(
  text: string,
  checker: ts.TypeChecker,
  enclosing: ts.Node,
): string {
  if (!text.includes(NATIVE_ENUM_NAMESPACE)) return text;
  const namespace = checker.resolveName(
    NATIVE_ENUM_NAMESPACE,
    enclosing,
    ts.SymbolFlags.Namespace,
    false,
  );
  if (!namespace?.getDeclarations()?.some(isNativeEnumNamespace)) return text;

  const prefix = 'type T = ';
  const source = ts.createSourceFile(
    'type.ts',
    prefix + text,
    ts.ScriptTarget.Latest,
    true,
  );
  const edits: Array<{ start: number; end: number; replacement: string }> = [];
  function visit(node: ts.Node): void {
    if (ts.isQualifiedName(node) && ts.isQualifiedName(node.left)) {
      const owner = node.left;
      if (
        ts.isIdentifier(owner.left) &&
        owner.left.text === NATIVE_ENUM_NAMESPACE
      ) {
        const className = sanitizeClassName(
          godotEnumIdentifier(owner.right.text),
        );
        const group = node.right.text;
        const member =
          ts.isQualifiedName(node.parent) && node.parent.left === node
            ? node.parent
            : null;
        const reference = member ?? node;
        const query = ts.isTypeQueryNode(reference.parent)
          ? reference.parent
          : null;
        let replacement = `${className}.${group}`;
        if (member || query) {
          // Indexed access also works for a single const enum member type.
          replacement = `(typeof ${className})[${JSON.stringify(godotEnumIdentifier(group))}]`;
          if (member) replacement += `[${JSON.stringify(member.right.text)}]`;
        }
        edits.push({
          start: (query ?? reference).getStart(source) - prefix.length,
          end: (query ?? reference).end - prefix.length,
          replacement,
        });
        return;
      }
    }
    ts.forEachChild(node, visit);
  }
  visit(source);
  for (const { start, end, replacement } of edits.reverse()) {
    text = text.slice(0, start) + replacement + text.slice(end);
  }
  return text;
}

/**
 * Render a type as text to be written into the source file that holds
 * `enclosing`.
 *
 * `checker.typeToString` names a type that has no name in scope through
 * the module that exports it, and — having no module-resolution context —
 * writes that module as an ABSOLUTE path: `import("C:/…/helper")`. Written
 * back into a source file that is wrong twice over: it ties the file to
 * one machine, and in addon code it points into a temp tree that is
 * deleted before anyone reads the result. Declaration emit then reuses the
 * written specifier for every other reference to the same module, so one
 * such annotation spoils the whole declaration.
 *
 * Absolute specifiers are rewritten relative to the file the text goes
 * into. Across Windows drives no relative path exists, so those stay.
 */
export function typeTextForSource(
  checker: ts.TypeChecker,
  type: ts.Type,
  enclosing: ts.Node,
  flags: ts.TypeFormatFlags,
): string {
  const text = publicEnumTypeText(
    checker.typeToString(type, enclosing, flags),
    checker,
    enclosing,
  );
  const fromDir = dirname(enclosing.getSourceFile().fileName);
  return text.replace(/import\("([^"]+)"\)/g, (whole, spec: string) => {
    if (!isAbsolute(spec)) return whole;
    const rel = relative(fromDir, spec).replace(/\\/g, '/');
    if (isAbsolute(rel)) return whole;
    return `import("${rel.startsWith('.') ? rel : './' + rel}")`;
  });
}
