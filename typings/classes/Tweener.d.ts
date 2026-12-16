// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** Abstract class for all Tweeners used by {@link Tween}. */
declare class Tweener extends RefCounted {

  /**
   * Emitted when the {@link Tweener} has just finished its job or became invalid (e.g. due to a freed object).
   */
  finished: Signal<[]>;
}

declare namespace Tweener {
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}
