import ts from 'typescript';

/** Augment the completed engine declaration so overrides are reflected too. */
export function addStaticPropsToClass(declaration: string): string {
  const source = ts.createSourceFile(
    'class.d.ts',
    declaration,
    ts.ScriptTarget.Latest,
  );
  const cls = source.statements.find(ts.isClassDeclaration);
  if (
    !cls?.name ||
    !cls.members.some(
      (member) =>
        ts.canHaveModifiers(member) &&
        ts.getModifiers(member)?.some(
          (modifier) => modifier.kind === ts.SyntaxKind.StaticKeyword,
        ),
    )
  ) {
    return declaration;
  }

  const name = cls.name.text;
  // The merged interface repeats names only. TypeScript retains the class's
  // constraints and defaults, including those supplied by an override.
  const names = cls.typeParameters?.map((parameter) => parameter.name.text);
  const typeParameters = names?.length ? `<${names.join(', ')}>` : '';
  return `${declaration}\n\ndeclare interface ${name}${typeParameters} extends _GDGetClassStaticProps<typeof ${name}> {}`;
}
