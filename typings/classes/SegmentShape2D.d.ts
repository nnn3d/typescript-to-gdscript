// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** A 2D line segment shape used for physics collision. */
declare class SegmentShape2D extends Shape2D {
  /** The segment's first point position. */
  a: Vector2;
  /** The segment's second point position. */
  b: Vector2;
  set_a(value: Vector2 | Vector2i): void;
  get_a(): Vector2;
  set_b(value: Vector2 | Vector2i): void;
  get_b(): Vector2;
}

declare namespace SegmentShape2D {
  export type DeepDuplicateMode = _GDNativeEnums.Resource.DeepDuplicateMode;
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}
