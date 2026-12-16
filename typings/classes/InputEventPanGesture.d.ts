// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** Represents a panning touch gesture. */
declare class InputEventPanGesture extends InputEventGesture {
  /** Panning amount since last pan event. */
  delta: Vector2;
  set_delta(value: Vector2 | Vector2i): void;
  get_delta(): Vector2;
}

declare namespace InputEventPanGesture {
  export type DeepDuplicateMode = _GDNativeEnums.Resource.DeepDuplicateMode;
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}
