// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** A capsule shape collision that interacts with {@link SpringBoneSimulator3D}. */
declare class SpringBoneCollisionCapsule3D extends SpringBoneCollision3D {
  /**
   * The capsule's full height, including the hemispheres.
   * **Note:** The {@link height} of a capsule must be at least twice its {@link radius}. Otherwise, the capsule becomes a sphere. If the {@link height} is less than twice the {@link radius}, the properties adjust to a valid value.
   */
  height: float;
  /** If `true`, the collision acts to trap the joint within the collision. */
  inside: boolean;
  /**
   * The capsule's height, excluding the hemispheres. This is the height of the central cylindrical part in the middle of the capsule, and is the distance between the centers of the two hemispheres. This is a wrapper for {@link height}.
   */
  mid_height: float;
  /**
   * The capsule's radius.
   * **Note:** The {@link radius} of a capsule cannot be greater than half of its {@link height}. Otherwise, the capsule becomes a sphere. If the {@link radius} is greater than half of the {@link height}, the properties adjust to a valid value.
   */
  radius: float;
  set_height(value: float): void;
  get_height(): float;
  set_inside(value: boolean): void;
  is_inside(): boolean;
  set_mid_height(value: float): void;
  get_mid_height(): float;
  set_radius(value: float): void;
  get_radius(): float;
}

declare namespace SpringBoneCollisionCapsule3D {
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
