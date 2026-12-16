import ts from 'typescript';
import {
  godotEnumIdentifier,
  NATIVE_ENUM_NAMESPACE,
} from '../../typings/class-enums.ts';
import type { GodotClassRegistry } from '../../typings/godot-registry.ts';

export function isNativeEnumNamespace(node: ts.Node): boolean {
  return (
    ts.isModuleDeclaration(node) &&
    ts.isSourceFile(node.parent) &&
    node.parent.isDeclarationFile &&
    node.name.text === NATIVE_ENUM_NAMESPACE
  );
}

export function nativeEnumOwner(
  declaration: ts.EnumDeclaration,
): ts.ModuleDeclaration | null {
  if (!ts.isModuleBlock(declaration.parent)) return null;
  const owner = declaration.parent.parent;
  return isNativeEnumNamespace(owner.parent) ? owner : null;
}

export function classifyNativeEnumType(
  declaration: ts.Declaration,
  checker: ts.TypeChecker,
  registry?: GodotClassRegistry,
): string | null | undefined {
  // Direct references already get a source diagnostic. Drop the hint even
  // when the caller emits output with diagnostics.
  if (ts.isEnumDeclaration(declaration) && nativeEnumOwner(declaration)) {
    return null;
  }
  if (
    !ts.isTypeAliasDeclaration(declaration) ||
    !declaration.getSourceFile().isDeclarationFile ||
    !ts.isModuleBlock(declaration.parent) ||
    !ts.isTypeReferenceNode(declaration.type) ||
    !ts.isQualifiedName(declaration.type.typeName)
  ) {
    return undefined;
  }

  const targets = checker
    .getSymbolAtLocation(declaration.type.typeName)
    ?.getDeclarations();
  for (const target of targets ?? []) {
    if (!ts.isEnumDeclaration(target)) continue;
    const owner = nativeEnumOwner(target);
    if (!owner) continue;

    const className = godotEnumIdentifier(owner.name.text);
    const enumName = godotEnumIdentifier(target.name.text);
    if (
      registry &&
      !registry.getClass(className)?.enums.some((e) => e.name === enumName)
    ) {
      return null;
    }
    return `${className}.${enumName}`;
  }
  return undefined;
}
