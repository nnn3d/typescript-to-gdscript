// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** Performs a 3D texture lookup within the visual shader graph. */
declare class VisualShaderNodeTexture3D extends VisualShaderNodeSample3D {
  /**
   * A source texture. Used if {@link VisualShaderNodeSample3D.source} is set to {@link VisualShaderNodeSample3D.SOURCE_TEXTURE}.
   */
  texture: Texture3D | null;
  set_texture(value: Texture3D | null): void;
  get_texture(): Texture3D | null;
}

declare namespace VisualShaderNodeTexture3D {
  export type Source = _GDNativeEnums.VisualShaderNodeSample3D.Source;
  export type PortType = _GDNativeEnums.VisualShaderNode.PortType;
  export type DeepDuplicateMode = _GDNativeEnums.Resource.DeepDuplicateMode;
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}
