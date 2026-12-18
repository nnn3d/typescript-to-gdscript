import ts from 'typescript';
import { NATIVE_ENUM_NAMESPACE } from '../../typings/class-enums.ts';
import {
  gdClassSpelling,
  isAmbient,
  resolvedDeclarations,
} from '../common/gd-names.ts';
import {
  isNativeEnumNamespace,
  nativeEnumOwner,
} from '../common/native-enum-types.ts';
import type { TransformerDelegate } from './transformer-types.ts';
import { effectiveNode } from './effective-parent.ts';

const NATIVE_ENUM_ACCESS_ERROR =
  'Native enum groups require direct dot access through the class. Use Class.Enum.MEMBER or the flat enum constant.';

function nativeEnumDeclaration(type: ts.Type): ts.EnumDeclaration | undefined {
  // Both the group and its numeric members have the enum's symbol. Only
  // the group has an object type.
  if (!(type.flags & ts.TypeFlags.Object)) return;
  return type
    .getSymbol()
    ?.getDeclarations()
    ?.find(
      (declaration): declaration is ts.EnumDeclaration =>
        ts.isEnumDeclaration(declaration) &&
        nativeEnumOwner(declaration) !== null,
    );
}

export function checkNativeEnumNamespaceReference(
  t: TransformerDelegate,
  node: ts.Node,
): void {
  if (
    ts.isIdentifier(node) &&
    node.text === NATIVE_ENUM_NAMESPACE &&
    resolvedDeclarations(t.ctx.checker, node).some(isNativeEnumNamespace)
  ) {
    t.addDiagnostic(
      node,
      'error',
      `\`${NATIVE_ENUM_NAMESPACE}\` is internal. Use the public enum on the Godot class, such as AnimationPlayer.AnimationProcessCallback.`,
    );
  }
}

function unwrapReceiver(node: ts.Expression): ts.Expression {
  while (
    ts.isParenthesizedExpression(node) ||
    ts.isAsExpression(node) ||
    ts.isSatisfiesExpression(node) ||
    ts.isNonNullExpression(node)
  ) {
    node = node.expression;
  }
  return node;
}

function isStaticReceiver(
  t: TransformerDelegate,
  node: ts.Expression,
  enumFile: ts.SourceFile,
): boolean {
  const receiver = unwrapReceiver(node);
  const { checker, registry } = t.ctx;
  if (
    receiver.kind === ts.SyntaxKind.ThisKeyword ||
    receiver.kind === ts.SyntaxKind.SuperKeyword
  ) {
    return true;
  }
  if (ts.isCallExpression(receiver)) {
    const callee = receiver.expression;
    return (
      ts.isIdentifier(callee) &&
      callee.text === 'preload' &&
      resolvedDeclarations(checker, callee).some(isAmbient)
    );
  }
  if (ts.isElementAccessExpression(receiver)) return false;
  if (
    ts.isPropertyAccessExpression(receiver) &&
    !isStaticReceiver(t, receiver.expression, enumFile)
  ) {
    return false;
  }

  const declarations = resolvedDeclarations(checker, receiver);
  if (declarations.some(ts.isClassDeclaration)) return true;
  if (
    declarations.some((declaration) => {
      if (!ts.isVariableDeclaration(declaration)) return false;
      const list = declaration.parent;
      if (
        !ts.isVariableDeclarationList(list) ||
        !(list.flags & ts.NodeFlags.Const)
      ) {
        return false;
      }
      const scope = list.parent.parent;
      // These declarations emit GDScript constants. Local TS consts emit vars.
      return (
        !isAmbient(declaration) &&
        (ts.isSourceFile(scope) || ts.isModuleBlock(scope))
      );
    })
  ) {
    return true;
  }
  if (!ts.isIdentifier(receiver) || !declarations.some(isAmbient)) return false;

  // Built-in singletons and value types can be declared as consts in TS.
  const name = gdClassSpelling(receiver.text, declarations);
  return (
    declarations.some((d) => d.getSourceFile() === enumFile) ||
    !!(registry?.hasClass(name) || registry?.isConstructor(name))
  );
}

function isNativeEnumProperty(
  property: ts.Symbol | undefined,
  declaration: ts.EnumDeclaration,
): boolean {
  // The generator declares each group next to its engine property. A user
  // property typed with the same enum object has its own runtime semantics.
  const enumFile = declaration.getSourceFile();
  return (
    property?.declarations?.some(
      (d) =>
        (ts.isPropertyDeclaration(d) || ts.isPropertySignature(d)) &&
        d.getSourceFile() === enumFile,
    ) ?? false
  );
}

export function checkNativeEnumAccess(
  t: TransformerDelegate,
  node: ts.PropertyAccessExpression | ts.ElementAccessExpression,
  type: ts.Type,
  receiverType: ts.Type,
): void {
  const { checker } = t.ctx;
  const key = ts.isElementAccessExpression(node)
    ? checker.getTypeAtLocation(node.argumentExpression)
    : undefined;
  if (key?.isUnion()) {
    // The result type can mix enum groups with ordinary constants. Check
    // each key against its property on the receiver.
    for (const candidate of key.types) {
      if (!candidate.isStringLiteral()) continue;
      const property = checker.getPropertyOfType(receiverType, candidate.value);
      if (!property) continue;
      const propertyType = checker.getTypeOfSymbolAtLocation(property, node);
      const types = propertyType.isUnion()
        ? propertyType.types
        : [propertyType];
      if (
        types.some((part) => {
          const declaration = nativeEnumDeclaration(part);
          return declaration && isNativeEnumProperty(property, declaration);
        })
      ) {
        t.addDiagnostic(
          node,
          'error',
          `${NATIVE_ENUM_ACCESS_ERROR} Computed key can select \`${candidate.value}\`.`,
        );
        break;
      }
    }
    return;
  }

  const declaration = nativeEnumDeclaration(type);
  if (!declaration) return;
  const name = ts.isPropertyAccessExpression(node)
    ? node.name.text
    : key?.isStringLiteral()
      ? key.value
      : undefined;
  if (name === undefined) return;

  const property = checker.getPropertyOfType(receiverType, name);
  if (!isNativeEnumProperty(property, declaration)) return;

  // Godot only resolves the group statically when both accesses use dots.
  // Check both links here so Class['Enum']['MEMBER'] gets one diagnostic.
  const group = effectiveNode(node);
  if (
    ts.isElementAccessExpression(node) ||
    (ts.isElementAccessExpression(group.parent) &&
      group.parent.expression === group) ||
    !isStaticReceiver(t, node.expression, declaration.getSourceFile())
  ) {
    t.addDiagnostic(node, 'error', NATIVE_ENUM_ACCESS_ERROR);
  }
}
