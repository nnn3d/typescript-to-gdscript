// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** A container that preserves the proportions of its child controls. */
declare class AspectRatioContainer extends Container {
  /** Specifies the horizontal relative position of child controls. */
  alignment_horizontal: _GDNativeEnums.AspectRatioContainer.AlignmentMode;
  /** Specifies the vertical relative position of child controls. */
  alignment_vertical: _GDNativeEnums.AspectRatioContainer.AlignmentMode;
  /**
   * The aspect ratio to enforce on child controls. This is the width divided by the height. The ratio depends on the {@link stretch_mode}.
   */
  ratio: float;
  /** The stretch mode used to align child controls. */
  stretch_mode: _GDNativeEnums.AspectRatioContainer.StretchMode;
  set_alignment_horizontal(value: _GDNativeEnums.AspectRatioContainer.AlignmentMode): void;
  get_alignment_horizontal(): _GDNativeEnums.AspectRatioContainer.AlignmentMode;
  set_alignment_vertical(value: _GDNativeEnums.AspectRatioContainer.AlignmentMode): void;
  get_alignment_vertical(): _GDNativeEnums.AspectRatioContainer.AlignmentMode;
  set_ratio(value: float): void;
  get_ratio(): float;
  set_stretch_mode(value: _GDNativeEnums.AspectRatioContainer.StretchMode): void;
  get_stretch_mode(): _GDNativeEnums.AspectRatioContainer.StretchMode;

  // enum StretchMode
  /** The height of child controls is automatically adjusted based on the width of the container. */
  static readonly STRETCH_WIDTH_CONTROLS_HEIGHT: _GDNativeEnums.AspectRatioContainer.StretchMode;
  /** The width of child controls is automatically adjusted based on the height of the container. */
  static readonly STRETCH_HEIGHT_CONTROLS_WIDTH: _GDNativeEnums.AspectRatioContainer.StretchMode;
  /**
   * The bounding rectangle of child controls is automatically adjusted to fit inside the container while keeping the aspect ratio.
   */
  static readonly STRETCH_FIT: _GDNativeEnums.AspectRatioContainer.StretchMode;
  /**
   * The width and height of child controls is automatically adjusted to make their bounding rectangle cover the entire area of the container while keeping the aspect ratio.
   * When the bounding rectangle of child controls exceed the container's size and {@link Control.clip_contents} is enabled, this allows to show only the container's area restricted by its own bounding rectangle.
   */
  static readonly STRETCH_COVER: _GDNativeEnums.AspectRatioContainer.StretchMode;
  // enum AlignmentMode
  /** Aligns child controls with the beginning (left or top) of the container. */
  static readonly ALIGNMENT_BEGIN: _GDNativeEnums.AspectRatioContainer.AlignmentMode;
  /** Aligns child controls with the center of the container. */
  static readonly ALIGNMENT_CENTER: _GDNativeEnums.AspectRatioContainer.AlignmentMode;
  /** Aligns child controls with the end (right or bottom) of the container. */
  static readonly ALIGNMENT_END: _GDNativeEnums.AspectRatioContainer.AlignmentMode;
  static readonly StretchMode: typeof _GDNativeEnums.AspectRatioContainer.StretchMode;
  static readonly AlignmentMode: typeof _GDNativeEnums.AspectRatioContainer.AlignmentMode;
  static readonly [__native_enum_qualifiers]: Record<"StretchMode" | "AlignmentMode" | "FocusMode" | "FocusBehaviorRecursive" | "MouseBehaviorRecursive" | "CursorShape" | "LayoutPreset" | "LayoutPresetMode" | "SizeFlags" | "MouseFilter" | "GrowDirection" | "Anchor" | "LayoutDirection" | "TextDirection" | "TextureFilter" | "TextureRepeat" | "ClipChildrenMode" | "OversamplingWithScale" | "ProcessMode" | "ProcessThreadGroup" | "ProcessThreadMessages" | "PhysicsInterpolationMode" | "DuplicateFlags" | "InternalMode" | "AutoTranslateMode" | "ConnectFlags", true>;
}

declare interface AspectRatioContainer extends _GDGetClassStaticProps<typeof AspectRatioContainer> {}

declare namespace AspectRatioContainer {
  export type StretchMode = _GDNativeEnums.AspectRatioContainer.StretchMode;
  export type AlignmentMode = _GDNativeEnums.AspectRatioContainer.AlignmentMode;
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

declare namespace _GDNativeEnums.AspectRatioContainer {
  const enum StretchMode {
    STRETCH_WIDTH_CONTROLS_HEIGHT = 0,
    STRETCH_HEIGHT_CONTROLS_WIDTH = 1,
    STRETCH_FIT = 2,
    STRETCH_COVER = 3,
  }
  const enum AlignmentMode {
    ALIGNMENT_BEGIN = 0,
    ALIGNMENT_CENTER = 1,
    ALIGNMENT_END = 2,
  }
}
