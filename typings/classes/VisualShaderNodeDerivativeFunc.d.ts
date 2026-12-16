// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** Calculates a derivative within the visual shader graph. */
declare class VisualShaderNodeDerivativeFunc extends VisualShaderNode {
  /** A derivative function type. */
  function: _GDNativeEnums.VisualShaderNodeDerivativeFunc.Function;
  /** A type of operands and returned value. */
  op_type: _GDNativeEnums.VisualShaderNodeDerivativeFunc.OpType;
  /**
   * Sets the level of precision to use for the derivative function. When using the Compatibility renderer, this setting has no effect.
   */
  precision: _GDNativeEnums.VisualShaderNodeDerivativeFunc.Precision;
  set_function(value: _GDNativeEnums.VisualShaderNodeDerivativeFunc.Function): void;
  get_function(): _GDNativeEnums.VisualShaderNodeDerivativeFunc.Function;
  set_op_type(value: _GDNativeEnums.VisualShaderNodeDerivativeFunc.OpType): void;
  get_op_type(): _GDNativeEnums.VisualShaderNodeDerivativeFunc.OpType;
  set_precision(value: _GDNativeEnums.VisualShaderNodeDerivativeFunc.Precision): void;
  get_precision(): _GDNativeEnums.VisualShaderNodeDerivativeFunc.Precision;

  // enum OpType
  /** A floating-point scalar. */
  static readonly OP_TYPE_SCALAR: _GDNativeEnums.VisualShaderNodeDerivativeFunc.OpType;
  /** A 2D vector type. */
  static readonly OP_TYPE_VECTOR_2D: _GDNativeEnums.VisualShaderNodeDerivativeFunc.OpType;
  /** A 3D vector type. */
  static readonly OP_TYPE_VECTOR_3D: _GDNativeEnums.VisualShaderNodeDerivativeFunc.OpType;
  /** A 4D vector type. */
  static readonly OP_TYPE_VECTOR_4D: _GDNativeEnums.VisualShaderNodeDerivativeFunc.OpType;
  /** Represents the size of the {@link OpType} enum. */
  static readonly OP_TYPE_MAX: _GDNativeEnums.VisualShaderNodeDerivativeFunc.OpType;
  // enum Function
  /** Sum of absolute derivative in `x` and `y`. */
  static readonly FUNC_SUM: _GDNativeEnums.VisualShaderNodeDerivativeFunc.Function;
  /** Derivative in `x` using local differencing. */
  static readonly FUNC_X: _GDNativeEnums.VisualShaderNodeDerivativeFunc.Function;
  /** Derivative in `y` using local differencing. */
  static readonly FUNC_Y: _GDNativeEnums.VisualShaderNodeDerivativeFunc.Function;
  /** Represents the size of the {@link Function} enum. */
  static readonly FUNC_MAX: _GDNativeEnums.VisualShaderNodeDerivativeFunc.Function;
  // enum Precision
  /**
   * No precision is specified, the GPU driver is allowed to use whatever level of precision it chooses. This is the default option and is equivalent to using `dFdx()` or `dFdy()` in text shaders.
   */
  static readonly PRECISION_NONE: _GDNativeEnums.VisualShaderNodeDerivativeFunc.Precision;
  /**
   * The derivative will be calculated using the current fragment's neighbors (which may not include the current fragment). This tends to be faster than using {@link PRECISION_FINE}, but may not be suitable when more precision is needed. This is equivalent to using `dFdxCoarse()` or `dFdyCoarse()` in text shaders.
   */
  static readonly PRECISION_COARSE: _GDNativeEnums.VisualShaderNodeDerivativeFunc.Precision;
  /**
   * The derivative will be calculated using the current fragment and its immediate neighbors. This tends to be slower than using {@link PRECISION_COARSE}, but may be necessary when more precision is needed. This is equivalent to using `dFdxFine()` or `dFdyFine()` in text shaders.
   */
  static readonly PRECISION_FINE: _GDNativeEnums.VisualShaderNodeDerivativeFunc.Precision;
  /** Represents the size of the {@link Precision} enum. */
  static readonly PRECISION_MAX: _GDNativeEnums.VisualShaderNodeDerivativeFunc.Precision;
  static readonly OpType: typeof _GDNativeEnums.VisualShaderNodeDerivativeFunc.OpType;
  static readonly Function: typeof _GDNativeEnums.VisualShaderNodeDerivativeFunc.Function;
  static readonly Precision: typeof _GDNativeEnums.VisualShaderNodeDerivativeFunc.Precision;
  static readonly [__native_enum_qualifiers]: Record<"OpType" | "Function" | "Precision" | "PortType" | "DeepDuplicateMode" | "ConnectFlags", true>;
}

declare interface VisualShaderNodeDerivativeFunc extends _GDGetClassStaticProps<typeof VisualShaderNodeDerivativeFunc> {}

declare namespace VisualShaderNodeDerivativeFunc {
  export type OpType = _GDNativeEnums.VisualShaderNodeDerivativeFunc.OpType;
  export type Function = _GDNativeEnums.VisualShaderNodeDerivativeFunc.Function;
  export type Precision = _GDNativeEnums.VisualShaderNodeDerivativeFunc.Precision;
  export type PortType = _GDNativeEnums.VisualShaderNode.PortType;
  export type DeepDuplicateMode = _GDNativeEnums.Resource.DeepDuplicateMode;
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}

declare namespace _GDNativeEnums.VisualShaderNodeDerivativeFunc {
  const enum OpType {
    OP_TYPE_SCALAR = 0,
    OP_TYPE_VECTOR_2D = 1,
    OP_TYPE_VECTOR_3D = 2,
    OP_TYPE_VECTOR_4D = 3,
    OP_TYPE_MAX = 4,
  }
  const enum Function {
    FUNC_SUM = 0,
    FUNC_X = 1,
    FUNC_Y = 2,
    FUNC_MAX = 3,
  }
  const enum Precision {
    PRECISION_NONE = 0,
    PRECISION_COARSE = 1,
    PRECISION_FINE = 2,
    PRECISION_MAX = 3,
  }
}
