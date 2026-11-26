import ts from 'typescript';
import {
  effectiveNode,
  isDelimitedSlot,
  isSourceGrouped,
} from './effective-parent.ts';
import type { TransformerDelegate } from './transformer-types.ts';

/**
 * Template literal -> string concatenation.
 *
 * One token in TypeScript, a chain of `+` here, so it is grouped wherever the
 * code around it could take one piece of the chain: in
 * `"a" + str(x) + "b".to_upper()` only the last piece would be upper-cased.
 */
export function emitTemplateExpression(
  t: TransformerDelegate,
  node: ts.TemplateExpression,
): string {
  let result = `"${t.escapeGdString(node.head.text)}"`;
  for (const span of node.templateSpans) {
    const expr = t.emitExpression(span.expression);
    result += ` + str(${expr})`;
    if (span.literal.text) {
      result += ` + "${t.escapeGdString(span.literal.text)}"`;
    }
  }
  return isDelimitedSlot(effectiveNode(node)) || isSourceGrouped(node)
    ? result
    : `(${result})`;
}
