// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** An integer scalar operator to be used within the visual shader graph. */
declare class VisualShaderNodeIntOp extends VisualShaderNode {
  /** An operator to be applied to the inputs. */
  operator: VisualShaderNodeIntOp.Operator;
  set_operator(value: VisualShaderNodeIntOp.Operator): void;
  get_operator(): VisualShaderNodeIntOp.Operator;

  // enum Operator
  /** Sums two numbers using `a + b`. */
  static readonly OP_ADD: VisualShaderNodeIntOp.Operator;
  /** Subtracts two numbers using `a - b`. */
  static readonly OP_SUB: VisualShaderNodeIntOp.Operator;
  /** Multiplies two numbers using `a * b`. */
  static readonly OP_MUL: VisualShaderNodeIntOp.Operator;
  /** Divides two numbers using `a / b`. */
  static readonly OP_DIV: VisualShaderNodeIntOp.Operator;
  /** Calculates the remainder of two numbers using `a % b`. */
  static readonly OP_MOD: VisualShaderNodeIntOp.Operator;
  /** Returns the greater of two numbers. Translates to `max(a, b)` in the Godot Shader Language. */
  static readonly OP_MAX: VisualShaderNodeIntOp.Operator;
  /** Returns the lesser of two numbers. Translates to `max(a, b)` in the Godot Shader Language. */
  static readonly OP_MIN: VisualShaderNodeIntOp.Operator;
  /**
   * Returns the result of bitwise `AND` operation on the integer. Translates to `a & b` in the Godot Shader Language.
   */
  static readonly OP_BITWISE_AND: VisualShaderNodeIntOp.Operator;
  /**
   * Returns the result of bitwise `OR` operation for two integers. Translates to `a | b` in the Godot Shader Language.
   */
  static readonly OP_BITWISE_OR: VisualShaderNodeIntOp.Operator;
  /**
   * Returns the result of bitwise `XOR` operation for two integers. Translates to `a ^ b` in the Godot Shader Language.
   */
  static readonly OP_BITWISE_XOR: VisualShaderNodeIntOp.Operator;
  /**
   * Returns the result of bitwise left shift operation on the integer. Translates to `a << b` in the Godot Shader Language.
   */
  static readonly OP_BITWISE_LEFT_SHIFT: VisualShaderNodeIntOp.Operator;
  /**
   * Returns the result of bitwise right shift operation on the integer. Translates to `a >> b` in the Godot Shader Language.
   */
  static readonly OP_BITWISE_RIGHT_SHIFT: VisualShaderNodeIntOp.Operator;
  /** Represents the size of the {@link Operator} enum. */
  static readonly OP_ENUM_SIZE: VisualShaderNodeIntOp.Operator;
  static readonly Operator: typeof _GDNativeEnums.VisualShaderNodeIntOp.Operator;
  static readonly [__native_enum_qualifiers]: Record<"Operator" | "PortType" | "DeepDuplicateMode" | "ConnectFlags", true>;
}

declare interface VisualShaderNodeIntOp extends _GDGetClassStaticProps<typeof VisualShaderNodeIntOp> {}

declare namespace VisualShaderNodeIntOp {
  export type Operator = _GDNativeEnums.VisualShaderNodeIntOp.Operator;
  export type PortType = _GDNativeEnums.VisualShaderNode.PortType;
  export type DeepDuplicateMode = _GDNativeEnums.Resource.DeepDuplicateMode;
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}

declare namespace _GDNativeEnums.VisualShaderNodeIntOp {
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
