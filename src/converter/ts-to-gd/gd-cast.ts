import ts from 'typescript';
import type { TransformerDelegate } from './transformer-types.ts';
import {
  effectiveNode,
  isDelimitedSlot,
  isReceiver,
  isSourceGrouped,
} from './effective-parent.ts';

// ---- gd.as / gd.is ----
//
// The two operators sit at opposite ends of GDScript's precedence table,
// so they need grouping in almost opposite places. Verified against
// Godot at runtime:
//
// - `is` binds tighter than everything except `.`, `[]` and `()`:
//   `y and x is int`, `false == x is String`, `not x is String` and
//   `"a" if y else x is String` all group `x is T` first. Only the
//   RECEIVER position regroups — `x is T.m` reads the dotted part as a
//   type path.
// - `as` binds looser than everything except assignment, and takes the
//   whole expression to its LEFT as the value: `count / total as float`
//   is `(count / total) as float` (0.0 for 1 and 2, where the TS meant
//   0.5), and `w if c else v as int` casts the whole ternary. So it is
//   bare only in a slot delimited on both sides.

/**
 * Group an `as` / `is` expression where GDScript would otherwise
 * regroup it. Position is read past the wrappers the emitter erases
 * (`!`, a TS `as`, `satisfies`, `<T>x`) — `gd.as(n, T)!.texture` puts
 * the cast in receiver position just as surely as the bare form, and
 * under `strict` it is the form users write. Parentheses already in
 * the source are written back out, so they count as grouping.
 */
function groupCast(
  node: ts.CallExpression,
  text: string,
  operator: 'as' | 'is',
): string {
  if (isSourceGrouped(node)) return text;
  const position = effectiveNode(node);
  const needsGroup =
    operator === 'is' ? isReceiver(position) : !isDelimitedSlot(position);
  return needsGroup ? `(${text})` : text;
}

/**
 * True when an operator spliced around this expression's GDScript could
 * take part of it: a bare infix operator at its top level, a prefix
 * operator, or a lambda.
 *
 * TS parenthesizes nothing for us here: an operand of `gd.ops.mul(a, b)`
 * or the value of `gd.is(v, T)` is a call ARGUMENT, so the source needs
 * no parens and the AST carries no `ParenthesizedExpression` to
 * preserve. That is why ordinary TS binary expressions are safe (their
 * parens survive as nodes) and these are not.
 *
 * The erased wrappers are looked through first — `gd.as(v, T)!` emits
 * exactly what `gd.as(v, T)` does. Parentheses are not: those are
 * written back out. Counted: binary and ternary expressions, a template
 * literal (emitted as `"" + str(a) + …`), `gd.as` / `gd.is`, every
 * prefix operator — `!` is emitted as `not`, which binds looser than
 * comparison, and `-`, `+`, `~` bind looser than `is`, so `-n is int`
 * reads `-(n is int)` — `await`, whose operand runs through `.`, `[]` and
 * `()` (`await f().position` awaits the property), and a lambda, whose
 * body runs to the end of the line: `func(): return 1 as Callable` casts
 * the `1`.
 */
function splicesUnsafely(node: ts.Expression): boolean {
  let inner = node;
  for (;;) {
    if (
      ts.isNonNullExpression(inner) ||
      ts.isAsExpression(inner) ||
      ts.isSatisfiesExpression(inner) ||
      ts.isTypeAssertionExpression(inner)
    ) {
      inner = inner.expression;
    } else if (isOrNullCall(inner) && inner.arguments.length === 1) {
      inner = inner.arguments[0]!;
    } else {
      break;
    }
  }
  if (
    ts.isBinaryExpression(inner) ||
    ts.isConditionalExpression(inner) ||
    ts.isTemplateExpression(inner) ||
    ts.isPrefixUnaryExpression(inner) ||
    ts.isAwaitExpression(inner) ||
    ts.isArrowFunction(inner) ||
    ts.isFunctionExpression(inner)
  ) {
    return true;
  }
  if (!ts.isCallExpression(inner)) return false;
  const callee = inner.expression;
  return (
    ts.isPropertyAccessExpression(callee) &&
    ts.isIdentifier(callee.expression) &&
    callee.expression.text === 'gd' &&
    (callee.name.text === 'as' || callee.name.text === 'is')
  );
}

/** A `gd.orNull(...)` call, the one predicate for it. */
export function isOrNullCall(node: ts.Expression): node is ts.CallExpression {
  if (!ts.isCallExpression(node)) return false;
  const callee = node.expression;
  return (
    ts.isPropertyAccessExpression(callee) &&
    ts.isIdentifier(callee.expression) &&
    callee.expression.text === 'gd' &&
    callee.name.text === 'orNull'
  );
}

/**
 * `gd.orNull(value)` -> `value`. It only tells TypeScript what GDScript
 * already has: every `undefined` the dialect can produce is `null` in the
 * `.gd`. The call groups its argument in TypeScript, so an argument that
 * an operator around it could split (`gd.orNull(c ? a : b) === null`) is
 * parenthesized unless the call fills a slot delimited on both sides.
 * Returns null if this is not a gd.orNull call.
 */
export function tryEmitGdOrNull(
  t: TransformerDelegate,
  node: ts.CallExpression,
  obj: ts.Expression,
  method: string,
): string | null {
  if (!ts.isIdentifier(obj) || obj.text !== 'gd' || method !== 'orNull') {
    return null;
  }
  if (node.arguments.length !== 1) {
    t.addDiagnostic(node, 'error', 'gd.orNull() takes exactly one argument');
    return 'null';
  }
  const value = node.arguments[0]!;
  const text = t.emitExpression(value);
  const bare =
    !splicesUnsafely(value) ||
    isSourceGrouped(node) ||
    isDelimitedSlot(effectiveNode(node));
  return bare ? text : `(${text})`;
}

/** An operand spliced into an operator the helper builds itself. */
export function emitOperand(
  t: TransformerDelegate,
  node: ts.Expression,
): string {
  const text = t.emitExpression(node);
  return splicesUnsafely(node) ? `(${text})` : text;
}

/**
 * Handle `gd.as(value, Type)` -> `value as Type`.
 * Returns null if this is not a gd.as call.
 */
export function tryEmitGdAs(
  t: TransformerDelegate,
  node: ts.CallExpression,
  obj: ts.Expression,
  method: string,
): string | null {
  if (!ts.isIdentifier(obj) || obj.text !== 'gd' || method !== 'as')
    return null;
  if (node.arguments.length >= 2) {
    const value = emitOperand(t, node.arguments[0]!);
    const type = t.emitExpression(node.arguments[1]!);
    return groupCast(node, `${value} as ${type}`, 'as');
  }
  return null;
}

/**
 * Handle `gd.is(value, Type)` -> `value is Type`.
 * Returns null if this is not a gd.is call.
 */
export function tryEmitGdIs(
  t: TransformerDelegate,
  node: ts.CallExpression,
  obj: ts.Expression,
  method: string,
): string | null {
  if (!ts.isIdentifier(obj) || obj.text !== 'gd' || method !== 'is')
    return null;
  if (node.arguments.length >= 2) {
    const value = emitOperand(t, node.arguments[0]!);
    const type = t.emitExpression(node.arguments[1]!);
    return groupCast(node, `${value} is ${type}`, 'is');
  }
  return null;
}
