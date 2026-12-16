// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** 2D sprite node in 3D environment. */
declare class SpriteBase3D extends GeometryInstance3D {
  /** Threshold at which antialiasing will be applied on the alpha channel. */
  alpha_antialiasing_edge: float;
  /** The type of alpha antialiasing to apply. */
  alpha_antialiasing_mode: _GDNativeEnums.BaseMaterial3D.AlphaAntiAliasing;
  /** The alpha cutting mode to use for the sprite. */
  alpha_cut: _GDNativeEnums.SpriteBase3D.AlphaCutMode;
  /** The hashing scale for Alpha Hash. Recommended values between `0` and `2`. */
  alpha_hash_scale: float;
  /** Threshold at which the alpha scissor will discard values. */
  alpha_scissor_threshold: float;
  /** The direction in which the front of the texture faces. */
  axis: _GDNativeEnums.Vector3.Axis;
  /**
   * The billboard mode to use for the sprite.
   * **Note:** When billboarding is enabled and the material also casts shadows, billboards will face **the** camera in the scene when rendering shadows. In scenes with multiple cameras, the intended shadow cannot be determined and this will result in undefined behavior. See GitHub Pull Request #72638 (https://github.com/godotengine/godot/pull/72638) for details.
   */
  billboard: _GDNativeEnums.BaseMaterial3D.BillboardMode;
  /** If `true`, texture will be centered. */
  centered: boolean;
  /**
   * If `true`, texture can be seen from the back as well, if `false`, it is invisible when looking at it from behind.
   */
  double_sided: boolean;
  /**
   * If `true`, the texture is rendered at the same size regardless of distance. The texture's size on screen is the same as if the camera was `1.0` units away from the texture's origin, regardless of the actual distance from the camera. The {@link Camera3D}'s field of view (or {@link Camera3D.size} when in orthogonal/frustum mode) still affects the size the sprite is drawn at.
   */
  fixed_size: boolean;
  /** If `true`, texture is flipped horizontally. */
  flip_h: boolean;
  /** If `true`, texture is flipped vertically. */
  flip_v: boolean;
  /**
   * A color value used to *multiply* the texture's colors. Can be used for mood-coloring or to simulate the color of ambient light.
   * **Note:** Unlike {@link CanvasItem.modulate} for 2D, colors with values above `1.0` (overbright) are not supported.
   * **Note:** If a {@link GeometryInstance3D.material_override} is defined on the {@link SpriteBase3D}, the material override must be configured to take vertex colors into account for albedo. Otherwise, the color defined in {@link modulate} will be ignored. For a {@link BaseMaterial3D}, {@link BaseMaterial3D.vertex_color_use_as_albedo} must be `true`. For a {@link ShaderMaterial}, `ALBEDO *= COLOR.rgb;` must be inserted in the shader's `fragment()` function.
   */
  modulate: Color;
  /** If `true`, depth testing is disabled and the object will be drawn in render order. */
  no_depth_test: boolean;
  /**
   * The texture's drawing offset.
   * **Note:** When you increase {@link offset}.y in Sprite3D, the sprite moves upward in world space (i.e., +Y is up).
   */
  offset: Vector2;
  /** The size of one pixel's width on the sprite to scale it in 3D. */
  pixel_size: float;
  /**
   * Sets the render priority for the sprite. Higher priority objects will be sorted in front of lower priority objects.
   * **Note:** This only applies if {@link alpha_cut} is set to {@link ALPHA_CUT_DISABLED} (default value).
   * **Note:** This only applies to sorting of transparent objects. This will not impact how transparent objects are sorted relative to opaque objects. This is because opaque objects are not sorted, while transparent objects are sorted from back to front (subject to priority).
   */
  render_priority: int;
  /** If `true`, the {@link Light3D} in the {@link Environment} has effects on the sprite. */
  shaded: boolean;
  /**
   * Filter flags for the texture.
   * **Note:** Linear filtering may cause artifacts around the edges, which are especially noticeable on opaque textures. To prevent this, use textures with transparent or identical colors around the edges.
   */
  texture_filter: _GDNativeEnums.BaseMaterial3D.TextureFilter;
  /**
   * If `true`, the texture's transparency and the opacity are used to make those parts of the sprite invisible.
   */
  transparent: boolean;
  set_alpha_antialiasing_edge(value: float): void;
  get_alpha_antialiasing_edge(): float;
  set_alpha_antialiasing(value: _GDNativeEnums.BaseMaterial3D.AlphaAntiAliasing): void;
  get_alpha_antialiasing(): _GDNativeEnums.BaseMaterial3D.AlphaAntiAliasing;
  set_alpha_cut_mode(value: _GDNativeEnums.SpriteBase3D.AlphaCutMode): void;
  get_alpha_cut_mode(): _GDNativeEnums.SpriteBase3D.AlphaCutMode;
  set_alpha_hash_scale(value: float): void;
  get_alpha_hash_scale(): float;
  set_alpha_scissor_threshold(value: float): void;
  get_alpha_scissor_threshold(): float;
  set_axis(value: _GDNativeEnums.Vector3.Axis): void;
  get_axis(): _GDNativeEnums.Vector3.Axis;
  set_billboard_mode(value: _GDNativeEnums.BaseMaterial3D.BillboardMode): void;
  get_billboard_mode(): _GDNativeEnums.BaseMaterial3D.BillboardMode;
  set_centered(value: boolean): void;
  is_centered(): boolean;
  set_flip_h(value: boolean): void;
  is_flipped_h(): boolean;
  set_flip_v(value: boolean): void;
  is_flipped_v(): boolean;
  set_modulate(value: Color): void;
  get_modulate(): Color;
  set_offset(value: Vector2 | Vector2i): void;
  get_offset(): Vector2;
  set_pixel_size(value: float): void;
  get_pixel_size(): float;
  set_render_priority(value: int): void;
  get_render_priority(): int;
  set_texture_filter(value: _GDNativeEnums.BaseMaterial3D.TextureFilter): void;
  get_texture_filter(): _GDNativeEnums.BaseMaterial3D.TextureFilter;

  /**
   * Returns a {@link TriangleMesh} with the sprite's vertices following its current configuration (such as its {@link axis} and {@link pixel_size}).
   */
  generate_triangle_mesh(): TriangleMesh;
  /** Returns the value of the specified flag. */
  get_draw_flag(flag: _GDNativeEnums.SpriteBase3D.DrawFlags): boolean;
  /** Returns the rectangle representing this sprite. */
  get_item_rect(): Rect2;
  /** If `true`, the specified flag will be enabled. */
  set_draw_flag(flag: _GDNativeEnums.SpriteBase3D.DrawFlags, enabled: boolean): void;

  // enum DrawFlags
  /**
   * If set, the texture's transparency and the opacity are used to make those parts of the sprite invisible.
   */
  static readonly FLAG_TRANSPARENT: _GDNativeEnums.SpriteBase3D.DrawFlags;
  /** If set, lights in the environment affect the sprite. */
  static readonly FLAG_SHADED: _GDNativeEnums.SpriteBase3D.DrawFlags;
  /**
   * If set, texture can be seen from the back as well. If not, the texture is invisible when looking at it from behind.
   */
  static readonly FLAG_DOUBLE_SIDED: _GDNativeEnums.SpriteBase3D.DrawFlags;
  /**
   * Disables the depth test, so this object is drawn on top of all others. However, objects drawn after it in the draw order may cover it.
   */
  static readonly FLAG_DISABLE_DEPTH_TEST: _GDNativeEnums.SpriteBase3D.DrawFlags;
  /** Label is scaled by depth so that it always appears the same size on screen. */
  static readonly FLAG_FIXED_SIZE: _GDNativeEnums.SpriteBase3D.DrawFlags;
  /** Represents the size of the {@link DrawFlags} enum. */
  static readonly FLAG_MAX: _GDNativeEnums.SpriteBase3D.DrawFlags;
  // enum AlphaCutMode
  /**
   * This mode performs standard alpha blending. It can display translucent areas, but transparency sorting issues may be visible when multiple transparent materials are overlapping.
   */
  static readonly ALPHA_CUT_DISABLED: _GDNativeEnums.SpriteBase3D.AlphaCutMode;
  /**
   * This mode only allows fully transparent or fully opaque pixels. Harsh edges will be visible unless some form of screen-space antialiasing is enabled (see {@link ProjectSettings.rendering/anti_aliasing/quality/screen_space_aa}). On the bright side, this mode doesn't suffer from transparency sorting issues when multiple transparent materials are overlapping. This mode is also known as *alpha testing* or *1-bit transparency*.
   */
  static readonly ALPHA_CUT_DISCARD: _GDNativeEnums.SpriteBase3D.AlphaCutMode;
  /**
   * This mode draws fully opaque pixels in the depth prepass. This is slower than {@link ALPHA_CUT_DISABLED} or {@link ALPHA_CUT_DISCARD}, but it allows displaying translucent areas and smooth edges while using proper sorting.
   */
  static readonly ALPHA_CUT_OPAQUE_PREPASS: _GDNativeEnums.SpriteBase3D.AlphaCutMode;
  /**
   * This mode draws cuts off all values below a spatially-deterministic threshold, the rest will remain opaque.
   */
  static readonly ALPHA_CUT_HASH: _GDNativeEnums.SpriteBase3D.AlphaCutMode;
  static readonly DrawFlags: typeof _GDNativeEnums.SpriteBase3D.DrawFlags;
  static readonly AlphaCutMode: typeof _GDNativeEnums.SpriteBase3D.AlphaCutMode;
  static readonly [__native_enum_qualifiers]: Record<"DrawFlags" | "AlphaCutMode" | "ShadowCastingSetting" | "GIMode" | "LightmapScale" | "VisibilityRangeFadeMode" | "RotationEditMode" | "ProcessMode" | "ProcessThreadGroup" | "ProcessThreadMessages" | "PhysicsInterpolationMode" | "DuplicateFlags" | "InternalMode" | "AutoTranslateMode" | "ConnectFlags", true>;
}

declare interface SpriteBase3D extends _GDGetClassStaticProps<typeof SpriteBase3D> {}

declare namespace SpriteBase3D {
  export type DrawFlags = _GDNativeEnums.SpriteBase3D.DrawFlags;
  export type AlphaCutMode = _GDNativeEnums.SpriteBase3D.AlphaCutMode;
  export type ShadowCastingSetting = _GDNativeEnums.GeometryInstance3D.ShadowCastingSetting;
  export type GIMode = _GDNativeEnums.GeometryInstance3D.GIMode;
  export type LightmapScale = _GDNativeEnums.GeometryInstance3D.LightmapScale;
  export type VisibilityRangeFadeMode = _GDNativeEnums.GeometryInstance3D.VisibilityRangeFadeMode;
  export type RotationEditMode = _GDNativeEnums.Node3D.RotationEditMode;
  export type ProcessMode = _GDNativeEnums.Node.ProcessMode;
  export type ProcessThreadGroup = _GDNativeEnums.Node.ProcessThreadGroup;
  export type ProcessThreadMessages = _GDNativeEnums.Node.ProcessThreadMessages;
  export type PhysicsInterpolationMode = _GDNativeEnums.Node.PhysicsInterpolationMode;
  export type DuplicateFlags = _GDNativeEnums.Node.DuplicateFlags;
  export type InternalMode = _GDNativeEnums.Node.InternalMode;
  export type AutoTranslateMode = _GDNativeEnums.Node.AutoTranslateMode;
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}

declare namespace _GDNativeEnums.SpriteBase3D {
  const enum DrawFlags {
    FLAG_TRANSPARENT = 0,
    FLAG_SHADED = 1,
    FLAG_DOUBLE_SIDED = 2,
    FLAG_DISABLE_DEPTH_TEST = 3,
    FLAG_FIXED_SIZE = 4,
    FLAG_MAX = 5,
  }
  const enum AlphaCutMode {
    ALPHA_CUT_DISABLED = 0,
    ALPHA_CUT_DISCARD = 1,
    ALPHA_CUT_OPAQUE_PREPASS = 2,
    ALPHA_CUT_HASH = 3,
  }
}
