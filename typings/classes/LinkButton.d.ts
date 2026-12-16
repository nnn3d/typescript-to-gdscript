// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** A button that represents a link. */
declare class LinkButton extends BaseButton {
  /** Ellipsis character used for text clipping. */
  ellipsis_char: string;
  focus_mode: _GDNativeEnums.Control.FocusMode;
  /**
   * Language code used for line-breaking and text shaping algorithms. If left empty, the current locale is used instead.
   */
  language: string;
  mouse_default_cursor_shape: _GDNativeEnums.Control.CursorShape;
  /** Set BiDi algorithm override for the structured text. */
  structured_text_bidi_override: _GDNativeEnums.TextServer.StructuredTextParser;
  /** Set additional options for BiDi override. */
  structured_text_bidi_override_options: Array<unknown>;
  /** The button's text that will be displayed inside the button's area. */
  text: string;
  /** Base text writing direction. */
  text_direction: _GDNativeEnums.Control.TextDirection;
  /** Sets the clipping behavior when the text exceeds the node's bounding rectangle. */
  text_overrun_behavior: _GDNativeEnums.TextServer.OverrunBehavior;
  /** The underline mode to use for the text. */
  underline: _GDNativeEnums.LinkButton.UnderlineMode;
  /**
   * The URI (https://en.wikipedia.org/wiki/Uniform_Resource_Identifier) for this {@link LinkButton}. If set to a valid URI, pressing the button opens the URI using the operating system's default program for the protocol (via {@link OS.shell_open}). HTTP and HTTPS URLs open the default web browser.
   */
  uri: string;
  set_ellipsis_char(value: string | NodePath): void;
  get_ellipsis_char(): string;
  set_language(value: string | NodePath): void;
  get_language(): string;
  set_structured_text_bidi_override(value: _GDNativeEnums.TextServer.StructuredTextParser): void;
  get_structured_text_bidi_override(): _GDNativeEnums.TextServer.StructuredTextParser;
  set_structured_text_bidi_override_options(value: Array<unknown> | PackedByteArray | PackedColorArray | PackedFloat32Array | PackedFloat64Array | PackedInt32Array | PackedInt64Array | PackedStringArray | PackedVector2Array | PackedVector3Array | PackedVector4Array): void;
  get_structured_text_bidi_override_options(): Array<unknown>;
  set_text(value: string | NodePath): void;
  get_text(): string;
  set_text_direction(value: _GDNativeEnums.Control.TextDirection): void;
  get_text_direction(): _GDNativeEnums.Control.TextDirection;
  set_text_overrun_behavior(value: _GDNativeEnums.TextServer.OverrunBehavior): void;
  get_text_overrun_behavior(): _GDNativeEnums.TextServer.OverrunBehavior;
  set_underline_mode(value: _GDNativeEnums.LinkButton.UnderlineMode): void;
  get_underline_mode(): _GDNativeEnums.LinkButton.UnderlineMode;
  set_uri(value: string | NodePath): void;
  get_uri(): string;

  // enum UnderlineMode
  /** The LinkButton will always show an underline at the bottom of its text. */
  static readonly UNDERLINE_MODE_ALWAYS: _GDNativeEnums.LinkButton.UnderlineMode;
  /** The LinkButton will show an underline at the bottom of its text when the mouse cursor is over it. */
  static readonly UNDERLINE_MODE_ON_HOVER: _GDNativeEnums.LinkButton.UnderlineMode;
  /** The LinkButton will never show an underline at the bottom of its text. */
  static readonly UNDERLINE_MODE_NEVER: _GDNativeEnums.LinkButton.UnderlineMode;
  static readonly UnderlineMode: typeof _GDNativeEnums.LinkButton.UnderlineMode;
  static readonly [__native_enum_qualifiers]: Record<"UnderlineMode" | "DrawMode" | "ActionMode" | "FocusMode" | "FocusBehaviorRecursive" | "MouseBehaviorRecursive" | "CursorShape" | "LayoutPreset" | "LayoutPresetMode" | "SizeFlags" | "MouseFilter" | "GrowDirection" | "Anchor" | "LayoutDirection" | "TextDirection" | "TextureFilter" | "TextureRepeat" | "ClipChildrenMode" | "OversamplingWithScale" | "ProcessMode" | "ProcessThreadGroup" | "ProcessThreadMessages" | "PhysicsInterpolationMode" | "DuplicateFlags" | "InternalMode" | "AutoTranslateMode" | "ConnectFlags", true>;
}

declare interface LinkButton extends _GDGetClassStaticProps<typeof LinkButton> {}

declare namespace LinkButton {
  export type UnderlineMode = _GDNativeEnums.LinkButton.UnderlineMode;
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

declare namespace _GDNativeEnums.LinkButton {
  const enum UnderlineMode {
    UNDERLINE_MODE_ALWAYS = 0,
    UNDERLINE_MODE_ON_HOVER = 1,
    UNDERLINE_MODE_NEVER = 2,
  }
}
