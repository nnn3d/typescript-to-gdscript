// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** Stores the nearest collision information of a shape query. */
declare class PhysicsGetRestInfoResult2D extends RefCounted {
  /** The colliding object's ID. */
  readonly collider_id: int;
  /** The intersecting object's {@link RID}. */
  readonly collider_rid: RID;
  /** The shape index of the colliding shape. */
  readonly collider_shape: int;
  /**
   * The colliding object's velocity {@link Vector2}. If the object is an {@link Area2D}, the result is `(0, 0)`.
   */
  readonly collider_velocity: Vector2;
  /**
   * The collision normal of the query shape at the intersection point, pointing away from the intersecting object.
   */
  readonly normal: Vector2;
  /** The intersection point. */
  readonly point: Vector2;
  get_collider_id(): int;
  get_collider_rid(): RID;
  get_collider_shape(): int;
  get_collider_velocity(): Vector2;
  get_normal(): Vector2;
  get_point(): Vector2;
}

declare namespace PhysicsGetRestInfoResult2D {
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}
