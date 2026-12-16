// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** Abstract base class for {@link Viewport}-based input events. */
declare class InputEventFromWindow extends InputEvent {
  /** The ID of a {@link Window} that received this event. */
  window_id: int;
  set_window_id(value: int): void;
  get_window_id(): int;
}

declare namespace InputEventFromWindow {
  export type DeepDuplicateMode = _GDNativeEnums.Resource.DeepDuplicateMode;
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}
