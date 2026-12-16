// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** Class representing a prism-shaped {@link PrimitiveMesh}. */
declare class PrismMesh extends PrimitiveMesh {
  /**
   * Displacement of the upper edge along the X axis. 0.0 positions edge straight above the bottom-left edge.
   */
  left_to_right: float;
  /** Size of the prism. */
  size: Vector3;
  /** Number of added edge loops along the Z axis. */
  subdivide_depth: int;
  /** Number of added edge loops along the Y axis. */
  subdivide_height: int;
  /** Number of added edge loops along the X axis. */
  subdivide_width: int;
  set_left_to_right(value: float): void;
  get_left_to_right(): float;
  set_size(value: Vector3 | Vector3i): void;
  get_size(): Vector3;
  set_subdivide_depth(value: int): void;
  get_subdivide_depth(): int;
  set_subdivide_height(value: int): void;
  get_subdivide_height(): int;
  set_subdivide_width(value: int): void;
  get_subdivide_width(): int;
}

declare namespace PrismMesh {
  export type PrimitiveType = _GDNativeEnums.Mesh.PrimitiveType;
  export type ArrayType = _GDNativeEnums.Mesh.ArrayType;
  export type ArrayCustomFormat = _GDNativeEnums.Mesh.ArrayCustomFormat;
  export type ArrayFormat = _GDNativeEnums.Mesh.ArrayFormat;
  export type BlendShapeMode = _GDNativeEnums.Mesh.BlendShapeMode;
  export type DeepDuplicateMode = _GDNativeEnums.Resource.DeepDuplicateMode;
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}
