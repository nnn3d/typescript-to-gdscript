// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** Performs a {@link CurveTexture} lookup within the visual shader graph. */
declare class VisualShaderNodeCurveTexture extends VisualShaderNodeResizableBase {
  /** The source texture. */
  texture: CurveTexture | null;
  set_texture(value: CurveTexture | null): void;
  get_texture(): CurveTexture | null;
}

declare namespace VisualShaderNodeCurveTexture {
  export type PortType = _GDNativeEnums.VisualShaderNode.PortType;
  export type DeepDuplicateMode = _GDNativeEnums.Resource.DeepDuplicateMode;
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}
