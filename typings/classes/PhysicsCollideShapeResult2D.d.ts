// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** Stores the collision points of a shape collision query. */
declare class PhysicsCollideShapeResult2D extends RefCounted {
  /** The maximum number of collisions this object can store. */
  max_collisions: int;
  set_max_collisions(value: int): void;
  get_max_collisions(): int;

  /** Returns the number of point pairs detected by the query. */
  get_collision_count(): int;
  /** Returns the collision point on the colliding shape for the collision at the given index. */
  get_point_on_colliding_shape(collision_index: int): Vector2;
  /** Returns the collision point on the query shape for the collision at the given index. */
  get_point_on_queried_shape(collision_index: int): Vector2;
}

declare namespace PhysicsCollideShapeResult2D {
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}
