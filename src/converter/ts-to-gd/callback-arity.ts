import ts from 'typescript';
import type { TransformerDelegate } from './transformer-types.ts';

/**
 * A function must take every argument its callback type passes.
 *
 * TypeScript lets a function ignore arguments, so `() => …` goes where
 * `(a: int) => void` is expected. GDScript calls a Callable with exactly the
 * arguments it is given and refuses the extra ones when the call happens:
 * `signal.emit` skips the handler, `Array.map` returns an empty array. Godot
 * checks none of it when it parses the script. The opposite mistake, a
 * function that requires more than it is given, is TypeScript's to report.
 *
 * Compared wherever a function value meets a function type: an argument, an
 * initializer, an assignment, a `return`. Where either side doesn't say how
 * many arguments there are (`Callable`, `any`, `...args: any[]`), nothing is
 * known and nothing is reported. `gd.AnyArity<F>` says that any number up to
 * `F`'s is fine, since its caller asks the function first.
 */
export function checkCallbackArity(
  t: TransformerDelegate,
  node: ts.Expression,
): void {
  if (!isFunctionValueKind(node)) return;
  const { checker } = t.ctx;
  if (ts.isCallExpression(node)) checkReceiver(t, node);

  const type = checker.getTypeAtLocation(node);
  if (!hasCallSignatures(type)) return;
  const expected = checker.getContextualType(node);
  if (!expected) return;
  const passed = passedCount(t, node, expected, takenCount(t, node, type));
  if (passed !== null) report(t, node, type, passed);
}

/** Expressions a function value is written as; wrappers are looked through. */
function isFunctionValueKind(node: ts.Expression): boolean {
  return (
    ts.isArrowFunction(node) ||
    ts.isFunctionExpression(node) ||
    ts.isIdentifier(node) ||
    ts.isPropertyAccessExpression(node) ||
    ts.isElementAccessExpression(node) ||
    ts.isCallExpression(node)
  );
}

/**
 * `f.bind(x)` passes `x` to `f` like any caller does. The typings say so with
 * a `this` parameter: what `f` is going to be called as.
 */
function checkReceiver(t: TransformerDelegate, call: ts.CallExpression): void {
  const { checker } = t.ctx;
  const callee = checker.getTypeAtLocation(call.expression);
  if (call.arguments.length > 0 && members(callee).some(isAnyArity)) {
    report(t, call.expression, callee, call.arguments.length);
  }
  if (!ts.isPropertyAccessExpression(call.expression)) return;
  const receiver = call.expression.expression;
  const type = checker.getTypeAtLocation(receiver);
  if (!hasCallSignatures(type)) return;
  const self = checker.getResolvedSignature(call)?.thisParameter;
  if (self) {
    const expected = checker.getTypeOfSymbolAtLocation(self, call);
    const passed = passedCount(
      t,
      receiver,
      expected,
      takenCount(t, receiver, type),
    );
    if (passed !== null) report(t, receiver, type, passed);
  }
}

function report(
  t: TransformerDelegate,
  node: ts.Expression,
  type: ts.Type,
  passed: number,
): void {
  if (passed > 0 && members(type).some(isAnyArity)) {
    t.addDiagnostic(
      node,
      'type-error',
      `This \`gd.AnyArity\` function may take fewer arguments than the ` +
        `${passed} it is called with, which fails at runtime. Read ` +
        `\`get_argument_count()\` and call it as a \`Callable\` with that many.`,
    );
    return;
  }
  const taken = takenCount(t, node, type);
  t.addDiagnostic(
    node,
    'type-error',
    `This function takes at most ${taken.max} argument` +
      `${taken.max === 1 ? '' : 's'} but is called with ${passed}. ` +
      `TypeScript ignores the extra ones, GDScript fails the call at ` +
      `runtime. Add the missing parameters (\`_name\` for an unused one), or ` +
      `drop the arguments with \`.unbind(n)\`.`,
  );
}

interface Count {
  min: number;
  max: number;
}

/** What a function value takes; of several possible functions, the fewest. */
function takenCount(
  t: TransformerDelegate,
  node: ts.Node,
  type: ts.Type,
): Count {
  const counts = members(type)
    .filter((m) => m.getCallSignatures().length > 0)
    .map((m) => {
      if (isAnyArity(m)) return { min: 0, max: 0 };
      const signatures = m.getCallSignatures();
      // An overloaded function takes what its widest overload does.
      const all = signatures.map((s) => parameterCount(t, node, s, true));
      return {
        min: Math.min(...all.map((c) => c.min)),
        max: Math.max(...all.map((c) => c.max)),
      };
    });
  return {
    min: Math.max(...counts.map((c) => c.min)),
    max: Math.min(...counts.map((c) => c.max)),
  };
}

/**
 * How many arguments a value of the expected type may be called with, when
 * that is more than `taken`; null when the function fits, or nothing is known.
 * A union fits when one of its members does: its callers have to find out
 * which function they hold.
 */
function passedCount(
  t: TransformerDelegate,
  node: ts.Node,
  expected: ts.Type,
  taken: Count,
): number | null {
  let passed: number | null = null;
  for (const member of members(expected)) {
    const signatures = member.getCallSignatures();
    if (isAnyArity(member) || acceptsAnyFunction(member)) return null;
    if (signatures.length === 0) continue;
    const max = Math.max(
      ...signatures.map((s) => parameterCount(t, node, s, false).max),
    );
    if (taken.min <= max && max <= taken.max) return null;
    passed = Math.max(passed ?? 0, max);
  }
  // Every member needs more than it has: TypeScript reports that.
  return passed !== null && passed > taken.max ? passed : null;
}

function members(type: ts.Type): readonly ts.Type[] {
  return type.isUnion() ? type.types : [type];
}

function hasCallSignatures(type: ts.Type): boolean {
  return members(type).some((m) => m.getCallSignatures().length > 0);
}

/** `gd.AnyArity`, by the symbol that brands it; aliases don't hide that. */
function isAnyArity(type: ts.Type): boolean {
  return type.getProperties().some((p) => {
    const name =
      p.valueDeclaration && ts.getNameOfDeclaration(p.valueDeclaration);
    return (
      !!name &&
      ts.isComputedPropertyName(name) &&
      ts.isIdentifier(name.expression) &&
      name.expression.text === '__any_arity'
    );
  });
}

/** `any`, `unknown`, an unresolved type parameter, or `Callable`. */
function acceptsAnyFunction(type: ts.Type): boolean {
  return (
    (type.flags &
      (ts.TypeFlags.Any |
        ts.TypeFlags.Unknown |
        ts.TypeFlags.NonPrimitive |
        ts.TypeFlags.TypeParameter)) !==
      0 || type.symbol?.name === 'Function'
  );
}

/**
 * The arguments a signature allows. The length of an open rest parameter is
 * unknown: a function takes any number through it, a callback type promises
 * none.
 */
function parameterCount(
  t: TransformerDelegate,
  node: ts.Node,
  signature: ts.Signature,
  isTaken: boolean,
): Count {
  const openMax = isTaken ? Infinity : 0;
  const count = { min: 0, max: 0 };
  for (const symbol of signature.getParameters()) {
    const decl = symbol.valueDeclaration;
    const param = decl && ts.isParameter(decl) ? decl : undefined;
    if (!param?.dotDotDotToken) {
      count.max++;
      if (!param?.questionToken && !param?.initializer) count.min++;
      continue;
    }
    // A rest parameter of a real function is a GDScript vararg, however its
    // tuple type is spelled. In a function type the tuple is the list.
    const type = t.ctx.checker.getTypeOfSymbolAtLocation(symbol, node);
    const isType = ts.isFunctionTypeNode(param.parent);
    if ((isTaken && !isType) || !t.ctx.checker.isTupleType(type)) {
      count.max += openMax;
      continue;
    }
    const { target } = type as ts.TupleTypeReference;
    for (const flags of target.elementFlags) {
      if (flags & ts.ElementFlags.Variable) count.max += openMax;
      else count.max++;
      if (flags & ts.ElementFlags.Required) count.min++;
    }
  }
  return count;
}
