// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** A tracked hand in XR. */
declare class XRHandTracker extends XRPositionalTracker {
  hand: XRPositionalTracker.TrackerHand;
  /** The source of the hand tracking data. */
  hand_tracking_source: XRHandTracker.HandTrackingSource;
  /** If `true`, the hand tracking data is valid. */
  has_tracking_data: boolean;
  type: XRServer.TrackerType;
  set_hand_tracking_source(value: XRHandTracker.HandTrackingSource): void;
  get_hand_tracking_source(): XRHandTracker.HandTrackingSource;
  set_has_tracking_data(value: boolean): void;
  get_has_tracking_data(): boolean;

  /** Returns the angular velocity for the given hand joint. */
  get_hand_joint_angular_velocity(joint: XRHandTracker.HandJoint): Vector3;
  /** Returns flags about the validity of the tracking data for the given hand joint. */
  get_hand_joint_flags(joint: XRHandTracker.HandJoint): int;
  /** Returns the linear velocity for the given hand joint. */
  get_hand_joint_linear_velocity(joint: XRHandTracker.HandJoint): Vector3;
  /** Returns the radius of the given hand joint. */
  get_hand_joint_radius(joint: XRHandTracker.HandJoint): float;
  /** Returns the transform for the given hand joint. */
  get_hand_joint_transform(joint: XRHandTracker.HandJoint): Transform3D;
  /** Sets the angular velocity for the given hand joint. */
  set_hand_joint_angular_velocity(joint: XRHandTracker.HandJoint, angular_velocity: Vector3 | Vector3i): void;
  /** Sets flags about the validity of the tracking data for the given hand joint. */
  set_hand_joint_flags(joint: XRHandTracker.HandJoint, flags: int): void;
  /** Sets the linear velocity for the given hand joint. */
  set_hand_joint_linear_velocity(joint: XRHandTracker.HandJoint, linear_velocity: Vector3 | Vector3i): void;
  /** Sets the radius of the given hand joint. */
  set_hand_joint_radius(joint: XRHandTracker.HandJoint, radius: float): void;
  /** Sets the transform for the given hand joint. */
  set_hand_joint_transform(joint: XRHandTracker.HandJoint, transform: Transform3D | Projection): void;

  // enum HandTrackingSource
  /** The source of hand tracking data is unknown. */
  static readonly HAND_TRACKING_SOURCE_UNKNOWN: XRHandTracker.HandTrackingSource;
  /**
   * The source of hand tracking data is unobstructed, meaning that an accurate method of hand tracking is used. These include optical hand tracking, data gloves, etc.
   */
  static readonly HAND_TRACKING_SOURCE_UNOBSTRUCTED: XRHandTracker.HandTrackingSource;
  /**
   * The source of hand tracking data is a controller, meaning that joint positions are inferred from controller inputs.
   */
  static readonly HAND_TRACKING_SOURCE_CONTROLLER: XRHandTracker.HandTrackingSource;
  /**
   * No hand tracking data is tracked, this either means the hand is obscured, the controller is turned off, or tracking is not supported for the current input type.
   */
  static readonly HAND_TRACKING_SOURCE_NOT_TRACKED: XRHandTracker.HandTrackingSource;
  /** Represents the size of the {@link HandTrackingSource} enum. */
  static readonly HAND_TRACKING_SOURCE_MAX: XRHandTracker.HandTrackingSource;
  // enum HandJoint
  /** Palm joint. */
  static readonly HAND_JOINT_PALM: XRHandTracker.HandJoint;
  /** Wrist joint. */
  static readonly HAND_JOINT_WRIST: XRHandTracker.HandJoint;
  /** Thumb metacarpal joint. */
  static readonly HAND_JOINT_THUMB_METACARPAL: XRHandTracker.HandJoint;
  /** Thumb phalanx proximal joint. */
  static readonly HAND_JOINT_THUMB_PHALANX_PROXIMAL: XRHandTracker.HandJoint;
  /** Thumb phalanx distal joint. */
  static readonly HAND_JOINT_THUMB_PHALANX_DISTAL: XRHandTracker.HandJoint;
  /** Thumb tip joint. */
  static readonly HAND_JOINT_THUMB_TIP: XRHandTracker.HandJoint;
  /** Index finger metacarpal joint. */
  static readonly HAND_JOINT_INDEX_FINGER_METACARPAL: XRHandTracker.HandJoint;
  /** Index finger phalanx proximal joint. */
  static readonly HAND_JOINT_INDEX_FINGER_PHALANX_PROXIMAL: XRHandTracker.HandJoint;
  /** Index finger phalanx intermediate joint. */
  static readonly HAND_JOINT_INDEX_FINGER_PHALANX_INTERMEDIATE: XRHandTracker.HandJoint;
  /** Index finger phalanx distal joint. */
  static readonly HAND_JOINT_INDEX_FINGER_PHALANX_DISTAL: XRHandTracker.HandJoint;
  /** Index finger tip joint. */
  static readonly HAND_JOINT_INDEX_FINGER_TIP: XRHandTracker.HandJoint;
  /** Middle finger metacarpal joint. */
  static readonly HAND_JOINT_MIDDLE_FINGER_METACARPAL: XRHandTracker.HandJoint;
  /** Middle finger phalanx proximal joint. */
  static readonly HAND_JOINT_MIDDLE_FINGER_PHALANX_PROXIMAL: XRHandTracker.HandJoint;
  /** Middle finger phalanx intermediate joint. */
  static readonly HAND_JOINT_MIDDLE_FINGER_PHALANX_INTERMEDIATE: XRHandTracker.HandJoint;
  /** Middle finger phalanx distal joint. */
  static readonly HAND_JOINT_MIDDLE_FINGER_PHALANX_DISTAL: XRHandTracker.HandJoint;
  /** Middle finger tip joint. */
  static readonly HAND_JOINT_MIDDLE_FINGER_TIP: XRHandTracker.HandJoint;
  /** Ring finger metacarpal joint. */
  static readonly HAND_JOINT_RING_FINGER_METACARPAL: XRHandTracker.HandJoint;
  /** Ring finger phalanx proximal joint. */
  static readonly HAND_JOINT_RING_FINGER_PHALANX_PROXIMAL: XRHandTracker.HandJoint;
  /** Ring finger phalanx intermediate joint. */
  static readonly HAND_JOINT_RING_FINGER_PHALANX_INTERMEDIATE: XRHandTracker.HandJoint;
  /** Ring finger phalanx distal joint. */
  static readonly HAND_JOINT_RING_FINGER_PHALANX_DISTAL: XRHandTracker.HandJoint;
  /** Ring finger tip joint. */
  static readonly HAND_JOINT_RING_FINGER_TIP: XRHandTracker.HandJoint;
  /** Pinky finger metacarpal joint. */
  static readonly HAND_JOINT_PINKY_FINGER_METACARPAL: XRHandTracker.HandJoint;
  /** Pinky finger phalanx proximal joint. */
  static readonly HAND_JOINT_PINKY_FINGER_PHALANX_PROXIMAL: XRHandTracker.HandJoint;
  /** Pinky finger phalanx intermediate joint. */
  static readonly HAND_JOINT_PINKY_FINGER_PHALANX_INTERMEDIATE: XRHandTracker.HandJoint;
  /** Pinky finger phalanx distal joint. */
  static readonly HAND_JOINT_PINKY_FINGER_PHALANX_DISTAL: XRHandTracker.HandJoint;
  /** Pinky finger tip joint. */
  static readonly HAND_JOINT_PINKY_FINGER_TIP: XRHandTracker.HandJoint;
  /** Represents the size of the {@link HandJoint} enum. */
  static readonly HAND_JOINT_MAX: XRHandTracker.HandJoint;
  // enum HandJointFlags
  /** The hand joint's orientation data is valid. */
  static readonly HAND_JOINT_FLAG_ORIENTATION_VALID: int;
  /**
   * The hand joint's orientation is actively tracked. May not be set if tracking has been temporarily lost.
   */
  static readonly HAND_JOINT_FLAG_ORIENTATION_TRACKED: int;
  /** The hand joint's position data is valid. */
  static readonly HAND_JOINT_FLAG_POSITION_VALID: int;
  /**
   * The hand joint's position is actively tracked. May not be set if tracking has been temporarily lost.
   */
  static readonly HAND_JOINT_FLAG_POSITION_TRACKED: int;
  /** The hand joint's linear velocity data is valid. */
  static readonly HAND_JOINT_FLAG_LINEAR_VELOCITY_VALID: int;
  /** The hand joint's angular velocity data is valid. */
  static readonly HAND_JOINT_FLAG_ANGULAR_VELOCITY_VALID: int;
  static readonly HandTrackingSource: typeof _GDNativeEnums.XRHandTracker.HandTrackingSource;
  static readonly HandJoint: typeof _GDNativeEnums.XRHandTracker.HandJoint;
  static readonly HandJointFlags: typeof _GDNativeEnums.XRHandTracker.HandJointFlags;
  static readonly [__native_enum_qualifiers]: Record<"HandTrackingSource" | "HandJoint" | "HandJointFlags" | "TrackerHand" | "ConnectFlags", true>;
}

declare interface XRHandTracker extends _GDGetClassStaticProps<typeof XRHandTracker> {}

declare namespace XRHandTracker {
  export type HandTrackingSource = _GDNativeEnums.XRHandTracker.HandTrackingSource;
  export type HandJoint = _GDNativeEnums.XRHandTracker.HandJoint;
  export type HandJointFlags = _GDNativeEnums.XRHandTracker.HandJointFlags;
  export type TrackerHand = _GDNativeEnums.XRPositionalTracker.TrackerHand;
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}

declare namespace _GDNativeEnums.XRHandTracker {
  const enum HandTrackingSource {
    HAND_TRACKING_SOURCE_UNKNOWN = 0,
    HAND_TRACKING_SOURCE_UNOBSTRUCTED = 1,
    HAND_TRACKING_SOURCE_CONTROLLER = 2,
    HAND_TRACKING_SOURCE_NOT_TRACKED = 3,
    HAND_TRACKING_SOURCE_MAX = 4,
  }
  const enum HandJoint {
    HAND_JOINT_PALM = 0,
    HAND_JOINT_WRIST = 1,
    HAND_JOINT_THUMB_METACARPAL = 2,
    HAND_JOINT_THUMB_PHALANX_PROXIMAL = 3,
    HAND_JOINT_THUMB_PHALANX_DISTAL = 4,
    HAND_JOINT_THUMB_TIP = 5,
    HAND_JOINT_INDEX_FINGER_METACARPAL = 6,
    HAND_JOINT_INDEX_FINGER_PHALANX_PROXIMAL = 7,
    HAND_JOINT_INDEX_FINGER_PHALANX_INTERMEDIATE = 8,
    HAND_JOINT_INDEX_FINGER_PHALANX_DISTAL = 9,
    HAND_JOINT_INDEX_FINGER_TIP = 10,
    HAND_JOINT_MIDDLE_FINGER_METACARPAL = 11,
    HAND_JOINT_MIDDLE_FINGER_PHALANX_PROXIMAL = 12,
    HAND_JOINT_MIDDLE_FINGER_PHALANX_INTERMEDIATE = 13,
    HAND_JOINT_MIDDLE_FINGER_PHALANX_DISTAL = 14,
    HAND_JOINT_MIDDLE_FINGER_TIP = 15,
    HAND_JOINT_RING_FINGER_METACARPAL = 16,
    HAND_JOINT_RING_FINGER_PHALANX_PROXIMAL = 17,
    HAND_JOINT_RING_FINGER_PHALANX_INTERMEDIATE = 18,
    HAND_JOINT_RING_FINGER_PHALANX_DISTAL = 19,
    HAND_JOINT_RING_FINGER_TIP = 20,
    HAND_JOINT_PINKY_FINGER_METACARPAL = 21,
    HAND_JOINT_PINKY_FINGER_PHALANX_PROXIMAL = 22,
    HAND_JOINT_PINKY_FINGER_PHALANX_INTERMEDIATE = 23,
    HAND_JOINT_PINKY_FINGER_PHALANX_DISTAL = 24,
    HAND_JOINT_PINKY_FINGER_TIP = 25,
    HAND_JOINT_MAX = 26,
  }
  const enum HandJointFlags {
    HAND_JOINT_FLAG_ORIENTATION_VALID = 1,
    HAND_JOINT_FLAG_ORIENTATION_TRACKED = 2,
    HAND_JOINT_FLAG_POSITION_VALID = 4,
    HAND_JOINT_FLAG_POSITION_TRACKED = 8,
    HAND_JOINT_FLAG_LINEAR_VELOCITY_VALID = 16,
    HAND_JOINT_FLAG_ANGULAR_VELOCITY_VALID = 32,
  }
}
