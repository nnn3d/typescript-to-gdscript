// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** Contains functions to modify texture coordinates (`uv`) to be used within the visual shader graph. */
declare class VisualShaderNodeUVFunc extends VisualShaderNode {
  /** A function to be applied to the texture coordinates. */
  function: _GDNativeEnums.VisualShaderNodeUVFunc.Function;
  set_function(value: _GDNativeEnums.VisualShaderNodeUVFunc.Function): void;
  get_function(): _GDNativeEnums.VisualShaderNodeUVFunc.Function;

  // enum Function
  /**
   * Translates `uv` by using `scale` and `offset` values using the following formula: `uv = uv + offset * scale`. `uv` port is connected to `UV` built-in by default.
   */
  static readonly FUNC_PANNING: _GDNativeEnums.VisualShaderNodeUVFunc.Function;
  /**
   * Scales `uv` by using `scale` and `pivot` values using the following formula: `uv = (uv - pivot) * scale + pivot`. `uv` port is connected to `UV` built-in by default.
   */
  static readonly FUNC_SCALING: _GDNativeEnums.VisualShaderNodeUVFunc.Function;
  /** Represents the size of the {@link Function} enum. */
  static readonly FUNC_MAX: _GDNativeEnums.VisualShaderNodeUVFunc.Function;
  static readonly Function: typeof _GDNativeEnums.VisualShaderNodeUVFunc.Function;
  static readonly [__native_enum_qualifiers]: Record<"Function" | "PortType" | "DeepDuplicateMode" | "ConnectFlags", true>;
}

declare interface VisualShaderNodeUVFunc extends _GDGetClassStaticProps<typeof VisualShaderNodeUVFunc> {}

declare namespace VisualShaderNodeUVFunc {
  export type Function = _GDNativeEnums.VisualShaderNodeUVFunc.Function;
  export type PortType = _GDNativeEnums.VisualShaderNode.PortType;
  export type DeepDuplicateMode = _GDNativeEnums.Resource.DeepDuplicateMode;
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}

declare namespace _GDNativeEnums.VisualShaderNodeUVFunc {
  const enum Function {
    FUNC_PANNING = 0,
    FUNC_SCALING = 1,
    FUNC_MAX = 2,
  }
}
