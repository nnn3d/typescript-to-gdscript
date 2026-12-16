// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** A container that arranges its child controls horizontally or vertically. */
declare class BoxContainer extends Container {
  /**
   * The alignment of the container's children (must be one of {@link ALIGNMENT_BEGIN}, {@link ALIGNMENT_CENTER}, or {@link ALIGNMENT_END}).
   */
  alignment: _GDNativeEnums.BoxContainer.AlignmentMode;
  /** If `true`, the {@link BoxContainer} will arrange its children in reverse order. */
  reverse_sort: boolean;
  /**
   * If `true`, the {@link BoxContainer} will arrange its children vertically, rather than horizontally.
   * Can't be changed when using {@link HBoxContainer} and {@link VBoxContainer}.
   */
  vertical: boolean;
  set_alignment(value: _GDNativeEnums.BoxContainer.AlignmentMode): void;
  get_alignment(): _GDNativeEnums.BoxContainer.AlignmentMode;
  set_reverse_sort(value: boolean): void;
  is_reverse_sort(): boolean;
  set_vertical(value: boolean): void;
  is_vertical(): boolean;

  /**
   * Adds a {@link Control} node to the box as a spacer. If `begin` is `true`, it will insert the {@link Control} node in front of all other children.
   */
  add_spacer(begin: boolean): Control;

  // enum AlignmentMode
  /**
   * The child controls will be arranged at the beginning of the container, i.e. top if orientation is vertical, left if orientation is horizontal (right for RTL layout).
   */
  static readonly ALIGNMENT_BEGIN: _GDNativeEnums.BoxContainer.AlignmentMode;
  /** The child controls will be centered in the container. */
  static readonly ALIGNMENT_CENTER: _GDNativeEnums.BoxContainer.AlignmentMode;
  /**
   * The child controls will be arranged at the end of the container, i.e. bottom if orientation is vertical, right if orientation is horizontal (left for RTL layout).
   */
  static readonly ALIGNMENT_END: _GDNativeEnums.BoxContainer.AlignmentMode;
  static readonly AlignmentMode: typeof _GDNativeEnums.BoxContainer.AlignmentMode;
  static readonly [__native_enum_qualifiers]: Record<"AlignmentMode" | "FocusMode" | "FocusBehaviorRecursive" | "MouseBehaviorRecursive" | "CursorShape" | "LayoutPreset" | "LayoutPresetMode" | "SizeFlags" | "MouseFilter" | "GrowDirection" | "Anchor" | "LayoutDirection" | "TextDirection" | "TextureFilter" | "TextureRepeat" | "ClipChildrenMode" | "OversamplingWithScale" | "ProcessMode" | "ProcessThreadGroup" | "ProcessThreadMessages" | "PhysicsInterpolationMode" | "DuplicateFlags" | "InternalMode" | "AutoTranslateMode" | "ConnectFlags", true>;
}

declare interface BoxContainer extends _GDGetClassStaticProps<typeof BoxContainer> {}

declare namespace BoxContainer {
  export type AlignmentMode = _GDNativeEnums.BoxContainer.AlignmentMode;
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

declare namespace _GDNativeEnums.BoxContainer {
  const enum AlignmentMode {
    ALIGNMENT_BEGIN = 0,
    ALIGNMENT_CENTER = 1,
    ALIGNMENT_END = 2,
  }
}
