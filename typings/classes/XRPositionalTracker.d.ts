// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** A tracked object. */
declare class XRPositionalTracker extends XRTracker {
  /** Defines which hand this tracker relates to. */
  hand: _GDNativeEnums.XRPositionalTracker.TrackerHand;
  /**
   * The profile associated with this tracker, interface dependent but will indicate the type of controller being tracked.
   */
  profile: string;
  set_tracker_hand(value: _GDNativeEnums.XRPositionalTracker.TrackerHand): void;
  get_tracker_hand(): _GDNativeEnums.XRPositionalTracker.TrackerHand;
  set_tracker_profile(value: string | NodePath): void;
  get_tracker_profile(): string;

  /**
   * Returns an input for this tracker. It can return a boolean, float or {@link Vector2} value depending on whether the input is a button, trigger or thumbstick/thumbpad.
   */
  get_input(name: string): unknown;
  /** Returns the current {@link XRPose} state object for the bound `name` pose. */
  get_pose(name: string): XRPose | null;
  /** Returns `true` if the tracker is available and is currently tracking the bound `name` pose. */
  has_pose(name: string): boolean;
  /**
   * Marks this pose as invalid, we don't clear the last reported state but it allows users to decide if trackers need to be hidden if we lose tracking or just remain at their last known position.
   */
  invalidate_pose(name: string): void;
  /**
   * Changes the value for the given input. This method is called by an {@link XRInterface} implementation and should not be used directly.
   */
  set_input(name: string, value: unknown): void;
  /**
   * Sets the transform, linear velocity, angular velocity and tracking confidence for the given pose. This method is called by an {@link XRInterface} implementation and should not be used directly.
   */
  set_pose(name: string, transform: Transform3D | Projection, linear_velocity: Vector3 | Vector3i, angular_velocity: Vector3 | Vector3i, tracking_confidence: _GDNativeEnums.XRPose.TrackingConfidence): void;

  /**
   * Emitted when a button on this tracker is pressed. Note that many XR runtimes allow other inputs to be mapped to buttons.
   */
  button_pressed: Signal<[string]>;
  /** Emitted when a button on this tracker is released. */
  button_released: Signal<[string]>;
  /** Emitted when a trigger or similar input on this tracker changes value. */
  input_float_changed: Signal<[string, float]>;
  /** Emitted when a thumbstick or thumbpad on this tracker moves. */
  input_vector2_changed: Signal<[string, Vector2]>;
  /** Emitted when the state of a pose tracked by this tracker changes. */
  pose_changed: Signal<[XRPose]>;
  /** Emitted when a pose tracked by this tracker stops getting updated tracking data. */
  pose_lost_tracking: Signal<[XRPose]>;
  /** Emitted when the profile of our tracker changes. */
  profile_changed: Signal<[string]>;

  // enum TrackerHand
  /** The hand this tracker is held in is unknown or not applicable. */
  static readonly TRACKER_HAND_UNKNOWN: _GDNativeEnums.XRPositionalTracker.TrackerHand;
  /** This tracker is the left hand controller. */
  static readonly TRACKER_HAND_LEFT: _GDNativeEnums.XRPositionalTracker.TrackerHand;
  /** This tracker is the right hand controller. */
  static readonly TRACKER_HAND_RIGHT: _GDNativeEnums.XRPositionalTracker.TrackerHand;
  /** Represents the size of the {@link TrackerHand} enum. */
  static readonly TRACKER_HAND_MAX: _GDNativeEnums.XRPositionalTracker.TrackerHand;
  static readonly TrackerHand: typeof _GDNativeEnums.XRPositionalTracker.TrackerHand;
  static readonly [__native_enum_qualifiers]: Record<"TrackerHand" | "ConnectFlags", true>;
}

declare interface XRPositionalTracker extends _GDGetClassStaticProps<typeof XRPositionalTracker> {}

declare namespace XRPositionalTracker {
  export type TrackerHand = _GDNativeEnums.XRPositionalTracker.TrackerHand;
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}

declare namespace _GDNativeEnums.XRPositionalTracker {
  const enum TrackerHand {
    TRACKER_HAND_UNKNOWN = 0,
    TRACKER_HAND_LEFT = 1,
    TRACKER_HAND_RIGHT = 2,
    TRACKER_HAND_MAX = 3,
  }
}
