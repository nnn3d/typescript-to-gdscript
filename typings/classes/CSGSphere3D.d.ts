// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** A CSG Sphere shape. */
declare class CSGSphere3D extends CSGPrimitive3D {
  /** The material used to render the sphere. */
  material: Material | null;
  /** Number of vertical slices for the sphere. */
  radial_segments: int;
  /** Radius of the sphere. */
  radius: float;
  /** Number of horizontal slices for the sphere. */
  rings: int;
  /**
   * If `true` the normals of the sphere are set to give a smooth effect making the sphere seem rounded. If `false` the sphere will have a flat shaded look.
   */
  smooth_faces: boolean;
  set_material(value: Material | null): void;
  get_material(): Material | null;
  set_radial_segments(value: int): void;
  get_radial_segments(): int;
  set_radius(value: float): void;
  get_radius(): float;
  set_rings(value: int): void;
  get_rings(): int;
  set_smooth_faces(value: boolean): void;
  get_smooth_faces(): boolean;
}

declare namespace CSGSphere3D {
  export type Operation = _GDNativeEnums.CSGShape3D.Operation;
  export type ShadowCastingSetting = _GDNativeEnums.GeometryInstance3D.ShadowCastingSetting;
  export type GIMode = _GDNativeEnums.GeometryInstance3D.GIMode;
  export type LightmapScale = _GDNativeEnums.GeometryInstance3D.LightmapScale;
  export type VisibilityRangeFadeMode = _GDNativeEnums.GeometryInstance3D.VisibilityRangeFadeMode;
  export type RotationEditMode = _GDNativeEnums.Node3D.RotationEditMode;
  export type ProcessMode = _GDNativeEnums.Node.ProcessMode;
  export type ProcessThreadGroup = _GDNativeEnums.Node.ProcessThreadGroup;
  export type ProcessThreadMessages = _GDNativeEnums.Node.ProcessThreadMessages;
  export type PhysicsInterpolationMode = _GDNativeEnums.Node.PhysicsInterpolationMode;
  export type DuplicateFlags = _GDNativeEnums.Node.DuplicateFlags;
  export type InternalMode = _GDNativeEnums.Node.InternalMode;
  export type AutoTranslateMode = _GDNativeEnums.Node.AutoTranslateMode;
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}
