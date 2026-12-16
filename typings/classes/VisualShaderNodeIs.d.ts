// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** A boolean comparison operator to be used within the visual shader graph. */
declare class VisualShaderNodeIs extends VisualShaderNode {
  /** The comparison function. */
  function: _GDNativeEnums.VisualShaderNodeIs.Function;
  set_function(value: _GDNativeEnums.VisualShaderNodeIs.Function): void;
  get_function(): _GDNativeEnums.VisualShaderNodeIs.Function;

  // enum Function
  /** Comparison with `INF` (Infinity). */
  static readonly FUNC_IS_INF: _GDNativeEnums.VisualShaderNodeIs.Function;
  /** Comparison with `NaN` (Not a Number; indicates invalid numeric results, such as division by zero). */
  static readonly FUNC_IS_NAN: _GDNativeEnums.VisualShaderNodeIs.Function;
  /** Represents the size of the {@link Function} enum. */
  static readonly FUNC_MAX: _GDNativeEnums.VisualShaderNodeIs.Function;
  static readonly Function: typeof _GDNativeEnums.VisualShaderNodeIs.Function;
  static readonly [__native_enum_qualifiers]: Record<"Function" | "PortType" | "DeepDuplicateMode" | "ConnectFlags", true>;
}

declare interface VisualShaderNodeIs extends _GDGetClassStaticProps<typeof VisualShaderNodeIs> {}

declare namespace VisualShaderNodeIs {
  export type Function = _GDNativeEnums.VisualShaderNodeIs.Function;
  export type PortType = _GDNativeEnums.VisualShaderNode.PortType;
  export type DeepDuplicateMode = _GDNativeEnums.Resource.DeepDuplicateMode;
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}

declare namespace _GDNativeEnums.VisualShaderNodeIs {
  const enum Function {
    FUNC_IS_INF = 0,
    FUNC_IS_NAN = 1,
    FUNC_MAX = 2,
  }
}
