// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** Calculates a Step function within the visual shader graph. */
declare class VisualShaderNodeStep extends VisualShaderNode {
  /** A type of operands and returned value. */
  op_type: _GDNativeEnums.VisualShaderNodeStep.OpType;
  set_op_type(value: _GDNativeEnums.VisualShaderNodeStep.OpType): void;
  get_op_type(): _GDNativeEnums.VisualShaderNodeStep.OpType;

  // enum OpType
  /** A floating-point scalar type. */
  static readonly OP_TYPE_SCALAR: _GDNativeEnums.VisualShaderNodeStep.OpType;
  /** A 2D vector type. */
  static readonly OP_TYPE_VECTOR_2D: _GDNativeEnums.VisualShaderNodeStep.OpType;
  /** The `x` port uses a 2D vector type, while the `edge` port uses a floating-point scalar type. */
  static readonly OP_TYPE_VECTOR_2D_SCALAR: _GDNativeEnums.VisualShaderNodeStep.OpType;
  /** A 3D vector type. */
  static readonly OP_TYPE_VECTOR_3D: _GDNativeEnums.VisualShaderNodeStep.OpType;
  /** The `x` port uses a 3D vector type, while the `edge` port uses a floating-point scalar type. */
  static readonly OP_TYPE_VECTOR_3D_SCALAR: _GDNativeEnums.VisualShaderNodeStep.OpType;
  /** A 4D vector type. */
  static readonly OP_TYPE_VECTOR_4D: _GDNativeEnums.VisualShaderNodeStep.OpType;
  /** The `a` and `b` ports use a 4D vector type. The `weight` port uses a scalar type. */
  static readonly OP_TYPE_VECTOR_4D_SCALAR: _GDNativeEnums.VisualShaderNodeStep.OpType;
  /** Represents the size of the {@link OpType} enum. */
  static readonly OP_TYPE_MAX: _GDNativeEnums.VisualShaderNodeStep.OpType;
  static readonly OpType: typeof _GDNativeEnums.VisualShaderNodeStep.OpType;
  static readonly [__native_enum_qualifiers]: Record<"OpType" | "PortType" | "DeepDuplicateMode" | "ConnectFlags", true>;
}

declare interface VisualShaderNodeStep extends _GDGetClassStaticProps<typeof VisualShaderNodeStep> {}

declare namespace VisualShaderNodeStep {
  export type OpType = _GDNativeEnums.VisualShaderNodeStep.OpType;
  export type PortType = _GDNativeEnums.VisualShaderNode.PortType;
  export type DeepDuplicateMode = _GDNativeEnums.Resource.DeepDuplicateMode;
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}

declare namespace _GDNativeEnums.VisualShaderNodeStep {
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
