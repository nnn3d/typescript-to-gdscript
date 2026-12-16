// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** A themed button that can contain text and an icon. */
declare class Button extends BaseButton {
  /** Text alignment policy for the button's text. */
  alignment: HorizontalAlignment;
  /**
   * If set to something other than {@link TextServer.AUTOWRAP_OFF}, the text gets wrapped inside the node's bounding rectangle.
   */
  autowrap_mode: _GDNativeEnums.TextServer.AutowrapMode;
  /**
   * Autowrap space trimming flags. See {@link TextServer.BREAK_TRIM_START_EDGE_SPACES} and {@link TextServer.BREAK_TRIM_END_EDGE_SPACES} for more info.
   */
  autowrap_trim_flags: int;
  /**
   * If `true`, text that is too large to fit the button is clipped horizontally. If `false`, the button will always be wide enough to hold the text. The text is not vertically clipped, and the button's height is not affected by this property.
   */
  clip_text: boolean;
  /**
   * When enabled, the button's icon will expand/shrink to fit the button's size while keeping its aspect. See also .
   */
  expand_icon: boolean;
  /** Flat buttons don't display decoration. */
  flat: boolean;
  /**
   * Button's icon, if text is present the icon will be placed before the text.
   * To edit margin and spacing of the icon, use  theme property and `content_margin_*` properties of the used {@link StyleBox}es.
   */
  icon: Texture2D | null;
  /**
   * Specifies if the icon should be aligned horizontally to the left, right, or center of a button. Uses the same {@link HorizontalAlignment} constants as the text alignment. If centered horizontally and vertically, text will draw on top of the icon.
   */
  icon_alignment: HorizontalAlignment;
  /**
   * Language code used for line-breaking and text shaping algorithms. If left empty, the current locale is used instead.
   */
  language: string;
  /** The button's text that will be displayed inside the button's area. */
  text: string;
  /** Base text writing direction. */
  text_direction: _GDNativeEnums.Control.TextDirection;
  /** Sets the clipping behavior when the text exceeds the node's bounding rectangle. */
  text_overrun_behavior: _GDNativeEnums.TextServer.OverrunBehavior;
  /**
   * Specifies if the icon should be aligned vertically to the top, bottom, or center of a button. Uses the same {@link VerticalAlignment} constants as the text alignment. If centered horizontally and vertically, text will draw on top of the icon.
   */
  vertical_icon_alignment: VerticalAlignment;
  set_text_alignment(value: HorizontalAlignment): void;
  get_text_alignment(): HorizontalAlignment;
  set_autowrap_mode(value: _GDNativeEnums.TextServer.AutowrapMode): void;
  get_autowrap_mode(): _GDNativeEnums.TextServer.AutowrapMode;
  set_autowrap_trim_flags(value: int): void;
  get_autowrap_trim_flags(): int;
  set_clip_text(value: boolean): void;
  get_clip_text(): boolean;
  set_expand_icon(value: boolean): void;
  is_expand_icon(): boolean;
  set_flat(value: boolean): void;
  is_flat(): boolean;
  set_button_icon(value: Texture2D | null): void;
  get_button_icon(): Texture2D | null;
  set_icon_alignment(value: HorizontalAlignment): void;
  get_icon_alignment(): HorizontalAlignment;
  set_language(value: string | NodePath): void;
  get_language(): string;
  set_text(value: string | NodePath): void;
  get_text(): string;
  set_text_direction(value: _GDNativeEnums.Control.TextDirection): void;
  get_text_direction(): _GDNativeEnums.Control.TextDirection;
  set_text_overrun_behavior(value: _GDNativeEnums.TextServer.OverrunBehavior): void;
  get_text_overrun_behavior(): _GDNativeEnums.TextServer.OverrunBehavior;
  set_vertical_icon_alignment(value: VerticalAlignment): void;
  get_vertical_icon_alignment(): VerticalAlignment;
}

declare namespace Button {
  export type DrawMode = _GDNativeEnums.BaseButton.DrawMode;
  export type ActionMode = _GDNativeEnums.BaseButton.ActionMode;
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
