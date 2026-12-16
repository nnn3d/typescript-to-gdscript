// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** Performs a fused multiply-add operation within the visual shader graph. */
declare class VisualShaderNodeMultiplyAdd extends VisualShaderNode {
  /** A type of operands and returned value. */
  op_type: _GDNativeEnums.VisualShaderNodeMultiplyAdd.OpType;
  set_op_type(value: _GDNativeEnums.VisualShaderNodeMultiplyAdd.OpType): void;
  get_op_type(): _GDNativeEnums.VisualShaderNodeMultiplyAdd.OpType;

  // enum OpType
  /** A floating-point scalar type. */
  static readonly OP_TYPE_SCALAR: _GDNativeEnums.VisualShaderNodeMultiplyAdd.OpType;
  /** A 2D vector type. */
  static readonly OP_TYPE_VECTOR_2D: _GDNativeEnums.VisualShaderNodeMultiplyAdd.OpType;
  /** A 3D vector type. */
  static readonly OP_TYPE_VECTOR_3D: _GDNativeEnums.VisualShaderNodeMultiplyAdd.OpType;
  /** A 4D vector type. */
  static readonly OP_TYPE_VECTOR_4D: _GDNativeEnums.VisualShaderNodeMultiplyAdd.OpType;
  /** Represents the size of the {@link OpType} enum. */
  static readonly OP_TYPE_MAX: _GDNativeEnums.VisualShaderNodeMultiplyAdd.OpType;
  static readonly OpType: typeof _GDNativeEnums.VisualShaderNodeMultiplyAdd.OpType;
  static readonly [__native_enum_qualifiers]: Record<"OpType" | "PortType" | "DeepDuplicateMode" | "ConnectFlags", true>;
}

declare interface VisualShaderNodeMultiplyAdd extends _GDGetClassStaticProps<typeof VisualShaderNodeMultiplyAdd> {}

declare namespace VisualShaderNodeMultiplyAdd {
  export type OpType = _GDNativeEnums.VisualShaderNodeMultiplyAdd.OpType;
  export type PortType = _GDNativeEnums.VisualShaderNode.PortType;
  export type DeepDuplicateMode = _GDNativeEnums.Resource.DeepDuplicateMode;
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}

declare namespace _GDNativeEnums.VisualShaderNodeMultiplyAdd {
  const enum OpType {
    OP_TYPE_SCALAR = 0,
    OP_TYPE_VECTOR_2D = 1,
    OP_TYPE_VECTOR_3D = 2,
    OP_TYPE_VECTOR_4D = 3,
    OP_TYPE_MAX = 4,
  }
}
