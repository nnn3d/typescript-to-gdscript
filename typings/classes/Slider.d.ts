// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** Abstract base class for sliders. */
declare class Slider extends Range {
  /** If `true`, the slider can be interacted with. If `false`, the value can be changed only by code. */
  editable: boolean;
  focus_mode: _GDNativeEnums.Control.FocusMode;
  /** If `true`, the value can be changed using the mouse wheel. */
  scrollable: boolean;
  step: float;
  /**
   * Number of ticks displayed on the slider, including border ticks. Ticks are uniformly-distributed value markers.
   */
  tick_count: int;
  /** If `true`, the slider will display ticks for minimum and maximum values. */
  ticks_on_borders: boolean;
  /** Sets the position of the ticks. See {@link TickPosition} for details. */
  ticks_position: _GDNativeEnums.Slider.TickPosition;
  set_editable(value: boolean): void;
  is_editable(): boolean;
  set_scrollable(value: boolean): void;
  is_scrollable(): boolean;
  set_ticks(value: int): void;
  get_ticks(): int;
  set_ticks_on_borders(value: boolean): void;
  get_ticks_on_borders(): boolean;
  set_ticks_position(value: _GDNativeEnums.Slider.TickPosition): void;
  get_ticks_position(): _GDNativeEnums.Slider.TickPosition;

  /**
   * Emitted when the grabber stops being dragged. If `value_changed` is `true`, {@link Range.value} is different from the value when the dragging was started.
   */
  drag_ended: Signal<[boolean]>;
  /**
   * Emitted when the grabber starts being dragged. This is emitted before the corresponding {@link Range.value_changed} signal.
   */
  drag_started: Signal<[]>;

  // enum TickPosition
  /** Places the ticks at the bottom of the {@link HSlider}, or right of the {@link VSlider}. */
  static readonly TICK_POSITION_BOTTOM_RIGHT: _GDNativeEnums.Slider.TickPosition;
  /** Places the ticks at the top of the {@link HSlider}, or left of the {@link VSlider}. */
  static readonly TICK_POSITION_TOP_LEFT: _GDNativeEnums.Slider.TickPosition;
  /** Places the ticks at the both sides of the slider. */
  static readonly TICK_POSITION_BOTH: _GDNativeEnums.Slider.TickPosition;
  /** Places the ticks at the center of the slider. */
  static readonly TICK_POSITION_CENTER: _GDNativeEnums.Slider.TickPosition;
  static readonly TickPosition: typeof _GDNativeEnums.Slider.TickPosition;
  static readonly [__native_enum_qualifiers]: Record<"TickPosition" | "FocusMode" | "FocusBehaviorRecursive" | "MouseBehaviorRecursive" | "CursorShape" | "LayoutPreset" | "LayoutPresetMode" | "SizeFlags" | "MouseFilter" | "GrowDirection" | "Anchor" | "LayoutDirection" | "TextDirection" | "TextureFilter" | "TextureRepeat" | "ClipChildrenMode" | "OversamplingWithScale" | "ProcessMode" | "ProcessThreadGroup" | "ProcessThreadMessages" | "PhysicsInterpolationMode" | "DuplicateFlags" | "InternalMode" | "AutoTranslateMode" | "ConnectFlags", true>;
}

declare interface Slider extends _GDGetClassStaticProps<typeof Slider> {}

declare namespace Slider {
  export type TickPosition = _GDNativeEnums.Slider.TickPosition;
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

declare namespace _GDNativeEnums.Slider {
  const enum TickPosition {
    TICK_POSITION_BOTTOM_RIGHT = 0,
    TICK_POSITION_TOP_LEFT = 1,
    TICK_POSITION_BOTH = 2,
    TICK_POSITION_CENTER = 3,
  }
}
