// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** Overrides the location sounds are heard from. */
declare class AudioListener3D extends Node3D {
  /**
   * If not {@link DOPPLER_TRACKING_DISABLED}, this listener will simulate the Doppler effect (https://en.wikipedia.org/wiki/Doppler_effect) for objects changed in particular `_process` methods.
   * **Note:** The Doppler effect will only be heard on {@link AudioStreamPlayer3D}s if {@link AudioStreamPlayer3D.doppler_tracking} is not set to {@link AudioStreamPlayer3D.DOPPLER_TRACKING_DISABLED}.
   */
  doppler_tracking: _GDNativeEnums.AudioListener3D.DopplerTracking;
  set_doppler_tracking(value: _GDNativeEnums.AudioListener3D.DopplerTracking): void;
  get_doppler_tracking(): _GDNativeEnums.AudioListener3D.DopplerTracking;

  /** Disables the listener to use the current camera's listener instead. */
  clear_current(): void;
  /** Returns the listener's global orthonormalized {@link Transform3D}. */
  get_listener_transform(): Transform3D;
  /**
   * Returns `true` if the listener was made current using {@link make_current}, `false` otherwise.
   * **Note:** There may be more than one AudioListener3D marked as "current" in the scene tree, but only the one that was made current last will be used.
   */
  is_current(): boolean;
  /** Enables the listener. This will override the current camera's listener. */
  make_current(): void;

  // enum DopplerTracking
  /** Disables Doppler effect (https://en.wikipedia.org/wiki/Doppler_effect) simulation (default). */
  static readonly DOPPLER_TRACKING_DISABLED: _GDNativeEnums.AudioListener3D.DopplerTracking;
  /**
   * Simulate Doppler effect (https://en.wikipedia.org/wiki/Doppler_effect) by tracking positions of objects that are changed in `_process`. Changes in the relative velocity of this listener compared to those objects affect how audio is perceived (changing the audio's {@link AudioStreamPlayer3D.pitch_scale}).
   */
  static readonly DOPPLER_TRACKING_IDLE_STEP: _GDNativeEnums.AudioListener3D.DopplerTracking;
  /**
   * Simulate Doppler effect (https://en.wikipedia.org/wiki/Doppler_effect) by tracking positions of objects that are changed in `_physics_process`. Changes in the relative velocity of this listener compared to those objects affect how audio is perceived (changing the audio's {@link AudioStreamPlayer3D.pitch_scale}).
   */
  static readonly DOPPLER_TRACKING_PHYSICS_STEP: _GDNativeEnums.AudioListener3D.DopplerTracking;
  static readonly DopplerTracking: typeof _GDNativeEnums.AudioListener3D.DopplerTracking;
  static readonly [__native_enum_qualifiers]: Record<"DopplerTracking" | "RotationEditMode" | "ProcessMode" | "ProcessThreadGroup" | "ProcessThreadMessages" | "PhysicsInterpolationMode" | "DuplicateFlags" | "InternalMode" | "AutoTranslateMode" | "ConnectFlags", true>;
}

declare interface AudioListener3D extends _GDGetClassStaticProps<typeof AudioListener3D> {}

declare namespace AudioListener3D {
  export type DopplerTracking = _GDNativeEnums.AudioListener3D.DopplerTracking;
  export type RotationEditMode = _GDNativeEnums.Node3D.RotationEditMode;
  export type ProcessMode = _GDNativeEnums.Node.ProcessMode;
  export type ProcessThreadGroup = _GDNativeEnums.Node.ProcessThreadGroup;
  export type ProcessThreadMessages = _GDNativeEnums.Node.ProcessThreadMessages;
  export type PhysicsInterpolationMode = _GDNativeEnums.Node.PhysicsInterpolationMode;
  export type DuplicateFlags = _GDNativeEnums.Node.DuplicateFlags;
  export type InternalMode = _GDNativeEnums.Node.InternalMode;
  export type AutoTranslateMode = _GDNativeEnums.Node.AutoTranslateMode;
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}

declare namespace _GDNativeEnums.AudioListener3D {
  const enum DopplerTracking {
    DOPPLER_TRACKING_DISABLED = 0,
    DOPPLER_TRACKING_IDLE_STEP = 1,
    DOPPLER_TRACKING_PHYSICS_STEP = 2,
  }
}
