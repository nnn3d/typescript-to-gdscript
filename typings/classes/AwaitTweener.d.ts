// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** Awaits a specified signal. */
declare class AwaitTweener extends Tweener {
  /**
   * Sets the maximum time an {@link AwaitTweener} can wait for the signal. Can be used as a safeguard for signals that may never be emitted. If not specified, the tweener will wait indefinitely.
   */
  set_timeout(timeout: float): AwaitTweener;
}

declare namespace AwaitTweener {
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}
