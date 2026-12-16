// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** A scalar floating-point function to be used within the visual shader graph. */
declare class VisualShaderNodeFloatFunc extends VisualShaderNode {
  /** A function to be applied to the scalar. */
  function: _GDNativeEnums.VisualShaderNodeFloatFunc.Function;
  set_function(value: _GDNativeEnums.VisualShaderNodeFloatFunc.Function): void;
  get_function(): _GDNativeEnums.VisualShaderNodeFloatFunc.Function;

  // enum Function
  /** Returns the sine of the parameter. Translates to `sin(x)` in the Godot Shader Language. */
  static readonly FUNC_SIN: _GDNativeEnums.VisualShaderNodeFloatFunc.Function;
  /** Returns the cosine of the parameter. Translates to `cos(x)` in the Godot Shader Language. */
  static readonly FUNC_COS: _GDNativeEnums.VisualShaderNodeFloatFunc.Function;
  /** Returns the tangent of the parameter. Translates to `tan(x)` in the Godot Shader Language. */
  static readonly FUNC_TAN: _GDNativeEnums.VisualShaderNodeFloatFunc.Function;
  /** Returns the arc-sine of the parameter. Translates to `asin(x)` in the Godot Shader Language. */
  static readonly FUNC_ASIN: _GDNativeEnums.VisualShaderNodeFloatFunc.Function;
  /** Returns the arc-cosine of the parameter. Translates to `acos(x)` in the Godot Shader Language. */
  static readonly FUNC_ACOS: _GDNativeEnums.VisualShaderNodeFloatFunc.Function;
  /** Returns the arc-tangent of the parameter. Translates to `atan(x)` in the Godot Shader Language. */
  static readonly FUNC_ATAN: _GDNativeEnums.VisualShaderNodeFloatFunc.Function;
  /** Returns the hyperbolic sine of the parameter. Translates to `sinh(x)` in the Godot Shader Language. */
  static readonly FUNC_SINH: _GDNativeEnums.VisualShaderNodeFloatFunc.Function;
  /**
   * Returns the hyperbolic cosine of the parameter. Translates to `cosh(x)` in the Godot Shader Language.
   */
  static readonly FUNC_COSH: _GDNativeEnums.VisualShaderNodeFloatFunc.Function;
  /**
   * Returns the hyperbolic tangent of the parameter. Translates to `tanh(x)` in the Godot Shader Language.
   */
  static readonly FUNC_TANH: _GDNativeEnums.VisualShaderNodeFloatFunc.Function;
  /**
   * Returns the natural logarithm of the parameter. Translates to `log(x)` in the Godot Shader Language.
   */
  static readonly FUNC_LOG: _GDNativeEnums.VisualShaderNodeFloatFunc.Function;
  /**
   * Returns the natural exponentiation of the parameter. Translates to `exp(x)` in the Godot Shader Language.
   */
  static readonly FUNC_EXP: _GDNativeEnums.VisualShaderNodeFloatFunc.Function;
  /** Returns the square root of the parameter. Translates to `sqrt(x)` in the Godot Shader Language. */
  static readonly FUNC_SQRT: _GDNativeEnums.VisualShaderNodeFloatFunc.Function;
  /** Returns the absolute value of the parameter. Translates to `abs(x)` in the Godot Shader Language. */
  static readonly FUNC_ABS: _GDNativeEnums.VisualShaderNodeFloatFunc.Function;
  /** Extracts the sign of the parameter. Translates to `sign(x)` in the Godot Shader Language. */
  static readonly FUNC_SIGN: _GDNativeEnums.VisualShaderNodeFloatFunc.Function;
  /**
   * Finds the nearest integer less than or equal to the parameter. Translates to `floor(x)` in the Godot Shader Language.
   */
  static readonly FUNC_FLOOR: _GDNativeEnums.VisualShaderNodeFloatFunc.Function;
  /** Finds the nearest integer to the parameter. Translates to `round(x)` in the Godot Shader Language. */
  static readonly FUNC_ROUND: _GDNativeEnums.VisualShaderNodeFloatFunc.Function;
  /**
   * Finds the nearest integer that is greater than or equal to the parameter. Translates to `ceil(x)` in the Godot Shader Language.
   */
  static readonly FUNC_CEIL: _GDNativeEnums.VisualShaderNodeFloatFunc.Function;
  /**
   * Computes the fractional part of the argument. Translates to `fract(x)` in the Godot Shader Language.
   */
  static readonly FUNC_FRACT: _GDNativeEnums.VisualShaderNodeFloatFunc.Function;
  /** Clamps the value between `0.0` and `1.0` using `min(max(x, 0.0), 1.0)`. */
  static readonly FUNC_SATURATE: _GDNativeEnums.VisualShaderNodeFloatFunc.Function;
  /** Negates the `x` using `-(x)`. */
  static readonly FUNC_NEGATE: _GDNativeEnums.VisualShaderNodeFloatFunc.Function;
  /**
   * Returns the arc-hyperbolic-cosine of the parameter. Translates to `acosh(x)` in the Godot Shader Language.
   */
  static readonly FUNC_ACOSH: _GDNativeEnums.VisualShaderNodeFloatFunc.Function;
  /**
   * Returns the arc-hyperbolic-sine of the parameter. Translates to `asinh(x)` in the Godot Shader Language.
   */
  static readonly FUNC_ASINH: _GDNativeEnums.VisualShaderNodeFloatFunc.Function;
  /**
   * Returns the arc-hyperbolic-tangent of the parameter. Translates to `atanh(x)` in the Godot Shader Language.
   */
  static readonly FUNC_ATANH: _GDNativeEnums.VisualShaderNodeFloatFunc.Function;
  /** Convert a quantity in radians to degrees. Translates to `degrees(x)` in the Godot Shader Language. */
  static readonly FUNC_DEGREES: _GDNativeEnums.VisualShaderNodeFloatFunc.Function;
  /**
   * Returns 2 raised by the power of the parameter. Translates to `exp2(x)` in the Godot Shader Language.
   */
  static readonly FUNC_EXP2: _GDNativeEnums.VisualShaderNodeFloatFunc.Function;
  /**
   * Returns the inverse of the square root of the parameter. Translates to `inversesqrt(x)` in the Godot Shader Language.
   */
  static readonly FUNC_INVERSE_SQRT: _GDNativeEnums.VisualShaderNodeFloatFunc.Function;
  /**
   * Returns the base 2 logarithm of the parameter. Translates to `log2(x)` in the Godot Shader Language.
   */
  static readonly FUNC_LOG2: _GDNativeEnums.VisualShaderNodeFloatFunc.Function;
  /** Convert a quantity in degrees to radians. Translates to `radians(x)` in the Godot Shader Language. */
  static readonly FUNC_RADIANS: _GDNativeEnums.VisualShaderNodeFloatFunc.Function;
  /** Finds reciprocal value of dividing 1 by `x` (i.e. `1 / x`). */
  static readonly FUNC_RECIPROCAL: _GDNativeEnums.VisualShaderNodeFloatFunc.Function;
  /**
   * Finds the nearest even integer to the parameter. Translates to `roundEven(x)` in the Godot Shader Language.
   */
  static readonly FUNC_ROUNDEVEN: _GDNativeEnums.VisualShaderNodeFloatFunc.Function;
  /**
   * Returns a value equal to the nearest integer to `x` whose absolute value is not larger than the absolute value of `x`. Translates to `trunc(x)` in the Godot Shader Language.
   */
  static readonly FUNC_TRUNC: _GDNativeEnums.VisualShaderNodeFloatFunc.Function;
  /** Subtracts scalar `x` from 1 (i.e. `1 - x`). */
  static readonly FUNC_ONEMINUS: _GDNativeEnums.VisualShaderNodeFloatFunc.Function;
  /** Represents the size of the {@link Function} enum. */
  static readonly FUNC_MAX: _GDNativeEnums.VisualShaderNodeFloatFunc.Function;
  static readonly Function: typeof _GDNativeEnums.VisualShaderNodeFloatFunc.Function;
  static readonly [__native_enum_qualifiers]: Record<"Function" | "PortType" | "DeepDuplicateMode" | "ConnectFlags", true>;
}

declare interface VisualShaderNodeFloatFunc extends _GDGetClassStaticProps<typeof VisualShaderNodeFloatFunc> {}

declare namespace VisualShaderNodeFloatFunc {
  export type Function = _GDNativeEnums.VisualShaderNodeFloatFunc.Function;
  export type PortType = _GDNativeEnums.VisualShaderNode.PortType;
  export type DeepDuplicateMode = _GDNativeEnums.Resource.DeepDuplicateMode;
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}

declare namespace _GDNativeEnums.VisualShaderNodeFloatFunc {
  const enum Function {
    FUNC_SIN = 0,
    FUNC_COS = 1,
    FUNC_TAN = 2,
    FUNC_ASIN = 3,
    FUNC_ACOS = 4,
    FUNC_ATAN = 5,
    FUNC_SINH = 6,
    FUNC_COSH = 7,
    FUNC_TANH = 8,
    FUNC_LOG = 9,
    FUNC_EXP = 10,
    FUNC_SQRT = 11,
    FUNC_ABS = 12,
    FUNC_SIGN = 13,
    FUNC_FLOOR = 14,
    FUNC_ROUND = 15,
    FUNC_CEIL = 16,
    FUNC_FRACT = 17,
    FUNC_SATURATE = 18,
    FUNC_NEGATE = 19,
    FUNC_ACOSH = 20,
    FUNC_ASINH = 21,
    FUNC_ATANH = 22,
    FUNC_DEGREES = 23,
    FUNC_EXP2 = 24,
    FUNC_INVERSE_SQRT = 25,
    FUNC_LOG2 = 26,
    FUNC_RADIANS = 27,
    FUNC_RECIPROCAL = 28,
    FUNC_ROUNDEVEN = 29,
    FUNC_TRUNC = 30,
    FUNC_ONEMINUS = 31,
    FUNC_MAX = 32,
  }
}
