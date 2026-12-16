// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** A base node for nodes which samples 3D textures in the visual shader graph. */
declare class VisualShaderNodeSample3D extends VisualShaderNode {
  /** An input source type. */
  source: _GDNativeEnums.VisualShaderNodeSample3D.Source;
  set_source(value: _GDNativeEnums.VisualShaderNodeSample3D.Source): void;
  get_source(): _GDNativeEnums.VisualShaderNodeSample3D.Source;

  // enum Source
  /** Creates internal uniform and provides a way to assign it within node. */
  static readonly SOURCE_TEXTURE: _GDNativeEnums.VisualShaderNodeSample3D.Source;
  /** Use the uniform texture from sampler port. */
  static readonly SOURCE_PORT: _GDNativeEnums.VisualShaderNodeSample3D.Source;
  /** Represents the size of the {@link Source} enum. */
  static readonly SOURCE_MAX: _GDNativeEnums.VisualShaderNodeSample3D.Source;
  static readonly Source: typeof _GDNativeEnums.VisualShaderNodeSample3D.Source;
  static readonly [__native_enum_qualifiers]: Record<"Source" | "PortType" | "DeepDuplicateMode" | "ConnectFlags", true>;
}

declare interface VisualShaderNodeSample3D extends _GDGetClassStaticProps<typeof VisualShaderNodeSample3D> {}

declare namespace VisualShaderNodeSample3D {
  export type Source = _GDNativeEnums.VisualShaderNodeSample3D.Source;
  export type PortType = _GDNativeEnums.VisualShaderNode.PortType;
  export type DeepDuplicateMode = _GDNativeEnums.Resource.DeepDuplicateMode;
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}

declare namespace _GDNativeEnums.VisualShaderNodeSample3D {
  const enum Source {
    SOURCE_TEXTURE = 0,
    SOURCE_PORT = 1,
    SOURCE_MAX = 2,
  }
}
