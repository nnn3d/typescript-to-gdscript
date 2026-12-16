// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** A scalar integer function to be used within the visual shader graph. */
declare class VisualShaderNodeIntFunc extends VisualShaderNode {
  /** A function to be applied to the scalar. */
  function: _GDNativeEnums.VisualShaderNodeIntFunc.Function;
  set_function(value: _GDNativeEnums.VisualShaderNodeIntFunc.Function): void;
  get_function(): _GDNativeEnums.VisualShaderNodeIntFunc.Function;

  // enum Function
  /** Returns the absolute value of the parameter. Translates to `abs(x)` in the Godot Shader Language. */
  static readonly FUNC_ABS: _GDNativeEnums.VisualShaderNodeIntFunc.Function;
  /** Negates the `x` using `-(x)`. */
  static readonly FUNC_NEGATE: _GDNativeEnums.VisualShaderNodeIntFunc.Function;
  /** Extracts the sign of the parameter. Translates to `sign(x)` in the Godot Shader Language. */
  static readonly FUNC_SIGN: _GDNativeEnums.VisualShaderNodeIntFunc.Function;
  /**
   * Returns the result of bitwise `NOT` operation on the integer. Translates to `~a` in the Godot Shader Language.
   */
  static readonly FUNC_BITWISE_NOT: _GDNativeEnums.VisualShaderNodeIntFunc.Function;
  /** Represents the size of the {@link Function} enum. */
  static readonly FUNC_MAX: _GDNativeEnums.VisualShaderNodeIntFunc.Function;
  static readonly Function: typeof _GDNativeEnums.VisualShaderNodeIntFunc.Function;
  static readonly [__native_enum_qualifiers]: Record<"Function" | "PortType" | "DeepDuplicateMode" | "ConnectFlags", true>;
}

declare interface VisualShaderNodeIntFunc extends _GDGetClassStaticProps<typeof VisualShaderNodeIntFunc> {}

declare namespace VisualShaderNodeIntFunc {
  export type Function = _GDNativeEnums.VisualShaderNodeIntFunc.Function;
  export type PortType = _GDNativeEnums.VisualShaderNode.PortType;
  export type DeepDuplicateMode = _GDNativeEnums.Resource.DeepDuplicateMode;
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}

declare namespace _GDNativeEnums.VisualShaderNodeIntFunc {
  const enum Function {
    FUNC_ABS = 0,
    FUNC_NEGATE = 1,
    FUNC_SIGN = 2,
    FUNC_BITWISE_NOT = 3,
    FUNC_MAX = 4,
  }
}
