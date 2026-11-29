import { SyntaxType, type SyntaxNode } from '../../parser/gdscript/types.ts';
import type { GdToTsContext } from './context.ts';
import {
  gdTypeToTs,
  extractGdTypeName,
  inferExprType,
  qualifyClassType,
  escapeSelfClassType,
} from './type-inference.ts';
import { emitExpr } from './expressions.ts';
import { emitBody } from './statements.ts';
import { widenInType } from './functions.ts';
import { emitSetgetVariable } from './setget.ts';
import { escapeTsBindingName } from './identifiers.ts';
import {
  firstSyntaxChild,
  syntaxChildren,
  typeSourceText,
} from './syntax-children.ts';

// ─── Comments ─────────────────────────────────────────────────

/** Convert a triple-quoted GDScript string to a JS block comment */
export function emitBlockComment(text: string, indent: string): string {
  const content = text.slice(3, -3);
  // Single-line: /* content */
  if (!content.includes('\n')) {
    return `${indent}/* ${content.trim()} */`;
  }
  // Multiline: strip common leading whitespace, then re-indent
  const rawLines = content.split('\n');
  const nonEmptyLines = rawLines.filter((l) => l.trim() !== '');
  const minIndent = nonEmptyLines.reduce((min, l) => {
    const leading = l.match(/^(\s*)/)?.[1]?.length ?? 0;
    return Math.min(min, leading);
  }, Infinity);
  const stripped = nonEmptyLines.map((l) => l.slice(minIndent));

  const result: string[] = [];
  result.push(`${indent}/*`);
  for (const line of stripped) {
    result.push(`${indent}${line.trimEnd()}`);
  }
  result.push(`${indent}*/`);
  return result.join('\n');
}

export function emitComment(node: SyntaxNode): string {
  const text = node.text;
  if (text.startsWith('##')) {
    // Doc comment: ## ... -> /** ... */
    const content = text.slice(2).trim();
    return `  /** ${content} */`;
  }
  // Regular comment: # ... -> // ...
  const content = text.slice(1).trim();
  return `  // ${content}`;
}

// ─── Comments (inline) ───────────────────────────────────────

export function emitCommentInline(node: SyntaxNode): string {
  const text = node.text;
  if (text.startsWith('##')) {
    const content = text.slice(2).trim();
    return `/** ${content} */`;
  }
  const content = text.slice(1).trim();
  return `// ${content}`;
}

// ─── Signals ──────────────────────────────────────────────────

export function emitSignal(node: SyntaxNode, ctx: GdToTsContext): string {
  const name = node.childForFieldName('name')?.text ?? '';
  const paramsNode = node.childForFieldName('parameters');

  if (paramsNode && paramsNode.namedChildren.length > 0) {
    const types = emitSignalParamTypes(paramsNode, ctx);
    return `  ${name} = gd.signal<[${types}]>();`;
  }

  return `  ${name} = gd.signal();`;
}

export function emitSignalParamTypes(
  paramsNode: SyntaxNode,
  ctx: GdToTsContext,
): string {
  // Each element carries the parameter's name as its tuple label: TS→GD
  // reads the labels back as the signal's parameter names, so without them
  // `signal hit(amount: int)` returned as `signal hit(arg1: int)`.
  const types: string[] = [];
  for (const child of paramsNode.namedChildren) {
    if (child.type === SyntaxType.TypedParameter) {
      const name =
        child.namedChildren.find((c) => c.type === SyntaxType.Identifier)
          ?.text ?? '';
      const typeNode = child.childForFieldName('type');
      const rawType = typeNode ? typeSourceText(typeNode) : '';
      const baseType = typeNode
        ? escapeSelfClassType(
            gdTypeToTs(
              rawType,
              ctx.registry,
              ctx.userClasses,
              ctx.unsafeUseAny,
            ),
            ctx,
          )
        : 'any';
      const widened = widenInType(rawType, baseType, ctx);
      types.push(`${escapeTsBindingName(name)}: ${widened ?? 'any'}`);
    } else if (child.type === SyntaxType.Identifier) {
      types.push(`${escapeTsBindingName(child.text)}: any`);
    }
  }
  return types.join(', ');
}

// ─── Enums ────────────────────────────────────────────────────

export function emitEnum(node: SyntaxNode, ctx: GdToTsContext): string {
  // Named GD enums are lifted to file scope by the source emitter
  // (see `emitFileScopeEnum` / `emitFileScopeClass`); this function
  // only handles ANONYMOUS GD enums (no name) which have no clean
  // file-scope TS form and stay as a series of static constants
  // inside the class body.
  const bodyNode = node.childForFieldName('body');
  if (!bodyNode) return '';

  const enumerators = bodyNode.namedChildren.filter(
    (c) => c.type === SyntaxType.Enumerator,
  );

  // Anonymous enum -> static constants
  const lines: string[] = [];
  let counter = 0;
  for (const e of enumerators) {
    const eName = e.childForFieldName('left')?.text;
    const eValue = e.childForFieldName('right');
    const val = eValue ? parseInt(eValue.text) : counter;
    if (eName) {
      lines.push(`  static ${eName}: int = ${val};`);
    }
    counter = val + 1;
  }
  return lines.join('\n');
}

// ─── Variables ────────────────────────────────────────────────

export function emitClassVariable(
  node: SyntaxNode,
  ctx: GdToTsContext,
): string {
  const annotations = getAnnotations(node);
  const isStatic = node.childForFieldName('static') !== null;
  const name = node.childForFieldName('name')?.text ?? '';
  const typeNode = node.childForFieldName('type');
  const valueNode = node.childForFieldName('value');

  // Detect setget clause (inline `get: ... set(v): ...` OR `get = fn, set = fn`)
  const setgetNode = node.namedChildren.find(
    (c) => c.type === SyntaxType.Setget,
  );

  let decorators = '';
  for (const ann of annotations) {
    decorators += `  ${emitAnnotationAsDecorator(ann, ctx)}\n`;
  }

  const staticPrefix = isStatic ? 'static ' : '';
  const typeAnnotation = typeNode ? emitTypeAnnotation(typeNode, ctx) : '';

  // If there's a setget clause, delegate to specialized emitter
  if (setgetNode) {
    return emitSetgetVariable(
      name,
      typeNode,
      typeAnnotation,
      valueNode,
      setgetNode,
      decorators,
      staticPrefix,
      ctx,
    );
  }

  const fieldType = typeNode
    ? typeAnnotation
    : (untypedFieldType(valueNode, ctx) ?? typeAnnotation);
  const init = valueNode ? ` = ${emitExpr(valueNode, ctx)}` : '';
  return `${decorators}  ${staticPrefix}${name}${fieldType}${init};`;
}

/**
 * The annotation for an untyped field whose initializer TypeScript would
 * type too narrowly. A GD untyped `var` is a Variant: `var a = null` still
 * takes anything later (same fallback as a `= null` parameter in
 * `emitParams`, functions.ts), and `var a = []` / `var d = {}` would be
 * `never[]` / `{}` — they get the type an explicit `: Array` /
 * `: Dictionary` gets instead.
 */
function untypedFieldType(
  valueNode: SyntaxNode | null,
  ctx: GdToTsContext,
): string | null {
  if (valueNode?.type === SyntaxType.Null) {
    return `: ${ctx.unsafeUseAny ? 'any' : 'unknown'}`;
  }
  const emptyCollection =
    (valueNode?.type === SyntaxType.Array ||
      valueNode?.type === SyntaxType.Dictionary) &&
    syntaxChildren(valueNode).length === 0;
  if (!emptyCollection) return null;
  const gdType = valueNode.type === SyntaxType.Array ? 'Array' : 'Dictionary';
  const tsType = gdTypeToTs(
    gdType,
    ctx.registry,
    ctx.userClasses,
    ctx.unsafeUseAny,
  );
  return tsType ? `: ${tsType}` : null;
}

// GD class-body `const X = ...` declarations are lifted into the
// paired `export namespace ClassName { export const X = ... }` block
// by the file-scope emitter, not emitted as a class member. (Previously
// there was an `emitConstStatement` here that produced `static readonly`,
// but the namespace-merge pattern superseded it.)

export function emitLocalVariable(
  node: SyntaxNode,
  ctx: GdToTsContext,
  indent: string,
  keyword: 'let' | 'const' = 'let',
): string {
  const name = node.childForFieldName('name')?.text ?? '';
  const typeNode = node.childForFieldName('type');
  const valueNode = node.childForFieldName('value');

  // Register as local variable before emitting value (to avoid this. prefix in self-reference)
  ctx.localVars.add(name);

  // Track variable type from explicit annotation or inferred from initializer
  const inferredType = typeNode
    ? extractGdTypeName(typeNode)
    : valueNode
      ? inferExprType(valueNode, ctx)
      : null;
  if (inferredType) ctx.localVarTypes.set(name, inferredType);

  const typeAnnotation = typeNode ? emitTypeAnnotation(typeNode, ctx) : '';
  const init = valueNode ? ` = ${emitExpr(valueNode, ctx)}` : '';
  // Emit the binding under a TS-legal name if it collides with a reserved word
  // (`localVars` stays keyed on the GD name so references resolve as locals;
  // `emitExpr` re-applies the same deterministic escape at each reference).
  const tsName = escapeTsBindingName(name);

  return `${indent}${keyword} ${tsName}${typeAnnotation}${init};`;
}

// ─── Type Annotations ─────────────────────────────────────────

export function emitTypeAnnotation(
  typeNode: SyntaxNode,
  ctx: GdToTsContext,
): string {
  if (typeNode.type === SyntaxType.InferredType) {
    return ''; // := inferred — omit type in TS
  }
  if (typeNode.type === SyntaxType.Type) {
    const inner = typeSourceText(firstSyntaxChild(typeNode) ?? typeNode);
    // Qualify class-level enum/inner class types. Handles both bare
    // (`State` → `ClassName.State`) and qualified
    // (`Config.Inner` → `_Anonym.Config.Inner`) forms.
    const qualified = qualifyClassType(
      inner,
      ctx.classTypeNames,
      ctx.className,
    );
    if (qualified) return `: ${qualified}`;
    const tsType = escapeSelfClassType(
      gdTypeToTs(inner, ctx.registry, ctx.userClasses, ctx.unsafeUseAny),
      ctx,
    );
    return tsType ? `: ${tsType}` : '';
  }
  const raw = typeSourceText(typeNode);
  const qualified = qualifyClassType(raw, ctx.classTypeNames, ctx.className);
  if (qualified) return `: ${qualified}`;
  const tsType = escapeSelfClassType(
    gdTypeToTs(raw, ctx.registry, ctx.userClasses, ctx.unsafeUseAny),
    ctx,
  );
  return tsType ? `: ${tsType}` : '';
}

// ─── Annotations / Decorators ─────────────────────────────────

export function getAnnotations(node: SyntaxNode): SyntaxNode[] {
  const annotations: SyntaxNode[] = [];
  for (const child of node.namedChildren) {
    if (child.type === SyntaxType.Annotations) {
      for (const ann of child.namedChildren) {
        if (ann.type === SyntaxType.Annotation) {
          annotations.push(ann);
        }
      }
    }
  }
  return annotations;
}

export function emitAnnotationAsDecorator(
  node: SyntaxNode,
  ctx: GdToTsContext,
): string {
  // Annotation text is like "@export" or "@onready" or "@export_range(0, 100)"
  const text = node.text;
  const match = text.match(/^@(\w+)(?:\((.+)\))?$/);
  if (!match) return `// ${text}`;

  const name = match[1]!;
  const args = match[2];

  // GDScript @export → TS @exports (avoids TS keyword conflict)
  const tsName = name === 'export' ? 'exports' : name;

  if (args) {
    return `@${tsName}(${args})`;
  }
  // Parameterized annotations need () even when called without args in GD
  if (!ctx.registry.isBareAnnotation(name)) {
    return `@${tsName}()`;
  }
  return `@${tsName}`;
}
