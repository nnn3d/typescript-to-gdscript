// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** Godot editor's control for editing numeric values. */
declare class EditorSpinSlider extends Range {
  /** The state in which the control used to manipulate the value will be. */
  control_state: _GDNativeEnums.EditorSpinSlider.ControlState;
  /**
   * If `true`, changing via dragging is applied only at the end of the input (for example, when the user releases a mouse button).
   */
  deferred_drag_mode: boolean;
  /**
   * If `true`, the {@link EditorSpinSlider} is considered to be editing an integer value. If `false`, the {@link EditorSpinSlider} is considered to be editing a floating-point value. This is used to determine whether a slider should be drawn by default. The slider is only drawn for floats; integers use up-down arrows similar to {@link SpinBox} instead, unless {@link control_state} is set to {@link CONTROL_STATE_PREFER_SLIDER}. It will also use {@link EditorSettings.interface/inspector/integer_drag_speed} instead of {@link EditorSettings.interface/inspector/float_drag_speed} if the slider is available.
   */
  editing_integer: boolean;
  /** If `true`, the slider will not draw background. */
  flat: boolean;
  focus_mode: _GDNativeEnums.Control.FocusMode;
  /** If `true`, the slider and up/down arrows are hidden. */
  hide_slider: boolean;
  /** The text that displays to the left of the value. */
  label: string;
  /** If `true`, the slider can't be interacted with. */
  read_only: boolean;
  size_flags_vertical: int;
  step: float;
  /**
   * The suffix to display after the value (in a faded color). This should generally be a plural word. You may have to use an abbreviation if the suffix is too long to be displayed.
   */
  suffix: string;
  set_control_state(value: _GDNativeEnums.EditorSpinSlider.ControlState): void;
  get_control_state(): _GDNativeEnums.EditorSpinSlider.ControlState;
  set_deferred_drag_mode_enabled(value: boolean): void;
  is_deferred_drag_mode_enabled(): boolean;
  set_editing_integer(value: boolean): void;
  is_editing_integer(): boolean;
  set_flat(value: boolean): void;
  is_flat(): boolean;
  set_hide_slider(value: boolean): void;
  is_hiding_slider(): boolean;
  set_label(value: string | NodePath): void;
  get_label(): string;
  set_read_only(value: boolean): void;
  is_read_only(): boolean;
  set_suffix(value: string | NodePath): void;
  get_suffix(): string;

  /** Emitted when the spinner/slider is grabbed. */
  grabbed: Signal<[]>;
  /** Emitted when the spinner/slider is ungrabbed. */
  ungrabbed: Signal<[]>;
  /** Emitted when the updown button is pressed. */
  updown_pressed: Signal<[]>;
  /** Emitted when the value form gains focus. */
  value_focus_entered: Signal<[]>;
  /** Emitted when the value form loses focus. */
  value_focus_exited: Signal<[]>;

  // enum ControlState
  /**
   * The type of control used will depend on the value of {@link editing_integer}. Up-down arrows if `true`, a slider if `false`.
   */
  static readonly CONTROL_STATE_DEFAULT: _GDNativeEnums.EditorSpinSlider.ControlState;
  /** A slider will always be used, even if {@link editing_integer} is enabled. */
  static readonly CONTROL_STATE_PREFER_SLIDER: _GDNativeEnums.EditorSpinSlider.ControlState;
  /** Neither the up-down arrows nor the slider will be shown. */
  static readonly CONTROL_STATE_HIDE: _GDNativeEnums.EditorSpinSlider.ControlState;
  static readonly ControlState: typeof _GDNativeEnums.EditorSpinSlider.ControlState;
  static readonly [__native_enum_qualifiers]: Record<"ControlState" | "FocusMode" | "FocusBehaviorRecursive" | "MouseBehaviorRecursive" | "CursorShape" | "LayoutPreset" | "LayoutPresetMode" | "SizeFlags" | "MouseFilter" | "GrowDirection" | "Anchor" | "LayoutDirection" | "TextDirection" | "TextureFilter" | "TextureRepeat" | "ClipChildrenMode" | "OversamplingWithScale" | "ProcessMode" | "ProcessThreadGroup" | "ProcessThreadMessages" | "PhysicsInterpolationMode" | "DuplicateFlags" | "InternalMode" | "AutoTranslateMode" | "ConnectFlags", true>;
}

declare interface EditorSpinSlider extends _GDGetClassStaticProps<typeof EditorSpinSlider> {}

declare namespace EditorSpinSlider {
  export type ControlState = _GDNativeEnums.EditorSpinSlider.ControlState;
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

declare namespace _GDNativeEnums.EditorSpinSlider {
  const enum ControlState {
    CONTROL_STATE_DEFAULT = 0,
    CONTROL_STATE_PREFER_SLIDER = 1,
    CONTROL_STATE_HIDE = 2,
  }
}
