// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** A {@link Cubemap} sampling node to be used within the visual shader graph. */
declare class VisualShaderNodeCubemap extends VisualShaderNode {
  /** The {@link Cubemap} texture to sample when using {@link SOURCE_TEXTURE} as {@link source}. */
  cube_map: TextureLayered | null;
  /** Defines which source should be used for the sampling. */
  source: _GDNativeEnums.VisualShaderNodeCubemap.Source;
  /** Defines the type of data provided by the source texture. */
  texture_type: _GDNativeEnums.VisualShaderNodeCubemap.TextureType;
  set_cube_map(value: TextureLayered | null): void;
  get_cube_map(): TextureLayered | null;
  set_source(value: _GDNativeEnums.VisualShaderNodeCubemap.Source): void;
  get_source(): _GDNativeEnums.VisualShaderNodeCubemap.Source;
  set_texture_type(value: _GDNativeEnums.VisualShaderNodeCubemap.TextureType): void;
  get_texture_type(): _GDNativeEnums.VisualShaderNodeCubemap.TextureType;

  // enum Source
  /**
   * Use the {@link Cubemap} set via {@link cube_map}. If this is set to {@link source}, the `samplerCube` port is ignored.
   */
  static readonly SOURCE_TEXTURE: _GDNativeEnums.VisualShaderNodeCubemap.Source;
  /**
   * Use the {@link Cubemap} sampler reference passed via the `samplerCube` port. If this is set to {@link source}, the {@link cube_map} texture is ignored.
   */
  static readonly SOURCE_PORT: _GDNativeEnums.VisualShaderNodeCubemap.Source;
  /** Represents the size of the {@link Source} enum. */
  static readonly SOURCE_MAX: _GDNativeEnums.VisualShaderNodeCubemap.Source;
  // enum TextureType
  /** No hints are added to the uniform declaration. */
  static readonly TYPE_DATA: _GDNativeEnums.VisualShaderNodeCubemap.TextureType;
  /**
   * Adds `source_color` as hint to the uniform declaration for proper conversion from nonlinear sRGB encoding to linear encoding.
   */
  static readonly TYPE_COLOR: _GDNativeEnums.VisualShaderNodeCubemap.TextureType;
  /**
   * Adds `hint_normal` as hint to the uniform declaration, which internally converts the texture for proper usage as normal map.
   */
  static readonly TYPE_NORMAL_MAP: _GDNativeEnums.VisualShaderNodeCubemap.TextureType;
  /** Represents the size of the {@link TextureType} enum. */
  static readonly TYPE_MAX: _GDNativeEnums.VisualShaderNodeCubemap.TextureType;
  static readonly Source: typeof _GDNativeEnums.VisualShaderNodeCubemap.Source;
  static readonly TextureType: typeof _GDNativeEnums.VisualShaderNodeCubemap.TextureType;
  static readonly [__native_enum_qualifiers]: Record<"Source" | "TextureType" | "PortType" | "DeepDuplicateMode" | "ConnectFlags", true>;
}

declare interface VisualShaderNodeCubemap extends _GDGetClassStaticProps<typeof VisualShaderNodeCubemap> {}

declare namespace VisualShaderNodeCubemap {
  export type Source = _GDNativeEnums.VisualShaderNodeCubemap.Source;
  export type TextureType = _GDNativeEnums.VisualShaderNodeCubemap.TextureType;
  export type PortType = _GDNativeEnums.VisualShaderNode.PortType;
  export type DeepDuplicateMode = _GDNativeEnums.Resource.DeepDuplicateMode;
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}

declare namespace _GDNativeEnums.VisualShaderNodeCubemap {
  const enum Source {
    SOURCE_TEXTURE = 0,
    SOURCE_PORT = 1,
    SOURCE_MAX = 2,
  }
  const enum TextureType {
    TYPE_DATA = 0,
    TYPE_COLOR = 1,
    TYPE_NORMAL_MAP = 2,
    TYPE_MAX = 3,
  }
}
