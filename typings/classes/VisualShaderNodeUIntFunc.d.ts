// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** An unsigned scalar integer function to be used within the visual shader graph. */
declare class VisualShaderNodeUIntFunc extends VisualShaderNode {
  /** A function to be applied to the scalar. */
  function: _GDNativeEnums.VisualShaderNodeUIntFunc.Function;
  set_function(value: _GDNativeEnums.VisualShaderNodeUIntFunc.Function): void;
  get_function(): _GDNativeEnums.VisualShaderNodeUIntFunc.Function;

  // enum Function
  /** Negates the `x` using `-(x)`. */
  static readonly FUNC_NEGATE: _GDNativeEnums.VisualShaderNodeUIntFunc.Function;
  /**
   * Returns the result of bitwise `NOT` operation on the integer. Translates to `~a` in the Godot Shader Language.
   */
  static readonly FUNC_BITWISE_NOT: _GDNativeEnums.VisualShaderNodeUIntFunc.Function;
  /** Represents the size of the {@link Function} enum. */
  static readonly FUNC_MAX: _GDNativeEnums.VisualShaderNodeUIntFunc.Function;
  static readonly Function: typeof _GDNativeEnums.VisualShaderNodeUIntFunc.Function;
  static readonly [__native_enum_qualifiers]: Record<"Function" | "PortType" | "DeepDuplicateMode" | "ConnectFlags", true>;
}

declare interface VisualShaderNodeUIntFunc extends _GDGetClassStaticProps<typeof VisualShaderNodeUIntFunc> {}

declare namespace VisualShaderNodeUIntFunc {
  export type Function = _GDNativeEnums.VisualShaderNodeUIntFunc.Function;
  export type PortType = _GDNativeEnums.VisualShaderNode.PortType;
  export type DeepDuplicateMode = _GDNativeEnums.Resource.DeepDuplicateMode;
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}

declare namespace _GDNativeEnums.VisualShaderNodeUIntFunc {
  const enum Function {
    FUNC_NEGATE = 0,
    FUNC_BITWISE_NOT = 1,
    FUNC_MAX = 2,
  }
}
