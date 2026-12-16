// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/**
 * A physics joint that connects two 3D physics bodies in a way that simulates a ball-and-socket joint.
 */
declare class ConeTwistJoint3D extends Joint3D {
  /**
   * The speed with which the swing or twist will take place.
   * The higher, the faster.
   */
  bias: float;
  /** Defines, how fast the swing- and twist-speed-difference on both sides gets synced. */
  relaxation: float;
  /**
   * The ease with which the joint starts to twist. If it's too low, it takes more force to start twisting the joint.
   */
  softness: float;
  /**
   * Swing is rotation from side to side, around the axis perpendicular to the twist axis.
   * The swing span defines, how much rotation will not get corrected along the swing axis.
   * Could be defined as looseness in the {@link ConeTwistJoint3D}.
   * If below 0.05, this behavior is locked.
   */
  swing_span: float;
  /**
   * Twist is the rotation around the twist axis, this value defined how far the joint can twist.
   * Twist is locked if below 0.05.
   */
  twist_span: float;

  /** Returns the value of the specified parameter. */
  get_param(param: _GDNativeEnums.ConeTwistJoint3D.Param): float;
  /** Sets the value of the specified parameter. */
  set_param(param: _GDNativeEnums.ConeTwistJoint3D.Param, value: float): void;

  // enum Param
  /**
   * Swing is rotation from side to side, around the axis perpendicular to the twist axis.
   * The swing span defines, how much rotation will not get corrected along the swing axis.
   * Could be defined as looseness in the {@link ConeTwistJoint3D}.
   * If below 0.05, this behavior is locked.
   */
  static readonly PARAM_SWING_SPAN: _GDNativeEnums.ConeTwistJoint3D.Param;
  /**
   * Twist is the rotation around the twist axis, this value defined how far the joint can twist.
   * Twist is locked if below 0.05.
   */
  static readonly PARAM_TWIST_SPAN: _GDNativeEnums.ConeTwistJoint3D.Param;
  /**
   * The speed with which the swing or twist will take place.
   * The higher, the faster.
   */
  static readonly PARAM_BIAS: _GDNativeEnums.ConeTwistJoint3D.Param;
  /**
   * The ease with which the joint starts to twist. If it's too low, it takes more force to start twisting the joint.
   */
  static readonly PARAM_SOFTNESS: _GDNativeEnums.ConeTwistJoint3D.Param;
  /** Defines, how fast the swing- and twist-speed-difference on both sides gets synced. */
  static readonly PARAM_RELAXATION: _GDNativeEnums.ConeTwistJoint3D.Param;
  /** Represents the size of the {@link Param} enum. */
  static readonly PARAM_MAX: _GDNativeEnums.ConeTwistJoint3D.Param;
  static readonly Param: typeof _GDNativeEnums.ConeTwistJoint3D.Param;
  static readonly [__native_enum_qualifiers]: Record<"Param" | "RotationEditMode" | "ProcessMode" | "ProcessThreadGroup" | "ProcessThreadMessages" | "PhysicsInterpolationMode" | "DuplicateFlags" | "InternalMode" | "AutoTranslateMode" | "ConnectFlags", true>;
}

declare interface ConeTwistJoint3D extends _GDGetClassStaticProps<typeof ConeTwistJoint3D> {}

declare namespace ConeTwistJoint3D {
  export type Param = _GDNativeEnums.ConeTwistJoint3D.Param;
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

declare namespace _GDNativeEnums.ConeTwistJoint3D {
  const enum Param {
    PARAM_SWING_SPAN = 0,
    PARAM_TWIST_SPAN = 1,
    PARAM_BIAS = 2,
    PARAM_SOFTNESS = 3,
    PARAM_RELAXATION = 4,
    PARAM_MAX = 5,
  }
}
