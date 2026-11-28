/**
 * Keeps Dictionary methods off Godot objects without taking their names away.
 *
 * GDScript's Dictionary is emitted as the global TS `Object` interface, so
 * `{ a: 1 }.keys()` works — and every other type sees those methods too.
 * Each of them therefore takes `this: T & _NotGodotObject`, and `GodotObject`
 * carries a `[__godot_object]: true` brand that `_NotGodotObject` forbids:
 *
 *   - calling `node.values()` is a type error (the brand doesn't fit);
 *   - a subclass may declare `values` as a method, field or accessor of any
 *     type: its own member shadows the `Object` one, nothing to override;
 *   - a generic receiver (`<T extends object>(o: T) => o.keys()`) still works,
 *     its constraint has no brand. The intersection with `T` also skips
 *     TypeScript's weak-type check, which would reject `{ a: 1 }` against an
 *     interface of optional members alone.
 *
 * The rewrite works on the TypeScript AST of the generated declaration, so an
 * override's formatting (a signature prettier wrapped over several lines,
 * function-typed constraints, optional methods) does not matter. Whatever it
 * cannot guard makes it throw instead of reaching every Godot object: a
 * property (it cannot take a `this` parameter), a `this` that is not one of
 * the method's own type parameters, a defaulted type parameter list with no
 * `this` (the added parameter could only go after the defaults).
 */

import ts from 'typescript';

const BRAND = '__godot_object';
const GUARD = '_NotGodotObject';

/** The brand member emitted into `declare class GodotObject`. */
export function godotObjectBrandMember(): string {
  return `  readonly [${BRAND}]: true;`;
}

/** The brand symbol and the guard interface, emitted beside `interface Object`. */
export function notGodotObjectDeclarations(): string {
  return [
    `declare const ${BRAND}: unique symbol;`,
    '/** GodotObject is not a Dictionary: Dictionary methods take a `this` that rejects Godot objects. */',
    `interface ${GUARD} {`,
    `  readonly [${BRAND}]?: never;`,
    '}',
  ].join('\n');
}

interface Insertion {
  pos: number;
  text: string;
}

/**
 * Adds the `this` guard to every method of the generated `interface Object`
 * (the Dictionary declaration with its overrides applied).
 */
export function guardDictionaryMethods(declaration: string): string {
  const sf = ts.createSourceFile(
    'Dictionary.d.ts',
    declaration,
    ts.ScriptTarget.Latest,
    true,
  );
  const iface = sf.statements.find(
    (s): s is ts.InterfaceDeclaration =>
      ts.isInterfaceDeclaration(s) && s.name.text === 'Object',
  );
  if (!iface) {
    throw new Error('Dictionary typings: `interface Object` not found');
  }
  const insertions: Insertion[] = [];
  for (const member of iface.members) {
    if (ts.isMethodSignature(member)) {
      insertions.push(...guardMethod(sf, member));
    } else if (!isTypingMachinery(member)) {
      throw new Error(
        `Dictionary typings: "${member.getText(sf)}" is not a method. Only ` +
          'methods can take the `this` guard that keeps Dictionary members off Godot objects.',
      );
    }
  }
  let out = declaration;
  for (const { pos, text } of insertions.sort((a, b) => b.pos - a.pos)) {
    out = out.slice(0, pos) + text + out.slice(pos);
  }
  return out;
}

/**
 * Symbol-keyed members (`[__ops_eq]`, `[__variant_converts]`): typing
 * machinery no script can name, so nothing for a subclass to shadow. The
 * typings' symbols are all `__`-prefixed; any other computed key (a string,
 * an index signature) is a real member and must not slip through.
 */
function isTypingMachinery(member: ts.TypeElement): boolean {
  return (
    ts.isPropertySignature(member) &&
    ts.isComputedPropertyName(member.name) &&
    ts.isIdentifier(member.name.expression) &&
    member.name.expression.text.startsWith('__')
  );
}

function guardMethod(sf: ts.SourceFile, m: ts.MethodSignature): Insertion[] {
  const fail = (why: string): never => {
    throw new Error(`Dictionary typings: "${m.getText(sf)}" ${why}`);
  };
  const typeParams = m.typeParameters ?? [];
  const typeParamNames = new Set(typeParams.map((p) => p.name.text));
  const first = m.parameters[0];

  if (first && ts.isIdentifier(first.name) && first.name.text === 'this') {
    const t = first.type;
    if (
      !t ||
      !ts.isTypeReferenceNode(t) ||
      t.typeArguments ||
      !ts.isIdentifier(t.typeName) ||
      !typeParamNames.has(t.typeName.text)
    ) {
      fail('has a `this` that is not one of its own type parameters.');
    }
    return [{ pos: t!.end, text: ` & ${GUARD}` }];
  }

  if (typeParams.some((p) => p.default)) {
    fail('has defaulted type parameters and no `this`; give it `this: T`.');
  }
  let self = 'T';
  for (let i = 1; typeParamNames.has(self); i++) self = `T${i}`;
  const lastTypeParam = typeParams[typeParams.length - 1];
  const typeParamInsert: Insertion = lastTypeParam
    ? { pos: lastTypeParam.end, text: `, ${self}` }
    : { pos: (m.questionToken ?? m.name).end, text: `<${self}>` };
  const thisParam = `this: ${self} & ${GUARD}`;
  if (!first) {
    return [typeParamInsert, { pos: m.parameters.pos, text: thisParam }];
  }
  // `this` goes right after `(`, so a comment before the first parameter stays
  // with that parameter. A wrapped list (first parameter on a later line) gets
  // `this` on a line of its own, indented like the first parameter's line and
  // with the file's own line break; an inline list gets it inline.
  const start = first.getStart(sf);
  const lead = sf.text.slice(m.parameters.pos, start);
  if (!lead.includes('\n')) {
    return [typeParamInsert, { pos: m.parameters.pos, text: `${thisParam}, ` }];
  }
  const eol = lead.includes('\r\n') ? '\r\n' : '\n';
  const { line } = sf.getLineAndCharacterOfPosition(start);
  const lineStart = sf.getPositionOfLineAndCharacter(line, 0);
  const indent = /^[ \t]*/.exec(sf.text.slice(lineStart, start))![0];
  return [
    typeParamInsert,
    { pos: m.parameters.pos, text: `${eol}${indent}${thisParam},` },
  ];
}
