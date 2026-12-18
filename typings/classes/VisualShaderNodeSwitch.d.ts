// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** A selector function for use within the visual shader graph. */
declare class VisualShaderNodeSwitch extends VisualShaderNode {
  /** A type of operands and returned value. */
  op_type: VisualShaderNodeSwitch.OpType;
  set_op_type(value: VisualShaderNodeSwitch.OpType): void;
  get_op_type(): VisualShaderNodeSwitch.OpType;

  // enum OpType
  /** A floating-point scalar. */
  static readonly OP_TYPE_FLOAT: VisualShaderNodeSwitch.OpType;
  /** An integer scalar. */
  static readonly OP_TYPE_INT: VisualShaderNodeSwitch.OpType;
  /** An unsigned integer scalar. */
  static readonly OP_TYPE_UINT: VisualShaderNodeSwitch.OpType;
  /** A 2D vector type. */
  static readonly OP_TYPE_VECTOR_2D: VisualShaderNodeSwitch.OpType;
  /** A 3D vector type. */
  static readonly OP_TYPE_VECTOR_3D: VisualShaderNodeSwitch.OpType;
  /** A 4D vector type. */
  static readonly OP_TYPE_VECTOR_4D: VisualShaderNodeSwitch.OpType;
  /** A boolean type. */
  static readonly OP_TYPE_BOOLEAN: VisualShaderNodeSwitch.OpType;
  /** A transform type. */
  static readonly OP_TYPE_TRANSFORM: VisualShaderNodeSwitch.OpType;
  /** Represents the size of the {@link OpType} enum. */
  static readonly OP_TYPE_MAX: VisualShaderNodeSwitch.OpType;
  static readonly OpType: typeof _GDNativeEnums.VisualShaderNodeSwitch.OpType;
  static readonly [__native_enum_qualifiers]: Record<"OpType" | "PortType" | "DeepDuplicateMode" | "ConnectFlags", true>;
}

declare interface VisualShaderNodeSwitch extends _GDGetClassStaticProps<typeof VisualShaderNodeSwitch> {}

declare namespace VisualShaderNodeSwitch {
  export type OpType = _GDNativeEnums.VisualShaderNodeSwitch.OpType;
  export type PortType = _GDNativeEnums.VisualShaderNode.PortType;
  export type DeepDuplicateMode = _GDNativeEnums.Resource.DeepDuplicateMode;
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}

declare namespace _GDNativeEnums.VisualShaderNodeSwitch {
  const enum OpType {
    OP_TYPE_FLOAT = 0,
    OP_TYPE_INT = 1,
    OP_TYPE_UINT = 2,
    OP_TYPE_VECTOR_2D = 3,
    OP_TYPE_VECTOR_3D = 4,
    OP_TYPE_VECTOR_4D = 5,
    OP_TYPE_BOOLEAN = 6,
    OP_TYPE_TRANSFORM = 7,
    OP_TYPE_MAX = 8,
  }
}
