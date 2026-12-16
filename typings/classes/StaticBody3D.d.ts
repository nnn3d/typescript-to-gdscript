// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/**
 * A 3D physics body that can't be moved by external forces. When moved manually, it doesn't affect other bodies in its path.
 */
declare class StaticBody3D extends PhysicsBody3D {
  /**
   * The body's constant angular velocity. This does not rotate the body, but affects touching bodies, as if it were rotating.
   */
  constant_angular_velocity: Vector3;
  /**
   * The body's constant linear velocity. This does not move the body, but affects touching bodies, as if it were moving.
   */
  constant_linear_velocity: Vector3;
  /**
   * The physics material override for the body.
   * If a material is assigned to this property, it will be used instead of any other physics material, such as an inherited one.
   */
  physics_material_override: PhysicsMaterial | null;
  set_constant_angular_velocity(value: Vector3 | Vector3i): void;
  get_constant_angular_velocity(): Vector3;
  set_constant_linear_velocity(value: Vector3 | Vector3i): void;
  get_constant_linear_velocity(): Vector3;
  set_physics_material_override(value: PhysicsMaterial | null): void;
  get_physics_material_override(): PhysicsMaterial | null;
}

declare namespace StaticBody3D {
  export type DisableMode = _GDNativeEnums.CollisionObject3D.DisableMode;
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
