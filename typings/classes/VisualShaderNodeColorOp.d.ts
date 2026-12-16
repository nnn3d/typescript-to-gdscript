// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** A {@link Color} operator to be used within the visual shader graph. */
declare class VisualShaderNodeColorOp extends VisualShaderNode {
  /** An operator to be applied to the inputs. */
  operator: _GDNativeEnums.VisualShaderNodeColorOp.Operator;
  set_operator(value: _GDNativeEnums.VisualShaderNodeColorOp.Operator): void;
  get_operator(): _GDNativeEnums.VisualShaderNodeColorOp.Operator;

  // enum Operator
  /** Produce a screen effect with the following formula: */
  static readonly OP_SCREEN: _GDNativeEnums.VisualShaderNodeColorOp.Operator;
  /** Produce a difference effect with the following formula: */
  static readonly OP_DIFFERENCE: _GDNativeEnums.VisualShaderNodeColorOp.Operator;
  /** Produce a darken effect with the following formula: */
  static readonly OP_DARKEN: _GDNativeEnums.VisualShaderNodeColorOp.Operator;
  /** Produce a lighten effect with the following formula: */
  static readonly OP_LIGHTEN: _GDNativeEnums.VisualShaderNodeColorOp.Operator;
  /** Produce an overlay effect with the following formula: */
  static readonly OP_OVERLAY: _GDNativeEnums.VisualShaderNodeColorOp.Operator;
  /** Produce a dodge effect with the following formula: */
  static readonly OP_DODGE: _GDNativeEnums.VisualShaderNodeColorOp.Operator;
  /** Produce a burn effect with the following formula: */
  static readonly OP_BURN: _GDNativeEnums.VisualShaderNodeColorOp.Operator;
  /** Produce a soft light effect with the following formula: */
  static readonly OP_SOFT_LIGHT: _GDNativeEnums.VisualShaderNodeColorOp.Operator;
  /** Produce a hard light effect with the following formula: */
  static readonly OP_HARD_LIGHT: _GDNativeEnums.VisualShaderNodeColorOp.Operator;
  /** Represents the size of the {@link Operator} enum. */
  static readonly OP_MAX: _GDNativeEnums.VisualShaderNodeColorOp.Operator;
  static readonly Operator: typeof _GDNativeEnums.VisualShaderNodeColorOp.Operator;
  static readonly [__native_enum_qualifiers]: Record<"Operator" | "PortType" | "DeepDuplicateMode" | "ConnectFlags", true>;
}

declare interface VisualShaderNodeColorOp extends _GDGetClassStaticProps<typeof VisualShaderNodeColorOp> {}

declare namespace VisualShaderNodeColorOp {
  export type Operator = _GDNativeEnums.VisualShaderNodeColorOp.Operator;
  export type PortType = _GDNativeEnums.VisualShaderNode.PortType;
  export type DeepDuplicateMode = _GDNativeEnums.Resource.DeepDuplicateMode;
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}

declare namespace _GDNativeEnums.VisualShaderNodeColorOp {
  const enum Operator {
    OP_SCREEN = 0,
    OP_DIFFERENCE = 1,
    OP_DARKEN = 2,
    OP_LIGHTEN = 3,
    OP_OVERLAY = 4,
    OP_DODGE = 5,
    OP_BURN = 6,
    OP_SOFT_LIGHT = 7,
    OP_HARD_LIGHT = 8,
    OP_MAX = 9,
  }
}
