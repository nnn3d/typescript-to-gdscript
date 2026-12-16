// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** A virtual joystick control for touchscreen devices. */
declare class VirtualJoystick extends Control {
  /** The action to trigger when the joystick is moved down. */
  action_down: string;
  /** The action to trigger when the joystick is moved left. */
  action_left: string;
  /** The action to trigger when the joystick is moved right. */
  action_right: string;
  /** The action to trigger when the joystick is moved up. */
  action_up: string;
  /**
   * The multiplier applied to the joystick's radius that defines the clamp zone.
   * This zone limits how far the joystick tip can move from its center before being clamped.
   * A value of `1.0` means the tip can move up to the edge of the joystick's visual size.
   * In {@link JOYSTICK_FOLLOWING} mode, this radius also determines how far the finger can move before the joystick base starts following the touch input.
   */
  clampzone_ratio: float;
  /**
   * The ratio of the joystick size that defines the joystick deadzone. The joystick tip must move beyond this ratio before being considered active.
   * This deadzone is applied before triggering input actions and affects the joystick's input vector and all related signals.
   * Note that input actions may also define their own deadzones in the InputMap. If both are set, the joystick deadzone is applied first, followed by the action's deadzone.
   * By default, this value is `0.0`, meaning the joystick does not apply its own deadzone and relies entirely on the InputMap action deadzones.
   */
  deadzone_ratio: float;
  /**
   * The initial position of the joystick as a ratio of the control's size. `(0, 0)` is top-left and `(1, 1)` is bottom-right.
   */
  initial_offset_ratio: Vector2;
  /** The joystick mode to use. */
  joystick_mode: _GDNativeEnums.VirtualJoystick.JoystickMode;
  /** The size of the joystick in pixels. */
  joystick_size: float;
  /** The size of the joystick tip in pixels. */
  tip_size: float;
  /** The visibility mode to use. */
  visibility_mode: _GDNativeEnums.VirtualJoystick.VisibilityMode;
  set_action_down(value: string): void;
  get_action_down(): string;
  set_action_left(value: string): void;
  get_action_left(): string;
  set_action_right(value: string): void;
  get_action_right(): string;
  set_action_up(value: string): void;
  get_action_up(): string;
  set_clampzone_ratio(value: float): void;
  get_clampzone_ratio(): float;
  set_deadzone_ratio(value: float): void;
  get_deadzone_ratio(): float;
  set_initial_offset_ratio(value: Vector2 | Vector2i): void;
  get_initial_offset_ratio(): Vector2;
  set_joystick_mode(value: _GDNativeEnums.VirtualJoystick.JoystickMode): void;
  get_joystick_mode(): _GDNativeEnums.VirtualJoystick.JoystickMode;
  set_joystick_size(value: float): void;
  get_joystick_size(): float;
  set_tip_size(value: float): void;
  get_tip_size(): float;
  set_visibility_mode(value: _GDNativeEnums.VirtualJoystick.VisibilityMode): void;
  get_visibility_mode(): _GDNativeEnums.VirtualJoystick.VisibilityMode;

  /** Emitted when the tip enters the deadzone after being outside of it. */
  flick_canceled: Signal<[]>;
  /**
   * Emitted when the tip moved outside the deadzone and the joystick is released. The `input_vector` contains the last input direction and strength before release. Its length is between `0.0` and `1.0`.
   */
  flicked: Signal<[Vector2]>;
  /** Emitted when the joystick is pressed. */
  pressed: Signal<[]>;
  /**
   * Emitted when the joystick is released. The `input_vector` is the final input direction and strength, with a length between `0.0` and `1.0`.
   */
  released: Signal<[Vector2]>;
  /** Emitted when the joystick is released without moving the tip. */
  tapped: Signal<[]>;

  // enum JoystickMode
  /** The joystick doesn't move. */
  static readonly JOYSTICK_FIXED: _GDNativeEnums.VirtualJoystick.JoystickMode;
  /**
   * The joystick is moved to the initial touch position as long as it's within the joystick's bounds. It moves back to its original position when released.
   */
  static readonly JOYSTICK_DYNAMIC: _GDNativeEnums.VirtualJoystick.JoystickMode;
  /**
   * The joystick is moved to the initial touch position as long as it's within the joystick's bounds. It will follow the touch input if it goes outside the joystick's range. It moves back to its original position when released.
   */
  static readonly JOYSTICK_FOLLOWING: _GDNativeEnums.VirtualJoystick.JoystickMode;
  // enum VisibilityMode
  /** The joystick is always visible. */
  static readonly VISIBILITY_ALWAYS: _GDNativeEnums.VirtualJoystick.VisibilityMode;
  /** The joystick is only visible when being touched. */
  static readonly VISIBILITY_WHEN_TOUCHED: _GDNativeEnums.VirtualJoystick.VisibilityMode;
  static readonly JoystickMode: typeof _GDNativeEnums.VirtualJoystick.JoystickMode;
  static readonly VisibilityMode: typeof _GDNativeEnums.VirtualJoystick.VisibilityMode;
  static readonly [__native_enum_qualifiers]: Record<"JoystickMode" | "VisibilityMode" | "FocusMode" | "FocusBehaviorRecursive" | "MouseBehaviorRecursive" | "CursorShape" | "LayoutPreset" | "LayoutPresetMode" | "SizeFlags" | "MouseFilter" | "GrowDirection" | "Anchor" | "LayoutDirection" | "TextDirection" | "TextureFilter" | "TextureRepeat" | "ClipChildrenMode" | "OversamplingWithScale" | "ProcessMode" | "ProcessThreadGroup" | "ProcessThreadMessages" | "PhysicsInterpolationMode" | "DuplicateFlags" | "InternalMode" | "AutoTranslateMode" | "ConnectFlags", true>;
}

declare interface VirtualJoystick extends _GDGetClassStaticProps<typeof VirtualJoystick> {}

declare namespace VirtualJoystick {
  export type JoystickMode = _GDNativeEnums.VirtualJoystick.JoystickMode;
  export type VisibilityMode = _GDNativeEnums.VirtualJoystick.VisibilityMode;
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

declare namespace _GDNativeEnums.VirtualJoystick {
  const enum JoystickMode {
    JOYSTICK_FIXED = 0,
    JOYSTICK_DYNAMIC = 1,
    JOYSTICK_FOLLOWING = 2,
  }
  const enum VisibilityMode {
    VISIBILITY_ALWAYS = 0,
    VISIBILITY_WHEN_TOUCHED = 1,
  }
}
