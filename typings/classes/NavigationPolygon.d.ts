// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** A 2D navigation mesh that describes a traversable surface for pathfinding. */
declare class NavigationPolygon extends Resource {
  /**
   * The distance to erode/shrink the walkable surface when baking the navigation mesh.
   * **Note:** The radius must be equal or higher than `0.0`. If the radius is `0.0`, it won't be possible to fix invalid outline overlaps and other precision errors during the baking process. As a result, some obstacles may be excluded incorrectly from the final navigation mesh, or may delete the navigation mesh's polygons.
   */
  agent_radius: float;
  /**
   * If the baking {@link Rect2} has an area the navigation mesh baking will be restricted to its enclosing area.
   */
  baking_rect: Rect2;
  /** The position offset applied to the {@link baking_rect} {@link Rect2}. */
  baking_rect_offset: Vector2;
  /**
   * The size of the non-navigable border around the bake bounding area defined by the {@link baking_rect} {@link Rect2}.
   * In conjunction with the {@link baking_rect} the border size can be used to bake tile aligned navigation meshes without the tile edges being shrunk by {@link agent_radius}.
   */
  border_size: float;
  /**
   * The cell size used to rasterize the navigation mesh vertices. Must match with the cell size on the navigation map.
   */
  cell_size: float;
  /**
   * The physics layers to scan for static colliders.
   * Only used when {@link parsed_geometry_type} is {@link PARSED_GEOMETRY_STATIC_COLLIDERS} or {@link PARSED_GEOMETRY_BOTH}.
   */
  parsed_collision_mask: int;
  /** Determines which type of nodes will be parsed as geometry. */
  parsed_geometry_type: _GDNativeEnums.NavigationPolygon.ParsedGeometryType;
  /** Partitioning algorithm for creating the navigation mesh polys. */
  sample_partition_type: _GDNativeEnums.NavigationPolygon.SamplePartitionType;
  /**
   * The group name of nodes that should be parsed for baking source geometry.
   * Only used when {@link source_geometry_mode} is {@link SOURCE_GEOMETRY_GROUPS_WITH_CHILDREN} or {@link SOURCE_GEOMETRY_GROUPS_EXPLICIT}.
   */
  source_geometry_group_name: string;
  /** The source of the geometry used when baking. */
  source_geometry_mode: _GDNativeEnums.NavigationPolygon.SourceGeometryMode;
  set_agent_radius(value: float): void;
  get_agent_radius(): float;
  set_baking_rect(value: Rect2 | Rect2i): void;
  get_baking_rect(): Rect2;
  set_baking_rect_offset(value: Vector2 | Vector2i): void;
  get_baking_rect_offset(): Vector2;
  set_border_size(value: float): void;
  get_border_size(): float;
  set_cell_size(value: float): void;
  get_cell_size(): float;
  set_parsed_collision_mask(value: int): void;
  get_parsed_collision_mask(): int;
  set_parsed_geometry_type(value: _GDNativeEnums.NavigationPolygon.ParsedGeometryType): void;
  get_parsed_geometry_type(): _GDNativeEnums.NavigationPolygon.ParsedGeometryType;
  set_sample_partition_type(value: _GDNativeEnums.NavigationPolygon.SamplePartitionType): void;
  get_sample_partition_type(): _GDNativeEnums.NavigationPolygon.SamplePartitionType;
  set_source_geometry_group_name(value: string): void;
  get_source_geometry_group_name(): string;
  set_source_geometry_mode(value: _GDNativeEnums.NavigationPolygon.SourceGeometryMode): void;
  get_source_geometry_mode(): _GDNativeEnums.NavigationPolygon.SourceGeometryMode;

  /**
   * Appends a {@link PackedVector2Array} that contains the vertices of an outline to the internal array that contains all the outlines.
   */
  add_outline(outline: PackedVector2Array | Array<unknown>): void;
  /**
   * Adds a {@link PackedVector2Array} that contains the vertices of an outline to the internal array that contains all the outlines at a fixed position.
   */
  add_outline_at_index(outline: PackedVector2Array | Array<unknown>, index: int): void;
  /** Adds a polygon using the indices of the vertices you get when calling {@link get_vertices}. */
  add_polygon(polygon: PackedInt32Array | Array<unknown>): void;
  /** Clears the internal arrays for vertices and polygon indices. */
  clear(): void;
  /**
   * Clears the array of the outlines, but it doesn't clear the vertices and the polygons that were created by them.
   */
  clear_outlines(): void;
  /** Clears the array of polygons, but it doesn't clear the array of outlines and vertices. */
  clear_polygons(): void;
  /**
   * Returns the {@link NavigationMesh} resulting from this navigation polygon. This navigation mesh can be used to update the navigation mesh of a region with the {@link NavigationServer3D.region_set_navigation_mesh} API directly.
   */
  get_navigation_mesh(): NavigationMesh | null;
  /**
   * Returns a {@link PackedVector2Array} containing the vertices of an outline that was created in the editor or by script.
   */
  get_outline(idx: int): PackedVector2Array;
  /** Returns the number of outlines that were created in the editor or by script. */
  get_outline_count(): int;
  /**
   * Returns whether or not the specified layer of the {@link parsed_collision_mask} is enabled, given a `layer_number` between 1 and 32.
   */
  get_parsed_collision_mask_value(layer_number: int): boolean;
  /** Returns a {@link PackedInt32Array} containing the indices of the vertices of a created polygon. */
  get_polygon(idx: int): PackedInt32Array;
  /** Returns the count of all polygons. */
  get_polygon_count(): int;
  /** Returns a {@link PackedVector2Array} containing all the vertices being used to create the polygons. */
  get_vertices(): PackedVector2Array;
  /** Creates polygons from the outlines added in the editor or by script. */
  make_polygons_from_outlines(): void;
  /**
   * Removes an outline created in the editor or by script. You have to call {@link make_polygons_from_outlines} for the polygons to update.
   */
  remove_outline(idx: int): void;
  /**
   * Changes an outline created in the editor or by script. You have to call {@link make_polygons_from_outlines} for the polygons to update.
   */
  set_outline(idx: int, outline: PackedVector2Array | Array<unknown>): void;
  /**
   * Based on `value`, enables or disables the specified layer in the {@link parsed_collision_mask}, given a `layer_number` between 1 and 32.
   */
  set_parsed_collision_mask_value(layer_number: int, value: boolean): void;
  /** Sets the vertices that can be then indexed to create polygons with the {@link add_polygon} method. */
  set_vertices(vertices: PackedVector2Array | Array<unknown>): void;

  // enum SamplePartitionType
  /** Convex partitioning that results in a navigation mesh with convex polygons. */
  static readonly SAMPLE_PARTITION_CONVEX_PARTITION: _GDNativeEnums.NavigationPolygon.SamplePartitionType;
  /** Triangulation partitioning that results in a navigation mesh with triangle polygons. */
  static readonly SAMPLE_PARTITION_TRIANGULATE: _GDNativeEnums.NavigationPolygon.SamplePartitionType;
  /** Represents the size of the {@link SamplePartitionType} enum. */
  static readonly SAMPLE_PARTITION_MAX: _GDNativeEnums.NavigationPolygon.SamplePartitionType;
  // enum ParsedGeometryType
  /**
   * Parses mesh instances as obstruction geometry. This includes {@link Polygon2D}, {@link MeshInstance2D}, {@link MultiMeshInstance2D}, and {@link TileMap} nodes.
   * Meshes are only parsed when they use a 2D vertices surface format.
   */
  static readonly PARSED_GEOMETRY_MESH_INSTANCES: _GDNativeEnums.NavigationPolygon.ParsedGeometryType;
  /**
   * Parses {@link StaticBody2D} and {@link TileMap} colliders as obstruction geometry. The collider should be in any of the layers specified by {@link parsed_collision_mask}.
   */
  static readonly PARSED_GEOMETRY_STATIC_COLLIDERS: _GDNativeEnums.NavigationPolygon.ParsedGeometryType;
  /** Both {@link PARSED_GEOMETRY_MESH_INSTANCES} and {@link PARSED_GEOMETRY_STATIC_COLLIDERS}. */
  static readonly PARSED_GEOMETRY_BOTH: _GDNativeEnums.NavigationPolygon.ParsedGeometryType;
  /** Represents the size of the {@link ParsedGeometryType} enum. */
  static readonly PARSED_GEOMETRY_MAX: _GDNativeEnums.NavigationPolygon.ParsedGeometryType;
  // enum SourceGeometryMode
  /** Scans the child nodes of the root node recursively for geometry. */
  static readonly SOURCE_GEOMETRY_ROOT_NODE_CHILDREN: _GDNativeEnums.NavigationPolygon.SourceGeometryMode;
  /**
   * Scans nodes in a group and their child nodes recursively for geometry. The group is specified by {@link source_geometry_group_name}.
   */
  static readonly SOURCE_GEOMETRY_GROUPS_WITH_CHILDREN: _GDNativeEnums.NavigationPolygon.SourceGeometryMode;
  /** Uses nodes in a group for geometry. The group is specified by {@link source_geometry_group_name}. */
  static readonly SOURCE_GEOMETRY_GROUPS_EXPLICIT: _GDNativeEnums.NavigationPolygon.SourceGeometryMode;
  /** Represents the size of the {@link SourceGeometryMode} enum. */
  static readonly SOURCE_GEOMETRY_MAX: _GDNativeEnums.NavigationPolygon.SourceGeometryMode;
  static readonly SamplePartitionType: typeof _GDNativeEnums.NavigationPolygon.SamplePartitionType;
  static readonly ParsedGeometryType: typeof _GDNativeEnums.NavigationPolygon.ParsedGeometryType;
  static readonly SourceGeometryMode: typeof _GDNativeEnums.NavigationPolygon.SourceGeometryMode;
  static readonly [__native_enum_qualifiers]: Record<"SamplePartitionType" | "ParsedGeometryType" | "SourceGeometryMode" | "DeepDuplicateMode" | "ConnectFlags", true>;
}

declare interface NavigationPolygon extends _GDGetClassStaticProps<typeof NavigationPolygon> {}

declare namespace NavigationPolygon {
  export type SamplePartitionType = _GDNativeEnums.NavigationPolygon.SamplePartitionType;
  export type ParsedGeometryType = _GDNativeEnums.NavigationPolygon.ParsedGeometryType;
  export type SourceGeometryMode = _GDNativeEnums.NavigationPolygon.SourceGeometryMode;
  export type DeepDuplicateMode = _GDNativeEnums.Resource.DeepDuplicateMode;
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}

declare namespace _GDNativeEnums.NavigationPolygon {
  const enum SamplePartitionType {
    SAMPLE_PARTITION_CONVEX_PARTITION = 0,
    SAMPLE_PARTITION_TRIANGULATE = 1,
    SAMPLE_PARTITION_MAX = 2,
  }
  const enum ParsedGeometryType {
    PARSED_GEOMETRY_MESH_INSTANCES = 0,
    PARSED_GEOMETRY_STATIC_COLLIDERS = 1,
    PARSED_GEOMETRY_BOTH = 2,
    PARSED_GEOMETRY_MAX = 3,
  }
  const enum SourceGeometryMode {
    SOURCE_GEOMETRY_ROOT_NODE_CHILDREN = 0,
    SOURCE_GEOMETRY_GROUPS_WITH_CHILDREN = 1,
    SOURCE_GEOMETRY_GROUPS_EXPLICIT = 2,
    SOURCE_GEOMETRY_MAX = 3,
  }
}
