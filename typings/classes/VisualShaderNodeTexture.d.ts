// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** Performs a 2D texture lookup within the visual shader graph. */
declare class VisualShaderNodeTexture extends VisualShaderNode {
  /** Determines the source for the lookup. */
  source: VisualShaderNodeTexture.Source;
  /** The source texture, if needed for the selected {@link source}. */
  texture: Texture2D | null;
  /** Specifies the type of the texture if {@link source} is set to {@link SOURCE_TEXTURE}. */
  texture_type: VisualShaderNodeTexture.TextureType;
  set_source(value: VisualShaderNodeTexture.Source): void;
  get_source(): VisualShaderNodeTexture.Source;
  set_texture(value: Texture2D | null): void;
  get_texture(): Texture2D | null;
  set_texture_type(value: VisualShaderNodeTexture.TextureType): void;
  get_texture_type(): VisualShaderNodeTexture.TextureType;

  // enum Source
  /** Use the texture given as an argument for this function. */
  static readonly SOURCE_TEXTURE: VisualShaderNodeTexture.Source;
  /** Use the current viewport's texture as the source. */
  static readonly SOURCE_SCREEN: VisualShaderNodeTexture.Source;
  /** Use the texture from this shader's texture built-in (e.g. a texture of a {@link Sprite2D}). */
  static readonly SOURCE_2D_TEXTURE: VisualShaderNodeTexture.Source;
  /** Use the texture from this shader's normal map built-in. */
  static readonly SOURCE_2D_NORMAL: VisualShaderNodeTexture.Source;
  /**
   * Use the depth texture captured during the depth prepass. Only available when the depth prepass is used (i.e. in spatial shaders and in the forward_plus or gl_compatibility renderers).
   */
  static readonly SOURCE_DEPTH: VisualShaderNodeTexture.Source;
  /** Use the texture provided in the input port for this function. */
  static readonly SOURCE_PORT: VisualShaderNodeTexture.Source;
  /**
   * Use the normal buffer captured during the depth prepass. Only available when the normal-roughness buffer is available (i.e. in spatial shaders and in the forward_plus renderer).
   */
  static readonly SOURCE_3D_NORMAL: VisualShaderNodeTexture.Source;
  /**
   * Use the roughness buffer captured during the depth prepass. Only available when the normal-roughness buffer is available (i.e. in spatial shaders and in the forward_plus renderer).
   */
  static readonly SOURCE_ROUGHNESS: VisualShaderNodeTexture.Source;
  /** Represents the size of the {@link Source} enum. */
  static readonly SOURCE_MAX: VisualShaderNodeTexture.Source;
  // enum TextureType
  /** No hints are added to the uniform declaration. */
  static readonly TYPE_DATA: VisualShaderNodeTexture.TextureType;
  /**
   * Adds `source_color` as hint to the uniform declaration for proper conversion from nonlinear sRGB encoding to linear encoding.
   */
  static readonly TYPE_COLOR: VisualShaderNodeTexture.TextureType;
  /**
   * Adds `hint_normal` as hint to the uniform declaration, which internally converts the texture for proper usage as normal map.
   */
  static readonly TYPE_NORMAL_MAP: VisualShaderNodeTexture.TextureType;
  /** Represents the size of the {@link TextureType} enum. */
  static readonly TYPE_MAX: VisualShaderNodeTexture.TextureType;
  static readonly Source: typeof _GDNativeEnums.VisualShaderNodeTexture.Source;
  static readonly TextureType: typeof _GDNativeEnums.VisualShaderNodeTexture.TextureType;
  static readonly [__native_enum_qualifiers]: Record<"Source" | "TextureType" | "PortType" | "DeepDuplicateMode" | "ConnectFlags", true>;
}

declare interface VisualShaderNodeTexture extends _GDGetClassStaticProps<typeof VisualShaderNodeTexture> {}

declare namespace VisualShaderNodeTexture {
  export type Source = _GDNativeEnums.VisualShaderNodeTexture.Source;
  export type TextureType = _GDNativeEnums.VisualShaderNodeTexture.TextureType;
  export type PortType = _GDNativeEnums.VisualShaderNode.PortType;
  export type DeepDuplicateMode = _GDNativeEnums.Resource.DeepDuplicateMode;
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}

declare namespace _GDNativeEnums.VisualShaderNodeTexture {
  const enum Source {
    SOURCE_TEXTURE = 0,
    SOURCE_SCREEN = 1,
    SOURCE_2D_TEXTURE = 2,
    SOURCE_2D_NORMAL = 3,
    SOURCE_DEPTH = 4,
    SOURCE_PORT = 5,
    SOURCE_3D_NORMAL = 6,
    SOURCE_ROUGHNESS = 7,
    SOURCE_MAX = 8,
  }
  const enum TextureType {
    TYPE_DATA = 0,
    TYPE_COLOR = 1,
    TYPE_NORMAL_MAP = 2,
    TYPE_MAX = 3,
  }
}
