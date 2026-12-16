import { gdDocToPlain, type GodotMethodXml, type GodotOperatorXml } from './godot-registry.ts';
import { godotTypeToTs, isNullableGodotType, widenParamType, type TypeContext } from './type-mapping.ts';
import { gdOperatorSymbol } from '../converter/common/gd-ops.ts';

// ─── Name sanitization helpers ───────────────────────────────────

/** TS reserved words and strict-mode identifiers that cannot be used as-is */
export const TS_RESERVED = new Set([
  'break',
  'case',
  'catch',
  'class',
  'const',
  'continue',
  'debugger',
  'default',
  'delete',
  'do',
  'else',
  'enum',
  'export',
  'extends',
  'false',
  'finally',
  'for',
  'function',
  'if',
  'import',
  'in',
  'instanceof',
  'new',
  'null',
  'return',
  'super',
  'switch',
  'this',
  'throw',
  'true',
  'try',
  'typeof',
  'var',
  'void',
  'while',
  'with',
  'yield',
  // Strict mode / TS contextual
  'as',
  'async',
  'await',
  'from',
  'get',
  'is',
  'let',
  'of',
  'set',
  'static',
  'type',
  // TS declaration keywords
  'abstract',
  'implements',
  'interface',
  'private',
  'protected',
  'public',
]);

export function sanitizeParamName(name: string): string {
  if (TS_RESERVED.has(name)) return `${name}_`;
  return name;
}

/** Check if a property name needs quoting (contains non-identifier chars or starts with digit) */
export function needsQuoting(name: string): boolean {
  return /[^a-zA-Z0-9_$]/.test(name) || /^\d/.test(name);
}

export function sanitizeFunctionName(name: string): string {
  if (TS_RESERVED.has(name)) return `${name}_`;
  return name;
}

// Re-export sanitizeClassName for convenience (defined in type-mapping.ts)

// ─── JSDoc generation ────────────────────────────────────────────

/**
 * Formats a description string as JSDoc comment lines.
 * Returns array of lines like ["  /** Description here *​/"]
 * or multi-line JSDoc for longer descriptions.
 */
export function emitJsDoc(
  description: string | undefined,
  indent: string = '  ',
): string[] {
  if (!description) return [];
  var plain = gdDocToPlain(description);
  if (!plain) return [];

  // Escape */ inside JSDoc to prevent premature closure
  plain = plain.replace(/\*\//g, '*\\/');

  // Use brief (first sentence or first line) for short descriptions
  const lines = plain.split('\n').filter((l) => l.trim());
  if (lines.length === 1 && lines[0]!.length < 100) {
    return [`${indent}/** ${lines[0]} */`];
  }

  // Multi-line JSDoc
  const result: string[] = [`${indent}/**`];
  for (const line of lines) {
    result.push(`${indent} * ${line}`);
  }
  result.push(`${indent} */`);
  return result;
}

// ─── Method signature generation ─────────────────────────────────

export function emitMethodSignature(
  method: GodotMethodXml,
  ctx: TypeContext,
  nonNullMembers?: Set<string>,
): string[] {
  const lines: string[] = [];

  // JSDoc
  lines.push(...emitJsDoc(method.description));

  // Once we see an optional param, all subsequent must be optional too
  let seenOptional = false;
  const params: string[] = method.parameters.map((p) => {
    const tsType = widenParamType(p.type, ctx, p);
    if (p.defaultValue !== undefined) seenOptional = true;
    const optional = seenOptional ? '?' : '';
    return `${sanitizeParamName(p.name)}${optional}: ${tsType}`;
  });
  if (method.isVararg) {
    params.push('...args: any[]');
  }

  const returnType = godotTypeToTs(method.returnType, ctx, method.returnEnum);
  const nullable = isNullableGodotType(method.returnType, ctx) && !nonNullMembers?.has(method.name)
    ? ' | null' : '';
  const staticPrefix = method.isStatic ? 'static ' : '';
  const methodName = needsQuoting(method.name)
    ? `'${method.name}'`
    : method.name;
  lines.push(
    `  ${staticPrefix}${methodName}(${params.join(', ')}): ${returnType}${nullable};`,
  );
  return lines;
}

// ─── Operator Overloads ──────────────────────────────────────────

/**
 * Generates operator overload declarations as symbol-keyed union properties.
 * Binary ops: [__add]: { right: T1, ret: R1 } | { right: T2, ret: R2 };
 * Unary ops:  [__minus]: { ret: R };
 *
 * This union-of-entries pattern enables extracting the set of valid right-hand
 * types and per-overload return type inference via distributive conditional types.
 */
export function emitOperatorOverloads(operators: GodotOperatorXml[], ctx: TypeContext): string[] {
  const lines: string[] = [];

  // Group operators by symbol name
  const grouped = new Map<string, GodotOperatorXml[]>();
  for (const op of operators) {
    const symbolName = gdOperatorSymbol(op.operator);
    if (!symbolName) continue;
    if (!grouped.has(symbolName)) grouped.set(symbolName, []);
    grouped.get(symbolName)!.push(op);
  }

  if (grouped.size === 0) return lines;

  lines.push('');
  lines.push('  // Operator overloads');

  for (const [symbolName, ops] of grouped) {
    const isUnary = ops[0]!.operator.startsWith('unary');

    if (isUnary) {
      const returnType = godotTypeToTs(ops[0]!.returnType, ctx);
      lines.push(`  [${symbolName}]: { ret: ${returnType} };`);
    } else {
      const entries = ops.map((op) => {
        const rightType = godotTypeToTs(op.rightType ?? 'Variant', ctx);
        const returnType = godotTypeToTs(op.returnType, ctx);
        return `{ right: ${rightType}; ret: ${returnType} }`;
      });
      lines.push(`  [${symbolName}]: ${entries.join(' | ')};`);
    }
  }

  return lines;
}
