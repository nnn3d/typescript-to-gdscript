// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/**
 * Observer for events from {@link AnimationNodeBlendSpace1D} and {@link AnimationNodeBlendSpace2D} instances.
 */
declare class AnimationNodeObserverBlendSpace extends AnimationNodeObserver {

  /** Emitted when the closest point to the current blend position changes. */
  closest_point_changed: Signal<[string]>;
}

declare namespace AnimationNodeObserverBlendSpace {
  export type DeepDuplicateMode = _GDNativeEnums.Resource.DeepDuplicateMode;
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}
