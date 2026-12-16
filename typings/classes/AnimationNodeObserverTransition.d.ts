// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** Observer for events from {@link AnimationNodeTransition} instances. */
declare class AnimationNodeObserverTransition extends AnimationNodeObserver {

  /**
   * Emitted when transitioning out of a state. If crossfade time is greater than zero, emits when the crossfade finishes. Otherwise, emits immediately before {@link state_started} emits for the new state.
   */
  state_finished: Signal<[string]>;
  /** Emitted when a transition to a new state starts. */
  state_started: Signal<[string]>;
}

declare namespace AnimationNodeObserverTransition {
  export type DeepDuplicateMode = _GDNativeEnums.Resource.DeepDuplicateMode;
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}
