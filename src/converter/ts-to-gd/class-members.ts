/**
 * Class member visitors for TS→GD conversion.
 * Handles signals, enums, properties, accessor pairs, gd.getset(),
 * inner classes, constructors, methods, and decorators.
 */
import ts from 'typescript';
import { nullableGdType, tsTypeNodeToGdType } from '../common/index.ts';
import type { TransformerDelegate } from './transformer-types.ts';
import { visitGdGetsetProperty } from './gd-getset.ts';
import { GENERATOR_ERROR } from './lambda.ts';

// ── Signals ──────────────────────────────────────────────────

export function isSignalProperty(
  node: ts.PropertyDeclaration,
  t: TransformerDelegate,
): boolean {
  if (!node.initializer) return false;
  return t.isGdHelperCall(node.initializer, 'signal');
}

export function visitSignalDeclaration(
  node: ts.PropertyDeclaration,
  t: TransformerDelegate,
): void {
  const pos = t.getLineAndCol(node);
  const name = node.name.getText(t.ctx.sourceFile);
  const params = extractSignalParams(node, t);
  if (params.length > 0) {
    // GD permits untyped signal params (`signal foo(arg)`) — omit the `:
    // Variant` annotation when the TS type doesn't map to anything useful.
    const paramStr = params
      .map((p) => (p.type ? `${p.name}: ${p.type}` : p.name))
      .join(', ');
    t.emitter.writeLine(`signal ${name}(${paramStr})`, pos.line, pos.col);
  } else {
    t.emitter.writeLine(`signal ${name}`, pos.line, pos.col);
  }
}

function extractSignalParams(
  node: ts.PropertyDeclaration,
  t: TransformerDelegate,
): { name: string; type?: string }[] {
  if (!node.initializer || !ts.isCallExpression(node.initializer)) return [];
  const call = node.initializer;
  if (!call.typeArguments || call.typeArguments.length === 0) return [];
  const typeArg = call.typeArguments[0]!;
  if (!ts.isTupleTypeNode(typeArg)) return [];

  const params: { name: string; type?: string }[] = [];
  for (let i = 0; i < typeArg.elements.length; i++) {
    const element = typeArg.elements[i]!;
    let paramName: string;
    let typeNode: ts.TypeNode;
    if (ts.isNamedTupleMember(element)) {
      paramName = element.name.text;
      typeNode = element.type;
    } else {
      paramName = `arg${i + 1}`;
      typeNode = element;
    }
    const gdType = tsTypeNodeToGdType(
      typeNode,
      t.ctx.checker,
      t.ctx.sourceFile,
      t.currentClassName,
      t.ctx.registry,
    );
    params.push(
      gdType ? { name: paramName, type: gdType } : { name: paramName },
    );
  }
  return params;
}

// ── Enums ────────────────────────────────────────────────────

export function isEnumProperty(
  node: ts.PropertyDeclaration,
  t: TransformerDelegate,
): boolean {
  if (!node.initializer) return false;
  return t.isGdHelperCall(node.initializer, 'enum');
}

export function visitEnumDeclaration(
  node: ts.PropertyDeclaration,
  t: TransformerDelegate,
): void {
  // The legacy `static X = gd.enum(...)` form is no longer supported.
  // Use a native TS `enum X { ... }` declaration at file scope —
  // it lifts into the script class as a GDScript `enum` via the
  // file-scope-decl pipeline (Phase 1).
  const name = node.name.getText(t.ctx.sourceFile);
  t.addDiagnostic(
    node,
    'error',
    `'static ${name} = gd.enum(...)' is no longer supported. ` +
      `Use a native TS \`enum ${toPascalCase(name)} { ... }\` at file scope ` +
      `(outside the script class) — it lifts into the GDScript class as an enum.`,
  );
}

// ── Properties ───────────────────────────────────────────────

export function visitPropertyDeclaration(
  node: ts.PropertyDeclaration,
  t: TransformerDelegate,
): void {
  const pos = t.getLineAndCol(node);
  const name = node.name.getText(t.ctx.sourceFile);

  // Inner class via the legacy `static X = class { ... }` form is no
  // longer supported. Use a file-scope `class X { ... }` declaration
  // instead — it lifts into the script class as an inner class via
  // the file-scope-decl pipeline (Phase 1).
  if (node.initializer && ts.isClassExpression(node.initializer)) {
    t.addDiagnostic(
      node,
      'error',
      `Inline 'static ${name} = class { ... }' is no longer supported. ` +
        `Move the class to file scope: \`class ${name} { ... }\` outside the script class.`,
    );
    return;
  }

  // gd.getset
  if (node.initializer && t.isGdHelperCall(node.initializer, 'getset')) {
    visitGdGetsetProperty(name, node, node.initializer as ts.CallExpression, t);
    return;
  }

  const decorators = getDecorators(node, t);
  for (const dec of decorators) {
    t.emitter.writeLine(dec, pos.line, pos.col);
  }

  const isStatic = node.modifiers?.some(
    (m) => m.kind === ts.SyntaxKind.StaticKeyword,
  );
  // `readonly` is a TS-only contract — the compiler enforces no
  // reassignment, but on the GD side it emits a plain `var` (or
  // `static var` when paired with `static`). Class-level constants
  // are declared via a paired `namespace ClassName { export const X = ... }`
  // block instead — that lifts into `const X = ...` inside the GD class.

  // `x?: T` starts unset, which GDScript can only say with `null`: it follows
  // `x: T | null`, so a value type goes out untyped. Typing it instead started
  // it at the zero value, which then travelled with every copy where
  // TypeScript had `undefined`.
  const typeArgs = [
    node.type,
    t.ctx.checker,
    t.ctx.sourceFile,
    t.currentClassName,
    t.ctx.registry,
  ] as const;
  let gdType = tsTypeNodeToGdType(...typeArgs);
  if (node.questionToken && gdType && gdType !== 'Variant') {
    gdType = nullableGdType(...typeArgs);
  }

  const staticPrefix = isStatic ? 'static ' : '';
  let decl = `${staticPrefix}var ${name}`;
  if (gdType) decl += `: ${gdType}`;
  else if (needsVariantForExport(decorators, node)) decl += `: Variant`;

  if (
    node.initializer &&
    !t.isGdHelperCall(node.initializer, 'signal') &&
    !t.isGdHelperCall(node.initializer, 'enum')
  ) {
    decl += ` = ${t.emitExpression(node.initializer)}`;
  }

  t.emitter.writeLine(decl, pos.line, pos.col);
}

// ── Accessor Pair (get/set) ──────────────────────────────────

export function visitAccessorPair(
  name: string,
  getNode: ts.GetAccessorDeclaration | undefined,
  setNode: ts.SetAccessorDeclaration | undefined,
  t: TransformerDelegate,
): void {
  const pos = t.getLineAndCol(getNode ?? setNode!);

  let gdType: string | null = null;
  if (getNode?.type) {
    gdType = tsTypeNodeToGdType(
      getNode.type,
      t.ctx.checker,
      t.ctx.sourceFile,
      t.currentClassName,
      t.ctx.registry,
    );
  } else if (
    setNode &&
    setNode.parameters.length > 0 &&
    setNode.parameters[0]!.type
  ) {
    gdType = tsTypeNodeToGdType(
      setNode.parameters[0]!.type,
      t.ctx.checker,
      t.ctx.sourceFile,
      t.currentClassName,
      t.ctx.registry,
    );
  }

  const typeSuffix = gdType ? `: ${gdType}` : '';
  t.emitter.writeLine(`var ${name}${typeSuffix}:`, pos.line, pos.col);
  t.emitter.indent();

  const savedAccessorName = t.currentAccessorName;
  t.setCurrentAccessorName(name);

  if (getNode?.body) {
    const getPos = t.getLineAndCol(getNode);
    t.emitter.writeLine('get:', getPos.line, getPos.col);
    t.emitter.indent();
    t.visitBlock(getNode.body);
    t.emitter.dedent();
  } else {
    t.emitter.writeLine('get:', pos.line, pos.col);
    t.emitter.indent();
    t.emitter.writeLine(`return ${name}`, pos.line, pos.col);
    t.emitter.dedent();
  }

  if (setNode?.body) {
    const setPos = t.getLineAndCol(setNode);
    const paramName =
      setNode.parameters[0] && ts.isIdentifier(setNode.parameters[0].name)
        ? setNode.parameters[0].name.text
        : 'value';
    t.emitter.writeLine(`set(${paramName}):`, setPos.line, setPos.col);
    t.emitter.indent();
    t.visitBlock(setNode.body);
    t.emitter.dedent();
  } else {
    t.emitter.writeLine('set(value):', pos.line, pos.col);
    t.emitter.indent();
    t.emitter.writeLine(`${name} = value`, pos.line, pos.col);
    t.emitter.dedent();
  }

  t.setCurrentAccessorName(savedAccessorName);
  t.emitter.dedent();
}

// ── Constructor → _init ──────────────────────────────────────

/**
 * Reject a TypeScript parameter property (`constructor(public x: int)`).
 *
 * GDScript has no such construct, and the dialect does not desugar TS
 * syntax GDScript lacks — destructuring is rejected the same way, even
 * though it too spells out mechanically. Converting it silently would
 * also be wrong: the parameter used to go out as a plain `_init`
 * argument, with no field and no assignment, and every later
 * `self.<name>` then failed in Godot far from the cause.
 */
function reportParameterProperty(
  param: ts.ParameterDeclaration,
  t: TransformerDelegate,
): void {
  const name = param.name.getText(t.ctx.sourceFile);
  t.addDiagnostic(
    param,
    'error',
    `GDScript has no parameter properties — declare \`${name}\` as a ` +
      `class field and assign it in the constructor (\`this.${name} = ` +
      `${name};\`).`,
  );
}

export function visitConstructor(
  node: ts.ConstructorDeclaration,
  t: TransformerDelegate,
): void {
  const pos = t.getLineAndCol(node);
  const params = t.emitParameters(node.parameters);
  t.emitter.writeLine(`func _init(${params}):`, pos.line, pos.col);
  t.emitter.indent();
  // Reported after `indent()` so each marker lands inside the body, next
  // to the statements the user has to add. The parameter itself stays in
  // the signature — only its property half has no GDScript form.
  for (const param of node.parameters) {
    if (ts.isParameterPropertyDeclaration(param, node)) {
      reportParameterProperty(param, t);
    }
  }
  if (node.body) {
    t.visitBlock(node.body);
  } else {
    t.emitter.writeLine('pass', pos.line, pos.col);
  }
  t.emitter.dedent();
}

// ── Methods ──────────────────────────────────────────────────

export function visitMethodDeclaration(
  node: ts.MethodDeclaration,
  t: TransformerDelegate,
): void {
  const pos = t.getLineAndCol(node);
  const name = node.name.getText(t.ctx.sourceFile);
  const params = t.emitParameters(node.parameters);

  const returnType = tsTypeNodeToGdType(
    node.type,
    t.ctx.checker,
    t.ctx.sourceFile,
    t.currentClassName,
    t.ctx.registry,
  );
  const returnAnnotation = returnType ? ` -> ${returnType}` : '';

  const decorators = getDecorators(node, t);
  for (const dec of decorators) t.emitter.writeLine(dec, pos.line, pos.col);

  const isAbstract = node.modifiers?.some(
    (m) => m.kind === ts.SyntaxKind.AbstractKeyword,
  );
  if (isAbstract) t.emitter.writeLine('@abstract', pos.line, pos.col);

  const isStatic = node.modifiers?.some(
    (m) => m.kind === ts.SyntaxKind.StaticKeyword,
  );
  const staticPrefix = isStatic ? 'static ' : '';

  // An `@abstract` function is the signature ALONE — Godot rejects a
  // body after it ("An abstract function cannot have a body") and also
  // rejects a bare trailing colon ("Expected indented block after
  // function declaration"). TS guarantees `abstract` members have no
  // body, so there is nothing to drop.
  if (isAbstract) {
    t.emitter.writeLine(
      `${staticPrefix}func ${name}(${params})${returnAnnotation}`,
      pos.line,
      pos.col,
    );
    return;
  }

  t.emitter.writeLine(
    `${staticPrefix}func ${name}(${params})${returnAnnotation}:`,
    pos.line,
    pos.col,
  );
  t.emitter.indent();
  if (node.asteriskToken) {
    t.addDiagnostic(node.asteriskToken, 'error', GENERATOR_ERROR);
  }
  if (node.body) {
    t.visitBlock(node.body);
  } else {
    t.emitter.writeLine('pass', pos.line, pos.col);
  }
  t.emitter.dedent();
}

// ── Decorators ───────────────────────────────────────────────

/**
 * True when an omitted type would leave a `var` that Godot refuses to
 * parse rather than one it simply leaves untyped.
 *
 * Exactly one annotation needs the type spelled out: bare `@export`.
 * With no type and no initializer Godot answers `Cannot use simple
 * "@export" annotation with variable without type or initializer,
 * since type can't be inferred`. Everything else is fine untyped —
 * verified against Godot for `@export_range`, `@export_enum`,
 * `@export_file`, `@export_node_path`, `@export_storage` and
 * `@onready`, each of which carries its own type or needs no type at
 * all.
 *
 * `Variant` is what an untyped GDScript variable already is (Godot's
 * own error text for `@export_multiline var x` names the type as
 * "Variant"), so filling it in changes nothing about the program and
 * is not the kind of guess {@link ../../AGENTS.md} rule 10 warns
 * against — it is the only spelling that keeps the file loadable.
 */
function needsVariantForExport(
  decorators: readonly string[],
  node: ts.PropertyDeclaration,
): boolean {
  return !node.initializer && decorators.includes('@export');
}

export function getDecorators(
  node: ts.HasDecorators,
  t: TransformerDelegate,
): string[] {
  const result: string[] = [];
  const decorators = ts.getDecorators(node);
  if (!decorators) return result;

  // Decorators are bare global function names — e.g. `@onready`, `@tool`,
  // `@export_range(0, 100)`, `@icon("res://x.svg")`. They're declared in
  // `typings/classes/_globals.d.ts` as global decorator functions and
  // emitted verbatim as GDScript annotations. The lone TS-specific quirk
  // is `@exports` (plural) — `export` is a TS reserved word so the
  // plural alias is rewritten to GDScript `@export`.
  for (const dec of decorators) {
    if (
      ts.isCallExpression(dec.expression) &&
      ts.isIdentifier(dec.expression.expression)
    ) {
      let name = dec.expression.expression.text;
      if (name === 'exports') name = 'export';
      const args = dec.expression.arguments
        .map((a) => t.emitExpression(a))
        .join(', ');
      result.push(args ? `@${name}(${args})` : `@${name}`);
    } else if (ts.isIdentifier(dec.expression)) {
      let name = dec.expression.text;
      if (name === 'exports') name = 'export';
      result.push(`@${name}`);
    }
  }
  return result;
}

// ── Helpers ──────────────────────────────────────────────────

export function toPascalCase(str: string): string {
  return str
    .replace(/^[A-Z]+/, (m) => m.charAt(0) + m.slice(1).toLowerCase())
    .replace(/_([a-zA-Z])/g, (_, c: string) => c.toUpperCase())
    .replace(/^[a-z]/, (c) => c.toUpperCase());
}
