// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** Clamps a value within the visual shader graph. */
declare class VisualShaderNodeClamp extends VisualShaderNode {
  /** A type of operands and returned value. */
  op_type: _GDNativeEnums.VisualShaderNodeClamp.OpType;
  set_op_type(value: _GDNativeEnums.VisualShaderNodeClamp.OpType): void;
  get_op_type(): _GDNativeEnums.VisualShaderNodeClamp.OpType;

  // enum OpType
  /** A floating-point scalar. */
  static readonly OP_TYPE_FLOAT: _GDNativeEnums.VisualShaderNodeClamp.OpType;
  /** An integer scalar. */
  static readonly OP_TYPE_INT: _GDNativeEnums.VisualShaderNodeClamp.OpType;
  /** An unsigned integer scalar. */
  static readonly OP_TYPE_UINT: _GDNativeEnums.VisualShaderNodeClamp.OpType;
  /** A 2D vector type. */
  static readonly OP_TYPE_VECTOR_2D: _GDNativeEnums.VisualShaderNodeClamp.OpType;
  /** A 3D vector type. */
  static readonly OP_TYPE_VECTOR_3D: _GDNativeEnums.VisualShaderNodeClamp.OpType;
  /** A 4D vector type. */
  static readonly OP_TYPE_VECTOR_4D: _GDNativeEnums.VisualShaderNodeClamp.OpType;
  /** Represents the size of the {@link OpType} enum. */
  static readonly OP_TYPE_MAX: _GDNativeEnums.VisualShaderNodeClamp.OpType;
  static readonly OpType: typeof _GDNativeEnums.VisualShaderNodeClamp.OpType;
  static readonly [__native_enum_qualifiers]: Record<"OpType" | "PortType" | "DeepDuplicateMode" | "ConnectFlags", true>;
}

declare interface VisualShaderNodeClamp extends _GDGetClassStaticProps<typeof VisualShaderNodeClamp> {}

declare namespace VisualShaderNodeClamp {
  export type OpType = _GDNativeEnums.VisualShaderNodeClamp.OpType;
  export type PortType = _GDNativeEnums.VisualShaderNode.PortType;
  export type DeepDuplicateMode = _GDNativeEnums.Resource.DeepDuplicateMode;
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}

declare namespace _GDNativeEnums.VisualShaderNodeClamp {
  const enum OpType {
    OP_TYPE_FLOAT = 0,
    OP_TYPE_INT = 1,
    OP_TYPE_UINT = 2,
    OP_TYPE_VECTOR_2D = 3,
    OP_TYPE_VECTOR_3D = 4,
    OP_TYPE_VECTOR_4D = 5,
    OP_TYPE_MAX = 6,
  }
}
