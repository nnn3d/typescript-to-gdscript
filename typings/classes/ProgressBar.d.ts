// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** A control used for visual representation of a percentage. */
declare class ProgressBar extends Range {
  /** If `false`, the {@link indeterminate} animation will be paused in the editor. */
  editor_preview_indeterminate: boolean;
  /** The fill direction. See {@link FillMode} for possible values. */
  fill_mode: int;
  /**
   * When set to `true`, the progress bar indicates that something is happening with an animation, but does not show the fill percentage or value.
   */
  indeterminate: boolean;
  /** If `true`, the fill percentage is displayed on the bar. */
  show_percentage: boolean;
  set_editor_preview_indeterminate(value: boolean): void;
  is_editor_preview_indeterminate_enabled(): boolean;
  set_fill_mode(value: int): void;
  get_fill_mode(): int;
  set_indeterminate(value: boolean): void;
  is_indeterminate(): boolean;
  set_show_percentage(value: boolean): void;
  is_percentage_shown(): boolean;

  // enum FillMode
  /**
   * The progress bar fills from begin to end horizontally, according to the language direction. If {@link Control.is_layout_rtl} returns `false`, it fills from left to right, and if it returns `true`, it fills from right to left.
   */
  static readonly FILL_BEGIN_TO_END: _GDNativeEnums.ProgressBar.FillMode;
  /**
   * The progress bar fills from end to begin horizontally, according to the language direction. If {@link Control.is_layout_rtl} returns `false`, it fills from right to left, and if it returns `true`, it fills from left to right.
   */
  static readonly FILL_END_TO_BEGIN: _GDNativeEnums.ProgressBar.FillMode;
  /** The progress fills from top to bottom. */
  static readonly FILL_TOP_TO_BOTTOM: _GDNativeEnums.ProgressBar.FillMode;
  /** The progress fills from bottom to top. */
  static readonly FILL_BOTTOM_TO_TOP: _GDNativeEnums.ProgressBar.FillMode;
  static readonly FillMode: typeof _GDNativeEnums.ProgressBar.FillMode;
  static readonly [__native_enum_qualifiers]: Record<"FillMode" | "FocusMode" | "FocusBehaviorRecursive" | "MouseBehaviorRecursive" | "CursorShape" | "LayoutPreset" | "LayoutPresetMode" | "SizeFlags" | "MouseFilter" | "GrowDirection" | "Anchor" | "LayoutDirection" | "TextDirection" | "TextureFilter" | "TextureRepeat" | "ClipChildrenMode" | "OversamplingWithScale" | "ProcessMode" | "ProcessThreadGroup" | "ProcessThreadMessages" | "PhysicsInterpolationMode" | "DuplicateFlags" | "InternalMode" | "AutoTranslateMode" | "ConnectFlags", true>;
}

declare interface ProgressBar extends _GDGetClassStaticProps<typeof ProgressBar> {}

declare namespace ProgressBar {
  export type FillMode = _GDNativeEnums.ProgressBar.FillMode;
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

declare namespace _GDNativeEnums.ProgressBar {
  const enum FillMode {
    FILL_BEGIN_TO_END = 0,
    FILL_END_TO_BEGIN = 1,
    FILL_TOP_TO_BOTTOM = 2,
    FILL_BOTTOM_TO_TOP = 3,
  }
}
