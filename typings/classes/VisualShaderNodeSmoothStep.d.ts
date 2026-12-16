// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** Calculates a SmoothStep function within the visual shader graph. */
declare class VisualShaderNodeSmoothStep extends VisualShaderNode {
  /** A type of operands and returned value. */
  op_type: _GDNativeEnums.VisualShaderNodeSmoothStep.OpType;
  set_op_type(value: _GDNativeEnums.VisualShaderNodeSmoothStep.OpType): void;
  get_op_type(): _GDNativeEnums.VisualShaderNodeSmoothStep.OpType;

  // enum OpType
  /** A floating-point scalar type. */
  static readonly OP_TYPE_SCALAR: _GDNativeEnums.VisualShaderNodeSmoothStep.OpType;
  /** A 2D vector type. */
  static readonly OP_TYPE_VECTOR_2D: _GDNativeEnums.VisualShaderNodeSmoothStep.OpType;
  /** The `x` port uses a 2D vector type. The first two ports use a floating-point scalar type. */
  static readonly OP_TYPE_VECTOR_2D_SCALAR: _GDNativeEnums.VisualShaderNodeSmoothStep.OpType;
  /** A 3D vector type. */
  static readonly OP_TYPE_VECTOR_3D: _GDNativeEnums.VisualShaderNodeSmoothStep.OpType;
  /** The `x` port uses a 3D vector type. The first two ports use a floating-point scalar type. */
  static readonly OP_TYPE_VECTOR_3D_SCALAR: _GDNativeEnums.VisualShaderNodeSmoothStep.OpType;
  /** A 4D vector type. */
  static readonly OP_TYPE_VECTOR_4D: _GDNativeEnums.VisualShaderNodeSmoothStep.OpType;
  /** The `a` and `b` ports use a 4D vector type. The `weight` port uses a scalar type. */
  static readonly OP_TYPE_VECTOR_4D_SCALAR: _GDNativeEnums.VisualShaderNodeSmoothStep.OpType;
  /** Represents the size of the {@link OpType} enum. */
  static readonly OP_TYPE_MAX: _GDNativeEnums.VisualShaderNodeSmoothStep.OpType;
  static readonly OpType: typeof _GDNativeEnums.VisualShaderNodeSmoothStep.OpType;
  static readonly [__native_enum_qualifiers]: Record<"OpType" | "PortType" | "DeepDuplicateMode" | "ConnectFlags", true>;
}

declare interface VisualShaderNodeSmoothStep extends _GDGetClassStaticProps<typeof VisualShaderNodeSmoothStep> {}

declare namespace VisualShaderNodeSmoothStep {
  export type OpType = _GDNativeEnums.VisualShaderNodeSmoothStep.OpType;
  export type PortType = _GDNativeEnums.VisualShaderNode.PortType;
  export type DeepDuplicateMode = _GDNativeEnums.Resource.DeepDuplicateMode;
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}

declare namespace _GDNativeEnums.VisualShaderNodeSmoothStep {
  const enum OpType {
    OP_TYPE_SCALAR = 0,
    OP_TYPE_VECTOR_2D = 1,
    OP_TYPE_VECTOR_2D_SCALAR = 2,
    OP_TYPE_VECTOR_3D = 3,
    OP_TYPE_VECTOR_3D_SCALAR = 4,
    OP_TYPE_VECTOR_4D = 5,
    OP_TYPE_VECTOR_4D_SCALAR = 6,
    OP_TYPE_MAX = 7,
  }
}
