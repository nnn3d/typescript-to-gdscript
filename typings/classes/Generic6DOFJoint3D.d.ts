// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** A physics joint that allows for complex movement and rotation between two 3D physics bodies. */
declare class Generic6DOFJoint3D extends Joint3D {
  /**
   * The maximum torque the joint can apply around the X angular axis. Used by both the spring drive and the angular motor; supersedes {@link angular_motor_x/force_limit} when explicitly set.
   * **Note:** Only for Jolt backend. Other 3D physics backends may ignore this value.
   */
  'angular_drive_x/torque_limit': float;
  /**
   * The maximum torque the joint can apply around the Y angular axis. Used by both the spring drive and the angular motor; supersedes {@link angular_motor_y/force_limit} when explicitly set.
   * **Note:** Only for Jolt backend. Other 3D physics backends may ignore this value.
   */
  'angular_drive_y/torque_limit': float;
  /**
   * The maximum torque the joint can apply around the Z angular axis. Used by both the spring drive and the angular motor; supersedes {@link angular_motor_z/force_limit} when explicitly set.
   * **Note:** Only for Jolt backend. Other 3D physics backends may ignore this value.
   */
  'angular_drive_z/torque_limit': float;
  /**
   * The amount of rotational damping across the X axis.
   * The lower, the longer an impulse from one side takes to travel to the other side.
   */
  'angular_limit_x/damping': float;
  /** If `true`, rotation across the X axis is limited. */
  'angular_limit_x/enabled': boolean;
  /**
   * When rotating across the X axis, this error tolerance factor defines how much the correction gets slowed down. The lower, the slower.
   */
  'angular_limit_x/erp': float;
  /** The maximum amount of force that can occur, when rotating around the X axis. */
  'angular_limit_x/force_limit': float;
  /** The minimum rotation in negative direction to break loose and rotate around the X axis. */
  'angular_limit_x/lower_angle': float;
  /** The amount of rotational restitution across the X axis. The lower, the more restitution occurs. */
  'angular_limit_x/restitution': float;
  /** The speed of all rotations across the X axis. */
  'angular_limit_x/softness': float;
  /** The minimum rotation in positive direction to break loose and rotate around the X axis. */
  'angular_limit_x/upper_angle': float;
  /** The amount of rotational damping across the Y axis. The lower, the more damping occurs. */
  'angular_limit_y/damping': float;
  /** If `true`, rotation across the Y axis is limited. */
  'angular_limit_y/enabled': boolean;
  /**
   * When rotating across the Y axis, this error tolerance factor defines how much the correction gets slowed down. The lower, the slower.
   */
  'angular_limit_y/erp': float;
  /** The maximum amount of force that can occur, when rotating around the Y axis. */
  'angular_limit_y/force_limit': float;
  /** The minimum rotation in negative direction to break loose and rotate around the Y axis. */
  'angular_limit_y/lower_angle': float;
  /** The amount of rotational restitution across the Y axis. The lower, the more restitution occurs. */
  'angular_limit_y/restitution': float;
  /** The speed of all rotations across the Y axis. */
  'angular_limit_y/softness': float;
  /** The minimum rotation in positive direction to break loose and rotate around the Y axis. */
  'angular_limit_y/upper_angle': float;
  /** The amount of rotational damping across the Z axis. The lower, the more damping occurs. */
  'angular_limit_z/damping': float;
  /** If `true`, rotation across the Z axis is limited. */
  'angular_limit_z/enabled': boolean;
  /**
   * When rotating across the Z axis, this error tolerance factor defines how much the correction gets slowed down. The lower, the slower.
   */
  'angular_limit_z/erp': float;
  /** The maximum amount of force that can occur, when rotating around the Z axis. */
  'angular_limit_z/force_limit': float;
  /** The minimum rotation in negative direction to break loose and rotate around the Z axis. */
  'angular_limit_z/lower_angle': float;
  /** The amount of rotational restitution across the Z axis. The lower, the more restitution occurs. */
  'angular_limit_z/restitution': float;
  /** The speed of all rotations across the Z axis. */
  'angular_limit_z/softness': float;
  /** The minimum rotation in positive direction to break loose and rotate around the Z axis. */
  'angular_limit_z/upper_angle': float;
  /** If `true`, a rotating motor at the X axis is enabled. */
  'angular_motor_x/enabled': boolean;
  /** Maximum acceleration for the motor at the X axis. */
  'angular_motor_x/force_limit': float;
  /** Target speed for the motor at the X axis. */
  'angular_motor_x/target_velocity': float;
  /** If `true`, a rotating motor at the Y axis is enabled. */
  'angular_motor_y/enabled': boolean;
  /** Maximum acceleration for the motor at the Y axis. */
  'angular_motor_y/force_limit': float;
  /** Target speed for the motor at the Y axis. */
  'angular_motor_y/target_velocity': float;
  /** If `true`, a rotating motor at the Z axis is enabled. */
  'angular_motor_z/enabled': boolean;
  /** Maximum acceleration for the motor at the Z axis. */
  'angular_motor_z/force_limit': float;
  /** Target speed for the motor at the Z axis. */
  'angular_motor_z/target_velocity': float;
  'angular_spring_x/damping': float;
  'angular_spring_x/enabled': boolean;
  'angular_spring_x/equilibrium_point': float;
  'angular_spring_x/stiffness': float;
  'angular_spring_y/damping': float;
  'angular_spring_y/enabled': boolean;
  'angular_spring_y/equilibrium_point': float;
  'angular_spring_y/stiffness': float;
  'angular_spring_z/damping': float;
  'angular_spring_z/enabled': boolean;
  'angular_spring_z/equilibrium_point': float;
  'angular_spring_z/stiffness': float;
  /**
   * The maximum force the joint can apply along the X linear axis. Used by both the spring drive and the linear motor; supersedes {@link linear_motor_x/force_limit} when explicitly set.
   * **Note:** Only for Jolt backend. Other 3D physics backends may ignore this value.
   */
  'linear_drive_x/force_limit': float;
  /**
   * The maximum force the joint can apply along the Y linear axis. Used by both the spring drive and the linear motor; supersedes {@link linear_motor_y/force_limit} when explicitly set.
   * **Note:** Only for Jolt backend. Other 3D physics backends may ignore this value.
   */
  'linear_drive_y/force_limit': float;
  /**
   * The maximum force the joint can apply along the Z linear axis. Used by both the spring drive and the linear motor; supersedes {@link linear_motor_z/force_limit} when explicitly set.
   * **Note:** Only for Jolt backend. Other 3D physics backends may ignore this value.
   */
  'linear_drive_z/force_limit': float;
  /** The amount of damping that happens at the X motion. */
  'linear_limit_x/damping': float;
  /** If `true`, the linear motion across the X axis is limited. */
  'linear_limit_x/enabled': boolean;
  /** The minimum difference between the pivot points' X axis. */
  'linear_limit_x/lower_distance': float;
  /** The amount of restitution on the X axis movement. The lower, the more momentum gets lost. */
  'linear_limit_x/restitution': float;
  /** A factor applied to the movement across the X axis. The lower, the slower the movement. */
  'linear_limit_x/softness': float;
  /** The maximum difference between the pivot points' X axis. */
  'linear_limit_x/upper_distance': float;
  /** The amount of damping that happens at the Y motion. */
  'linear_limit_y/damping': float;
  /** If `true`, the linear motion across the Y axis is limited. */
  'linear_limit_y/enabled': boolean;
  /** The minimum difference between the pivot points' Y axis. */
  'linear_limit_y/lower_distance': float;
  /** The amount of restitution on the Y axis movement. The lower, the more momentum gets lost. */
  'linear_limit_y/restitution': float;
  /** A factor applied to the movement across the Y axis. The lower, the slower the movement. */
  'linear_limit_y/softness': float;
  /** The maximum difference between the pivot points' Y axis. */
  'linear_limit_y/upper_distance': float;
  /** The amount of damping that happens at the Z motion. */
  'linear_limit_z/damping': float;
  /** If `true`, the linear motion across the Z axis is limited. */
  'linear_limit_z/enabled': boolean;
  /** The minimum difference between the pivot points' Z axis. */
  'linear_limit_z/lower_distance': float;
  /** The amount of restitution on the Z axis movement. The lower, the more momentum gets lost. */
  'linear_limit_z/restitution': float;
  /** A factor applied to the movement across the Z axis. The lower, the slower the movement. */
  'linear_limit_z/softness': float;
  /** The maximum difference between the pivot points' Z axis. */
  'linear_limit_z/upper_distance': float;
  /**
   * If `true`, then there is a linear motor on the X axis. It will attempt to reach the target velocity while staying within the force limits.
   */
  'linear_motor_x/enabled': boolean;
  /**
   * The maximum force the linear motor can apply on the X axis while trying to reach the target velocity.
   */
  'linear_motor_x/force_limit': float;
  /** The speed that the linear motor will attempt to reach on the X axis. */
  'linear_motor_x/target_velocity': float;
  /**
   * If `true`, then there is a linear motor on the Y axis. It will attempt to reach the target velocity while staying within the force limits.
   */
  'linear_motor_y/enabled': boolean;
  /**
   * The maximum force the linear motor can apply on the Y axis while trying to reach the target velocity.
   */
  'linear_motor_y/force_limit': float;
  /** The speed that the linear motor will attempt to reach on the Y axis. */
  'linear_motor_y/target_velocity': float;
  /**
   * If `true`, then there is a linear motor on the Z axis. It will attempt to reach the target velocity while staying within the force limits.
   */
  'linear_motor_z/enabled': boolean;
  /**
   * The maximum force the linear motor can apply on the Z axis while trying to reach the target velocity.
   */
  'linear_motor_z/force_limit': float;
  /** The speed that the linear motor will attempt to reach on the Z axis. */
  'linear_motor_z/target_velocity': float;
  'linear_spring_x/damping': float;
  'linear_spring_x/enabled': boolean;
  'linear_spring_x/equilibrium_point': float;
  'linear_spring_x/stiffness': float;
  'linear_spring_y/damping': float;
  'linear_spring_y/enabled': boolean;
  'linear_spring_y/equilibrium_point': float;
  'linear_spring_y/stiffness': float;
  'linear_spring_z/damping': float;
  'linear_spring_z/enabled': boolean;
  'linear_spring_z/equilibrium_point': float;
  'linear_spring_z/stiffness': float;

  /**
   * Clears the quaternion angular target. After clearing, the joint is driven by {@link PARAM_ANGULAR_SPRING_EQUILIBRIUM_POINT} on each axis as configured.
   */
  clear_angular_target_rotation(): void;
  /**
   * Returns the joint's current angular target as a body-space quaternion. If no explicit target was set via {@link set_angular_target_rotation}, the value is derived from {@link PARAM_ANGULAR_SPRING_EQUILIBRIUM_POINT} on backends that support it; other backends return the identity quaternion.
   */
  get_angular_target_rotation(): Quaternion;
  get_flag_x(flag: _GDNativeEnums.Generic6DOFJoint3D.Flag): boolean;
  get_flag_y(flag: _GDNativeEnums.Generic6DOFJoint3D.Flag): boolean;
  get_flag_z(flag: _GDNativeEnums.Generic6DOFJoint3D.Flag): boolean;
  get_param_x(param: _GDNativeEnums.Generic6DOFJoint3D.Param): float;
  get_param_y(param: _GDNativeEnums.Generic6DOFJoint3D.Param): float;
  get_param_z(param: _GDNativeEnums.Generic6DOFJoint3D.Param): float;
  /**
   * Returns `true` if a quaternion angular target was explicitly set via {@link set_angular_target_rotation} and has not been cleared. Returns `false` when the joint is driven by {@link PARAM_ANGULAR_SPRING_EQUILIBRIUM_POINT} only.
   */
  has_target_rotation(): boolean;
  /**
   * Sets the target angular orientation as a body-space quaternion describing the desired orientation of body B relative to body A. Replaces any previously set target and supersedes {@link PARAM_ANGULAR_SPRING_EQUILIBRIUM_POINT} until {@link clear_angular_target_rotation} is called.
   * **Note:** Only for Jolt backend. Other 3D physics backends may ignore this value.
   */
  set_angular_target_rotation(target_rotation: Quaternion | Basis): void;
  set_flag_x(flag: _GDNativeEnums.Generic6DOFJoint3D.Flag, value: boolean): void;
  set_flag_y(flag: _GDNativeEnums.Generic6DOFJoint3D.Flag, value: boolean): void;
  set_flag_z(flag: _GDNativeEnums.Generic6DOFJoint3D.Flag, value: boolean): void;
  set_param_x(param: _GDNativeEnums.Generic6DOFJoint3D.Param, value: float): void;
  set_param_y(param: _GDNativeEnums.Generic6DOFJoint3D.Param, value: float): void;
  set_param_z(param: _GDNativeEnums.Generic6DOFJoint3D.Param, value: float): void;

  // enum Param
  /** The minimum difference between the pivot points' axes. */
  static readonly PARAM_LINEAR_LOWER_LIMIT: _GDNativeEnums.Generic6DOFJoint3D.Param;
  /** The maximum difference between the pivot points' axes. */
  static readonly PARAM_LINEAR_UPPER_LIMIT: _GDNativeEnums.Generic6DOFJoint3D.Param;
  /** A factor applied to the movement across the axes. The lower, the slower the movement. */
  static readonly PARAM_LINEAR_LIMIT_SOFTNESS: _GDNativeEnums.Generic6DOFJoint3D.Param;
  /** The amount of restitution on the axes' movement. The lower, the more momentum gets lost. */
  static readonly PARAM_LINEAR_RESTITUTION: _GDNativeEnums.Generic6DOFJoint3D.Param;
  /** The amount of damping that happens at the linear motion across the axes. */
  static readonly PARAM_LINEAR_DAMPING: _GDNativeEnums.Generic6DOFJoint3D.Param;
  /** The velocity the linear motor will try to reach. */
  static readonly PARAM_LINEAR_MOTOR_TARGET_VELOCITY: _GDNativeEnums.Generic6DOFJoint3D.Param;
  /** The maximum force the linear motor will apply while trying to reach the velocity target. */
  static readonly PARAM_LINEAR_MOTOR_FORCE_LIMIT: _GDNativeEnums.Generic6DOFJoint3D.Param;
  static readonly PARAM_LINEAR_SPRING_STIFFNESS: _GDNativeEnums.Generic6DOFJoint3D.Param;
  static readonly PARAM_LINEAR_SPRING_DAMPING: _GDNativeEnums.Generic6DOFJoint3D.Param;
  static readonly PARAM_LINEAR_SPRING_EQUILIBRIUM_POINT: _GDNativeEnums.Generic6DOFJoint3D.Param;
  /** The minimum rotation in negative direction to break loose and rotate around the axes. */
  static readonly PARAM_ANGULAR_LOWER_LIMIT: _GDNativeEnums.Generic6DOFJoint3D.Param;
  /** The minimum rotation in positive direction to break loose and rotate around the axes. */
  static readonly PARAM_ANGULAR_UPPER_LIMIT: _GDNativeEnums.Generic6DOFJoint3D.Param;
  /** The speed of all rotations across the axes. */
  static readonly PARAM_ANGULAR_LIMIT_SOFTNESS: _GDNativeEnums.Generic6DOFJoint3D.Param;
  /** The amount of rotational damping across the axes. The lower, the more damping occurs. */
  static readonly PARAM_ANGULAR_DAMPING: _GDNativeEnums.Generic6DOFJoint3D.Param;
  /** The amount of rotational restitution across the axes. The lower, the more restitution occurs. */
  static readonly PARAM_ANGULAR_RESTITUTION: _GDNativeEnums.Generic6DOFJoint3D.Param;
  /** The maximum amount of force that can occur, when rotating around the axes. */
  static readonly PARAM_ANGULAR_FORCE_LIMIT: _GDNativeEnums.Generic6DOFJoint3D.Param;
  /**
   * When rotating across the axes, this error tolerance factor defines how much the correction gets slowed down. The lower, the slower.
   */
  static readonly PARAM_ANGULAR_ERP: _GDNativeEnums.Generic6DOFJoint3D.Param;
  /** Target speed for the motor at the axes. */
  static readonly PARAM_ANGULAR_MOTOR_TARGET_VELOCITY: _GDNativeEnums.Generic6DOFJoint3D.Param;
  /** Maximum acceleration for the motor at the axes. */
  static readonly PARAM_ANGULAR_MOTOR_FORCE_LIMIT: _GDNativeEnums.Generic6DOFJoint3D.Param;
  static readonly PARAM_ANGULAR_SPRING_STIFFNESS: _GDNativeEnums.Generic6DOFJoint3D.Param;
  static readonly PARAM_ANGULAR_SPRING_DAMPING: _GDNativeEnums.Generic6DOFJoint3D.Param;
  static readonly PARAM_ANGULAR_SPRING_EQUILIBRIUM_POINT: _GDNativeEnums.Generic6DOFJoint3D.Param;
  /**
   * The maximum force the joint can apply along this linear axis.
   * Used by both the spring drive and the linear motor; supersedes {@link PARAM_LINEAR_MOTOR_FORCE_LIMIT} when set.
   * **Note:** Only for Jolt backend. Other 3D physics backends may ignore this value.
   */
  static readonly PARAM_LINEAR_DRIVE_FORCE_LIMIT: _GDNativeEnums.Generic6DOFJoint3D.Param;
  /**
   * The maximum torque the joint can apply around this angular axis.
   * Used by both the spring drive and the angular motor; supersedes {@link PARAM_ANGULAR_MOTOR_FORCE_LIMIT} when set.
   * **Note:** Only for Jolt backend. Other 3D physics backends may ignore this value.
   */
  static readonly PARAM_ANGULAR_DRIVE_TORQUE_LIMIT: _GDNativeEnums.Generic6DOFJoint3D.Param;
  /** Represents the size of the {@link Param} enum. */
  static readonly PARAM_MAX: _GDNativeEnums.Generic6DOFJoint3D.Param;
  // enum Flag
  /** If enabled, linear motion is possible within the given limits. */
  static readonly FLAG_ENABLE_LINEAR_LIMIT: _GDNativeEnums.Generic6DOFJoint3D.Flag;
  /** If enabled, rotational motion is possible within the given limits. */
  static readonly FLAG_ENABLE_ANGULAR_LIMIT: _GDNativeEnums.Generic6DOFJoint3D.Flag;
  static readonly FLAG_ENABLE_LINEAR_SPRING: _GDNativeEnums.Generic6DOFJoint3D.Flag;
  static readonly FLAG_ENABLE_ANGULAR_SPRING: _GDNativeEnums.Generic6DOFJoint3D.Flag;
  /** If enabled, there is a rotational or angular motor across these axes. */
  static readonly FLAG_ENABLE_ANGULAR_MOTOR: _GDNativeEnums.Generic6DOFJoint3D.Flag;
  /** If enabled, there is a rotational or angular motor across these axes. */
  static readonly FLAG_ENABLE_MOTOR: _GDNativeEnums.Generic6DOFJoint3D.Flag;
  /** If enabled, there is a linear motor across these axes. */
  static readonly FLAG_ENABLE_LINEAR_MOTOR: _GDNativeEnums.Generic6DOFJoint3D.Flag;
  /** Represents the size of the {@link Flag} enum. */
  static readonly FLAG_MAX: _GDNativeEnums.Generic6DOFJoint3D.Flag;
  static readonly Param: typeof _GDNativeEnums.Generic6DOFJoint3D.Param;
  static readonly Flag: typeof _GDNativeEnums.Generic6DOFJoint3D.Flag;
  static readonly [__native_enum_qualifiers]: Record<"Param" | "Flag" | "RotationEditMode" | "ProcessMode" | "ProcessThreadGroup" | "ProcessThreadMessages" | "PhysicsInterpolationMode" | "DuplicateFlags" | "InternalMode" | "AutoTranslateMode" | "ConnectFlags", true>;
}

declare interface Generic6DOFJoint3D extends _GDGetClassStaticProps<typeof Generic6DOFJoint3D> {}

declare namespace Generic6DOFJoint3D {
  export type Param = _GDNativeEnums.Generic6DOFJoint3D.Param;
  export type Flag = _GDNativeEnums.Generic6DOFJoint3D.Flag;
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

declare namespace _GDNativeEnums.Generic6DOFJoint3D {
  const enum Param {
    PARAM_LINEAR_LOWER_LIMIT = 0,
    PARAM_LINEAR_UPPER_LIMIT = 1,
    PARAM_LINEAR_LIMIT_SOFTNESS = 2,
    PARAM_LINEAR_RESTITUTION = 3,
    PARAM_LINEAR_DAMPING = 4,
    PARAM_LINEAR_MOTOR_TARGET_VELOCITY = 5,
    PARAM_LINEAR_MOTOR_FORCE_LIMIT = 6,
    PARAM_LINEAR_SPRING_STIFFNESS = 7,
    PARAM_LINEAR_SPRING_DAMPING = 8,
    PARAM_LINEAR_SPRING_EQUILIBRIUM_POINT = 9,
    PARAM_ANGULAR_LOWER_LIMIT = 10,
    PARAM_ANGULAR_UPPER_LIMIT = 11,
    PARAM_ANGULAR_LIMIT_SOFTNESS = 12,
    PARAM_ANGULAR_DAMPING = 13,
    PARAM_ANGULAR_RESTITUTION = 14,
    PARAM_ANGULAR_FORCE_LIMIT = 15,
    PARAM_ANGULAR_ERP = 16,
    PARAM_ANGULAR_MOTOR_TARGET_VELOCITY = 17,
    PARAM_ANGULAR_MOTOR_FORCE_LIMIT = 18,
    PARAM_ANGULAR_SPRING_STIFFNESS = 19,
    PARAM_ANGULAR_SPRING_DAMPING = 20,
    PARAM_ANGULAR_SPRING_EQUILIBRIUM_POINT = 21,
    PARAM_LINEAR_DRIVE_FORCE_LIMIT = 22,
    PARAM_ANGULAR_DRIVE_TORQUE_LIMIT = 23,
    PARAM_MAX = 24,
  }
  const enum Flag {
    FLAG_ENABLE_LINEAR_LIMIT = 0,
    FLAG_ENABLE_ANGULAR_LIMIT = 1,
    FLAG_ENABLE_LINEAR_SPRING = 3,
    FLAG_ENABLE_ANGULAR_SPRING = 2,
    FLAG_ENABLE_ANGULAR_MOTOR = 4,
    FLAG_ENABLE_MOTOR = 4,
    FLAG_ENABLE_LINEAR_MOTOR = 5,
    FLAG_MAX = 6,
  }
}
