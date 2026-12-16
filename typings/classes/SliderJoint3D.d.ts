// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/**
 * A physics joint that restricts the movement of a 3D physics body along an axis relative to another physics body.
 */
declare class SliderJoint3D extends Joint3D {
  /**
   * The amount of damping of the rotation when the limit is surpassed.
   * A lower damping value allows a rotation initiated by body A to travel to body B slower.
   */
  'angular_limit/damping': float;
  /** The lower limit of rotation in the slider. */
  'angular_limit/lower_angle': float;
  /**
   * The amount of restitution of the rotation when the limit is surpassed.
   * Does not affect damping.
   */
  'angular_limit/restitution': float;
  /**
   * A factor applied to the all rotation once the limit is surpassed.
   * Makes all rotation slower when between 0 and 1.
   */
  'angular_limit/softness': float;
  /** The upper limit of rotation in the slider. */
  'angular_limit/upper_angle': float;
  /** The amount of damping of the rotation in the limits. */
  'angular_motion/damping': float;
  /** The amount of restitution of the rotation in the limits. */
  'angular_motion/restitution': float;
  /** A factor applied to the all rotation in the limits. */
  'angular_motion/softness': float;
  /** The amount of damping of the rotation across axes orthogonal to the slider. */
  'angular_ortho/damping': float;
  /** The amount of restitution of the rotation across axes orthogonal to the slider. */
  'angular_ortho/restitution': float;
  /** A factor applied to the all rotation across axes orthogonal to the slider. */
  'angular_ortho/softness': float;
  /**
   * The amount of damping that happens once the limit defined by {@link linear_limit/lower_distance} and {@link linear_limit/upper_distance} is surpassed.
   */
  'linear_limit/damping': float;
  /** The minimum difference between the pivot points on their X axis before damping happens. */
  'linear_limit/lower_distance': float;
  /**
   * The amount of restitution once the limits are surpassed. The lower, the more velocity-energy gets lost.
   */
  'linear_limit/restitution': float;
  /**
   * A factor applied to the movement across the slider axis once the limits get surpassed. The lower, the slower the movement.
   */
  'linear_limit/softness': float;
  /** The maximum difference between the pivot points on their X axis before damping happens. */
  'linear_limit/upper_distance': float;
  /** The amount of damping inside the slider limits. */
  'linear_motion/damping': float;
  /** The amount of restitution inside the slider limits. */
  'linear_motion/restitution': float;
  /**
   * A factor applied to the movement across the slider axis as long as the slider is in the limits. The lower, the slower the movement.
   */
  'linear_motion/softness': float;
  /** The amount of damping when movement is across axes orthogonal to the slider. */
  'linear_ortho/damping': float;
  /** The amount of restitution when movement is across axes orthogonal to the slider. */
  'linear_ortho/restitution': float;
  /** A factor applied to the movement across axes orthogonal to the slider. */
  'linear_ortho/softness': float;

  /** Returns the value of the given parameter. */
  get_param(param: _GDNativeEnums.SliderJoint3D.Param): float;
  /** Assigns `value` to the given parameter. */
  set_param(param: _GDNativeEnums.SliderJoint3D.Param, value: float): void;

  // enum Param
  /**
   * Constant for accessing {@link linear_limit/upper_distance}. The maximum difference between the pivot points on their X axis before damping happens.
   */
  static readonly PARAM_LINEAR_LIMIT_UPPER: _GDNativeEnums.SliderJoint3D.Param;
  /**
   * Constant for accessing {@link linear_limit/lower_distance}. The minimum difference between the pivot points on their X axis before damping happens.
   */
  static readonly PARAM_LINEAR_LIMIT_LOWER: _GDNativeEnums.SliderJoint3D.Param;
  /**
   * Constant for accessing {@link linear_limit/softness}. A factor applied to the movement across the slider axis once the limits get surpassed. The lower, the slower the movement.
   */
  static readonly PARAM_LINEAR_LIMIT_SOFTNESS: _GDNativeEnums.SliderJoint3D.Param;
  /**
   * Constant for accessing {@link linear_limit/restitution}. The amount of restitution once the limits are surpassed. The lower, the more velocity-energy gets lost.
   */
  static readonly PARAM_LINEAR_LIMIT_RESTITUTION: _GDNativeEnums.SliderJoint3D.Param;
  /**
   * Constant for accessing {@link linear_limit/damping}. The amount of damping once the slider limits are surpassed.
   */
  static readonly PARAM_LINEAR_LIMIT_DAMPING: _GDNativeEnums.SliderJoint3D.Param;
  /**
   * Constant for accessing {@link linear_motion/softness}. A factor applied to the movement across the slider axis as long as the slider is in the limits. The lower, the slower the movement.
   */
  static readonly PARAM_LINEAR_MOTION_SOFTNESS: _GDNativeEnums.SliderJoint3D.Param;
  /**
   * Constant for accessing {@link linear_motion/restitution}. The amount of restitution inside the slider limits.
   */
  static readonly PARAM_LINEAR_MOTION_RESTITUTION: _GDNativeEnums.SliderJoint3D.Param;
  /**
   * Constant for accessing {@link linear_motion/damping}. The amount of damping inside the slider limits.
   */
  static readonly PARAM_LINEAR_MOTION_DAMPING: _GDNativeEnums.SliderJoint3D.Param;
  /**
   * Constant for accessing {@link linear_ortho/softness}. A factor applied to the movement across axes orthogonal to the slider.
   */
  static readonly PARAM_LINEAR_ORTHOGONAL_SOFTNESS: _GDNativeEnums.SliderJoint3D.Param;
  /**
   * Constant for accessing {@link linear_motion/restitution}. The amount of restitution when movement is across axes orthogonal to the slider.
   */
  static readonly PARAM_LINEAR_ORTHOGONAL_RESTITUTION: _GDNativeEnums.SliderJoint3D.Param;
  /**
   * Constant for accessing {@link linear_motion/damping}. The amount of damping when movement is across axes orthogonal to the slider.
   */
  static readonly PARAM_LINEAR_ORTHOGONAL_DAMPING: _GDNativeEnums.SliderJoint3D.Param;
  /**
   * Constant for accessing {@link angular_limit/upper_angle}. The upper limit of rotation in the slider.
   */
  static readonly PARAM_ANGULAR_LIMIT_UPPER: _GDNativeEnums.SliderJoint3D.Param;
  /**
   * Constant for accessing {@link angular_limit/lower_angle}. The lower limit of rotation in the slider.
   */
  static readonly PARAM_ANGULAR_LIMIT_LOWER: _GDNativeEnums.SliderJoint3D.Param;
  /**
   * Constant for accessing {@link angular_limit/softness}. A factor applied to the all rotation once the limit is surpassed.
   */
  static readonly PARAM_ANGULAR_LIMIT_SOFTNESS: _GDNativeEnums.SliderJoint3D.Param;
  /**
   * Constant for accessing {@link angular_limit/restitution}. The amount of restitution of the rotation when the limit is surpassed.
   */
  static readonly PARAM_ANGULAR_LIMIT_RESTITUTION: _GDNativeEnums.SliderJoint3D.Param;
  /**
   * Constant for accessing {@link angular_limit/damping}. The amount of damping of the rotation when the limit is surpassed.
   */
  static readonly PARAM_ANGULAR_LIMIT_DAMPING: _GDNativeEnums.SliderJoint3D.Param;
  /**
   * Constant for accessing {@link angular_motion/softness}. A factor applied to the all rotation in the limits.
   */
  static readonly PARAM_ANGULAR_MOTION_SOFTNESS: _GDNativeEnums.SliderJoint3D.Param;
  /**
   * Constant for accessing {@link angular_motion/restitution}. The amount of restitution of the rotation in the limits.
   */
  static readonly PARAM_ANGULAR_MOTION_RESTITUTION: _GDNativeEnums.SliderJoint3D.Param;
  /**
   * Constant for accessing {@link angular_motion/damping}. The amount of damping of the rotation in the limits.
   */
  static readonly PARAM_ANGULAR_MOTION_DAMPING: _GDNativeEnums.SliderJoint3D.Param;
  /**
   * Constant for accessing {@link angular_ortho/softness}. A factor applied to the all rotation across axes orthogonal to the slider.
   */
  static readonly PARAM_ANGULAR_ORTHOGONAL_SOFTNESS: _GDNativeEnums.SliderJoint3D.Param;
  /**
   * Constant for accessing {@link angular_ortho/restitution}. The amount of restitution of the rotation across axes orthogonal to the slider.
   */
  static readonly PARAM_ANGULAR_ORTHOGONAL_RESTITUTION: _GDNativeEnums.SliderJoint3D.Param;
  /**
   * Constant for accessing {@link angular_ortho/damping}. The amount of damping of the rotation across axes orthogonal to the slider.
   */
  static readonly PARAM_ANGULAR_ORTHOGONAL_DAMPING: _GDNativeEnums.SliderJoint3D.Param;
  /** Represents the size of the {@link Param} enum. */
  static readonly PARAM_MAX: _GDNativeEnums.SliderJoint3D.Param;
  static readonly Param: typeof _GDNativeEnums.SliderJoint3D.Param;
  static readonly [__native_enum_qualifiers]: Record<"Param" | "RotationEditMode" | "ProcessMode" | "ProcessThreadGroup" | "ProcessThreadMessages" | "PhysicsInterpolationMode" | "DuplicateFlags" | "InternalMode" | "AutoTranslateMode" | "ConnectFlags", true>;
}

declare interface SliderJoint3D extends _GDGetClassStaticProps<typeof SliderJoint3D> {}

declare namespace SliderJoint3D {
  export type Param = _GDNativeEnums.SliderJoint3D.Param;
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

declare namespace _GDNativeEnums.SliderJoint3D {
  const enum Param {
    PARAM_LINEAR_LIMIT_UPPER = 0,
    PARAM_LINEAR_LIMIT_LOWER = 1,
    PARAM_LINEAR_LIMIT_SOFTNESS = 2,
    PARAM_LINEAR_LIMIT_RESTITUTION = 3,
    PARAM_LINEAR_LIMIT_DAMPING = 4,
    PARAM_LINEAR_MOTION_SOFTNESS = 5,
    PARAM_LINEAR_MOTION_RESTITUTION = 6,
    PARAM_LINEAR_MOTION_DAMPING = 7,
    PARAM_LINEAR_ORTHOGONAL_SOFTNESS = 8,
    PARAM_LINEAR_ORTHOGONAL_RESTITUTION = 9,
    PARAM_LINEAR_ORTHOGONAL_DAMPING = 10,
    PARAM_ANGULAR_LIMIT_UPPER = 11,
    PARAM_ANGULAR_LIMIT_LOWER = 12,
    PARAM_ANGULAR_LIMIT_SOFTNESS = 13,
    PARAM_ANGULAR_LIMIT_RESTITUTION = 14,
    PARAM_ANGULAR_LIMIT_DAMPING = 15,
    PARAM_ANGULAR_MOTION_SOFTNESS = 16,
    PARAM_ANGULAR_MOTION_RESTITUTION = 17,
    PARAM_ANGULAR_MOTION_DAMPING = 18,
    PARAM_ANGULAR_ORTHOGONAL_SOFTNESS = 19,
    PARAM_ANGULAR_ORTHOGONAL_RESTITUTION = 20,
    PARAM_ANGULAR_ORTHOGONAL_DAMPING = 21,
    PARAM_MAX = 22,
  }
}
