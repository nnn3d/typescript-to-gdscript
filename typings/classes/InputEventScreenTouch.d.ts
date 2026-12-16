// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** Represents a screen touch event. */
declare class InputEventScreenTouch extends InputEventFromWindow {
  /** If `true`, the touch event has been canceled. */
  canceled: boolean;
  /** If `true`, the touch's state is a double tap. */
  double_tap: boolean;
  /** The touch index in the case of a multi-touch event. One index = one finger. */
  index: int;
  /**
   * If `true`, the touch's state is a long press.
   * **Note:** This is only supported on Android and iOS.
   */
  long_press: boolean;
  /** The touch position in the viewport the node is in, using the coordinate system of this viewport. */
  position: Vector2;
  /** If `true`, the touch's state is pressed. If `false`, the touch's state is released. */
  pressed: boolean;
  set_canceled(value: boolean): void;
  set_double_tap(value: boolean): void;
  is_double_tap(): boolean;
  set_index(value: int): void;
  get_index(): int;
  set_long_press(value: boolean): void;
  is_long_press(): boolean;
  set_position(value: Vector2 | Vector2i): void;
  get_position(): Vector2;
  set_pressed(value: boolean): void;
}

declare namespace InputEventScreenTouch {
  export type DeepDuplicateMode = _GDNativeEnums.Resource.DeepDuplicateMode;
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}
