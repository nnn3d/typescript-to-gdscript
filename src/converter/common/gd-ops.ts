/** Godot XML operator names and their corresponding `gd.ops` helpers. */
export const GD_OPS_BY_OPERATOR: ReadonlyMap<string, string> = new Map([
  ['+', 'add'],
  ['-', 'sub'],
  ['*', 'mul'],
  ['/', 'div'],
  ['%', 'rem'],
  ['==', 'eq'],
  ['!=', 'ne'],
  ['>', 'gt'],
  ['>=', 'gte'],
  ['<', 'lt'],
  ['<=', 'lte'],
  ['unary+', 'plus'],
  ['unary-', 'minus'],
]);

export const GD_OPERATOR_BY_HELPER: ReadonlyMap<string, string> = new Map(
  Array.from(GD_OPS_BY_OPERATOR, ([operator, helper]) => [helper, operator]),
);

export function gdOperatorSymbol(operator: string): string | undefined {
  const helper = GD_OPS_BY_OPERATOR.get(operator);
  return helper === undefined ? undefined : `__ops_${helper}`;
}
