// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** A {@link Transform3D} operator to be used within the visual shader graph. */
declare class VisualShaderNodeTransformOp extends VisualShaderNode {
  /** The type of the operation to be performed on the transforms. */
  operator: VisualShaderNodeTransformOp.Operator;
  set_operator(value: VisualShaderNodeTransformOp.Operator): void;
  get_operator(): VisualShaderNodeTransformOp.Operator;

  // enum Operator
  /** Multiplies transform `a` by the transform `b`. */
  static readonly OP_AxB: VisualShaderNodeTransformOp.Operator;
  /** Multiplies transform `b` by the transform `a`. */
  static readonly OP_BxA: VisualShaderNodeTransformOp.Operator;
  /** Performs a component-wise multiplication of transform `a` by the transform `b`. */
  static readonly OP_AxB_COMP: VisualShaderNodeTransformOp.Operator;
  /** Performs a component-wise multiplication of transform `b` by the transform `a`. */
  static readonly OP_BxA_COMP: VisualShaderNodeTransformOp.Operator;
  /** Adds two transforms. */
  static readonly OP_ADD: VisualShaderNodeTransformOp.Operator;
  /** Subtracts the transform `a` from the transform `b`. */
  static readonly OP_A_MINUS_B: VisualShaderNodeTransformOp.Operator;
  /** Subtracts the transform `b` from the transform `a`. */
  static readonly OP_B_MINUS_A: VisualShaderNodeTransformOp.Operator;
  /** Divides the transform `a` by the transform `b`. */
  static readonly OP_A_DIV_B: VisualShaderNodeTransformOp.Operator;
  /** Divides the transform `b` by the transform `a`. */
  static readonly OP_B_DIV_A: VisualShaderNodeTransformOp.Operator;
  /** Represents the size of the {@link Operator} enum. */
  static readonly OP_MAX: VisualShaderNodeTransformOp.Operator;
  static readonly Operator: typeof _GDNativeEnums.VisualShaderNodeTransformOp.Operator;
  static readonly [__native_enum_qualifiers]: Record<"Operator" | "PortType" | "DeepDuplicateMode" | "ConnectFlags", true>;
}

declare interface VisualShaderNodeTransformOp extends _GDGetClassStaticProps<typeof VisualShaderNodeTransformOp> {}

declare namespace VisualShaderNodeTransformOp {
  export type Operator = _GDNativeEnums.VisualShaderNodeTransformOp.Operator;
  export type PortType = _GDNativeEnums.VisualShaderNode.PortType;
  export type DeepDuplicateMode = _GDNativeEnums.Resource.DeepDuplicateMode;
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}

declare namespace _GDNativeEnums.VisualShaderNodeTransformOp {
  const enum Operator {
    OP_AxB = 0,
    OP_BxA = 1,
    OP_AxB_COMP = 2,
    OP_BxA_COMP = 3,
    OP_ADD = 4,
    OP_A_MINUS_B = 5,
    OP_B_MINUS_A = 6,
    OP_A_DIV_B = 7,
    OP_B_DIV_A = 8,
    OP_MAX = 9,
  }
}
