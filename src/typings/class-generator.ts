import type { GodotClassXml, GodotPropertyXml } from './xml-parser.ts';
import { godotObjectBrandMember } from './dictionary-guard.ts';
import {
  godotTypeToTs,
  isNullableGodotType,
  widenParamType,
  sanitizeClassName,
  type TypeContext,
} from './type-mapping.ts';
import {
  emitJsDoc,
  emitMethodSignature,
  emitOperatorOverloads,
  needsQuoting,
  sanitizeParamName,
} from './class-member-signatures.ts';

export { sanitizeFunctionName } from './class-member-signatures.ts';

function emitPropertySignature(prop: GodotPropertyXml, type: string): string {
  const readonly = prop.setter === '' && prop.getter ? 'readonly ' : '';
  const name = needsQuoting(prop.name) ? `'${prop.name}'` : prop.name;
  return `  ${readonly}${name}: ${type};`;
}

function emitEnumMembers(cls: GodotClassXml, ctx: TypeContext, prefix: string): string[] {
  if (cls.enums.length === 0) return [];

  const lines = [''];
  for (const e of cls.enums) {
    const group = ctx.classEnumTypes.get(`${cls.name}.${e.name}`);
    const flatType = group && !group.isBitfield ? group.typeName : 'int';
    lines.push(`  // enum ${e.name}`);
    for (const v of e.values) {
      const constInfo = cls.constants.find((c) => c.name === v.name);
      lines.push(...emitJsDoc(constInfo?.description));
      lines.push(`  ${prefix}readonly ${v.name}: ${flatType};`);
    }
  }
  return lines;
}

export function emitEnumQualifiers(cls: GodotClassXml, ctx: TypeContext, prefix = ''): string[] {
  return cls.enums.map((e) => {
    const group = ctx.classEnumTypes.get(`${cls.name}.${e.name}`)!;
    return `  ${prefix}readonly ${e.name}: typeof ${group.name};`;
  });
}

export function emitEnumQualifierKeys(names: Iterable<string>, prefix = ''): string {
  const keys = [...names].map((name) => JSON.stringify(name)).join(' | ');
  return `  ${prefix}readonly [__native_enum_qualifiers]: Record<${keys}, true>;`;
}

// ─── Class declaration generators ────────────────────────────────

/**
 * Generates a TypeScript declaration for a single Godot class.
 */
export function generateClassDeclaration(
  cls: GodotClassXml,
  ctx: TypeContext,
  options: {
    inheritedMemberNames: ReadonlySet<string>;
    enumQualifierNames: Iterable<string>;
    singleton: boolean;
  },
): string {
  const { inheritedMemberNames, enumQualifierNames, singleton } = options;
  const lines: string[] = [];
  const className = sanitizeClassName(cls.name);
  const extendsName = cls.inherits ? sanitizeClassName(cls.inherits) : '';

  // Class-level JSDoc
  lines.push(...emitJsDoc(cls.briefDescription, ''));
  const extendsClause = extendsName ? ` extends ${extendsName}` : '';
  lines.push(`declare class ${className}${extendsClause} {`);

  // Non-nullable member overrides for this class
  const nonNullMembers = ctx.nonNullableMembers.get(cls.name) ?? new Set<string>();

  // Properties
  const methodNames = new Set(cls.methods.map((m) => m.name));
  // Collect all property names (own) to detect property/method conflicts in children
  const propNames = new Set(cls.properties.map((p) => p.name));
  for (const prop of cls.properties) {
    lines.push(...emitJsDoc(prop.description));
    const tsType = godotTypeToTs(prop.type, ctx, prop);
    const nullable = isNullableGodotType(prop.type, ctx) && !nonNullMembers.has(prop.name) ? ' | null' : '';
    lines.push(emitPropertySignature(prop, tsType + nullable));
  }

  // Property setter/getter methods (implicit methods from Godot properties).
  // Skip if the name conflicts with an explicit method in this class or ancestors,
  // or with a property name (TS doesn't allow property + method with same name).
  for (const prop of cls.properties) {
    const tsType = godotTypeToTs(prop.type, ctx, prop);
    const setterType = widenParamType(prop.type, ctx, prop);
    const nullable = isNullableGodotType(prop.type, ctx) && !nonNullMembers.has(prop.name) ? ' | null' : '';
    if (
      prop.setter &&
      !methodNames.has(prop.setter) &&
      !propNames.has(prop.setter) &&
      !inheritedMemberNames.has(prop.setter)
    ) {
      lines.push(`  ${prop.setter}(value: ${setterType}${nullable}): void;`);
    }
    if (
      prop.getter &&
      !methodNames.has(prop.getter) &&
      !propNames.has(prop.getter) &&
      !inheritedMemberNames.has(prop.getter)
    ) {
      lines.push(`  ${prop.getter}(): ${tsType}${nullable};`);
    }
  }

  if (cls.properties.length > 0 && cls.methods.length > 0) {
    lines.push('');
  }

  // Methods
  for (const method of cls.methods) {
    lines.push(...emitMethodSignature(method, ctx, nonNullMembers));
  }

  // Signals
  if (cls.signals.length > 0) {
    lines.push('');
    for (const sig of cls.signals) {
      lines.push(...emitJsDoc(sig.description));
      const paramTypes = sig.parameters.map((p) => godotTypeToTs(p.type, ctx, p));
      const sigName = needsQuoting(sig.name) ? `'${sig.name}'` : sig.name;
      lines.push(`  ${sigName}: Signal<[${paramTypes.join(', ')}]>;`);
    }
  }

  lines.push(...emitEnumMembers(cls, ctx, 'static '));
  if (!singleton && cls.enums.length > 0) {
    lines.push(...emitEnumQualifiers(cls, ctx, 'static '));
    lines.push(emitEnumQualifierKeys(enumQualifierNames, 'static '));
  }

  // Non-enum constants
  const nonEnumConstants = cls.constants.filter((c) => !c.enumName);
  if (nonEnumConstants.length > 0) {
    lines.push('');
    for (const c of nonEnumConstants) {
      lines.push(...emitJsDoc(c.description));
      lines.push(`  static readonly ${c.name}: int;`);
    }
  }

  // Operator overloads
  if (cls.operators.length > 0) {
    lines.push(...emitOperatorOverloads(cls.operators, ctx));
  }

  // GodotObject's brand: the Dictionary methods on the global `Object`
  // interface reject it as `this` (see dictionary-guard.ts).
  if (cls.name === 'Object') {
    lines.push('');
    lines.push(godotObjectBrandMember());
  }

  lines.push('}');
  return lines.join('\n');
}

/**
 * Generates a value type declaration as interface + constructor function.
 * Value types in GDScript are called as functions (Vector2(1, 2)), not with `new`.
 */
export function generateValueTypeDeclaration(
  cls: GodotClassXml,
  dictMembers: Set<string> | undefined,
  ctx: TypeContext,
): string {
  const lines: string[] = [];
  const className = sanitizeClassName(cls.name);

  // Collect own member names to avoid overriding with never
  const ownMembers = new Set<string>();
  for (const prop of cls.properties) ownMembers.add(prop.name);
  for (const method of cls.methods) ownMembers.add(method.name);

  // Collect variant convert types from single-parameter "from" constructors.
  // These represent types that can be converted to this type via `gd.as(value, ClassName)`.
  // For Array types, infer the item type from `append(value: T)` method signature (used for [Symbol.iterator]).
  let itemType: string | null = null;
  for (const method of cls.methods) {
    if (method.name === 'append' && method.parameters.length === 1) {
      itemType = godotTypeToTs(method.parameters[0]!.type, ctx);
      break;
    }
  }
  const variantConvertTypes: string[] = [];
  for (const ctor of cls.constructors) {
    if (ctor.parameters.length === 1) {
      const param = ctor.parameters[0]!;
      if (param.name === 'from' || param.name.startsWith('from')) {
        // Keep Array<unknown> as-is — element type is exposed via [Symbol.iterator]
        variantConvertTypes.push(godotTypeToTs(param.type, ctx));
      }
    }
  }

  // Interface for instance members
  lines.push(...emitJsDoc(cls.briefDescription, ''));
  lines.push(`declare interface ${className} {`);

  // Properties
  for (const prop of cls.properties) {
    lines.push(...emitJsDoc(prop.description));
    const tsType = godotTypeToTs(prop.type, ctx, prop);
    lines.push(emitPropertySignature(prop, tsType));
  }

  if (cls.properties.length > 0 && cls.methods.length > 0) {
    lines.push('');
  }

  // Instance methods (non-static only)
  for (const method of cls.methods) {
    if (method.isStatic) continue;
    lines.push(...emitMethodSignature(method, ctx));
  }

  // Operator overloads
  if (cls.operators.length > 0) {
    lines.push(...emitOperatorOverloads(cls.operators, ctx));
  }

  // Variant convert types: enables `gd.as(value, ClassName)` type narrowing
  if (variantConvertTypes.length > 0) {
    lines.push('');
    lines.push(`  [__variant_converts]: ${variantConvertTypes.join(' | ')};`);
  }

  // Iterator support for array-like types (when item type is known)
  const isArrayLike = variantConvertTypes.some((t) => t.startsWith('Array<'));
  if (isArrayLike && itemType) {
    lines.push('');
    lines.push(`  [Symbol.iterator](): IterableIterator<${itemType}>;`);
  }

  // Anti-dict: override Dictionary members with never to prevent leaking through Object interface
  if (dictMembers && dictMembers.size > 0) {
    const toOverride = [...dictMembers]
      .filter((m) => !ownMembers.has(m))
      .sort();
    if (toOverride.length > 0) {
      lines.push('');
      lines.push(
        '  // Dictionary method overrides (prevent Object interface leaking)',
      );
      for (const m of toOverride) {
        lines.push(`  ${m}: never;`);
      }
    }
  }

  lines.push('}');
  lines.push('');

  lines.push(generateConstructorInterface(cls, className, undefined, ctx));

  return lines.join('\n');
}

/**
 * Generate a constructor interface with call signatures, static methods,
 * enums, and constants from a Godot class XML. Used for value types (Vector2,
 * Color, etc.) and interface classes (Dictionary, Callable).
 *
 * @param cls - The parsed Godot class XML data
 * @param className - The TS class/interface name (may differ from cls.name)
 * @param returnType - The return type for constructor calls (defaults to className)
 */
export function generateConstructorInterface(
  cls: GodotClassXml,
  className: string,
  returnType: string | undefined,
  ctx: TypeContext,
): string {
  const ret = returnType ?? className;
  const lines: string[] = [];

  lines.push(`declare interface ${className}Constructor {`);
  lines.push(`  readonly prototype: ${ret};`);

  // Constructor overloads from XML
  for (const ctor of cls.constructors) {
    lines.push(...emitJsDoc(ctor.description));
    let seenOptional = false;
    const params = ctor.parameters.map((p) => {
      const tsType = godotTypeToTs(p.type, ctx, p);
      if (p.defaultValue !== undefined) seenOptional = true;
      const optional = seenOptional ? '?' : '';
      return `${sanitizeParamName(p.name)}${optional}: ${tsType}`;
    });
    lines.push(`  (${params.join(', ')}): ${ret};`);
  }

  // If no constructors found in XML, add a default one
  if (cls.constructors.length === 0) {
    lines.push(`  (): ${ret};`);
  }

  // Static methods
  for (const method of cls.methods) {
    if (!method.isStatic) continue;
    const sig = emitMethodSignature(method, ctx);
    lines.push(...sig.map((l) => l.replace('  static ', '  ')));
  }

  lines.push(...emitEnumMembers(cls, ctx, ''));
  lines.push(...emitEnumQualifiers(cls, ctx));

  // Non-enum constants
  const nonEnumConstants = cls.constants.filter((c) => !c.enumName);
  if (nonEnumConstants.length > 0) {
    lines.push('');
    for (const c of nonEnumConstants) {
      lines.push(...emitJsDoc(c.description));
      lines.push(`  readonly ${c.name}: ${ret};`);
    }
  }

  lines.push('}');
  lines.push(`declare const ${className}: ${className}Constructor;`);

  return lines.join('\n');
}

/**
 * Generates a TS interface from a GDScript class, used for classes that map
 * to TS built-in interfaces (Object, Array, String, Function).
 */
export function generateInterfaceDeclaration(
  cls: GodotClassXml,
  tsName: string,
  ctx: TypeContext,
): string {
  const lines: string[] = [];

  // Collect variant convert types from single-parameter "from" constructors
  const variantConvertTypes: string[] = [];
  for (const ctor of cls.constructors) {
    if (ctor.parameters.length === 1) {
      const param = ctor.parameters[0]!;
      if (param.name === 'from' || param.name.startsWith('from')) {
        variantConvertTypes.push(godotTypeToTs(param.type, ctx));
      }
    }
  }

  // Class-level JSDoc
  lines.push(...emitJsDoc(cls.briefDescription, ''));
  lines.push(`declare interface ${tsName} {`);

  // Properties (skip static-like things)
  const ifMethodNames = new Set(cls.methods.map((m) => m.name));
  for (const prop of cls.properties) {
    lines.push(...emitJsDoc(prop.description));
    const tsType = godotTypeToTs(prop.type, ctx, prop);
    lines.push(emitPropertySignature(prop, tsType));
  }

  // Property setter/getter methods
  for (const prop of cls.properties) {
    const tsType = godotTypeToTs(prop.type, ctx, prop);
    if (prop.setter && !ifMethodNames.has(prop.setter)) {
      lines.push(`  ${prop.setter}(value: ${tsType}): void;`);
    }
    if (prop.getter && !ifMethodNames.has(prop.getter)) {
      lines.push(`  ${prop.getter}(): ${tsType};`);
    }
  }

  if (cls.properties.length > 0 && cls.methods.length > 0) {
    lines.push('');
  }

  // Methods (skip static and virtual)
  for (const method of cls.methods) {
    if (method.isStatic) continue;
    lines.push(...emitJsDoc(method.description));
    let seenOptional = false;
    const params: string[] = method.parameters.map((p) => {
      const tsType = godotTypeToTs(p.type, ctx, p);
      if (p.defaultValue !== undefined) seenOptional = true;
      const optional = seenOptional ? '?' : '';
      const paramName = sanitizeParamName(p.name);
      return `${paramName}${optional}: ${tsType}`;
    });
    if (method.isVararg) {
      params.push('...args: any[]');
    }
    const returnType = godotTypeToTs(method.returnType, ctx, method.returnEnum);
    const methodName = needsQuoting(method.name)
      ? `'${method.name}'`
      : method.name;
    lines.push(`  ${methodName}(${params.join(', ')}): ${returnType};`);
  }

  // For String interface, add index signature
  if (cls.name === 'String') {
    lines.push('');
    lines.push('  [index: number]: string;');
  }

  // Operator overloads
  if (cls.operators.length > 0) {
    lines.push(...emitOperatorOverloads(cls.operators, ctx));
  }

  // Variant convert types (for Array, Dictionary, etc.)
  if (variantConvertTypes.length > 0) {
    lines.push('');
    lines.push(`  [__variant_converts]: ${variantConvertTypes.join(' | ')};`);
  }

  lines.push('}');
  return lines.join('\n');
}
