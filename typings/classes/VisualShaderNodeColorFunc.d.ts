// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** A {@link Color} function to be used within the visual shader graph. */
declare class VisualShaderNodeColorFunc extends VisualShaderNode {
  /** A function to be applied to the input color. */
  function: _GDNativeEnums.VisualShaderNodeColorFunc.Function;
  set_function(value: _GDNativeEnums.VisualShaderNodeColorFunc.Function): void;
  get_function(): _GDNativeEnums.VisualShaderNodeColorFunc.Function;

  // enum Function
  /** Converts the color to grayscale using the following formula: */
  static readonly FUNC_GRAYSCALE: _GDNativeEnums.VisualShaderNodeColorFunc.Function;
  /** Converts HSV vector to RGB equivalent. */
  static readonly FUNC_HSV2RGB: _GDNativeEnums.VisualShaderNodeColorFunc.Function;
  /** Converts RGB vector to HSV equivalent. */
  static readonly FUNC_RGB2HSV: _GDNativeEnums.VisualShaderNodeColorFunc.Function;
  /** Applies sepia tone effect using the following formula: */
  static readonly FUNC_SEPIA: _GDNativeEnums.VisualShaderNodeColorFunc.Function;
  /**
   * Converts color from linear encoding to nonlinear sRGB encoding using the following formula:
   * The Compatibility renderer uses a simpler formula that may produce undefined behavior with negative input values:
   */
  static readonly FUNC_LINEAR_TO_SRGB: _GDNativeEnums.VisualShaderNodeColorFunc.Function;
  /**
   * Converts color from nonlinear sRGB encoding to linear encoding using the following formula:
   * The Compatibility renderer uses a simpler formula that behaves poorly with negative input values:
   */
  static readonly FUNC_SRGB_TO_LINEAR: _GDNativeEnums.VisualShaderNodeColorFunc.Function;
  /** Represents the size of the {@link Function} enum. */
  static readonly FUNC_MAX: _GDNativeEnums.VisualShaderNodeColorFunc.Function;
  static readonly Function: typeof _GDNativeEnums.VisualShaderNodeColorFunc.Function;
  static readonly [__native_enum_qualifiers]: Record<"Function" | "PortType" | "DeepDuplicateMode" | "ConnectFlags", true>;
}

declare interface VisualShaderNodeColorFunc extends _GDGetClassStaticProps<typeof VisualShaderNodeColorFunc> {}

declare namespace VisualShaderNodeColorFunc {
  export type Function = _GDNativeEnums.VisualShaderNodeColorFunc.Function;
  export type PortType = _GDNativeEnums.VisualShaderNode.PortType;
  export type DeepDuplicateMode = _GDNativeEnums.Resource.DeepDuplicateMode;
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}

declare namespace _GDNativeEnums.VisualShaderNodeColorFunc {
  const enum Function {
    FUNC_GRAYSCALE = 0,
    FUNC_HSV2RGB = 1,
    FUNC_RGB2HSV = 2,
    FUNC_SEPIA = 3,
    FUNC_LINEAR_TO_SRGB = 4,
    FUNC_SRGB_TO_LINEAR = 5,
    FUNC_MAX = 6,
  }
}
