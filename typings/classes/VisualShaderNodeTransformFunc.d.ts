// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** Computes a {@link Transform3D} function within the visual shader graph. */
declare class VisualShaderNodeTransformFunc extends VisualShaderNode {
  /** The function to be computed. */
  function: _GDNativeEnums.VisualShaderNodeTransformFunc.Function;
  set_function(value: _GDNativeEnums.VisualShaderNodeTransformFunc.Function): void;
  get_function(): _GDNativeEnums.VisualShaderNodeTransformFunc.Function;

  // enum Function
  /** Perform the inverse operation on the {@link Transform3D} matrix. */
  static readonly FUNC_INVERSE: _GDNativeEnums.VisualShaderNodeTransformFunc.Function;
  /** Perform the transpose operation on the {@link Transform3D} matrix. */
  static readonly FUNC_TRANSPOSE: _GDNativeEnums.VisualShaderNodeTransformFunc.Function;
  /** Represents the size of the {@link Function} enum. */
  static readonly FUNC_MAX: _GDNativeEnums.VisualShaderNodeTransformFunc.Function;
  static readonly Function: typeof _GDNativeEnums.VisualShaderNodeTransformFunc.Function;
  static readonly [__native_enum_qualifiers]: Record<"Function" | "PortType" | "DeepDuplicateMode" | "ConnectFlags", true>;
}

declare interface VisualShaderNodeTransformFunc extends _GDGetClassStaticProps<typeof VisualShaderNodeTransformFunc> {}

declare namespace VisualShaderNodeTransformFunc {
  export type Function = _GDNativeEnums.VisualShaderNodeTransformFunc.Function;
  export type PortType = _GDNativeEnums.VisualShaderNode.PortType;
  export type DeepDuplicateMode = _GDNativeEnums.Resource.DeepDuplicateMode;
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}

declare namespace _GDNativeEnums.VisualShaderNodeTransformFunc {
  const enum Function {
    FUNC_INVERSE = 0,
    FUNC_TRANSPOSE = 1,
    FUNC_MAX = 2,
  }
}
