// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** A visual shader node for remap function. */
declare class VisualShaderNodeRemap extends VisualShaderNode {
  op_type: _GDNativeEnums.VisualShaderNodeRemap.OpType;
  set_op_type(value: _GDNativeEnums.VisualShaderNodeRemap.OpType): void;
  get_op_type(): _GDNativeEnums.VisualShaderNodeRemap.OpType;

  // enum OpType
  /** A floating-point scalar type. */
  static readonly OP_TYPE_SCALAR: _GDNativeEnums.VisualShaderNodeRemap.OpType;
  /** A 2D vector type. */
  static readonly OP_TYPE_VECTOR_2D: _GDNativeEnums.VisualShaderNodeRemap.OpType;
  /**
   * The `value` port uses a 2D vector type, while the `input min`, `input max`, `output min`, and `output max` ports use a floating-point scalar type.
   */
  static readonly OP_TYPE_VECTOR_2D_SCALAR: _GDNativeEnums.VisualShaderNodeRemap.OpType;
  /** A 3D vector type. */
  static readonly OP_TYPE_VECTOR_3D: _GDNativeEnums.VisualShaderNodeRemap.OpType;
  /**
   * The `value` port uses a 3D vector type, while the `input min`, `input max`, `output min`, and `output max` ports use a floating-point scalar type.
   */
  static readonly OP_TYPE_VECTOR_3D_SCALAR: _GDNativeEnums.VisualShaderNodeRemap.OpType;
  /** A 4D vector type. */
  static readonly OP_TYPE_VECTOR_4D: _GDNativeEnums.VisualShaderNodeRemap.OpType;
  /**
   * The `value` port uses a 4D vector type, while the `input min`, `input max`, `output min`, and `output max` ports use a floating-point scalar type.
   */
  static readonly OP_TYPE_VECTOR_4D_SCALAR: _GDNativeEnums.VisualShaderNodeRemap.OpType;
  /** Represents the size of the {@link OpType} enum. */
  static readonly OP_TYPE_MAX: _GDNativeEnums.VisualShaderNodeRemap.OpType;
  static readonly OpType: typeof _GDNativeEnums.VisualShaderNodeRemap.OpType;
  static readonly [__native_enum_qualifiers]: Record<"OpType" | "PortType" | "DeepDuplicateMode" | "ConnectFlags", true>;
}

declare interface VisualShaderNodeRemap extends _GDGetClassStaticProps<typeof VisualShaderNodeRemap> {}

declare namespace VisualShaderNodeRemap {
  export type OpType = _GDNativeEnums.VisualShaderNodeRemap.OpType;
  export type PortType = _GDNativeEnums.VisualShaderNode.PortType;
  export type DeepDuplicateMode = _GDNativeEnums.Resource.DeepDuplicateMode;
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}

declare namespace _GDNativeEnums.VisualShaderNodeRemap {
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
