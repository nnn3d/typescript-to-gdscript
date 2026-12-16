// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** A node that provides a polygon shape to a {@link CollisionObject2D} parent. */
declare class CollisionPolygon2D extends Node2D {
  /** Collision build mode. */
  build_mode: _GDNativeEnums.CollisionPolygon2D.BuildMode;
  /**
   * If `true`, no collisions will be detected. This property should be changed with {@link Object.set_deferred}.
   */
  disabled: boolean;
  /**
   * If `true`, only edges that face up, relative to {@link CollisionPolygon2D}'s rotation, will collide with other objects.
   * **Note:** This property has no effect if this {@link CollisionPolygon2D} is a child of an {@link Area2D} node.
   * **Note:** The one way collision direction can be configured by setting {@link one_way_collision_direction}.
   */
  one_way_collision: boolean;
  /** The direction used for one-way collision. */
  one_way_collision_direction: Vector2;
  /**
   * The margin used for one-way collision (in pixels). Higher values will make the shape thicker, and work better for colliders that enter the polygon at a high velocity.
   */
  one_way_collision_margin: float;
  /**
   * The polygon's list of vertices. Each point will be connected to the next, and the final point will be connected to the first.
   * **Note:** The returned vertices are in the local coordinate space of the given {@link CollisionPolygon2D}.
   */
  polygon: PackedVector2Array;
  set_build_mode(value: _GDNativeEnums.CollisionPolygon2D.BuildMode): void;
  get_build_mode(): _GDNativeEnums.CollisionPolygon2D.BuildMode;
  set_disabled(value: boolean): void;
  is_disabled(): boolean;
  set_one_way_collision(value: boolean): void;
  is_one_way_collision_enabled(): boolean;
  set_one_way_collision_direction(value: Vector2 | Vector2i): void;
  get_one_way_collision_direction(): Vector2;
  set_one_way_collision_margin(value: float): void;
  get_one_way_collision_margin(): float;
  set_polygon(value: PackedVector2Array | Array<unknown>): void;
  get_polygon(): PackedVector2Array;

  // enum BuildMode
  /**
   * Collisions will include the polygon and its contained area. In this mode the node has the same effect as several {@link ConvexPolygonShape2D} nodes, one for each convex shape in the convex decomposition of the polygon (but without the overhead of multiple nodes).
   */
  static readonly BUILD_SOLIDS: _GDNativeEnums.CollisionPolygon2D.BuildMode;
  /**
   * Collisions will only include the polygon edges. In this mode the node has the same effect as a single {@link ConcavePolygonShape2D} made of segments, with the restriction that each segment (after the first one) starts where the previous one ends, and the last one ends where the first one starts (forming a closed but hollow polygon).
   */
  static readonly BUILD_SEGMENTS: _GDNativeEnums.CollisionPolygon2D.BuildMode;
  static readonly BuildMode: typeof _GDNativeEnums.CollisionPolygon2D.BuildMode;
  static readonly [__native_enum_qualifiers]: Record<"BuildMode" | "TextureFilter" | "TextureRepeat" | "ClipChildrenMode" | "OversamplingWithScale" | "ProcessMode" | "ProcessThreadGroup" | "ProcessThreadMessages" | "PhysicsInterpolationMode" | "DuplicateFlags" | "InternalMode" | "AutoTranslateMode" | "ConnectFlags", true>;
}

declare interface CollisionPolygon2D extends _GDGetClassStaticProps<typeof CollisionPolygon2D> {}

declare namespace CollisionPolygon2D {
  export type BuildMode = _GDNativeEnums.CollisionPolygon2D.BuildMode;
  export type TextureFilter = _GDNativeEnums.CanvasItem.TextureFilter;
  export type TextureRepeat = _GDNativeEnums.CanvasItem.TextureRepeat;
  export type ClipChildrenMode = _GDNativeEnums.CanvasItem.ClipChildrenMode;
  export type OversamplingWithScale = _GDNativeEnums.CanvasItem.OversamplingWithScale;
  export type ProcessMode = _GDNativeEnums.Node.ProcessMode;
  export type ProcessThreadGroup = _GDNativeEnums.Node.ProcessThreadGroup;
  export type ProcessThreadMessages = _GDNativeEnums.Node.ProcessThreadMessages;
  export type PhysicsInterpolationMode = _GDNativeEnums.Node.PhysicsInterpolationMode;
  export type DuplicateFlags = _GDNativeEnums.Node.DuplicateFlags;
  export type InternalMode = _GDNativeEnums.Node.InternalMode;
  export type AutoTranslateMode = _GDNativeEnums.Node.AutoTranslateMode;
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}

declare namespace _GDNativeEnums.CollisionPolygon2D {
  const enum BuildMode {
    BUILD_SOLIDS = 0,
    BUILD_SEGMENTS = 1,
  }
}
