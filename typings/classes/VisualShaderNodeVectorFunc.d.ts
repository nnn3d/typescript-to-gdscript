// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** A vector function to be used within the visual shader graph. */
declare class VisualShaderNodeVectorFunc extends VisualShaderNodeVectorBase {
  /** The function to be performed. */
  function: _GDNativeEnums.VisualShaderNodeVectorFunc.Function;
  set_function(value: _GDNativeEnums.VisualShaderNodeVectorFunc.Function): void;
  get_function(): _GDNativeEnums.VisualShaderNodeVectorFunc.Function;

  // enum Function
  /** Normalizes the vector so that it has a length of `1` but points in the same direction. */
  static readonly FUNC_NORMALIZE: _GDNativeEnums.VisualShaderNodeVectorFunc.Function;
  /** Clamps the value between `0.0` and `1.0`. */
  static readonly FUNC_SATURATE: _GDNativeEnums.VisualShaderNodeVectorFunc.Function;
  /** Returns the opposite value of the parameter. */
  static readonly FUNC_NEGATE: _GDNativeEnums.VisualShaderNodeVectorFunc.Function;
  /** Returns `1/vector`. */
  static readonly FUNC_RECIPROCAL: _GDNativeEnums.VisualShaderNodeVectorFunc.Function;
  /** Returns the absolute value of the parameter. */
  static readonly FUNC_ABS: _GDNativeEnums.VisualShaderNodeVectorFunc.Function;
  /** Returns the arc-cosine of the parameter. */
  static readonly FUNC_ACOS: _GDNativeEnums.VisualShaderNodeVectorFunc.Function;
  /** Returns the inverse hyperbolic cosine of the parameter. */
  static readonly FUNC_ACOSH: _GDNativeEnums.VisualShaderNodeVectorFunc.Function;
  /** Returns the arc-sine of the parameter. */
  static readonly FUNC_ASIN: _GDNativeEnums.VisualShaderNodeVectorFunc.Function;
  /** Returns the inverse hyperbolic sine of the parameter. */
  static readonly FUNC_ASINH: _GDNativeEnums.VisualShaderNodeVectorFunc.Function;
  /** Returns the arc-tangent of the parameter. */
  static readonly FUNC_ATAN: _GDNativeEnums.VisualShaderNodeVectorFunc.Function;
  /** Returns the inverse hyperbolic tangent of the parameter. */
  static readonly FUNC_ATANH: _GDNativeEnums.VisualShaderNodeVectorFunc.Function;
  /** Finds the nearest integer that is greater than or equal to the parameter. */
  static readonly FUNC_CEIL: _GDNativeEnums.VisualShaderNodeVectorFunc.Function;
  /** Returns the cosine of the parameter. */
  static readonly FUNC_COS: _GDNativeEnums.VisualShaderNodeVectorFunc.Function;
  /** Returns the hyperbolic cosine of the parameter. */
  static readonly FUNC_COSH: _GDNativeEnums.VisualShaderNodeVectorFunc.Function;
  /** Converts a quantity in radians to degrees. */
  static readonly FUNC_DEGREES: _GDNativeEnums.VisualShaderNodeVectorFunc.Function;
  /** Base-e Exponential. */
  static readonly FUNC_EXP: _GDNativeEnums.VisualShaderNodeVectorFunc.Function;
  /** Base-2 Exponential. */
  static readonly FUNC_EXP2: _GDNativeEnums.VisualShaderNodeVectorFunc.Function;
  /** Finds the nearest integer less than or equal to the parameter. */
  static readonly FUNC_FLOOR: _GDNativeEnums.VisualShaderNodeVectorFunc.Function;
  /** Computes the fractional part of the argument. */
  static readonly FUNC_FRACT: _GDNativeEnums.VisualShaderNodeVectorFunc.Function;
  /** Returns the inverse of the square root of the parameter. */
  static readonly FUNC_INVERSE_SQRT: _GDNativeEnums.VisualShaderNodeVectorFunc.Function;
  /** Natural logarithm. */
  static readonly FUNC_LOG: _GDNativeEnums.VisualShaderNodeVectorFunc.Function;
  /** Base-2 logarithm. */
  static readonly FUNC_LOG2: _GDNativeEnums.VisualShaderNodeVectorFunc.Function;
  /** Converts a quantity in degrees to radians. */
  static readonly FUNC_RADIANS: _GDNativeEnums.VisualShaderNodeVectorFunc.Function;
  /** Finds the nearest integer to the parameter. */
  static readonly FUNC_ROUND: _GDNativeEnums.VisualShaderNodeVectorFunc.Function;
  /** Finds the nearest even integer to the parameter. */
  static readonly FUNC_ROUNDEVEN: _GDNativeEnums.VisualShaderNodeVectorFunc.Function;
  /**
   * Extracts the sign of the parameter, i.e. returns `-1` if the parameter is negative, `1` if it's positive and `0` otherwise.
   */
  static readonly FUNC_SIGN: _GDNativeEnums.VisualShaderNodeVectorFunc.Function;
  /** Returns the sine of the parameter. */
  static readonly FUNC_SIN: _GDNativeEnums.VisualShaderNodeVectorFunc.Function;
  /** Returns the hyperbolic sine of the parameter. */
  static readonly FUNC_SINH: _GDNativeEnums.VisualShaderNodeVectorFunc.Function;
  /** Returns the square root of the parameter. */
  static readonly FUNC_SQRT: _GDNativeEnums.VisualShaderNodeVectorFunc.Function;
  /** Returns the tangent of the parameter. */
  static readonly FUNC_TAN: _GDNativeEnums.VisualShaderNodeVectorFunc.Function;
  /** Returns the hyperbolic tangent of the parameter. */
  static readonly FUNC_TANH: _GDNativeEnums.VisualShaderNodeVectorFunc.Function;
  /**
   * Returns a value equal to the nearest integer to the parameter whose absolute value is not larger than the absolute value of the parameter.
   */
  static readonly FUNC_TRUNC: _GDNativeEnums.VisualShaderNodeVectorFunc.Function;
  /** Returns `1.0 - vector`. */
  static readonly FUNC_ONEMINUS: _GDNativeEnums.VisualShaderNodeVectorFunc.Function;
  /** Represents the size of the {@link Function} enum. */
  static readonly FUNC_MAX: _GDNativeEnums.VisualShaderNodeVectorFunc.Function;
  static readonly Function: typeof _GDNativeEnums.VisualShaderNodeVectorFunc.Function;
  static readonly [__native_enum_qualifiers]: Record<"Function" | "OpType" | "PortType" | "DeepDuplicateMode" | "ConnectFlags", true>;
}

declare interface VisualShaderNodeVectorFunc extends _GDGetClassStaticProps<typeof VisualShaderNodeVectorFunc> {}

declare namespace VisualShaderNodeVectorFunc {
  export type Function = _GDNativeEnums.VisualShaderNodeVectorFunc.Function;
  export type OpType = _GDNativeEnums.VisualShaderNodeVectorBase.OpType;
  export type PortType = _GDNativeEnums.VisualShaderNode.PortType;
  export type DeepDuplicateMode = _GDNativeEnums.Resource.DeepDuplicateMode;
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}

declare namespace _GDNativeEnums.VisualShaderNodeVectorFunc {
  const enum Function {
    FUNC_NORMALIZE = 0,
    FUNC_SATURATE = 1,
    FUNC_NEGATE = 2,
    FUNC_RECIPROCAL = 3,
    FUNC_ABS = 4,
    FUNC_ACOS = 5,
    FUNC_ACOSH = 6,
    FUNC_ASIN = 7,
    FUNC_ASINH = 8,
    FUNC_ATAN = 9,
    FUNC_ATANH = 10,
    FUNC_CEIL = 11,
    FUNC_COS = 12,
    FUNC_COSH = 13,
    FUNC_DEGREES = 14,
    FUNC_EXP = 15,
    FUNC_EXP2 = 16,
    FUNC_FLOOR = 17,
    FUNC_FRACT = 18,
    FUNC_INVERSE_SQRT = 19,
    FUNC_LOG = 20,
    FUNC_LOG2 = 21,
    FUNC_RADIANS = 22,
    FUNC_ROUND = 23,
    FUNC_ROUNDEVEN = 24,
    FUNC_SIGN = 25,
    FUNC_SIN = 26,
    FUNC_SINH = 27,
    FUNC_SQRT = 28,
    FUNC_TAN = 29,
    FUNC_TANH = 30,
    FUNC_TRUNC = 31,
    FUNC_ONEMINUS = 32,
    FUNC_MAX = 33,
  }
}
