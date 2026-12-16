// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** Class representing a planar {@link PrimitiveMesh}. */
declare class PlaneMesh extends PrimitiveMesh {
  /** Offset of the generated plane. Useful for particles. */
  center_offset: Vector3;
  /** Direction that the {@link PlaneMesh} is facing. */
  orientation: _GDNativeEnums.PlaneMesh.Orientation;
  /** Size of the generated plane. */
  size: Vector2;
  /** Number of subdivision along the Z axis. */
  subdivide_depth: int;
  /** Number of subdivision along the X axis. */
  subdivide_width: int;
  set_center_offset(value: Vector3 | Vector3i): void;
  get_center_offset(): Vector3;
  set_orientation(value: _GDNativeEnums.PlaneMesh.Orientation): void;
  get_orientation(): _GDNativeEnums.PlaneMesh.Orientation;
  set_size(value: Vector2 | Vector2i): void;
  get_size(): Vector2;
  set_subdivide_depth(value: int): void;
  get_subdivide_depth(): int;
  set_subdivide_width(value: int): void;
  get_subdivide_width(): int;

  // enum Orientation
  /** {@link PlaneMesh} will face the positive X-axis. */
  static readonly FACE_X: _GDNativeEnums.PlaneMesh.Orientation;
  /**
   * {@link PlaneMesh} will face the positive Y-axis. This matches the behavior of the {@link PlaneMesh} in Godot 3.x.
   */
  static readonly FACE_Y: _GDNativeEnums.PlaneMesh.Orientation;
  /**
   * {@link PlaneMesh} will face the positive Z-axis. This matches the behavior of the QuadMesh in Godot 3.x.
   */
  static readonly FACE_Z: _GDNativeEnums.PlaneMesh.Orientation;
  static readonly Orientation: typeof _GDNativeEnums.PlaneMesh.Orientation;
  static readonly [__native_enum_qualifiers]: Record<"Orientation" | "PrimitiveType" | "ArrayType" | "ArrayCustomFormat" | "ArrayFormat" | "BlendShapeMode" | "DeepDuplicateMode" | "ConnectFlags", true>;
}

declare interface PlaneMesh extends _GDGetClassStaticProps<typeof PlaneMesh> {}

declare namespace PlaneMesh {
  export type Orientation = _GDNativeEnums.PlaneMesh.Orientation;
  export type PrimitiveType = _GDNativeEnums.Mesh.PrimitiveType;
  export type ArrayType = _GDNativeEnums.Mesh.ArrayType;
  export type ArrayCustomFormat = _GDNativeEnums.Mesh.ArrayCustomFormat;
  export type ArrayFormat = _GDNativeEnums.Mesh.ArrayFormat;
  export type BlendShapeMode = _GDNativeEnums.Mesh.BlendShapeMode;
  export type DeepDuplicateMode = _GDNativeEnums.Resource.DeepDuplicateMode;
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}

declare namespace _GDNativeEnums.PlaneMesh {
  const enum Orientation {
    FACE_X = 0,
    FACE_Y = 1,
    FACE_Z = 2,
  }
}
