// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** Multiplies a {@link Transform3D} and a {@link Vector3} within the visual shader graph. */
declare class VisualShaderNodeTransformVecMult extends VisualShaderNode {
  /** The multiplication type to be performed. */
  operator: _GDNativeEnums.VisualShaderNodeTransformVecMult.Operator;
  set_operator(value: _GDNativeEnums.VisualShaderNodeTransformVecMult.Operator): void;
  get_operator(): _GDNativeEnums.VisualShaderNodeTransformVecMult.Operator;

  // enum Operator
  /** Multiplies transform `a` by the vector `b`. */
  static readonly OP_AxB: _GDNativeEnums.VisualShaderNodeTransformVecMult.Operator;
  /** Multiplies vector `b` by the transform `a`. */
  static readonly OP_BxA: _GDNativeEnums.VisualShaderNodeTransformVecMult.Operator;
  /** Multiplies transform `a` by the vector `b`, skipping the last row and column of the transform. */
  static readonly OP_3x3_AxB: _GDNativeEnums.VisualShaderNodeTransformVecMult.Operator;
  /** Multiplies vector `b` by the transform `a`, skipping the last row and column of the transform. */
  static readonly OP_3x3_BxA: _GDNativeEnums.VisualShaderNodeTransformVecMult.Operator;
  /** Represents the size of the {@link Operator} enum. */
  static readonly OP_MAX: _GDNativeEnums.VisualShaderNodeTransformVecMult.Operator;
  static readonly Operator: typeof _GDNativeEnums.VisualShaderNodeTransformVecMult.Operator;
  static readonly [__native_enum_qualifiers]: Record<"Operator" | "PortType" | "DeepDuplicateMode" | "ConnectFlags", true>;
}

declare interface VisualShaderNodeTransformVecMult extends _GDGetClassStaticProps<typeof VisualShaderNodeTransformVecMult> {}

declare namespace VisualShaderNodeTransformVecMult {
  export type Operator = _GDNativeEnums.VisualShaderNodeTransformVecMult.Operator;
  export type PortType = _GDNativeEnums.VisualShaderNode.PortType;
  export type DeepDuplicateMode = _GDNativeEnums.Resource.DeepDuplicateMode;
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}

declare namespace _GDNativeEnums.VisualShaderNodeTransformVecMult {
  const enum Operator {
    OP_AxB = 0,
    OP_BxA = 1,
    OP_3x3_AxB = 2,
    OP_3x3_BxA = 3,
    OP_MAX = 4,
  }
}
