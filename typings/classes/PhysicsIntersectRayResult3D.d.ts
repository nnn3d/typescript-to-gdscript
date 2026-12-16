// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** Stores the result of a ray intersection query. */
declare class PhysicsIntersectRayResult3D extends RefCounted {
  /** The colliding object. */
  readonly collider: GodotObject | null;
  /**
   * The face index at the intersection point.
   * **Note:** Returns a valid number only if the intersected shape is a {@link ConcavePolygonShape3D}. Otherwise, `-1` is returned.
   */
  readonly collider_face_index: int;
  /** The colliding object's ID. */
  readonly collider_id: int;
  /** The intersecting object's {@link RID}. */
  readonly collider_rid: RID;
  /** The shape index of the colliding shape. */
  readonly collider_shape: int;
  /**
   * The object's surface normal at the intersection point, or `Vector3(0, 0, 0)` if the ray starts inside the shape and {@link PhysicsRayQueryParameters3D.hit_from_inside} is `true`.
   */
  readonly normal: Vector3;
  /** The intersection point. */
  readonly position: Vector3;
  get_collider(): GodotObject | null;
  get_collider_face_index(): int;
  get_collider_id(): int;
  get_collider_rid(): RID;
  get_collider_shape(): int;
  get_normal(): Vector3;
  get_position(): Vector3;
}

declare namespace PhysicsIntersectRayResult3D {
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}
