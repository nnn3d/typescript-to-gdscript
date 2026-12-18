// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** An unsigned integer scalar operator to be used within the visual shader graph. */
declare class VisualShaderNodeUIntOp extends VisualShaderNode {
  /** An operator to be applied to the inputs. */
  operator: VisualShaderNodeUIntOp.Operator;
  set_operator(value: VisualShaderNodeUIntOp.Operator): void;
  get_operator(): VisualShaderNodeUIntOp.Operator;

  // enum Operator
  /** Sums two numbers using `a + b`. */
  static readonly OP_ADD: VisualShaderNodeUIntOp.Operator;
  /** Subtracts two numbers using `a - b`. */
  static readonly OP_SUB: VisualShaderNodeUIntOp.Operator;
  /** Multiplies two numbers using `a * b`. */
  static readonly OP_MUL: VisualShaderNodeUIntOp.Operator;
  /** Divides two numbers using `a / b`. */
  static readonly OP_DIV: VisualShaderNodeUIntOp.Operator;
  /** Calculates the remainder of two numbers using `a % b`. */
  static readonly OP_MOD: VisualShaderNodeUIntOp.Operator;
  /** Returns the greater of two numbers. Translates to `max(a, b)` in the Godot Shader Language. */
  static readonly OP_MAX: VisualShaderNodeUIntOp.Operator;
  /** Returns the lesser of two numbers. Translates to `max(a, b)` in the Godot Shader Language. */
  static readonly OP_MIN: VisualShaderNodeUIntOp.Operator;
  /**
   * Returns the result of bitwise `AND` operation on the integer. Translates to `a & b` in the Godot Shader Language.
   */
  static readonly OP_BITWISE_AND: VisualShaderNodeUIntOp.Operator;
  /**
   * Returns the result of bitwise `OR` operation for two integers. Translates to `a | b` in the Godot Shader Language.
   */
  static readonly OP_BITWISE_OR: VisualShaderNodeUIntOp.Operator;
  /**
   * Returns the result of bitwise `XOR` operation for two integers. Translates to `a ^ b` in the Godot Shader Language.
   */
  static readonly OP_BITWISE_XOR: VisualShaderNodeUIntOp.Operator;
  /**
   * Returns the result of bitwise left shift operation on the integer. Translates to `a << b` in the Godot Shader Language.
   */
  static readonly OP_BITWISE_LEFT_SHIFT: VisualShaderNodeUIntOp.Operator;
  /**
   * Returns the result of bitwise right shift operation on the integer. Translates to `a >> b` in the Godot Shader Language.
   */
  static readonly OP_BITWISE_RIGHT_SHIFT: VisualShaderNodeUIntOp.Operator;
  /** Represents the size of the {@link Operator} enum. */
  static readonly OP_ENUM_SIZE: VisualShaderNodeUIntOp.Operator;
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
