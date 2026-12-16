// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** A vector operator to be used within the visual shader graph. */
declare class VisualShaderNodeVectorOp extends VisualShaderNodeVectorBase {
  /** The operator to be used. */
  operator: _GDNativeEnums.VisualShaderNodeVectorOp.Operator;
  set_operator(value: _GDNativeEnums.VisualShaderNodeVectorOp.Operator): void;
  get_operator(): _GDNativeEnums.VisualShaderNodeVectorOp.Operator;

  // enum Operator
  /** Adds two vectors. */
  static readonly OP_ADD: _GDNativeEnums.VisualShaderNodeVectorOp.Operator;
  /** Subtracts a vector from a vector. */
  static readonly OP_SUB: _GDNativeEnums.VisualShaderNodeVectorOp.Operator;
  /** Multiplies two vectors. */
  static readonly OP_MUL: _GDNativeEnums.VisualShaderNodeVectorOp.Operator;
  /** Divides vector by vector. */
  static readonly OP_DIV: _GDNativeEnums.VisualShaderNodeVectorOp.Operator;
  /** Returns the remainder of the two vectors. */
  static readonly OP_MOD: _GDNativeEnums.VisualShaderNodeVectorOp.Operator;
  /**
   * Returns the value of the first parameter raised to the power of the second, for each component of the vectors.
   */
  static readonly OP_POW: _GDNativeEnums.VisualShaderNodeVectorOp.Operator;
  /** Returns the greater of two values, for each component of the vectors. */
  static readonly OP_MAX: _GDNativeEnums.VisualShaderNodeVectorOp.Operator;
  /** Returns the lesser of two values, for each component of the vectors. */
  static readonly OP_MIN: _GDNativeEnums.VisualShaderNodeVectorOp.Operator;
  /** Calculates the cross product of two vectors. */
  static readonly OP_CROSS: _GDNativeEnums.VisualShaderNodeVectorOp.Operator;
  /** Returns the arc-tangent of the parameters. */
  static readonly OP_ATAN2: _GDNativeEnums.VisualShaderNodeVectorOp.Operator;
  /**
   * Returns the vector that points in the direction of reflection. `a` is incident vector and `b` is the normal vector.
   */
  static readonly OP_REFLECT: _GDNativeEnums.VisualShaderNodeVectorOp.Operator;
  /** Vector step operator. Returns `0.0` if `a` is smaller than `b` and `1.0` otherwise. */
  static readonly OP_STEP: _GDNativeEnums.VisualShaderNodeVectorOp.Operator;
  /** Represents the size of the {@link Operator} enum. */
  static readonly OP_ENUM_SIZE: _GDNativeEnums.VisualShaderNodeVectorOp.Operator;
  static readonly Operator: typeof _GDNativeEnums.VisualShaderNodeVectorOp.Operator;
  static readonly [__native_enum_qualifiers]: Record<"Operator" | "OpType" | "PortType" | "DeepDuplicateMode" | "ConnectFlags", true>;
}

declare interface VisualShaderNodeVectorOp extends _GDGetClassStaticProps<typeof VisualShaderNodeVectorOp> {}

declare namespace VisualShaderNodeVectorOp {
  export type Operator = _GDNativeEnums.VisualShaderNodeVectorOp.Operator;
  export type OpType = _GDNativeEnums.VisualShaderNodeVectorBase.OpType;
  export type PortType = _GDNativeEnums.VisualShaderNode.PortType;
  export type DeepDuplicateMode = _GDNativeEnums.Resource.DeepDuplicateMode;
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}

declare namespace _GDNativeEnums.VisualShaderNodeVectorOp {
  const enum Operator {
    OP_ADD = 0,
    OP_SUB = 1,
    OP_MUL = 2,
    OP_DIV = 3,
    OP_MOD = 4,
    OP_POW = 5,
    OP_MAX = 6,
    OP_MIN = 7,
    OP_CROSS = 8,
    OP_ATAN2 = 9,
    OP_REFLECT = 10,
    OP_STEP = 11,
    OP_ENUM_SIZE = 12,
  }
}
