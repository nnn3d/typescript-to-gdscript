// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** A control that displays a texture. */
declare class TextureRect extends Control {
  /** Defines how minimum size is determined based on the texture's size. */
  expand_mode: _GDNativeEnums.TextureRect.ExpandMode;
  /** If `true`, texture is flipped horizontally. */
  flip_h: boolean;
  /** If `true`, texture is flipped vertically. */
  flip_v: boolean;
  mouse_filter: _GDNativeEnums.Control.MouseFilter;
  /** Controls the texture's behavior when resizing the node's bounding rectangle. */
  stretch_mode: _GDNativeEnums.TextureRect.StretchMode;
  /** The node's {@link Texture2D} resource. */
  texture: Texture2D | null;
  set_expand_mode(value: _GDNativeEnums.TextureRect.ExpandMode): void;
  get_expand_mode(): _GDNativeEnums.TextureRect.ExpandMode;
  set_flip_h(value: boolean): void;
  is_flipped_h(): boolean;
  set_flip_v(value: boolean): void;
  is_flipped_v(): boolean;
  set_stretch_mode(value: _GDNativeEnums.TextureRect.StretchMode): void;
  get_stretch_mode(): _GDNativeEnums.TextureRect.StretchMode;
  set_texture(value: Texture2D | null): void;
  get_texture(): Texture2D | null;

  // enum ExpandMode
  /**
   * The minimum size will be equal to texture size, i.e. {@link TextureRect} can't be smaller than the texture.
   */
  static readonly EXPAND_KEEP_SIZE: _GDNativeEnums.TextureRect.ExpandMode;
  /**
   * The size of the texture won't be considered for minimum size calculation, so the {@link TextureRect} can be shrunk down past the texture size.
   */
  static readonly EXPAND_IGNORE_SIZE: _GDNativeEnums.TextureRect.ExpandMode;
  /**
   * The height of the texture will be ignored. Minimum width will be equal to the current height. Useful for horizontal layouts, e.g. inside {@link HBoxContainer}.
   */
  static readonly EXPAND_FIT_WIDTH: _GDNativeEnums.TextureRect.ExpandMode;
  /** Same as {@link EXPAND_FIT_WIDTH}, but keeps texture's aspect ratio. */
  static readonly EXPAND_FIT_WIDTH_PROPORTIONAL: _GDNativeEnums.TextureRect.ExpandMode;
  /**
   * The width of the texture will be ignored. Minimum height will be equal to the current width. Useful for vertical layouts, e.g. inside {@link VBoxContainer}.
   */
  static readonly EXPAND_FIT_HEIGHT: _GDNativeEnums.TextureRect.ExpandMode;
  /** Same as {@link EXPAND_FIT_HEIGHT}, but keeps texture's aspect ratio. */
  static readonly EXPAND_FIT_HEIGHT_PROPORTIONAL: _GDNativeEnums.TextureRect.ExpandMode;
  // enum StretchMode
  /** Scale to fit the node's bounding rectangle. */
  static readonly STRETCH_SCALE: _GDNativeEnums.TextureRect.StretchMode;
  /**
   * Tile inside the node's bounding rectangle.
   * **Note:** {@link STRETCH_TILE} mode is not supported for {@link texture} set to an {@link AtlasTexture} with non-zero {@link AtlasTexture.margin}.
   */
  static readonly STRETCH_TILE: _GDNativeEnums.TextureRect.StretchMode;
  /** The texture keeps its original size and stays in the bounding rectangle's top-left corner. */
  static readonly STRETCH_KEEP: _GDNativeEnums.TextureRect.StretchMode;
  /** The texture keeps its original size and stays centered in the node's bounding rectangle. */
  static readonly STRETCH_KEEP_CENTERED: _GDNativeEnums.TextureRect.StretchMode;
  /** Scale the texture to fit the node's bounding rectangle, but maintain the texture's aspect ratio. */
  static readonly STRETCH_KEEP_ASPECT: _GDNativeEnums.TextureRect.StretchMode;
  /** Scale the texture to fit the node's bounding rectangle, center it and maintain its aspect ratio. */
  static readonly STRETCH_KEEP_ASPECT_CENTERED: _GDNativeEnums.TextureRect.StretchMode;
  /**
   * Scale the texture so that the shorter side fits the bounding rectangle. The other side clips to the node's limits.
   */
  static readonly STRETCH_KEEP_ASPECT_COVERED: _GDNativeEnums.TextureRect.StretchMode;
  static readonly ExpandMode: typeof _GDNativeEnums.TextureRect.ExpandMode;
  static readonly StretchMode: typeof _GDNativeEnums.TextureRect.StretchMode;
  static readonly [__native_enum_qualifiers]: Record<"ExpandMode" | "StretchMode" | "FocusMode" | "FocusBehaviorRecursive" | "MouseBehaviorRecursive" | "CursorShape" | "LayoutPreset" | "LayoutPresetMode" | "SizeFlags" | "MouseFilter" | "GrowDirection" | "Anchor" | "LayoutDirection" | "TextDirection" | "TextureFilter" | "TextureRepeat" | "ClipChildrenMode" | "OversamplingWithScale" | "ProcessMode" | "ProcessThreadGroup" | "ProcessThreadMessages" | "PhysicsInterpolationMode" | "DuplicateFlags" | "InternalMode" | "AutoTranslateMode" | "ConnectFlags", true>;
}

declare interface TextureRect extends _GDGetClassStaticProps<typeof TextureRect> {}

declare namespace TextureRect {
  export type ExpandMode = _GDNativeEnums.TextureRect.ExpandMode;
  export type StretchMode = _GDNativeEnums.TextureRect.StretchMode;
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

declare namespace _GDNativeEnums.TextureRect {
  const enum ExpandMode {
    EXPAND_KEEP_SIZE = 0,
    EXPAND_IGNORE_SIZE = 1,
    EXPAND_FIT_WIDTH = 2,
    EXPAND_FIT_WIDTH_PROPORTIONAL = 3,
    EXPAND_FIT_HEIGHT = 4,
    EXPAND_FIT_HEIGHT_PROPORTIONAL = 5,
  }
  const enum StretchMode {
    STRETCH_SCALE = 0,
    STRETCH_TILE = 1,
    STRETCH_KEEP = 2,
    STRETCH_KEEP_CENTERED = 3,
    STRETCH_KEEP_ASPECT = 4,
    STRETCH_KEEP_ASPECT_CENTERED = 5,
    STRETCH_KEEP_ASPECT_COVERED = 6,
  }
}
