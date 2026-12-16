// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** Stores the result of a ray intersection query. */
declare class PhysicsIntersectRayResult2D extends RefCounted {
  /** The colliding object. */
  readonly collider: GodotObject | null;
  /** The colliding object's ID. */
  readonly collider_id: int;
  /** The intersecting object's {@link RID}. */
  readonly collider_rid: RID;
  /** The shape index of the colliding shape. */
  readonly collider_shape: int;
  /**
   * The object's surface normal at the intersection point, or `Vector2(0, 0)` if the ray starts inside the shape and {@link PhysicsRayQueryParameters2D.hit_from_inside} is `true`.
   */
  readonly normal: Vector2;
  /** The intersection point. */
  readonly position: Vector2;
  get_collider(): GodotObject | null;
  get_collider_id(): int;
  get_collider_rid(): RID;
  get_collider_shape(): int;
  get_normal(): Vector2;
  get_position(): Vector2;
}

declare namespace PhysicsIntersectRayResult2D {
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}
