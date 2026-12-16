// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** A node for displaying plain text in 3D space. */
declare class Label3D extends GeometryInstance3D {
  /** Threshold at which antialiasing will be applied on the alpha channel. */
  alpha_antialiasing_edge: float;
  /** The type of alpha antialiasing to apply. */
  alpha_antialiasing_mode: _GDNativeEnums.BaseMaterial3D.AlphaAntiAliasing;
  /** The alpha cutting mode to use for the sprite. */
  alpha_cut: _GDNativeEnums.Label3D.AlphaCutMode;
  /** The hashing scale for Alpha Hash. Recommended values between `0` and `2`. */
  alpha_hash_scale: float;
  /** Threshold at which the alpha scissor will discard values. */
  alpha_scissor_threshold: float;
  /**
   * If set to something other than {@link TextServer.AUTOWRAP_OFF}, the text gets wrapped inside the node's bounding rectangle. If you resize the node, it will change its height automatically to show all the text.
   */
  autowrap_mode: _GDNativeEnums.TextServer.AutowrapMode;
  /**
   * Autowrap space trimming flags. See {@link TextServer.BREAK_TRIM_START_EDGE_SPACES} and {@link TextServer.BREAK_TRIM_END_EDGE_SPACES} for more info.
   */
  autowrap_trim_flags: int;
  /** The billboard mode to use for the label. */
  billboard: _GDNativeEnums.BaseMaterial3D.BillboardMode;
  cast_shadow: _GDNativeEnums.GeometryInstance3D.ShadowCastingSetting;
  /**
   * If `true`, text can be seen from the back as well, if `false`, it is invisible when looking at it from behind.
   */
  double_sided: boolean;
  /**
   * If `true`, the label is rendered at the same size regardless of distance. The label's size on screen is the same as if the camera was `1.0` units away from the label's origin, regardless of the actual distance from the camera. The {@link Camera3D}'s field of view (or {@link Camera3D.size} when in orthogonal/frustum mode) still affects the size the label is drawn at.
   */
  fixed_size: boolean;
  /** Font configuration used to display text. */
  font: Font | null;
  /**
   * Font size of the {@link Label3D}'s text. To make the font look more detailed when up close, increase {@link font_size} while decreasing {@link pixel_size} at the same time.
   * Higher font sizes require more time to render new characters, which can cause stuttering during gameplay.
   */
  font_size: int;
  gi_mode: _GDNativeEnums.GeometryInstance3D.GIMode;
  /**
   * Controls the text's horizontal alignment. Supports left, center, right, and fill (also known as justify).
   */
  horizontal_alignment: HorizontalAlignment;
  /** Line fill alignment rules. */
  justification_flags: int;
  /**
   * Language code used for line-breaking and text shaping algorithms. If left empty, the current locale is used instead.
   */
  language: string;
  /**
   * Additional vertical spacing between lines (in pixels), spacing is added to line descent. This value can be negative.
   */
  line_spacing: float;
  /** Text {@link Color} of the {@link Label3D}. */
  modulate: Color;
  /** If `true`, depth testing is disabled and the object will be drawn in render order. */
  no_depth_test: boolean;
  /** The text drawing offset (in pixels). */
  offset: Vector2;
  /** The tint of text outline. */
  outline_modulate: Color;
  /**
   * Sets the render priority for the text outline. Higher priority objects will be sorted in front of lower priority objects.
   * **Note:** This only applies if {@link alpha_cut} is set to {@link ALPHA_CUT_DISABLED} (default value).
   * **Note:** This only applies to sorting of transparent objects. This will not impact how transparent objects are sorted relative to opaque objects. This is because opaque objects are not sorted, while transparent objects are sorted from back to front (subject to priority).
   */
  outline_render_priority: int;
  /** Text outline size. */
  outline_size: int;
  /**
   * The size of one pixel's width on the label to scale it in 3D. To make the font look more detailed when up close, increase {@link font_size} while decreasing {@link pixel_size} at the same time.
   */
  pixel_size: float;
  /**
   * Sets the render priority for the text. Higher priority objects will be sorted in front of lower priority objects.
   * **Note:** This only applies if {@link alpha_cut} is set to {@link ALPHA_CUT_DISABLED} (default value).
   * **Note:** This only applies to sorting of transparent objects. This will not impact how transparent objects are sorted relative to opaque objects. This is because opaque objects are not sorted, while transparent objects are sorted from back to front (subject to priority).
   */
  render_priority: int;
  /** If `true`, the {@link Light3D} in the {@link Environment} has effects on the label. */
  shaded: boolean;
  /** Set BiDi algorithm override for the structured text. */
  structured_text_bidi_override: _GDNativeEnums.TextServer.StructuredTextParser;
  /** Set additional options for BiDi override. */
  structured_text_bidi_override_options: Array<unknown>;
  /** The text to display on screen. */
  text: string;
  /** Base text writing direction. */
  text_direction: _GDNativeEnums.TextServer.Direction;
  /** Filter flags for the texture. */
  texture_filter: _GDNativeEnums.BaseMaterial3D.TextureFilter;
  /** If `true`, all the text displays as UPPERCASE. */
  uppercase: boolean;
  /** Controls the text's vertical alignment. Supports top, center, and bottom. */
  vertical_alignment: VerticalAlignment;
  /** Text width (in pixels), used for autowrap and fill alignment. */
  width: float;
  set_alpha_antialiasing_edge(value: float): void;
  get_alpha_antialiasing_edge(): float;
  set_alpha_antialiasing(value: _GDNativeEnums.BaseMaterial3D.AlphaAntiAliasing): void;
  get_alpha_antialiasing(): _GDNativeEnums.BaseMaterial3D.AlphaAntiAliasing;
  set_alpha_cut_mode(value: _GDNativeEnums.Label3D.AlphaCutMode): void;
  get_alpha_cut_mode(): _GDNativeEnums.Label3D.AlphaCutMode;
  set_alpha_hash_scale(value: float): void;
  get_alpha_hash_scale(): float;
  set_alpha_scissor_threshold(value: float): void;
  get_alpha_scissor_threshold(): float;
  set_autowrap_mode(value: _GDNativeEnums.TextServer.AutowrapMode): void;
  get_autowrap_mode(): _GDNativeEnums.TextServer.AutowrapMode;
  set_autowrap_trim_flags(value: int): void;
  get_autowrap_trim_flags(): int;
  set_billboard_mode(value: _GDNativeEnums.BaseMaterial3D.BillboardMode): void;
  get_billboard_mode(): _GDNativeEnums.BaseMaterial3D.BillboardMode;
  set_font(value: Font | null): void;
  get_font(): Font | null;
  set_font_size(value: int): void;
  get_font_size(): int;
  set_horizontal_alignment(value: HorizontalAlignment): void;
  get_horizontal_alignment(): HorizontalAlignment;
  set_justification_flags(value: int): void;
  get_justification_flags(): int;
  set_language(value: string | NodePath): void;
  get_language(): string;
  set_line_spacing(value: float): void;
  get_line_spacing(): float;
  set_modulate(value: Color): void;
  get_modulate(): Color;
  set_offset(value: Vector2 | Vector2i): void;
  get_offset(): Vector2;
  set_outline_modulate(value: Color): void;
  get_outline_modulate(): Color;
  set_outline_render_priority(value: int): void;
  get_outline_render_priority(): int;
  set_outline_size(value: int): void;
  get_outline_size(): int;
  set_pixel_size(value: float): void;
  get_pixel_size(): float;
  set_render_priority(value: int): void;
  get_render_priority(): int;
  set_structured_text_bidi_override(value: _GDNativeEnums.TextServer.StructuredTextParser): void;
  get_structured_text_bidi_override(): _GDNativeEnums.TextServer.StructuredTextParser;
  set_structured_text_bidi_override_options(value: Array<unknown> | PackedByteArray | PackedColorArray | PackedFloat32Array | PackedFloat64Array | PackedInt32Array | PackedInt64Array | PackedStringArray | PackedVector2Array | PackedVector3Array | PackedVector4Array): void;
  get_structured_text_bidi_override_options(): Array<unknown>;
  set_text(value: string | NodePath): void;
  get_text(): string;
  set_text_direction(value: _GDNativeEnums.TextServer.Direction): void;
  get_text_direction(): _GDNativeEnums.TextServer.Direction;
  set_texture_filter(value: _GDNativeEnums.BaseMaterial3D.TextureFilter): void;
  get_texture_filter(): _GDNativeEnums.BaseMaterial3D.TextureFilter;
  set_uppercase(value: boolean): void;
  is_uppercase(): boolean;
  set_vertical_alignment(value: VerticalAlignment): void;
  get_vertical_alignment(): VerticalAlignment;
  set_width(value: float): void;
  get_width(): float;

  /**
   * Returns a {@link TriangleMesh} with the label's vertices following its current configuration (such as its {@link pixel_size}).
   */
  generate_triangle_mesh(): TriangleMesh | null;
  /** Returns the value of the specified flag. */
  get_draw_flag(flag: _GDNativeEnums.Label3D.DrawFlags): boolean;
  /** If `true`, the specified `flag` will be enabled. */
  set_draw_flag(flag: _GDNativeEnums.Label3D.DrawFlags, enabled: boolean): void;

  // enum DrawFlags
  /** If set, lights in the environment affect the label. */
  static readonly FLAG_SHADED: _GDNativeEnums.Label3D.DrawFlags;
  /**
   * If set, text can be seen from the back as well. If not, the text is invisible when looking at it from behind.
   */
  static readonly FLAG_DOUBLE_SIDED: _GDNativeEnums.Label3D.DrawFlags;
  /**
   * Disables the depth test, so this object is drawn on top of all others. However, objects drawn after it in the draw order may cover it.
   */
  static readonly FLAG_DISABLE_DEPTH_TEST: _GDNativeEnums.Label3D.DrawFlags;
  /** Label is scaled by depth so that it always appears the same size on screen. */
  static readonly FLAG_FIXED_SIZE: _GDNativeEnums.Label3D.DrawFlags;
  /** Represents the size of the {@link DrawFlags} enum. */
  static readonly FLAG_MAX: _GDNativeEnums.Label3D.DrawFlags;
  // enum AlphaCutMode
  /**
   * This mode performs standard alpha blending. It can display translucent areas, but transparency sorting issues may be visible when multiple transparent materials are overlapping. {@link GeometryInstance3D.cast_shadow} has no effect when this transparency mode is used; the {@link Label3D} will never cast shadows.
   */
  static readonly ALPHA_CUT_DISABLED: _GDNativeEnums.Label3D.AlphaCutMode;
  /**
   * This mode only allows fully transparent or fully opaque pixels. Harsh edges will be visible unless some form of screen-space antialiasing is enabled (see {@link ProjectSettings.rendering/anti_aliasing/quality/screen_space_aa}). This mode is also known as *alpha testing* or *1-bit transparency*.
   * **Note:** This mode might have issues with anti-aliased fonts and outlines, try adjusting {@link alpha_scissor_threshold} or using MSDF font.
   * **Note:** When using text with overlapping glyphs (e.g., cursive scripts), this mode might have transparency sorting issues between the main text and the outline.
   */
  static readonly ALPHA_CUT_DISCARD: _GDNativeEnums.Label3D.AlphaCutMode;
  /**
   * This mode draws fully opaque pixels in the depth prepass. This is slower than {@link ALPHA_CUT_DISABLED} or {@link ALPHA_CUT_DISCARD}, but it allows displaying translucent areas and smooth edges while using proper sorting.
   * **Note:** When using text with overlapping glyphs (e.g., cursive scripts), this mode might have transparency sorting issues between the main text and the outline.
   */
  static readonly ALPHA_CUT_OPAQUE_PREPASS: _GDNativeEnums.Label3D.AlphaCutMode;
  /**
   * This mode draws cuts off all values below a spatially-deterministic threshold, the rest will remain opaque.
   */
  static readonly ALPHA_CUT_HASH: _GDNativeEnums.Label3D.AlphaCutMode;
  static readonly DrawFlags: typeof _GDNativeEnums.Label3D.DrawFlags;
  static readonly AlphaCutMode: typeof _GDNativeEnums.Label3D.AlphaCutMode;
  static readonly [__native_enum_qualifiers]: Record<"DrawFlags" | "AlphaCutMode" | "ShadowCastingSetting" | "GIMode" | "LightmapScale" | "VisibilityRangeFadeMode" | "RotationEditMode" | "ProcessMode" | "ProcessThreadGroup" | "ProcessThreadMessages" | "PhysicsInterpolationMode" | "DuplicateFlags" | "InternalMode" | "AutoTranslateMode" | "ConnectFlags", true>;
}

declare interface Label3D extends _GDGetClassStaticProps<typeof Label3D> {}

declare namespace Label3D {
  export type DrawFlags = _GDNativeEnums.Label3D.DrawFlags;
  export type AlphaCutMode = _GDNativeEnums.Label3D.AlphaCutMode;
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

declare namespace _GDNativeEnums.Label3D {
  const enum DrawFlags {
    FLAG_SHADED = 0,
    FLAG_DOUBLE_SIDED = 1,
    FLAG_DISABLE_DEPTH_TEST = 2,
    FLAG_FIXED_SIZE = 3,
    FLAG_MAX = 4,
  }
  const enum AlphaCutMode {
    ALPHA_CUT_DISABLED = 0,
    ALPHA_CUT_DISCARD = 1,
    ALPHA_CUT_OPAQUE_PREPASS = 2,
    ALPHA_CUT_HASH = 3,
  }
}
