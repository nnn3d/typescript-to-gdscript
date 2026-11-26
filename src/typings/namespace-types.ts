import ts from 'typescript';

/**
 * Names that mean a type in the exported namespace `className` of a file —
 * the enums, inner classes and types merged with the script class. A `const`
 * is a value alone, which the class's static side already carries.
 */
export function namespaceTypeNames(
  sourceFile: ts.SourceFile,
  className: string,
): string[] {
  const names = new Set<string>();
  for (const stmt of sourceFile.statements) {
    if (
      !ts.isModuleDeclaration(stmt) ||
      stmt.name.text !== className ||
      !isExported(stmt) ||
      !stmt.body ||
      !ts.isModuleBlock(stmt.body)
    ) {
      continue;
    }
    for (const member of stmt.body.statements) {
      if (
        (ts.isEnumDeclaration(member) ||
          ts.isClassDeclaration(member) ||
          ts.isInterfaceDeclaration(member) ||
          ts.isTypeAliasDeclaration(member) ||
          ts.isModuleDeclaration(member)) &&
        member.name &&
        isExported(member)
      ) {
        names.add(member.name.text);
      }
    }
  }
  return [...names];
}

function isExported(node: ts.Declaration): boolean {
  return (ts.getCombinedModifierFlags(node) & ts.ModifierFlags.Export) !== 0;
}
