// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** Stores the result of a shape motion cast query. */
declare class PhysicsCastMotionResult2D extends RefCounted {
  /** The maximum fraction of the motion that can be made without a collision. */
  readonly safe_fraction: float;
  /** The minimum fraction of the distance that must be moved for a collision. */
  readonly unsafe_fraction: float;
  get_safe_fraction(): float;
  get_unsafe_fraction(): float;
}

declare namespace PhysicsCastMotionResult2D {
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}
