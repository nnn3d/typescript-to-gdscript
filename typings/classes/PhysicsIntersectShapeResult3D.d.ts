// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** Stores the results of a shape intersection query. */
declare class PhysicsIntersectShapeResult3D extends RefCounted {
  /** The maximum number of intersections this result object can store. */
  max_intersections: int;
  set_max_intersections(value: int): void;
  get_max_intersections(): int;

  /** The colliding object. */
  get_collider(intersection_index: int): GodotObject | null;
  /** The colliding object's ID. */
  get_collider_id(intersection_index: int): int;
  /** The intersecting object's {@link RID}. */
  get_collider_rid(intersection_index: int): RID;
  /** The shape index of the colliding shape. */
  get_collider_shape(intersection_index: int): int;
  /** Returns the number of shapes that intersect with the query shape. */
  get_intersection_count(): int;
}

declare namespace PhysicsIntersectShapeResult3D {
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}
