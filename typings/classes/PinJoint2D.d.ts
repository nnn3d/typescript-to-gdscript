// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/**
 * A physics joint that attaches two 2D physics bodies at a single point, allowing them to freely rotate.
 */
declare class PinJoint2D extends Joint2D {
  /**
   * If `true`, the pin maximum and minimum rotation, defined by {@link angular_limit_lower} and {@link angular_limit_upper} are applied.
   */
  angular_limit_enabled: boolean;
  /** The minimum rotation. Only active if {@link angular_limit_enabled} is `true`. */
  angular_limit_lower: float;
  /** The maximum rotation. Only active if {@link angular_limit_enabled} is `true`. */
  angular_limit_upper: float;
  /** When activated, a motor turns the pin. */
  motor_enabled: boolean;
  /** Target speed for the motor. In radians per second. */
  motor_target_velocity: float;
  /** The higher this value, the more the bond to the pinned partner can flex. */
  softness: float;
  set_angular_limit_enabled(value: boolean): void;
  is_angular_limit_enabled(): boolean;
  set_angular_limit_lower(value: float): void;
  get_angular_limit_lower(): float;
  set_angular_limit_upper(value: float): void;
  get_angular_limit_upper(): float;
  set_motor_enabled(value: boolean): void;
  is_motor_enabled(): boolean;
  set_motor_target_velocity(value: float): void;
  get_motor_target_velocity(): float;
  set_softness(value: float): void;
  get_softness(): float;
}

declare namespace PinJoint2D {
  export type TextureFilter = _GDNativeEnums.CanvasItem.TextureFilter;
  export type TextureRepeat = _GDNativeEnums.CanvasItem.TextureRepeat;
  export type ClipChildrenMode = _GDNativeEnums.CanvasItem.ClipChildrenMode;
  export type OversamplingWithScale = _GDNativeEnums.CanvasItem.OversamplingWithScale;
  export type ProcessMode = _GDNativeEnums.Node.ProcessMode;
  export type ProcessThreadGroup = _GDNativeEnums.Node.ProcessThreadGroup;
  export type ProcessThreadMessages = _GDNativeEnums.Node.ProcessThreadMessages;
  export type PhysicsInterpolationMode = _GDNativeEnums.Node.PhysicsInterpolationMode;
  export type DuplicateFlags = _GDNativeEnums.Node.DuplicateFlags;
  export type InternalMode = _GDNativeEnums.Node.InternalMode;
  export type AutoTranslateMode = _GDNativeEnums.Node.AutoTranslateMode;
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}
