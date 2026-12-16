// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/**
 * A physics joint that attaches two 3D physics bodies at a single point, allowing them to freely rotate.
 */
declare class PinJoint3D extends Joint3D {
  /**
   * The force with which the pinned objects stay in positional relation to each other. The higher, the stronger.
   */
  'params/bias': float;
  /**
   * The force with which the pinned objects stay in velocity relation to each other. The higher, the stronger.
   */
  'params/damping': float;
  /** If above 0, this value is the maximum value for an impulse that this Joint3D produces. */
  'params/impulse_clamp': float;

  /** Returns the value of the specified parameter. */
  get_param(param: _GDNativeEnums.PinJoint3D.Param): float;
  /** Sets the value of the specified parameter. */
  set_param(param: _GDNativeEnums.PinJoint3D.Param, value: float): void;

  // enum Param
  /**
   * The force with which the pinned objects stay in positional relation to each other. The higher, the stronger.
   */
  static readonly PARAM_BIAS: _GDNativeEnums.PinJoint3D.Param;
  /**
   * The force with which the pinned objects stay in velocity relation to each other. The higher, the stronger.
   */
  static readonly PARAM_DAMPING: _GDNativeEnums.PinJoint3D.Param;
  /** If above 0, this value is the maximum value for an impulse that this Joint3D produces. */
  static readonly PARAM_IMPULSE_CLAMP: _GDNativeEnums.PinJoint3D.Param;
  static readonly Param: typeof _GDNativeEnums.PinJoint3D.Param;
  static readonly [__native_enum_qualifiers]: Record<"Param" | "RotationEditMode" | "ProcessMode" | "ProcessThreadGroup" | "ProcessThreadMessages" | "PhysicsInterpolationMode" | "DuplicateFlags" | "InternalMode" | "AutoTranslateMode" | "ConnectFlags", true>;
}

declare interface PinJoint3D extends _GDGetClassStaticProps<typeof PinJoint3D> {}

declare namespace PinJoint3D {
  export type Param = _GDNativeEnums.PinJoint3D.Param;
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

declare namespace _GDNativeEnums.PinJoint3D {
  const enum Param {
    PARAM_BIAS = 0,
    PARAM_DAMPING = 1,
    PARAM_IMPULSE_CLAMP = 2,
  }
}
