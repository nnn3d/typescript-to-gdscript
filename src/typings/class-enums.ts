import type { GodotClassXml } from './xml-parser.ts';

export const NATIVE_ENUM_NAMESPACE = '_GDNativeEnums';

export interface ClassEnumType {
  name: string;
  isBitfield: boolean;
}

function enumIdentifier(name: string): string {
  // Keep Godot's usual PascalCase. Prefix other names to avoid TS keywords.
  return /^[A-Z]/.test(name) ? name : `_${name}`;
}

export function godotEnumIdentifier(name: string): string {
  return name.startsWith('_') ? name.slice(1) : name;
}

function enumNamespace(owner: string): string {
  return `${NATIVE_ENUM_NAMESPACE}.${enumIdentifier(owner)}`;
}

export function collectClassEnumTypes(
  classes: Iterable<GodotClassXml>,
): Map<string, ClassEnumType> {
  const types = new Map<string, ClassEnumType>();
  for (const cls of classes) {
    if (cls.name.startsWith('@') || cls.enums.length === 0) continue;
    const bitfields = new Set(
      cls.constants.filter((c) => c.isBitfield).map((c) => c.enumName),
    );
    for (const group of cls.enums) {
      types.set(`${cls.name}.${group.name}`, {
        name: `${enumNamespace(cls.name)}.${enumIdentifier(group.name)}`,
        isBitfield: bitfields.has(group.name),
      });
    }
  }
  return types;
}

export function emitClassEnumDeclaration(cls: GodotClassXml): string {
  if (cls.enums.length === 0) return '';

  const lines = [`declare namespace ${enumNamespace(cls.name)} {`];
  for (const group of cls.enums) {
    lines.push(`  const enum ${enumIdentifier(group.name)} {`);
    for (const { name, value } of group.values) {
      lines.push(`    ${name} = ${value},`);
    }
    lines.push('  }');
  }
  lines.push('}');
  return lines.join('\n');
}

export function emitClassEnumTypeAliases(
  className: string,
  enumOwners: Iterable<readonly [name: string, owner: string]>,
): string {
  const aliases = [...enumOwners].map(([name, owner]) => {
    const alias = enumIdentifier(name);
    return `  export type ${alias} = ${enumNamespace(owner)}.${alias};`;
  });
  if (!aliases.length) return '';
  return [`declare namespace ${className} {`, ...aliases, '}'].join('\n');
}
