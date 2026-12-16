// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** Stores the nearest collision information of a shape query. */
declare class PhysicsGetRestInfoResult3D extends RefCounted {
  /** The colliding object's ID. */
  readonly collider_id: int;
  /** The intersecting object's {@link RID}. */
  readonly collider_rid: RID;
  /** The shape index of the colliding shape. */
  readonly collider_shape: int;
  /**
   * The colliding object's velocity {@link Vector3}. If the object is an {@link Area3D}, the result is `(0, 0, 0)`.
   */
  readonly collider_velocity: Vector3;
  /**
   * The collision normal of the query shape at the intersection point, pointing away from the intersecting object.
   */
  readonly normal: Vector3;
  /** The intersection point. */
  readonly point: Vector3;
  get_collider_id(): int;
  get_collider_rid(): RID;
  get_collider_shape(): int;
  get_collider_velocity(): Vector3;
  get_normal(): Vector3;
  get_point(): Vector3;
}

declare namespace PhysicsGetRestInfoResult3D {
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}
