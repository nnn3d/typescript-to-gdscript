// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/**
 * GraphFrame is a special {@link GraphElement} that can be used to organize other {@link GraphElement}s inside a {@link GraphEdit}.
 */
declare class GraphFrame extends GraphElement {
  /**
   * If `true`, the frame's rect will be adjusted automatically to enclose all attached {@link GraphElement}s.
   */
  autoshrink_enabled: boolean;
  /**
   * The margin around the attached nodes that is used to calculate the size of the frame when {@link autoshrink_enabled} is `true`.
   */
  autoshrink_margin: int;
  /** The margin inside the frame that can be used to drag the frame. */
  drag_margin: int;
  mouse_filter: _GDNativeEnums.Control.MouseFilter;
  /** The color of the frame when {@link tint_color_enabled} is `true`. */
  tint_color: Color;
  /** If `true`, the tint color will be used to tint the frame. */
  tint_color_enabled: boolean;
  /** Title of the frame. */
  title: string;
  set_autoshrink_enabled(value: boolean): void;
  is_autoshrink_enabled(): boolean;
  set_autoshrink_margin(value: int): void;
  get_autoshrink_margin(): int;
  set_drag_margin(value: int): void;
  get_drag_margin(): int;
  set_tint_color(value: Color): void;
  get_tint_color(): Color;
  set_tint_color_enabled(value: boolean): void;
  is_tint_color_enabled(): boolean;
  set_title(value: string | NodePath): void;
  get_title(): string;

  /**
   * Returns the {@link HBoxContainer} used for the title bar, only containing a {@link Label} for displaying the title by default.
   * This can be used to add custom controls to the title bar such as option or close buttons.
   */
  get_titlebar_hbox(): HBoxContainer;

  /** Emitted when {@link autoshrink_enabled} or {@link autoshrink_margin} changes. */
  autoshrink_changed: Signal<[]>;
}

declare namespace GraphFrame {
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
