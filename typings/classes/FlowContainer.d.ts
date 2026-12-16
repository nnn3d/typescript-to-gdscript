// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/**
 * A container that arranges its child controls horizontally or vertically and wraps them around at the borders.
 */
declare class FlowContainer extends Container {
  /**
   * The alignment of the container's children (must be one of {@link ALIGNMENT_BEGIN}, {@link ALIGNMENT_CENTER}, or {@link ALIGNMENT_END}).
   */
  alignment: _GDNativeEnums.FlowContainer.AlignmentMode;
  /**
   * The wrap behavior of the last, partially filled row or column (must be one of {@link LAST_WRAP_ALIGNMENT_INHERIT}, {@link LAST_WRAP_ALIGNMENT_BEGIN}, {@link LAST_WRAP_ALIGNMENT_CENTER}, or {@link LAST_WRAP_ALIGNMENT_END}).
   */
  last_wrap_alignment: _GDNativeEnums.FlowContainer.LastWrapAlignmentMode;
  /**
   * If `true`, reverses fill direction. Horizontal {@link FlowContainer}s will fill rows bottom to top, vertical {@link FlowContainer}s will fill columns right to left.
   * When using a vertical {@link FlowContainer} with a right to left {@link Control.layout_direction}, columns will fill left to right instead.
   */
  reverse_fill: boolean;
  /**
   * If `true`, the {@link FlowContainer} will arrange its children vertically, rather than horizontally.
   * Can't be changed when using {@link HFlowContainer} and {@link VFlowContainer}.
   */
  vertical: boolean;
  set_alignment(value: _GDNativeEnums.FlowContainer.AlignmentMode): void;
  get_alignment(): _GDNativeEnums.FlowContainer.AlignmentMode;
  set_last_wrap_alignment(value: _GDNativeEnums.FlowContainer.LastWrapAlignmentMode): void;
  get_last_wrap_alignment(): _GDNativeEnums.FlowContainer.LastWrapAlignmentMode;
  set_reverse_fill(value: boolean): void;
  is_reverse_fill(): boolean;
  set_vertical(value: boolean): void;
  is_vertical(): boolean;

  /** Returns the current line count. */
  get_line_count(): int;

  // enum AlignmentMode
  /**
   * The child controls will be arranged at the beginning of the container, i.e. top if orientation is vertical, left if orientation is horizontal (right for RTL layout).
   */
  static readonly ALIGNMENT_BEGIN: _GDNativeEnums.FlowContainer.AlignmentMode;
  /** The child controls will be centered in the container. */
  static readonly ALIGNMENT_CENTER: _GDNativeEnums.FlowContainer.AlignmentMode;
  /**
   * The child controls will be arranged at the end of the container, i.e. bottom if orientation is vertical, right if orientation is horizontal (left for RTL layout).
   */
  static readonly ALIGNMENT_END: _GDNativeEnums.FlowContainer.AlignmentMode;
  // enum LastWrapAlignmentMode
  /**
   * The last partially filled row or column will wrap aligned to the previous row or column in accordance with {@link alignment}.
   */
  static readonly LAST_WRAP_ALIGNMENT_INHERIT: _GDNativeEnums.FlowContainer.LastWrapAlignmentMode;
  /**
   * The last partially filled row or column will wrap aligned to the beginning of the previous row or column.
   */
  static readonly LAST_WRAP_ALIGNMENT_BEGIN: _GDNativeEnums.FlowContainer.LastWrapAlignmentMode;
  /**
   * The last partially filled row or column will wrap aligned to the center of the previous row or column.
   */
  static readonly LAST_WRAP_ALIGNMENT_CENTER: _GDNativeEnums.FlowContainer.LastWrapAlignmentMode;
  /** The last partially filled row or column will wrap aligned to the end of the previous row or column. */
  static readonly LAST_WRAP_ALIGNMENT_END: _GDNativeEnums.FlowContainer.LastWrapAlignmentMode;
  static readonly AlignmentMode: typeof _GDNativeEnums.FlowContainer.AlignmentMode;
  static readonly LastWrapAlignmentMode: typeof _GDNativeEnums.FlowContainer.LastWrapAlignmentMode;
  static readonly [__native_enum_qualifiers]: Record<"AlignmentMode" | "LastWrapAlignmentMode" | "FocusMode" | "FocusBehaviorRecursive" | "MouseBehaviorRecursive" | "CursorShape" | "LayoutPreset" | "LayoutPresetMode" | "SizeFlags" | "MouseFilter" | "GrowDirection" | "Anchor" | "LayoutDirection" | "TextDirection" | "TextureFilter" | "TextureRepeat" | "ClipChildrenMode" | "OversamplingWithScale" | "ProcessMode" | "ProcessThreadGroup" | "ProcessThreadMessages" | "PhysicsInterpolationMode" | "DuplicateFlags" | "InternalMode" | "AutoTranslateMode" | "ConnectFlags", true>;
}

declare interface FlowContainer extends _GDGetClassStaticProps<typeof FlowContainer> {}

declare namespace FlowContainer {
  export type AlignmentMode = _GDNativeEnums.FlowContainer.AlignmentMode;
  export type LastWrapAlignmentMode = _GDNativeEnums.FlowContainer.LastWrapAlignmentMode;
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

declare namespace _GDNativeEnums.FlowContainer {
  const enum AlignmentMode {
    ALIGNMENT_BEGIN = 0,
    ALIGNMENT_CENTER = 1,
    ALIGNMENT_END = 2,
  }
  const enum LastWrapAlignmentMode {
    LAST_WRAP_ALIGNMENT_INHERIT = 0,
    LAST_WRAP_ALIGNMENT_BEGIN = 1,
    LAST_WRAP_ALIGNMENT_CENTER = 2,
    LAST_WRAP_ALIGNMENT_END = 3,
  }
}
