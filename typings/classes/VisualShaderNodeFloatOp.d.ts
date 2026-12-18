// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** A floating-point scalar operator to be used within the visual shader graph. */
declare class VisualShaderNodeFloatOp extends VisualShaderNode {
  /** An operator to be applied to the inputs. */
  operator: VisualShaderNodeFloatOp.Operator;
  set_operator(value: VisualShaderNodeFloatOp.Operator): void;
  get_operator(): VisualShaderNodeFloatOp.Operator;

  // enum Operator
  /** Sums two numbers using `a + b`. */
  static readonly OP_ADD: VisualShaderNodeFloatOp.Operator;
  /** Subtracts two numbers using `a - b`. */
  static readonly OP_SUB: VisualShaderNodeFloatOp.Operator;
  /** Multiplies two numbers using `a * b`. */
  static readonly OP_MUL: VisualShaderNodeFloatOp.Operator;
  /** Divides two numbers using `a / b`. */
  static readonly OP_DIV: VisualShaderNodeFloatOp.Operator;
  /** Calculates the remainder of two numbers. Translates to `mod(a, b)` in the Godot Shader Language. */
  static readonly OP_MOD: VisualShaderNodeFloatOp.Operator;
  /** Raises the `a` to the power of `b`. Translates to `pow(a, b)` in the Godot Shader Language. */
  static readonly OP_POW: VisualShaderNodeFloatOp.Operator;
  /** Returns the greater of two numbers. Translates to `max(a, b)` in the Godot Shader Language. */
  static readonly OP_MAX: VisualShaderNodeFloatOp.Operator;
  /** Returns the lesser of two numbers. Translates to `min(a, b)` in the Godot Shader Language. */
  static readonly OP_MIN: VisualShaderNodeFloatOp.Operator;
  /** Returns the arc-tangent of the parameters. Translates to `atan(a, b)` in the Godot Shader Language. */
  static readonly OP_ATAN2: VisualShaderNodeFloatOp.Operator;
  /**
   * Generates a step function by comparing `b`(x) to `a`(edge). Returns 0.0 if `x` is smaller than `edge` and otherwise 1.0. Translates to `step(a, b)` in the Godot Shader Language.
   */
  static readonly OP_STEP: VisualShaderNodeFloatOp.Operator;
  /** Represents the size of the {@link Operator} enum. */
  static readonly OP_ENUM_SIZE: VisualShaderNodeFloatOp.Operator;
  static readonly Operator: typeof _GDNativeEnums.VisualShaderNodeFloatOp.Operator;
  static readonly [__native_enum_qualifiers]: Record<"Operator" | "PortType" | "DeepDuplicateMode" | "ConnectFlags", true>;
}

declare interface VisualShaderNodeFloatOp extends _GDGetClassStaticProps<typeof VisualShaderNodeFloatOp> {}

declare namespace VisualShaderNodeFloatOp {
  export type Operator = _GDNativeEnums.VisualShaderNodeFloatOp.Operator;
  export type PortType = _GDNativeEnums.VisualShaderNode.PortType;
  export type DeepDuplicateMode = _GDNativeEnums.Resource.DeepDuplicateMode;
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}

declare namespace _GDNativeEnums.VisualShaderNodeFloatOp {
  const enum Operator {
    OP_ADD = 0,
    OP_SUB = 1,
    OP_MUL = 2,
    OP_DIV = 3,
    OP_MOD = 4,
    OP_POW = 5,
    OP_MAX = 6,
    OP_MIN = 7,
    OP_ATAN2 = 8,
    OP_STEP = 9,
    OP_ENUM_SIZE = 10,
  }
}
