// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** An unsigned integer scalar operator to be used within the visual shader graph. */
declare class VisualShaderNodeUIntOp extends VisualShaderNode {
  /** An operator to be applied to the inputs. */
  operator: _GDNativeEnums.VisualShaderNodeUIntOp.Operator;
  set_operator(value: _GDNativeEnums.VisualShaderNodeUIntOp.Operator): void;
  get_operator(): _GDNativeEnums.VisualShaderNodeUIntOp.Operator;

  // enum Operator
  /** Sums two numbers using `a + b`. */
  static readonly OP_ADD: _GDNativeEnums.VisualShaderNodeUIntOp.Operator;
  /** Subtracts two numbers using `a - b`. */
  static readonly OP_SUB: _GDNativeEnums.VisualShaderNodeUIntOp.Operator;
  /** Multiplies two numbers using `a * b`. */
  static readonly OP_MUL: _GDNativeEnums.VisualShaderNodeUIntOp.Operator;
  /** Divides two numbers using `a / b`. */
  static readonly OP_DIV: _GDNativeEnums.VisualShaderNodeUIntOp.Operator;
  /** Calculates the remainder of two numbers using `a % b`. */
  static readonly OP_MOD: _GDNativeEnums.VisualShaderNodeUIntOp.Operator;
  /** Returns the greater of two numbers. Translates to `max(a, b)` in the Godot Shader Language. */
  static readonly OP_MAX: _GDNativeEnums.VisualShaderNodeUIntOp.Operator;
  /** Returns the lesser of two numbers. Translates to `max(a, b)` in the Godot Shader Language. */
  static readonly OP_MIN: _GDNativeEnums.VisualShaderNodeUIntOp.Operator;
  /**
   * Returns the result of bitwise `AND` operation on the integer. Translates to `a & b` in the Godot Shader Language.
   */
  static readonly OP_BITWISE_AND: _GDNativeEnums.VisualShaderNodeUIntOp.Operator;
  /**
   * Returns the result of bitwise `OR` operation for two integers. Translates to `a | b` in the Godot Shader Language.
   */
  static readonly OP_BITWISE_OR: _GDNativeEnums.VisualShaderNodeUIntOp.Operator;
  /**
   * Returns the result of bitwise `XOR` operation for two integers. Translates to `a ^ b` in the Godot Shader Language.
   */
  static readonly OP_BITWISE_XOR: _GDNativeEnums.VisualShaderNodeUIntOp.Operator;
  /**
   * Returns the result of bitwise left shift operation on the integer. Translates to `a << b` in the Godot Shader Language.
   */
  static readonly OP_BITWISE_LEFT_SHIFT: _GDNativeEnums.VisualShaderNodeUIntOp.Operator;
  /**
   * Returns the result of bitwise right shift operation on the integer. Translates to `a >> b` in the Godot Shader Language.
   */
  static readonly OP_BITWISE_RIGHT_SHIFT: _GDNativeEnums.VisualShaderNodeUIntOp.Operator;
  /** Represents the size of the {@link Operator} enum. */
  static readonly OP_ENUM_SIZE: _GDNativeEnums.VisualShaderNodeUIntOp.Operator;
  static readonly Operator: typeof _GDNativeEnums.VisualShaderNodeUIntOp.Operator;
  static readonly [__native_enum_qualifiers]: Record<"Operator" | "PortType" | "DeepDuplicateMode" | "ConnectFlags", true>;
}

declare interface VisualShaderNodeUIntOp extends _GDGetClassStaticProps<typeof VisualShaderNodeUIntOp> {}

declare namespace VisualShaderNodeUIntOp {
  export type Operator = _GDNativeEnums.VisualShaderNodeUIntOp.Operator;
  export type PortType = _GDNativeEnums.VisualShaderNode.PortType;
  export type DeepDuplicateMode = _GDNativeEnums.Resource.DeepDuplicateMode;
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}

declare namespace _GDNativeEnums.VisualShaderNodeUIntOp {
  const enum Operator {
    OP_ADD = 0,
    OP_SUB = 1,
    OP_MUL = 2,
    OP_DIV = 3,
    OP_MOD = 4,
    OP_MAX = 5,
    OP_MIN = 6,
    OP_BITWISE_AND = 7,
    OP_BITWISE_OR = 8,
    OP_BITWISE_XOR = 9,
    OP_BITWISE_LEFT_SHIFT = 10,
    OP_BITWISE_RIGHT_SHIFT = 11,
    OP_ENUM_SIZE = 12,
  }
}
