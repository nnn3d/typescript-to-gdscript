// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** Represents a magnifying touch gesture. */
declare class InputEventMagnifyGesture extends InputEventGesture {
  /**
   * The amount (or delta) of the event. This value is closer to `1.0` the slower the gesture is performed.
   */
  factor: float;
  set_factor(value: float): void;
  get_factor(): float;
}

declare namespace InputEventMagnifyGesture {
  export type DeepDuplicateMode = _GDNativeEnums.Resource.DeepDuplicateMode;
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}
