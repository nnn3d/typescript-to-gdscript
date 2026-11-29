/**
 * GDScript variables with `get` / `set` → TS accessors or `gd.getset`.
 * Split out of `members.ts` for the 500-line cap.
 */

import { SyntaxType, type SyntaxNode } from '../../parser/gdscript/types.ts';
import type { GdToTsContext } from './context.ts';
import {
  escapeSelfClassType,
  extractGdTypeName,
  gdTypeToTs,
} from './type-inference.ts';
import { emitExpr } from './expressions.ts';
import { emitBody } from './statements.ts';
import { emitReturnType, widenInType } from './functions.ts';

/**
 * Try to emit a `typeof <expr>` type annotation for a value expression.
 * Returns null if the expression isn't typeof-able (literal, call, operator,
 * etc.) — `typeof` in type position only accepts identifiers and property
 * access chains that refer to values.
 */
function tryEmitTypeofValue(
  valueNode: SyntaxNode,
  ctx: GdToTsContext,
): string | null {
  // Walk past any simple parenthesized wrapping
  let node: SyntaxNode | undefined = valueNode;
  while (node && node.type === SyntaxType.ParenthesizedExpression) {
    node = node.namedChildren[0];
  }
  if (!node) return null;

  // Plain identifiers and attribute/member chains
  if (node.type === SyntaxType.Identifier) {
    return `typeof ${emitExpr(node, ctx)}`;
  }
  // `A.B` is a name, `A.new()` and `a[0].b` hold a call or an index.
  if (
    node.type === SyntaxType.Attribute &&
    node.namedChildren.every((c) => c.type === SyntaxType.Identifier)
  ) {
    return `typeof ${emitExpr(node, ctx)}`;
  }
  return null;
}

/**
 * The declared return type of the function a `get = fn` names, from the class
 * body the variable sits in. Godot makes the getter's type agree with the
 * value and the setter, so it is the type of all three. Null when the function
 * is not in that body (an inherited one) or declares no type.
 */
function getterFunctionType(
  setgetNode: SyntaxNode,
  fnName: string,
  ctx: GdToTsContext,
): string | null {
  const body = setgetNode.parent?.parent;
  const fn = body?.namedChildren.find(
    (c) =>
      c.type === SyntaxType.FunctionDefinition &&
      c.childForFieldName('name')?.text === fnName,
  );
  const returnType = fn?.childForFieldName('return_type');
  if (!returnType) return null;
  return emitReturnType(returnType, ctx).replace(/^: /, '') || null;
}

/**
 * True when reading the variable gives its stored value: no getter, or an
 * inline one that only returns the field. Only then is the value's type the
 * variable's.
 */
function returnsItself(getNode: SyntaxNode | undefined, name: string): boolean {
  if (!getNode) return true;
  if (getNode.type !== SyntaxType.GetBody) return false;
  const statements = getNode.childForFieldName('body')?.namedChildren ?? [];
  if (statements.length !== 1) return false;
  const statement = statements[0]!;
  return (
    statement.type === SyntaxType.ReturnStatement &&
    statement.namedChildren.length === 1 &&
    statement.namedChildren[0]!.type === SyntaxType.Identifier &&
    statement.namedChildren[0]!.text === name
  );
}

/**
 * Emit a variable with a `setget` clause as either:
 *  - TS `get`/`set` accessors (simple case: no value, inline get/set bodies)
 *  - `name = gd.getset<T>({...})` assignment (complex case: has value, or alt
 *    `get = fn, set = fn` syntax)
 *
 * Mixing alt function-ref syntax with inline bodies is an error (the user's
 * rule).
 */
export function emitSetgetVariable(
  name: string,
  typeNode: SyntaxNode | null,
  typeAnnotation: string,
  valueNode: SyntaxNode | null,
  setgetNode: SyntaxNode,
  decorators: string,
  staticPrefix: string,
  ctx: GdToTsContext,
): string {
  const getNode = setgetNode.namedChildren.find(
    (c) => c.type === SyntaxType.GetBody || c.type === SyntaxType.Getter,
  );
  const setNode = setgetNode.namedChildren.find(
    (c) => c.type === SyntaxType.SetBody || c.type === SyntaxType.Setter,
  );

  const getIsInline = getNode?.type === SyntaxType.GetBody;
  const getIsRef = getNode?.type === SyntaxType.Getter;
  const setIsInline = setNode?.type === SyntaxType.SetBody;
  const setIsRef = setNode?.type === SyntaxType.Setter;

  const hasAnyInline = getIsInline || setIsInline;
  const hasAnyRef = getIsRef || setIsRef;
  const hasValue = !!valueNode;

  // Error: mixing inline and function-ref syntax
  if (hasAnyInline && hasAnyRef) {
    ctx.diagnostics.push({
      message:
        `Variable '${name}': cannot mix inline get/set bodies with ` +
        `function-reference syntax (\`get = fn_name, set = fn_name\`).`,
      severity: 'error',
      line: setgetNode.startPosition.row + 1,
      column: setgetNode.startPosition.column + 1,
      file: ctx.filePath,
    });
  }

  // Decide which output form to use
  const useGdGetset = hasValue || hasAnyRef;

  // Resolve the TS type for the property annotation.
  //  1. Explicit GDScript type annotation (e.g. `var b: int = ...`)
  //  2. `typeof <value>` when the value expression is typeof-able
  //     (identifier / property-access — not a literal or complex expr)
  //  3. Fall back to `unknown` (default) or `any` (with `--unsafe-use-any`)
  const fallback = ctx.unsafeUseAny ? 'any' : 'unknown';
  let tsType: string;
  if (typeNode) {
    const typeText = extractGdTypeName(typeNode) ?? 'Variant';
    tsType =
      escapeSelfClassType(
        gdTypeToTs(typeText, ctx.registry, ctx.userClasses, ctx.unsafeUseAny),
        ctx,
      ) ?? (ctx.unsafeUseAny ? 'any' : 'unknown');
  } else if (getNode?.type === SyntaxType.Getter) {
    tsType = getterFunctionType(setgetNode, getNode.text, ctx) ?? fallback;
  } else if (valueNode && returnsItself(getNode, name)) {
    tsType = tryEmitTypeofValue(valueNode, ctx) ?? fallback;
  } else {
    tsType = ctx.unsafeUseAny ? 'any' : 'unknown';
  }

  if (!useGdGetset) {
    // Simple case: emit TS get/set accessors. Getter return and setter
    // value are emitted with the SAME type — they represent the same
    // property and mismatched nullability (getter strict, setter nullish,
    // or vice versa) produces confusing semantics at call sites. For
    // reference types, both sides default to `T | null`; Phase D skips
    // setter value params to preserve this symmetry.
    const rawType = typeNode ? (extractGdTypeName(typeNode) ?? '') : '';
    const accessorType = widenInType(rawType, tsType, ctx) ?? tsType;
    return emitTsAccessors(
      name,
      accessorType,
      getNode,
      setNode,
      decorators,
      staticPrefix,
      ctx,
    );
  }

  // Complex case: emit `name = gd.getset<T>({...})` assignment
  return emitGdGetsetCall(
    name,
    tsType,
    typeAnnotation,
    valueNode,
    getNode,
    setNode,
    decorators,
    staticPrefix,
    ctx,
  );
}

/**
 * Emit a pair of TS `get`/`set` accessors for a simple inline setget.
 * If only one of get/set exists, synthesize a default for the other that
 * reads/writes `this.<name>`.
 */
function emitTsAccessors(
  name: string,
  tsType: string,
  getNode: SyntaxNode | undefined,
  setNode: SyntaxNode | undefined,
  decorators: string,
  staticPrefix: string,
  ctx: GdToTsContext,
): string {
  const indent = '  ';
  const bodyIndent = '    ';
  const lines: string[] = [];

  // Getter and setter share `tsType` so the property's read and write
  // contracts stay in sync (both nullish for reference types by default).
  lines.push(`${decorators}${indent}${staticPrefix}get ${name}(): ${tsType} {`);
  if (getNode?.type === SyntaxType.GetBody) {
    const body = getNode.childForFieldName('body');
    const bodyStr = body ? emitBody(body, ctx, 2) : '';
    if (bodyStr) lines.push(bodyStr);
  } else {
    lines.push(`${bodyIndent}return this.${name};`);
  }
  lines.push(`${indent}}`);
  lines.push('');

  lines.push(`${indent}${staticPrefix}set ${name}(value: ${tsType}) {`);
  if (setNode?.type === SyntaxType.SetBody) {
    const body = setNode.childForFieldName('body');
    // The setter's parameter name may differ from `value` — copy it verbatim
    // from the GD source by using the original parameter identifier.
    const params = setNode.namedChildren.find(
      (c) => c.type === SyntaxType.Parameters,
    );
    const paramName =
      params?.namedChildren.find((c) => c.type === SyntaxType.Identifier)
        ?.text ?? 'value';
    const savedLocals = new Set(ctx.localVars);
    ctx.localVars.add(paramName);
    const bodyStr = body ? emitBody(body, ctx, 2) : '';
    ctx.localVars = savedLocals;
    if (paramName !== 'value') {
      lines[lines.length - 1] =
        `${indent}${staticPrefix}set ${name}(${paramName}: ${tsType}) {`;
    }
    if (bodyStr) lines.push(bodyStr);
  } else {
    lines.push(`${bodyIndent}this.${name} = value;`);
  }
  lines.push(`${indent}}`);

  return lines.join('\n');
}

/**
 * Emit `name = gd.getset<T>({ value?: ..., get: ..., set: ... })` for complex
 * cases (has default value or uses `get = fn, set = fn` function-ref syntax).
 */
function emitGdGetsetCall(
  name: string,
  tsType: string,
  typeAnnotation: string,
  valueNode: SyntaxNode | null,
  getNode: SyntaxNode | undefined,
  setNode: SyntaxNode | undefined,
  decorators: string,
  staticPrefix: string,
  ctx: GdToTsContext,
): string {
  const indent = '  ';
  const iProp = '    ';
  const iBody = '      ';
  const lines: string[] = [];
  const entries: string[] = [];

  if (valueNode) {
    entries.push(`${iProp}value: ${emitExpr(valueNode, ctx)},`);
  }

  // Both `get` and `set` keys are required in gd.getset. `null` means
  // "use GDScript's default (backing-field read/write)".
  if (getNode?.type === SyntaxType.GetBody) {
    const body = getNode.childForFieldName('body');
    const bodyStr = body ? emitBody(body, ctx, 3) : '';
    entries.push(`${iProp}get: () => {`);
    if (bodyStr) entries.push(bodyStr);
    entries.push(`${iProp}},`);
  } else if (getNode?.type === SyntaxType.Getter) {
    entries.push(`${iProp}get: this.${getNode.text},`);
  } else {
    entries.push(`${iProp}get: null,`);
  }

  if (setNode?.type === SyntaxType.SetBody) {
    const body = setNode.childForFieldName('body');
    const params = setNode.namedChildren.find(
      (c) => c.type === SyntaxType.Parameters,
    );
    const paramName =
      params?.namedChildren.find((c) => c.type === SyntaxType.Identifier)
        ?.text ?? 'value';
    const savedLocals = new Set(ctx.localVars);
    ctx.localVars.add(paramName);
    const bodyStr = body ? emitBody(body, ctx, 3) : '';
    ctx.localVars = savedLocals;
    entries.push(`${iProp}set: (${paramName}) => {`);
    if (bodyStr) entries.push(bodyStr);
    entries.push(`${iProp}},`);
  } else if (setNode?.type === SyntaxType.Setter) {
    entries.push(`${iProp}set: this.${setNode.text},`);
  } else {
    entries.push(`${iProp}set: null,`);
  }

  // Emit an explicit property type annotation. Without it, TS7022 fires
  // because the inline get/set arrow functions reference `this.<name>`
  // inside the initializer, creating a binding-resolution cycle. The
  // annotation breaks the cycle (TS knows the field's type independent of
  // the initializer) and also provides the contextual type for `gd.getset`,
  // so the explicit `<T>` generic is not emitted.
  // An untyped one gets its type argument too: inferred from `value`, it
  // would reject a getter that returns something else.
  const typeArgument =
    tsType === 'unknown' || tsType === 'any' ? `<${tsType}>` : '';
  lines.push(
    `${decorators}${indent}${staticPrefix}${name}: ${tsType} = gd.getset${typeArgument}({`,
  );
  lines.push(...entries);
  lines.push(`${indent}});`);

  return lines.join('\n');
}
