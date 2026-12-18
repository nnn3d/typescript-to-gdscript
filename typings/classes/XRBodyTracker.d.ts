// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** A tracked body in XR. */
declare class XRBodyTracker extends XRPositionalTracker {
  /** The type of body tracking data captured. */
  body_flags: int;
  /** If `true`, the body tracking data is valid. */
  has_tracking_data: boolean;
  type: XRServer.TrackerType;
  set_body_flags(value: int): void;
  get_body_flags(): int;
  set_has_tracking_data(value: boolean): void;
  get_has_tracking_data(): boolean;

  /** Returns flags about the validity of the tracking data for the given body joint. */
  get_joint_flags(joint: XRBodyTracker.Joint): int;
  /** Returns the transform for the given body joint. */
  get_joint_transform(joint: XRBodyTracker.Joint): Transform3D;
  /** Sets flags about the validity of the tracking data for the given body joint. */
  set_joint_flags(joint: XRBodyTracker.Joint, flags: int): void;
  /** Sets the transform for the given body joint. */
  set_joint_transform(joint: XRBodyTracker.Joint, transform: Transform3D | Projection): void;

  // enum BodyFlags
  /** Upper body tracking supported. */
  static readonly BODY_FLAG_UPPER_BODY_SUPPORTED: int;
  /** Lower body tracking supported. */
  static readonly BODY_FLAG_LOWER_BODY_SUPPORTED: int;
  /** Hand tracking supported. */
  static readonly BODY_FLAG_HANDS_SUPPORTED: int;
  // enum Joint
  /** Root joint. */
  static readonly JOINT_ROOT: XRBodyTracker.Joint;
  /** Hips joint. */
  static readonly JOINT_HIPS: XRBodyTracker.Joint;
  /** Spine joint. */
  static readonly JOINT_SPINE: XRBodyTracker.Joint;
  /** Chest joint. */
  static readonly JOINT_CHEST: XRBodyTracker.Joint;
  /** Upper chest joint. */
  static readonly JOINT_UPPER_CHEST: XRBodyTracker.Joint;
  /** Neck joint. */
  static readonly JOINT_NECK: XRBodyTracker.Joint;
  /** Head joint. */
  static readonly JOINT_HEAD: XRBodyTracker.Joint;
  /** Head tip joint. */
  static readonly JOINT_HEAD_TIP: XRBodyTracker.Joint;
  /** Left shoulder joint. */
  static readonly JOINT_LEFT_SHOULDER: XRBodyTracker.Joint;
  /** Left upper arm joint. */
  static readonly JOINT_LEFT_UPPER_ARM: XRBodyTracker.Joint;
  /** Left lower arm joint. */
  static readonly JOINT_LEFT_LOWER_ARM: XRBodyTracker.Joint;
  /** Right shoulder joint. */
  static readonly JOINT_RIGHT_SHOULDER: XRBodyTracker.Joint;
  /** Right upper arm joint. */
  static readonly JOINT_RIGHT_UPPER_ARM: XRBodyTracker.Joint;
  /** Right lower arm joint. */
  static readonly JOINT_RIGHT_LOWER_ARM: XRBodyTracker.Joint;
  /** Left upper leg joint. */
  static readonly JOINT_LEFT_UPPER_LEG: XRBodyTracker.Joint;
  /** Left lower leg joint. */
  static readonly JOINT_LEFT_LOWER_LEG: XRBodyTracker.Joint;
  /** Left foot joint. */
  static readonly JOINT_LEFT_FOOT: XRBodyTracker.Joint;
  /** Left toes joint. */
  static readonly JOINT_LEFT_TOES: XRBodyTracker.Joint;
  /** Right upper leg joint. */
  static readonly JOINT_RIGHT_UPPER_LEG: XRBodyTracker.Joint;
  /** Right lower leg joint. */
  static readonly JOINT_RIGHT_LOWER_LEG: XRBodyTracker.Joint;
  /** Right foot joint. */
  static readonly JOINT_RIGHT_FOOT: XRBodyTracker.Joint;
  /** Right toes joint. */
  static readonly JOINT_RIGHT_TOES: XRBodyTracker.Joint;
  /** Left hand joint. */
  static readonly JOINT_LEFT_HAND: XRBodyTracker.Joint;
  /** Left palm joint. */
  static readonly JOINT_LEFT_PALM: XRBodyTracker.Joint;
  /** Left wrist joint. */
  static readonly JOINT_LEFT_WRIST: XRBodyTracker.Joint;
  /** Left thumb metacarpal joint. */
  static readonly JOINT_LEFT_THUMB_METACARPAL: XRBodyTracker.Joint;
  /** Left thumb phalanx proximal joint. */
  static readonly JOINT_LEFT_THUMB_PHALANX_PROXIMAL: XRBodyTracker.Joint;
  /** Left thumb phalanx distal joint. */
  static readonly JOINT_LEFT_THUMB_PHALANX_DISTAL: XRBodyTracker.Joint;
  /** Left thumb tip joint. */
  static readonly JOINT_LEFT_THUMB_TIP: XRBodyTracker.Joint;
  /** Left index finger metacarpal joint. */
  static readonly JOINT_LEFT_INDEX_FINGER_METACARPAL: XRBodyTracker.Joint;
  /** Left index finger phalanx proximal joint. */
  static readonly JOINT_LEFT_INDEX_FINGER_PHALANX_PROXIMAL: XRBodyTracker.Joint;
  /** Left index finger phalanx intermediate joint. */
  static readonly JOINT_LEFT_INDEX_FINGER_PHALANX_INTERMEDIATE: XRBodyTracker.Joint;
  /** Left index finger phalanx distal joint. */
  static readonly JOINT_LEFT_INDEX_FINGER_PHALANX_DISTAL: XRBodyTracker.Joint;
  /** Left index finger tip joint. */
  static readonly JOINT_LEFT_INDEX_FINGER_TIP: XRBodyTracker.Joint;
  /** Left middle finger metacarpal joint. */
  static readonly JOINT_LEFT_MIDDLE_FINGER_METACARPAL: XRBodyTracker.Joint;
  /** Left middle finger phalanx proximal joint. */
  static readonly JOINT_LEFT_MIDDLE_FINGER_PHALANX_PROXIMAL: XRBodyTracker.Joint;
  /** Left middle finger phalanx intermediate joint. */
  static readonly JOINT_LEFT_MIDDLE_FINGER_PHALANX_INTERMEDIATE: XRBodyTracker.Joint;
  /** Left middle finger phalanx distal joint. */
  static readonly JOINT_LEFT_MIDDLE_FINGER_PHALANX_DISTAL: XRBodyTracker.Joint;
  /** Left middle finger tip joint. */
  static readonly JOINT_LEFT_MIDDLE_FINGER_TIP: XRBodyTracker.Joint;
  /** Left ring finger metacarpal joint. */
  static readonly JOINT_LEFT_RING_FINGER_METACARPAL: XRBodyTracker.Joint;
  /** Left ring finger phalanx proximal joint. */
  static readonly JOINT_LEFT_RING_FINGER_PHALANX_PROXIMAL: XRBodyTracker.Joint;
  /** Left ring finger phalanx intermediate joint. */
  static readonly JOINT_LEFT_RING_FINGER_PHALANX_INTERMEDIATE: XRBodyTracker.Joint;
  /** Left ring finger phalanx distal joint. */
  static readonly JOINT_LEFT_RING_FINGER_PHALANX_DISTAL: XRBodyTracker.Joint;
  /** Left ring finger tip joint. */
  static readonly JOINT_LEFT_RING_FINGER_TIP: XRBodyTracker.Joint;
  /** Left pinky finger metacarpal joint. */
  static readonly JOINT_LEFT_PINKY_FINGER_METACARPAL: XRBodyTracker.Joint;
  /** Left pinky finger phalanx proximal joint. */
  static readonly JOINT_LEFT_PINKY_FINGER_PHALANX_PROXIMAL: XRBodyTracker.Joint;
  /** Left pinky finger phalanx intermediate joint. */
  static readonly JOINT_LEFT_PINKY_FINGER_PHALANX_INTERMEDIATE: XRBodyTracker.Joint;
  /** Left pinky finger phalanx distal joint. */
  static readonly JOINT_LEFT_PINKY_FINGER_PHALANX_DISTAL: XRBodyTracker.Joint;
  /** Left pinky finger tip joint. */
  static readonly JOINT_LEFT_PINKY_FINGER_TIP: XRBodyTracker.Joint;
  /** Right hand joint. */
  static readonly JOINT_RIGHT_HAND: XRBodyTracker.Joint;
  /** Right palm joint. */
  static readonly JOINT_RIGHT_PALM: XRBodyTracker.Joint;
  /** Right wrist joint. */
  static readonly JOINT_RIGHT_WRIST: XRBodyTracker.Joint;
  /** Right thumb metacarpal joint. */
  static readonly JOINT_RIGHT_THUMB_METACARPAL: XRBodyTracker.Joint;
  /** Right thumb phalanx proximal joint. */
  static readonly JOINT_RIGHT_THUMB_PHALANX_PROXIMAL: XRBodyTracker.Joint;
  /** Right thumb phalanx distal joint. */
  static readonly JOINT_RIGHT_THUMB_PHALANX_DISTAL: XRBodyTracker.Joint;
  /** Right thumb tip joint. */
  static readonly JOINT_RIGHT_THUMB_TIP: XRBodyTracker.Joint;
  /** Right index finger metacarpal joint. */
  static readonly JOINT_RIGHT_INDEX_FINGER_METACARPAL: XRBodyTracker.Joint;
  /** Right index finger phalanx proximal joint. */
  static readonly JOINT_RIGHT_INDEX_FINGER_PHALANX_PROXIMAL: XRBodyTracker.Joint;
  /** Right index finger phalanx intermediate joint. */
  static readonly JOINT_RIGHT_INDEX_FINGER_PHALANX_INTERMEDIATE: XRBodyTracker.Joint;
  /** Right index finger phalanx distal joint. */
  static readonly JOINT_RIGHT_INDEX_FINGER_PHALANX_DISTAL: XRBodyTracker.Joint;
  /** Right index finger tip joint. */
  static readonly JOINT_RIGHT_INDEX_FINGER_TIP: XRBodyTracker.Joint;
  /** Right middle finger metacarpal joint. */
  static readonly JOINT_RIGHT_MIDDLE_FINGER_METACARPAL: XRBodyTracker.Joint;
  /** Right middle finger phalanx proximal joint. */
  static readonly JOINT_RIGHT_MIDDLE_FINGER_PHALANX_PROXIMAL: XRBodyTracker.Joint;
  /** Right middle finger phalanx intermediate joint. */
  static readonly JOINT_RIGHT_MIDDLE_FINGER_PHALANX_INTERMEDIATE: XRBodyTracker.Joint;
  /** Right middle finger phalanx distal joint. */
  static readonly JOINT_RIGHT_MIDDLE_FINGER_PHALANX_DISTAL: XRBodyTracker.Joint;
  /** Right middle finger tip joint. */
  static readonly JOINT_RIGHT_MIDDLE_FINGER_TIP: XRBodyTracker.Joint;
  /** Right ring finger metacarpal joint. */
  static readonly JOINT_RIGHT_RING_FINGER_METACARPAL: XRBodyTracker.Joint;
  /** Right ring finger phalanx proximal joint. */
  static readonly JOINT_RIGHT_RING_FINGER_PHALANX_PROXIMAL: XRBodyTracker.Joint;
  /** Right ring finger phalanx intermediate joint. */
  static readonly JOINT_RIGHT_RING_FINGER_PHALANX_INTERMEDIATE: XRBodyTracker.Joint;
  /** Right ring finger phalanx distal joint. */
  static readonly JOINT_RIGHT_RING_FINGER_PHALANX_DISTAL: XRBodyTracker.Joint;
  /** Right ring finger tip joint. */
  static readonly JOINT_RIGHT_RING_FINGER_TIP: XRBodyTracker.Joint;
  /** Right pinky finger metacarpal joint. */
  static readonly JOINT_RIGHT_PINKY_FINGER_METACARPAL: XRBodyTracker.Joint;
  /** Right pinky finger phalanx proximal joint. */
  static readonly JOINT_RIGHT_PINKY_FINGER_PHALANX_PROXIMAL: XRBodyTracker.Joint;
  /** Right pinky finger phalanx intermediate joint. */
  static readonly JOINT_RIGHT_PINKY_FINGER_PHALANX_INTERMEDIATE: XRBodyTracker.Joint;
  /** Right pinky finger phalanx distal joint. */
  static readonly JOINT_RIGHT_PINKY_FINGER_PHALANX_DISTAL: XRBodyTracker.Joint;
  /** Right pinky finger tip joint. */
  static readonly JOINT_RIGHT_PINKY_FINGER_TIP: XRBodyTracker.Joint;
  /** Lower chest joint. */
  static readonly JOINT_LOWER_CHEST: XRBodyTracker.Joint;
  /** Left scapula joint. */
  static readonly JOINT_LEFT_SCAPULA: XRBodyTracker.Joint;
  /** Left wrist twist joint. */
  static readonly JOINT_LEFT_WRIST_TWIST: XRBodyTracker.Joint;
  /** Right scapula joint. */
  static readonly JOINT_RIGHT_SCAPULA: XRBodyTracker.Joint;
  /** Right wrist twist joint. */
  static readonly JOINT_RIGHT_WRIST_TWIST: XRBodyTracker.Joint;
  /** Left foot twist joint. */
  static readonly JOINT_LEFT_FOOT_TWIST: XRBodyTracker.Joint;
  /** Left heel joint. */
  static readonly JOINT_LEFT_HEEL: XRBodyTracker.Joint;
  /** Left middle foot joint. */
  static readonly JOINT_LEFT_MIDDLE_FOOT: XRBodyTracker.Joint;
  /** Right foot twist joint. */
  static readonly JOINT_RIGHT_FOOT_TWIST: XRBodyTracker.Joint;
  /** Right heel joint. */
  static readonly JOINT_RIGHT_HEEL: XRBodyTracker.Joint;
  /** Right middle foot joint. */
  static readonly JOINT_RIGHT_MIDDLE_FOOT: XRBodyTracker.Joint;
  /** Represents the size of the {@link Joint} enum. */
  static readonly JOINT_MAX: XRBodyTracker.Joint;
  // enum JointFlags
  /** The joint's orientation data is valid. */
  static readonly JOINT_FLAG_ORIENTATION_VALID: int;
  /** The joint's orientation is actively tracked. May not be set if tracking has been temporarily lost. */
  static readonly JOINT_FLAG_ORIENTATION_TRACKED: int;
  /** The joint's position data is valid. */
  static readonly JOINT_FLAG_POSITION_VALID: int;
  /** The joint's position is actively tracked. May not be set if tracking has been temporarily lost. */
  static readonly JOINT_FLAG_POSITION_TRACKED: int;
  static readonly BodyFlags: typeof _GDNativeEnums.XRBodyTracker.BodyFlags;
  static readonly Joint: typeof _GDNativeEnums.XRBodyTracker.Joint;
  static readonly JointFlags: typeof _GDNativeEnums.XRBodyTracker.JointFlags;
  static readonly [__native_enum_qualifiers]: Record<"BodyFlags" | "Joint" | "JointFlags" | "TrackerHand" | "ConnectFlags", true>;
}

declare interface XRBodyTracker extends _GDGetClassStaticProps<typeof XRBodyTracker> {}

declare namespace XRBodyTracker {
  export type BodyFlags = _GDNativeEnums.XRBodyTracker.BodyFlags;
  export type Joint = _GDNativeEnums.XRBodyTracker.Joint;
  export type JointFlags = _GDNativeEnums.XRBodyTracker.JointFlags;
  export type TrackerHand = _GDNativeEnums.XRPositionalTracker.TrackerHand;
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}

declare namespace _GDNativeEnums.XRBodyTracker {
  const enum BodyFlags {
    BODY_FLAG_UPPER_BODY_SUPPORTED = 1,
    BODY_FLAG_LOWER_BODY_SUPPORTED = 2,
    BODY_FLAG_HANDS_SUPPORTED = 4,
  }
  const enum Joint {
    JOINT_ROOT = 0,
    JOINT_HIPS = 1,
    JOINT_SPINE = 2,
    JOINT_CHEST = 3,
    JOINT_UPPER_CHEST = 4,
    JOINT_NECK = 5,
    JOINT_HEAD = 6,
    JOINT_HEAD_TIP = 7,
    JOINT_LEFT_SHOULDER = 8,
    JOINT_LEFT_UPPER_ARM = 9,
    JOINT_LEFT_LOWER_ARM = 10,
    JOINT_RIGHT_SHOULDER = 11,
    JOINT_RIGHT_UPPER_ARM = 12,
    JOINT_RIGHT_LOWER_ARM = 13,
    JOINT_LEFT_UPPER_LEG = 14,
    JOINT_LEFT_LOWER_LEG = 15,
    JOINT_LEFT_FOOT = 16,
    JOINT_LEFT_TOES = 17,
    JOINT_RIGHT_UPPER_LEG = 18,
    JOINT_RIGHT_LOWER_LEG = 19,
    JOINT_RIGHT_FOOT = 20,
    JOINT_RIGHT_TOES = 21,
    JOINT_LEFT_HAND = 22,
    JOINT_LEFT_PALM = 23,
    JOINT_LEFT_WRIST = 24,
    JOINT_LEFT_THUMB_METACARPAL = 25,
    JOINT_LEFT_THUMB_PHALANX_PROXIMAL = 26,
    JOINT_LEFT_THUMB_PHALANX_DISTAL = 27,
    JOINT_LEFT_THUMB_TIP = 28,
    JOINT_LEFT_INDEX_FINGER_METACARPAL = 29,
    JOINT_LEFT_INDEX_FINGER_PHALANX_PROXIMAL = 30,
    JOINT_LEFT_INDEX_FINGER_PHALANX_INTERMEDIATE = 31,
    JOINT_LEFT_INDEX_FINGER_PHALANX_DISTAL = 32,
    JOINT_LEFT_INDEX_FINGER_TIP = 33,
    JOINT_LEFT_MIDDLE_FINGER_METACARPAL = 34,
    JOINT_LEFT_MIDDLE_FINGER_PHALANX_PROXIMAL = 35,
    JOINT_LEFT_MIDDLE_FINGER_PHALANX_INTERMEDIATE = 36,
    JOINT_LEFT_MIDDLE_FINGER_PHALANX_DISTAL = 37,
    JOINT_LEFT_MIDDLE_FINGER_TIP = 38,
    JOINT_LEFT_RING_FINGER_METACARPAL = 39,
    JOINT_LEFT_RING_FINGER_PHALANX_PROXIMAL = 40,
    JOINT_LEFT_RING_FINGER_PHALANX_INTERMEDIATE = 41,
    JOINT_LEFT_RING_FINGER_PHALANX_DISTAL = 42,
    JOINT_LEFT_RING_FINGER_TIP = 43,
    JOINT_LEFT_PINKY_FINGER_METACARPAL = 44,
    JOINT_LEFT_PINKY_FINGER_PHALANX_PROXIMAL = 45,
    JOINT_LEFT_PINKY_FINGER_PHALANX_INTERMEDIATE = 46,
    JOINT_LEFT_PINKY_FINGER_PHALANX_DISTAL = 47,
    JOINT_LEFT_PINKY_FINGER_TIP = 48,
    JOINT_RIGHT_HAND = 49,
    JOINT_RIGHT_PALM = 50,
    JOINT_RIGHT_WRIST = 51,
    JOINT_RIGHT_THUMB_METACARPAL = 52,
    JOINT_RIGHT_THUMB_PHALANX_PROXIMAL = 53,
    JOINT_RIGHT_THUMB_PHALANX_DISTAL = 54,
    JOINT_RIGHT_THUMB_TIP = 55,
    JOINT_RIGHT_INDEX_FINGER_METACARPAL = 56,
    JOINT_RIGHT_INDEX_FINGER_PHALANX_PROXIMAL = 57,
    JOINT_RIGHT_INDEX_FINGER_PHALANX_INTERMEDIATE = 58,
    JOINT_RIGHT_INDEX_FINGER_PHALANX_DISTAL = 59,
    JOINT_RIGHT_INDEX_FINGER_TIP = 60,
    JOINT_RIGHT_MIDDLE_FINGER_METACARPAL = 61,
    JOINT_RIGHT_MIDDLE_FINGER_PHALANX_PROXIMAL = 62,
    JOINT_RIGHT_MIDDLE_FINGER_PHALANX_INTERMEDIATE = 63,
    JOINT_RIGHT_MIDDLE_FINGER_PHALANX_DISTAL = 64,
    JOINT_RIGHT_MIDDLE_FINGER_TIP = 65,
    JOINT_RIGHT_RING_FINGER_METACARPAL = 66,
    JOINT_RIGHT_RING_FINGER_PHALANX_PROXIMAL = 67,
    JOINT_RIGHT_RING_FINGER_PHALANX_INTERMEDIATE = 68,
    JOINT_RIGHT_RING_FINGER_PHALANX_DISTAL = 69,
    JOINT_RIGHT_RING_FINGER_TIP = 70,
    JOINT_RIGHT_PINKY_FINGER_METACARPAL = 71,
    JOINT_RIGHT_PINKY_FINGER_PHALANX_PROXIMAL = 72,
    JOINT_RIGHT_PINKY_FINGER_PHALANX_INTERMEDIATE = 73,
    JOINT_RIGHT_PINKY_FINGER_PHALANX_DISTAL = 74,
    JOINT_RIGHT_PINKY_FINGER_TIP = 75,
    JOINT_LOWER_CHEST = 76,
    JOINT_LEFT_SCAPULA = 77,
    JOINT_LEFT_WRIST_TWIST = 78,
    JOINT_RIGHT_SCAPULA = 79,
    JOINT_RIGHT_WRIST_TWIST = 80,
    JOINT_LEFT_FOOT_TWIST = 81,
    JOINT_LEFT_HEEL = 82,
    JOINT_LEFT_MIDDLE_FOOT = 83,
    JOINT_RIGHT_FOOT_TWIST = 84,
    JOINT_RIGHT_HEEL = 85,
    JOINT_RIGHT_MIDDLE_FOOT = 86,
    JOINT_MAX = 87,
  }
  const enum JointFlags {
    JOINT_FLAG_ORIENTATION_VALID = 1,
    JOINT_FLAG_ORIENTATION_TRACKED = 2,
    JOINT_FLAG_POSITION_VALID = 4,
    JOINT_FLAG_POSITION_TRACKED = 8,
  }
}
