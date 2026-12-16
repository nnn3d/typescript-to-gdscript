// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** Visual shader node for randomizing particle values. */
declare class VisualShaderNodeParticleRandomness extends VisualShaderNode {
  /** A type of operands and returned value. */
  op_type: _GDNativeEnums.VisualShaderNodeParticleRandomness.OpType;
  set_op_type(value: _GDNativeEnums.VisualShaderNodeParticleRandomness.OpType): void;
  get_op_type(): _GDNativeEnums.VisualShaderNodeParticleRandomness.OpType;

  // enum OpType
  /** A floating-point scalar. */
  static readonly OP_TYPE_SCALAR: _GDNativeEnums.VisualShaderNodeParticleRandomness.OpType;
  /** A 2D vector type. */
  static readonly OP_TYPE_VECTOR_2D: _GDNativeEnums.VisualShaderNodeParticleRandomness.OpType;
  /** A 3D vector type. */
  static readonly OP_TYPE_VECTOR_3D: _GDNativeEnums.VisualShaderNodeParticleRandomness.OpType;
  /** A 4D vector type. */
  static readonly OP_TYPE_VECTOR_4D: _GDNativeEnums.VisualShaderNodeParticleRandomness.OpType;
  /** Represents the size of the {@link OpType} enum. */
  static readonly OP_TYPE_MAX: _GDNativeEnums.VisualShaderNodeParticleRandomness.OpType;
  static readonly OpType: typeof _GDNativeEnums.VisualShaderNodeParticleRandomness.OpType;
  static readonly [__native_enum_qualifiers]: Record<"OpType" | "PortType" | "DeepDuplicateMode" | "ConnectFlags", true>;
}

declare interface VisualShaderNodeParticleRandomness extends _GDGetClassStaticProps<typeof VisualShaderNodeParticleRandomness> {}

declare namespace VisualShaderNodeParticleRandomness {
  export type OpType = _GDNativeEnums.VisualShaderNodeParticleRandomness.OpType;
  export type PortType = _GDNativeEnums.VisualShaderNode.PortType;
  export type DeepDuplicateMode = _GDNativeEnums.Resource.DeepDuplicateMode;
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}

declare namespace _GDNativeEnums.VisualShaderNodeParticleRandomness {
  const enum OpType {
    OP_TYPE_SCALAR = 0,
    OP_TYPE_VECTOR_2D = 1,
    OP_TYPE_VECTOR_3D = 2,
    OP_TYPE_VECTOR_4D = 3,
    OP_TYPE_MAX = 4,
  }
}
