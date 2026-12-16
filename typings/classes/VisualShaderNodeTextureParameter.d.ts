// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** Performs a uniform texture lookup within the visual shader graph. */
declare class VisualShaderNodeTextureParameter extends VisualShaderNodeParameter {
  /** Sets the default color if no texture is assigned to the uniform. */
  color_default: _GDNativeEnums.VisualShaderNodeTextureParameter.ColorDefault;
  /** Sets the texture filtering mode. */
  texture_filter: _GDNativeEnums.VisualShaderNodeTextureParameter.TextureFilter;
  /** Sets the texture repeating mode. */
  texture_repeat: _GDNativeEnums.VisualShaderNodeTextureParameter.TextureRepeat;
  /** Sets the texture source mode. Used for reading from the screen, depth, or normal_roughness texture. */
  texture_source: _GDNativeEnums.VisualShaderNodeTextureParameter.TextureSource;
  /** Defines the type of data provided by the source texture. */
  texture_type: _GDNativeEnums.VisualShaderNodeTextureParameter.TextureType;
  set_color_default(value: _GDNativeEnums.VisualShaderNodeTextureParameter.ColorDefault): void;
  get_color_default(): _GDNativeEnums.VisualShaderNodeTextureParameter.ColorDefault;
  set_texture_filter(value: _GDNativeEnums.VisualShaderNodeTextureParameter.TextureFilter): void;
  get_texture_filter(): _GDNativeEnums.VisualShaderNodeTextureParameter.TextureFilter;
  set_texture_repeat(value: _GDNativeEnums.VisualShaderNodeTextureParameter.TextureRepeat): void;
  get_texture_repeat(): _GDNativeEnums.VisualShaderNodeTextureParameter.TextureRepeat;
  set_texture_source(value: _GDNativeEnums.VisualShaderNodeTextureParameter.TextureSource): void;
  get_texture_source(): _GDNativeEnums.VisualShaderNodeTextureParameter.TextureSource;
  set_texture_type(value: _GDNativeEnums.VisualShaderNodeTextureParameter.TextureType): void;
  get_texture_type(): _GDNativeEnums.VisualShaderNodeTextureParameter.TextureType;

  // enum TextureType
  /** No hints are added to the uniform declaration. */
  static readonly TYPE_DATA: _GDNativeEnums.VisualShaderNodeTextureParameter.TextureType;
  /**
   * Adds `source_color` as hint to the uniform declaration for proper conversion from nonlinear sRGB encoding to linear encoding.
   */
  static readonly TYPE_COLOR: _GDNativeEnums.VisualShaderNodeTextureParameter.TextureType;
  /**
   * Adds `hint_normal` as hint to the uniform declaration, which internally converts the texture for proper usage as normal map.
   */
  static readonly TYPE_NORMAL_MAP: _GDNativeEnums.VisualShaderNodeTextureParameter.TextureType;
  /** Adds `hint_anisotropy` as hint to the uniform declaration to use for a flowmap. */
  static readonly TYPE_ANISOTROPY: _GDNativeEnums.VisualShaderNodeTextureParameter.TextureType;
  /** Represents the size of the {@link TextureType} enum. */
  static readonly TYPE_MAX: _GDNativeEnums.VisualShaderNodeTextureParameter.TextureType;
  // enum ColorDefault
  /** Defaults to fully opaque white color. */
  static readonly COLOR_DEFAULT_WHITE: _GDNativeEnums.VisualShaderNodeTextureParameter.ColorDefault;
  /** Defaults to fully opaque black color. */
  static readonly COLOR_DEFAULT_BLACK: _GDNativeEnums.VisualShaderNodeTextureParameter.ColorDefault;
  /** Defaults to fully transparent black color. */
  static readonly COLOR_DEFAULT_TRANSPARENT: _GDNativeEnums.VisualShaderNodeTextureParameter.ColorDefault;
  /** Represents the size of the {@link ColorDefault} enum. */
  static readonly COLOR_DEFAULT_MAX: _GDNativeEnums.VisualShaderNodeTextureParameter.ColorDefault;
  // enum TextureFilter
  /** Sample the texture using the filter determined by the node this shader is attached to. */
  static readonly FILTER_DEFAULT: _GDNativeEnums.VisualShaderNodeTextureParameter.TextureFilter;
  /**
   * The texture filter reads from the nearest pixel only. This makes the texture look pixelated from up close, and grainy from a distance (due to mipmaps not being sampled).
   */
  static readonly FILTER_NEAREST: _GDNativeEnums.VisualShaderNodeTextureParameter.TextureFilter;
  /**
   * The texture filter blends between the nearest 4 pixels. This makes the texture look smooth from up close, and grainy from a distance (due to mipmaps not being sampled).
   */
  static readonly FILTER_LINEAR: _GDNativeEnums.VisualShaderNodeTextureParameter.TextureFilter;
  /**
   * The texture filter reads from the nearest pixel and blends between the nearest 2 mipmaps (or uses the nearest mipmap if {@link ProjectSettings.rendering/textures/default_filters/use_nearest_mipmap_filter} is `true`). This makes the texture look pixelated from up close, and smooth from a distance.
   * Use this for non-pixel art textures that may be viewed at a low scale (e.g. due to {@link Camera2D} zoom or sprite scaling), as mipmaps are important to smooth out pixels that are smaller than on-screen pixels.
   */
  static readonly FILTER_NEAREST_MIPMAP: _GDNativeEnums.VisualShaderNodeTextureParameter.TextureFilter;
  /**
   * The texture filter blends between the nearest 4 pixels and between the nearest 2 mipmaps (or uses the nearest mipmap if {@link ProjectSettings.rendering/textures/default_filters/use_nearest_mipmap_filter} is `true`). This makes the texture look smooth from up close, and smooth from a distance.
   * Use this for non-pixel art textures that may be viewed at a low scale (e.g. due to {@link Camera2D} zoom or sprite scaling), as mipmaps are important to smooth out pixels that are smaller than on-screen pixels.
   */
  static readonly FILTER_LINEAR_MIPMAP: _GDNativeEnums.VisualShaderNodeTextureParameter.TextureFilter;
  /**
   * The texture filter reads from the nearest pixel and blends between 2 mipmaps (or uses the nearest mipmap if {@link ProjectSettings.rendering/textures/default_filters/use_nearest_mipmap_filter} is `true`) based on the angle between the surface and the camera view. This makes the texture look pixelated from up close, and smooth from a distance. Anisotropic filtering improves texture quality on surfaces that are almost in line with the camera, but is slightly slower. The anisotropic filtering level can be changed by adjusting {@link ProjectSettings.rendering/textures/default_filters/anisotropic_filtering_level}.
   * **Note:** This texture filter is rarely useful in 2D projects. {@link FILTER_NEAREST_MIPMAP} is usually more appropriate in this case.
   */
  static readonly FILTER_NEAREST_MIPMAP_ANISOTROPIC: _GDNativeEnums.VisualShaderNodeTextureParameter.TextureFilter;
  /**
   * The texture filter blends between the nearest 4 pixels and blends between 2 mipmaps (or uses the nearest mipmap if {@link ProjectSettings.rendering/textures/default_filters/use_nearest_mipmap_filter} is `true`) based on the angle between the surface and the camera view. This makes the texture look smooth from up close, and smooth from a distance. Anisotropic filtering improves texture quality on surfaces that are almost in line with the camera, but is slightly slower. The anisotropic filtering level can be changed by adjusting {@link ProjectSettings.rendering/textures/default_filters/anisotropic_filtering_level}.
   * **Note:** This texture filter is rarely useful in 2D projects. {@link FILTER_LINEAR_MIPMAP} is usually more appropriate in this case.
   */
  static readonly FILTER_LINEAR_MIPMAP_ANISOTROPIC: _GDNativeEnums.VisualShaderNodeTextureParameter.TextureFilter;
  /** Represents the size of the {@link TextureFilter} enum. */
  static readonly FILTER_MAX: _GDNativeEnums.VisualShaderNodeTextureParameter.TextureFilter;
  // enum TextureRepeat
  /** Sample the texture using the repeat mode determined by the node this shader is attached to. */
  static readonly REPEAT_DEFAULT: _GDNativeEnums.VisualShaderNodeTextureParameter.TextureRepeat;
  /** Texture will repeat normally. */
  static readonly REPEAT_ENABLED: _GDNativeEnums.VisualShaderNodeTextureParameter.TextureRepeat;
  /** Texture will not repeat. */
  static readonly REPEAT_DISABLED: _GDNativeEnums.VisualShaderNodeTextureParameter.TextureRepeat;
  /** Represents the size of the {@link TextureRepeat} enum. */
  static readonly REPEAT_MAX: _GDNativeEnums.VisualShaderNodeTextureParameter.TextureRepeat;
  // enum TextureSource
  /** The texture source is not specified in the shader. */
  static readonly SOURCE_NONE: _GDNativeEnums.VisualShaderNodeTextureParameter.TextureSource;
  /** The texture source is the screen texture which captures all opaque objects drawn this frame. */
  static readonly SOURCE_SCREEN: _GDNativeEnums.VisualShaderNodeTextureParameter.TextureSource;
  /** The texture source is the depth texture from the depth prepass. */
  static readonly SOURCE_DEPTH: _GDNativeEnums.VisualShaderNodeTextureParameter.TextureSource;
  /** The texture source is the normal-roughness buffer from the depth prepass. */
  static readonly SOURCE_NORMAL_ROUGHNESS: _GDNativeEnums.VisualShaderNodeTextureParameter.TextureSource;
  /** Represents the size of the {@link TextureSource} enum. */
  static readonly SOURCE_MAX: _GDNativeEnums.VisualShaderNodeTextureParameter.TextureSource;
  static readonly TextureType: typeof _GDNativeEnums.VisualShaderNodeTextureParameter.TextureType;
  static readonly ColorDefault: typeof _GDNativeEnums.VisualShaderNodeTextureParameter.ColorDefault;
  static readonly TextureFilter: typeof _GDNativeEnums.VisualShaderNodeTextureParameter.TextureFilter;
  static readonly TextureRepeat: typeof _GDNativeEnums.VisualShaderNodeTextureParameter.TextureRepeat;
  static readonly TextureSource: typeof _GDNativeEnums.VisualShaderNodeTextureParameter.TextureSource;
  static readonly [__native_enum_qualifiers]: Record<"TextureType" | "ColorDefault" | "TextureFilter" | "TextureRepeat" | "TextureSource" | "Qualifier" | "PortType" | "DeepDuplicateMode" | "ConnectFlags", true>;
}

declare interface VisualShaderNodeTextureParameter extends _GDGetClassStaticProps<typeof VisualShaderNodeTextureParameter> {}

declare namespace VisualShaderNodeTextureParameter {
  export type TextureType = _GDNativeEnums.VisualShaderNodeTextureParameter.TextureType;
  export type ColorDefault = _GDNativeEnums.VisualShaderNodeTextureParameter.ColorDefault;
  export type TextureFilter = _GDNativeEnums.VisualShaderNodeTextureParameter.TextureFilter;
  export type TextureRepeat = _GDNativeEnums.VisualShaderNodeTextureParameter.TextureRepeat;
  export type TextureSource = _GDNativeEnums.VisualShaderNodeTextureParameter.TextureSource;
  export type Qualifier = _GDNativeEnums.VisualShaderNodeParameter.Qualifier;
  export type PortType = _GDNativeEnums.VisualShaderNode.PortType;
  export type DeepDuplicateMode = _GDNativeEnums.Resource.DeepDuplicateMode;
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}

declare namespace _GDNativeEnums.VisualShaderNodeTextureParameter {
  const enum TextureType {
    TYPE_DATA = 0,
    TYPE_COLOR = 1,
    TYPE_NORMAL_MAP = 2,
    TYPE_ANISOTROPY = 3,
    TYPE_MAX = 4,
  }
  const enum ColorDefault {
    COLOR_DEFAULT_WHITE = 0,
    COLOR_DEFAULT_BLACK = 1,
    COLOR_DEFAULT_TRANSPARENT = 2,
    COLOR_DEFAULT_MAX = 3,
  }
  const enum TextureFilter {
    FILTER_DEFAULT = 0,
    FILTER_NEAREST = 1,
    FILTER_LINEAR = 2,
    FILTER_NEAREST_MIPMAP = 3,
    FILTER_LINEAR_MIPMAP = 4,
    FILTER_NEAREST_MIPMAP_ANISOTROPIC = 5,
    FILTER_LINEAR_MIPMAP_ANISOTROPIC = 6,
    FILTER_MAX = 7,
  }
  const enum TextureRepeat {
    REPEAT_DEFAULT = 0,
    REPEAT_ENABLED = 1,
    REPEAT_DISABLED = 2,
    REPEAT_MAX = 3,
  }
  const enum TextureSource {
    SOURCE_NONE = 0,
    SOURCE_SCREEN = 1,
    SOURCE_DEPTH = 2,
    SOURCE_NORMAL_ROUGHNESS = 3,
    SOURCE_MAX = 4,
  }
}
