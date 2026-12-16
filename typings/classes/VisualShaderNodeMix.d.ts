// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** Linearly interpolates between two values within the visual shader graph. */
declare class VisualShaderNodeMix extends VisualShaderNode {
  /** A type of operands and returned value. */
  op_type: _GDNativeEnums.VisualShaderNodeMix.OpType;
  set_op_type(value: _GDNativeEnums.VisualShaderNodeMix.OpType): void;
  get_op_type(): _GDNativeEnums.VisualShaderNodeMix.OpType;

  // enum OpType
  /** A floating-point scalar. */
  static readonly OP_TYPE_SCALAR: _GDNativeEnums.VisualShaderNodeMix.OpType;
  /** A 2D vector type. */
  static readonly OP_TYPE_VECTOR_2D: _GDNativeEnums.VisualShaderNodeMix.OpType;
  /** The `a` and `b` ports use a 2D vector type. The `weight` port uses a scalar type. */
  static readonly OP_TYPE_VECTOR_2D_SCALAR: _GDNativeEnums.VisualShaderNodeMix.OpType;
  /** A 3D vector type. */
  static readonly OP_TYPE_VECTOR_3D: _GDNativeEnums.VisualShaderNodeMix.OpType;
  /** The `a` and `b` ports use a 3D vector type. The `weight` port uses a scalar type. */
  static readonly OP_TYPE_VECTOR_3D_SCALAR: _GDNativeEnums.VisualShaderNodeMix.OpType;
  /** A 4D vector type. */
  static readonly OP_TYPE_VECTOR_4D: _GDNativeEnums.VisualShaderNodeMix.OpType;
  /** The `a` and `b` ports use a 4D vector type. The `weight` port uses a scalar type. */
  static readonly OP_TYPE_VECTOR_4D_SCALAR: _GDNativeEnums.VisualShaderNodeMix.OpType;
  /** Represents the size of the {@link OpType} enum. */
  static readonly OP_TYPE_MAX: _GDNativeEnums.VisualShaderNodeMix.OpType;
  static readonly OpType: typeof _GDNativeEnums.VisualShaderNodeMix.OpType;
  static readonly [__native_enum_qualifiers]: Record<"OpType" | "PortType" | "DeepDuplicateMode" | "ConnectFlags", true>;
}

declare interface VisualShaderNodeMix extends _GDGetClassStaticProps<typeof VisualShaderNodeMix> {}

declare namespace VisualShaderNodeMix {
  export type OpType = _GDNativeEnums.VisualShaderNodeMix.OpType;
  export type PortType = _GDNativeEnums.VisualShaderNode.PortType;
  export type DeepDuplicateMode = _GDNativeEnums.Resource.DeepDuplicateMode;
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}

declare namespace _GDNativeEnums.VisualShaderNodeMix {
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
