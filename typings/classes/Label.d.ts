// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** A control for displaying plain text. */
declare class Label extends Control {
  /**
   * If set to something other than {@link TextServer.AUTOWRAP_OFF}, the text gets wrapped inside the node's bounding rectangle. If you resize the node, it will change its height automatically to show all the text.
   * **Note:** Labels with autowrapping enabled must have a custom maximum width configured to work correctly, either through the Label's own {@link Control.custom_maximum_size} or as a result of a propagated maximum size from a parent Control with {@link Control.propagate_maximum_size} enabled.
   */
  autowrap_mode: _GDNativeEnums.TextServer.AutowrapMode;
  /**
   * Autowrap space trimming flags. See {@link TextServer.BREAK_TRIM_START_EDGE_SPACES} and {@link TextServer.BREAK_TRIM_END_EDGE_SPACES} for more info.
   */
  autowrap_trim_flags: int;
  /**
   * If `true`, the Label only shows the text that fits inside its bounding rectangle and will clip text horizontally.
   */
  clip_text: boolean;
  /** Ellipsis character used for text clipping. */
  ellipsis_char: string;
  /**
   * Controls the text's horizontal alignment. Supports left, center, right, and fill (also known as justify).
   */
  horizontal_alignment: HorizontalAlignment;
  /** Line fill alignment rules. */
  justification_flags: int;
  /**
   * A {@link LabelSettings} resource that can be shared between multiple {@link Label} nodes. Takes priority over theme properties.
   */
  label_settings: LabelSettings | null;
  /**
   * Language code used for line-breaking and text shaping algorithms. If left empty, the current locale is used instead.
   */
  language: string;
  /** The number of the lines ignored and not displayed from the start of the {@link text} value. */
  lines_skipped: int;
  /** Limits the lines of text the node shows on screen. */
  max_lines_visible: int;
  /**
   * The maximum font size used when {@link resize_font_to_fit} is enabled. If {@link minimum_font_size} is greater than {@link maximum_font_size}, the minimum font size takes precedence.
   */
  maximum_font_size: int;
  /**
   * The minimum font size used when {@link resize_font_to_fit} is enabled. Also determines the minimum vertical size of this {@link Label}, potentially used by a parent {@link Container}. If {@link minimum_font_size} is greater than {@link maximum_font_size}, the minimum font size takes precedence.
   */
  minimum_font_size: int;
  mouse_filter: _GDNativeEnums.Control.MouseFilter;
  /**
   * String used as a paragraph separator. Each paragraph is processed independently, in its own BiDi context.
   */
  paragraph_separator: string;
  /**
   * If `true`, the text size will automatically shrink or grow to fit within the node's bounding rectangle. It will pick the largest font size between {@link minimum_font_size} and {@link maximum_font_size} that doesn't cause the text to be truncated.
   */
  resize_font_to_fit: boolean;
  size_flags_vertical: int;
  /** Set BiDi algorithm override for the structured text. */
  structured_text_bidi_override: _GDNativeEnums.TextServer.StructuredTextParser;
  /** Set additional options for BiDi override. */
  structured_text_bidi_override_options: Array<unknown>;
  /** Aligns text to the given tab-stops. */
  tab_stops: PackedFloat32Array;
  /** The text to display on screen. */
  text: string;
  /** Base text writing direction. */
  text_direction: _GDNativeEnums.Control.TextDirection;
  /** The clipping behavior when the text exceeds the node's bounding rectangle. */
  text_overrun_behavior: _GDNativeEnums.TextServer.OverrunBehavior;
  /** If `true`, all the text displays as UPPERCASE. */
  uppercase: boolean;
  /** Controls the text's vertical alignment. Supports top, center, bottom, and fill. */
  vertical_alignment: VerticalAlignment;
  /**
   * The number of characters to display. If set to `-1`, all characters are displayed. This can be useful when animating the text appearing in a dialog box.
   * **Note:** Setting this property updates {@link visible_ratio} accordingly.
   * **Note:** Characters are counted as Unicode codepoints. A single visible grapheme may contain multiple codepoints (e.g. certain emoji use three codepoints). A single codepoint may contain two UTF-16 characters, which are used in C# strings.
   */
  visible_characters: int;
  /** The clipping behavior when {@link visible_characters} or {@link visible_ratio} is set. */
  visible_characters_behavior: _GDNativeEnums.TextServer.VisibleCharactersBehavior;
  /**
   * The fraction of characters to display, relative to the total number of characters (see {@link get_total_character_count}). If set to `1.0`, all characters are displayed. If set to `0.5`, only half of the characters will be displayed. This can be useful when animating the text appearing in a dialog box.
   * **Note:** Setting this property updates {@link visible_characters} accordingly.
   */
  visible_ratio: float;
  set_autowrap_mode(value: _GDNativeEnums.TextServer.AutowrapMode): void;
  get_autowrap_mode(): _GDNativeEnums.TextServer.AutowrapMode;
  set_autowrap_trim_flags(value: int): void;
  get_autowrap_trim_flags(): int;
  set_clip_text(value: boolean): void;
  is_clipping_text(): boolean;
  set_ellipsis_char(value: string | NodePath): void;
  get_ellipsis_char(): string;
  set_horizontal_alignment(value: HorizontalAlignment): void;
  get_horizontal_alignment(): HorizontalAlignment;
  set_justification_flags(value: int): void;
  get_justification_flags(): int;
  set_label_settings(value: LabelSettings | null): void;
  get_label_settings(): LabelSettings | null;
  set_language(value: string | NodePath): void;
  get_language(): string;
  set_lines_skipped(value: int): void;
  get_lines_skipped(): int;
  set_max_lines_visible(value: int): void;
  get_max_lines_visible(): int;
  set_maximum_font_size(value: int): void;
  get_maximum_font_size(): int;
  set_minimum_font_size(value: int): void;
  get_minimum_font_size(): int;
  set_paragraph_separator(value: string | NodePath): void;
  get_paragraph_separator(): string;
  set_resize_font_to_fit(value: boolean): void;
  is_resize_font_to_fit_enabled(): boolean;
  set_structured_text_bidi_override(value: _GDNativeEnums.TextServer.StructuredTextParser): void;
  get_structured_text_bidi_override(): _GDNativeEnums.TextServer.StructuredTextParser;
  set_structured_text_bidi_override_options(value: Array<unknown> | PackedByteArray | PackedColorArray | PackedFloat32Array | PackedFloat64Array | PackedInt32Array | PackedInt64Array | PackedStringArray | PackedVector2Array | PackedVector3Array | PackedVector4Array): void;
  get_structured_text_bidi_override_options(): Array<unknown>;
  set_tab_stops(value: PackedFloat32Array | Array<unknown>): void;
  get_tab_stops(): PackedFloat32Array;
  set_text(value: string | NodePath): void;
  get_text(): string;
  set_text_direction(value: _GDNativeEnums.Control.TextDirection): void;
  get_text_direction(): _GDNativeEnums.Control.TextDirection;
  set_text_overrun_behavior(value: _GDNativeEnums.TextServer.OverrunBehavior): void;
  get_text_overrun_behavior(): _GDNativeEnums.TextServer.OverrunBehavior;
  set_uppercase(value: boolean): void;
  is_uppercase(): boolean;
  set_vertical_alignment(value: VerticalAlignment): void;
  get_vertical_alignment(): VerticalAlignment;
  set_visible_characters(value: int): void;
  get_visible_characters(): int;
  set_visible_characters_behavior(value: _GDNativeEnums.TextServer.VisibleCharactersBehavior): void;
  get_visible_characters_behavior(): _GDNativeEnums.TextServer.VisibleCharactersBehavior;
  set_visible_ratio(value: float): void;
  get_visible_ratio(): float;

  /**
   * Returns the bounding rectangle of the character at position `pos` in the label's local coordinate system. If the character is a non-visual character or `pos` is outside the valid range, an empty {@link Rect2} is returned. If the character is a part of a composite grapheme, the bounding rectangle of the whole grapheme is returned.
   */
  get_character_bounds(pos: int): Rect2;
  /** Returns the number of lines of text the Label has. */
  get_line_count(): int;
  /**
   * Returns the height of the line `line`.
   * If `line` is set to `-1`, returns the biggest line height.
   * If there are no lines, returns font size in pixels.
   */
  get_line_height(line?: int): int;
  /**
   * Returns the font size that is currently used for rendering. When {@link resize_font_to_fit} is enabled, this returns the automatically calculated font size. Otherwise, it returns the theme font size.
   */
  get_rendered_font_size(): int;
  /** Returns the total number of printable characters in the text (excluding spaces and newlines). */
  get_total_character_count(): int;
  /**
   * Returns the number of lines shown. Useful if the {@link Label}'s height cannot currently display all lines.
   */
  get_visible_line_count(): int;
}

declare namespace Label {
  export type FocusMode = _GDNativeEnums.Control.FocusMode;
  export type FocusBehaviorRecursive = _GDNativeEnums.Control.FocusBehaviorRecursive;
  export type MouseBehaviorRecursive = _GDNativeEnums.Control.MouseBehaviorRecursive;
  export type CursorShape = _GDNativeEnums.Control.CursorShape;
  export type LayoutPreset = _GDNativeEnums.Control.LayoutPreset;
  export type LayoutPresetMode = _GDNativeEnums.Control.LayoutPresetMode;
  export type SizeFlags = _GDNativeEnums.Control.SizeFlags;
  export type MouseFilter = _GDNativeEnums.Control.MouseFilter;
  export type GrowDirection = _GDNativeEnums.Control.GrowDirection;
  export type Anchor = _GDNativeEnums.Control.Anchor;
  export type LayoutDirection = _GDNativeEnums.Control.LayoutDirection;
  export type TextDirection = _GDNativeEnums.Control.TextDirection;
  export type TextureFilter = _GDNativeEnums.CanvasItem.TextureFilter;
  export type TextureRepeat = _GDNativeEnums.CanvasItem.TextureRepeat;
  export type ClipChildrenMode = _GDNativeEnums.CanvasItem.ClipChildrenMode;
  export type OversamplingWithScale = _GDNativeEnums.CanvasItem.OversamplingWithScale;
  export type ProcessMode = _GDNativeEnums.Node.ProcessMode;
  export type ProcessThreadGroup = _GDNativeEnums.Node.ProcessThreadGroup;
  export type ProcessThreadMessages = _GDNativeEnums.Node.ProcessThreadMessages;
  export type PhysicsInterpolationMode = _GDNativeEnums.Node.PhysicsInterpolationMode;
  export type DuplicateFlags = _GDNativeEnums.Node.DuplicateFlags;
  export type InternalMode = _GDNativeEnums.Node.InternalMode;
  export type AutoTranslateMode = _GDNativeEnums.Node.AutoTranslateMode;
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}
