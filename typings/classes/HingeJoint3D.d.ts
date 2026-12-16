// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/**
 * A physics joint that restricts the rotation of a 3D physics body around an axis relative to another physics body.
 */
declare class HingeJoint3D extends Joint3D {
  /** The speed with which the rotation across the axis perpendicular to the hinge gets corrected. */
  'angular_limit/bias': float;
  /**
   * If `true`, the hinges maximum and minimum rotation, defined by {@link angular_limit/lower} and {@link angular_limit/upper} has effects.
   */
  'angular_limit/enable': boolean;
  /** The minimum rotation. Only active if {@link angular_limit/enable} is `true`. */
  'angular_limit/lower': float;
  /** The lower this value, the more the rotation gets slowed down. */
  'angular_limit/relaxation': float;
  'angular_limit/softness': float;
  /** The maximum rotation. Only active if {@link angular_limit/enable} is `true`. */
  'angular_limit/upper': float;
  /** When activated, a motor turns the hinge. */
  'motor/enable': boolean;
  /** Maximum acceleration for the motor. */
  'motor/max_impulse': float;
  /** Target speed for the motor. */
  'motor/target_velocity': float;
  /** The speed with which the two bodies get pulled together when they move in different directions. */
  'params/bias': float;

  /** Returns the value of the specified flag. */
  get_flag(flag: _GDNativeEnums.HingeJoint3D.Flag): boolean;
  /** Returns the value of the specified parameter. */
  get_param(param: _GDNativeEnums.HingeJoint3D.Param): float;
  /** If `true`, enables the specified flag. */
  set_flag(flag: _GDNativeEnums.HingeJoint3D.Flag, enabled: boolean): void;
  /** Sets the value of the specified parameter. */
  set_param(param: _GDNativeEnums.HingeJoint3D.Param, value: float): void;

  // enum Param
  /** The speed with which the two bodies get pulled together when they move in different directions. */
  static readonly PARAM_BIAS: _GDNativeEnums.HingeJoint3D.Param;
  /** The maximum rotation. Only active if {@link angular_limit/enable} is `true`. */
  static readonly PARAM_LIMIT_UPPER: _GDNativeEnums.HingeJoint3D.Param;
  /** The minimum rotation. Only active if {@link angular_limit/enable} is `true`. */
  static readonly PARAM_LIMIT_LOWER: _GDNativeEnums.HingeJoint3D.Param;
  /** The speed with which the rotation across the axis perpendicular to the hinge gets corrected. */
  static readonly PARAM_LIMIT_BIAS: _GDNativeEnums.HingeJoint3D.Param;
  static readonly PARAM_LIMIT_SOFTNESS: _GDNativeEnums.HingeJoint3D.Param;
  /** The lower this value, the more the rotation gets slowed down. */
  static readonly PARAM_LIMIT_RELAXATION: _GDNativeEnums.HingeJoint3D.Param;
  /** Target speed for the motor. */
  static readonly PARAM_MOTOR_TARGET_VELOCITY: _GDNativeEnums.HingeJoint3D.Param;
  /** Maximum acceleration for the motor. */
  static readonly PARAM_MOTOR_MAX_IMPULSE: _GDNativeEnums.HingeJoint3D.Param;
  /** Represents the size of the {@link Param} enum. */
  static readonly PARAM_MAX: _GDNativeEnums.HingeJoint3D.Param;
  // enum Flag
  /**
   * If `true`, the hinges maximum and minimum rotation, defined by {@link angular_limit/lower} and {@link angular_limit/upper} has effects.
   */
  static readonly FLAG_USE_LIMIT: _GDNativeEnums.HingeJoint3D.Flag;
  /** When activated, a motor turns the hinge. */
  static readonly FLAG_ENABLE_MOTOR: _GDNativeEnums.HingeJoint3D.Flag;
  /** Represents the size of the {@link Flag} enum. */
  static readonly FLAG_MAX: _GDNativeEnums.HingeJoint3D.Flag;
  static readonly Param: typeof _GDNativeEnums.HingeJoint3D.Param;
  static readonly Flag: typeof _GDNativeEnums.HingeJoint3D.Flag;
  static readonly [__native_enum_qualifiers]: Record<"Param" | "Flag" | "RotationEditMode" | "ProcessMode" | "ProcessThreadGroup" | "ProcessThreadMessages" | "PhysicsInterpolationMode" | "DuplicateFlags" | "InternalMode" | "AutoTranslateMode" | "ConnectFlags", true>;
}

declare interface HingeJoint3D extends _GDGetClassStaticProps<typeof HingeJoint3D> {}

declare namespace HingeJoint3D {
  export type Param = _GDNativeEnums.HingeJoint3D.Param;
  export type Flag = _GDNativeEnums.HingeJoint3D.Flag;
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

declare namespace _GDNativeEnums.HingeJoint3D {
  const enum Param {
    PARAM_BIAS = 0,
    PARAM_LIMIT_UPPER = 1,
    PARAM_LIMIT_LOWER = 2,
    PARAM_LIMIT_BIAS = 3,
    PARAM_LIMIT_SOFTNESS = 4,
    PARAM_LIMIT_RELAXATION = 5,
    PARAM_MOTOR_TARGET_VELOCITY = 6,
    PARAM_MOTOR_MAX_IMPULSE = 7,
    PARAM_MAX = 8,
  }
  const enum Flag {
    FLAG_USE_LIMIT = 0,
    FLAG_ENABLE_MOTOR = 1,
    FLAG_MAX = 2,
  }
}
