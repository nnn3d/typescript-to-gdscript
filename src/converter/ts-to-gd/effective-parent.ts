import ts from 'typescript';

/**
 * True for wrappers that leave no trace in the emitted GDScript, so the
 * node inside one sits in the position the wrapper itself occupies.
 *
 * `as` / `satisfies` / `!` / `<T>x` are type-only and erased. Grouping
 * parentheses are erased too — the emitter re-adds its own where the
 * GDScript needs them, and it re-adds them by looking at this same
 * chain, so treating a source-level pair as significant here would
 * make the two disagree.
 */
function isErased(node: ts.Node): boolean {
  return (
    ts.isParenthesizedExpression(node) ||
    ts.isNonNullExpression(node) ||
    ts.isAsExpression(node) ||
    ts.isSatisfiesExpression(node) ||
    ts.isTypeAssertionExpression(node)
  );
}

/**
 * The outermost node that stands in `node`'s place once the erased
 * wrappers are gone — what the surrounding syntax actually sees.
 *
 * Callers that need to know WHICH child of the parent they are (an
 * argument vs the callee, say) must compare against this, not against
 * `node`: in `f((g()))` the parent's argument list holds the
 * parentheses, not the call.
 */
export function effectiveNode(node: ts.Node): ts.Node {
  let current = node;
  while (current.parent && isErased(current.parent)) current = current.parent;
  return current;
}

/** Parent with the type-only and grouping wrappers stepped over. */
export function effectiveParent(node: ts.Node): ts.Node | undefined {
  return effectiveNode(node).parent;
}

/**
 * True when source parentheses stand between `node` and the position
 * {@link effectiveNode} reports. The emitter writes those parentheses
 * back out, so in the output the node is already grouped — a caller
 * about to add its own would only double them.
 */
export function isSourceGrouped(node: ts.Node): boolean {
  let current = node;
  while (current.parent && isErased(current.parent)) {
    if (ts.isParenthesizedExpression(current.parent)) return true;
    current = current.parent;
  }
  return false;
}

/** True for the receiver of `.`, `[]` or `()`; pass an {@link effectiveNode}. */
export function isReceiver(position: ts.Node): boolean {
  const p = position.parent;
  return (
    !!p &&
    (ts.isPropertyAccessExpression(p) ||
      ts.isElementAccessExpression(p) ||
      ts.isCallExpression(p)) &&
    p.expression === position
  );
}

/**
 * True when the position a node effectively occupies is delimited on
 * both sides in the emitted GDScript, so nothing around it can take
 * part in the node's own operator. Anything not listed gets grouped —
 * redundant parentheses are never wrong, a regrouped
 * expression silently is.
 */
export function isDelimitedSlot(position: ts.Node): boolean {
  const p = position.parent;
  if (!p) return true;
  if (
    ts.isVariableDeclaration(p) ||
    ts.isPropertyDeclaration(p) ||
    ts.isParameter(p) ||
    ts.isPropertyAssignment(p)
  ) {
    return p.initializer === position;
  }
  if (
    ts.isReturnStatement(p) ||
    ts.isExpressionStatement(p) ||
    ts.isArrayLiteralExpression(p) ||
    ts.isIfStatement(p) ||
    ts.isWhileStatement(p) ||
    ts.isDoStatement(p) ||
    ts.isSwitchStatement(p) ||
    ts.isForOfStatement(p) ||
    // A template span is emitted inside `str(...)`.
    ts.isTemplateSpan(p)
  ) {
    return true;
  }
  if (ts.isCallExpression(p) || ts.isNewExpression(p)) {
    return p.expression !== position;
  }
  // A lambda that does not end its slot is parenthesized as a whole.
  if (ts.isArrowFunction(p)) return p.body === position;
  if (ts.isElementAccessExpression(p)) return p.argumentExpression === position;
  if (ts.isBinaryExpression(p)) {
    const op = p.operatorToken.kind;
    const isAssignment =
      op >= ts.SyntaxKind.FirstAssignment && op <= ts.SyntaxKind.LastAssignment;
    return isAssignment && p.right === position;
  }
  return false;
}
