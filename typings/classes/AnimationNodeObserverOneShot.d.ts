// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** Observer for events from {@link AnimationNodeOneShot} instances. */
declare class AnimationNodeObserverOneShot extends AnimationNodeObserver {

  /**
   * Emitted when the one-shot has finished fading in. Only emitted if fade-in time is greater than zero.
   */
  fade_in_finished: Signal<[]>;
  /**
   * Emitted when the one-shot has started fading out. Only emitted if fade-out time is greater than zero.
   */
  fade_out_started: Signal<[]>;
  /** Emitted when the one-shot has finished. */
  finished: Signal<[]>;
  /** Emitted when the one-shot has started. */
  started: Signal<[]>;
}

declare namespace AnimationNodeObserverOneShot {
  export type DeepDuplicateMode = _GDNativeEnums.Resource.DeepDuplicateMode;
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}
