// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** A base type for the nodes that perform vector operations within the visual shader graph. */
declare class VisualShaderNodeVectorBase extends VisualShaderNode {
  /** A vector type that this operation is performed on. */
  op_type: _GDNativeEnums.VisualShaderNodeVectorBase.OpType;
  set_op_type(value: _GDNativeEnums.VisualShaderNodeVectorBase.OpType): void;
  get_op_type(): _GDNativeEnums.VisualShaderNodeVectorBase.OpType;

  // enum OpType
  /** A 2D vector type. */
  static readonly OP_TYPE_VECTOR_2D: _GDNativeEnums.VisualShaderNodeVectorBase.OpType;
  /** A 3D vector type. */
  static readonly OP_TYPE_VECTOR_3D: _GDNativeEnums.VisualShaderNodeVectorBase.OpType;
  /** A 4D vector type. */
  static readonly OP_TYPE_VECTOR_4D: _GDNativeEnums.VisualShaderNodeVectorBase.OpType;
  /** Represents the size of the {@link OpType} enum. */
  static readonly OP_TYPE_MAX: _GDNativeEnums.VisualShaderNodeVectorBase.OpType;
  static readonly OpType: typeof _GDNativeEnums.VisualShaderNodeVectorBase.OpType;
  static readonly [__native_enum_qualifiers]: Record<"OpType" | "PortType" | "DeepDuplicateMode" | "ConnectFlags", true>;
}

declare interface VisualShaderNodeVectorBase extends _GDGetClassStaticProps<typeof VisualShaderNodeVectorBase> {}

declare namespace VisualShaderNodeVectorBase {
  export type OpType = _GDNativeEnums.VisualShaderNodeVectorBase.OpType;
  export type PortType = _GDNativeEnums.VisualShaderNode.PortType;
  export type DeepDuplicateMode = _GDNativeEnums.Resource.DeepDuplicateMode;
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}

declare namespace _GDNativeEnums.VisualShaderNodeVectorBase {
  const enum OpType {
    OP_TYPE_VECTOR_2D = 0,
    OP_TYPE_VECTOR_3D = 1,
    OP_TYPE_VECTOR_4D = 2,
    OP_TYPE_MAX = 3,
  }
}
