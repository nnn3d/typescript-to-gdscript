// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** A 3D convex polyhedron shape used for physics collision. */
declare class ConvexPolygonShape3D extends Shape3D {
  /** The list of 3D points forming the convex polygon shape. */
  points: PackedVector3Array;
  set_points(value: PackedVector3Array | Array<unknown>): void;
  get_points(): PackedVector3Array;
}

declare namespace ConvexPolygonShape3D {
  export type DeepDuplicateMode = _GDNativeEnums.Resource.DeepDuplicateMode;
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}
