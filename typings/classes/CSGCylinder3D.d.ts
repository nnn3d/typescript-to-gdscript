// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** A CSG Cylinder shape. */
declare class CSGCylinder3D extends CSGPrimitive3D {
  /** If `true` a cone is created, the {@link radius} will only apply to one side. */
  cone: boolean;
  /** The height of the cylinder. */
  height: float;
  /** The material used to render the cylinder. */
  material: Material | null;
  /** The radius of the cylinder. */
  radius: float;
  /**
   * The number of sides of the cylinder, the higher this number the more detail there will be in the cylinder.
   */
  sides: int;
  /**
   * If `true` the normals of the cylinder are set to give a smooth effect making the cylinder seem rounded. If `false` the cylinder will have a flat shaded look.
   */
  smooth_faces: boolean;
  set_cone(value: boolean): void;
  is_cone(): boolean;
  set_height(value: float): void;
  get_height(): float;
  set_material(value: Material | null): void;
  get_material(): Material | null;
  set_radius(value: float): void;
  get_radius(): float;
  set_sides(value: int): void;
  get_sides(): int;
  set_smooth_faces(value: boolean): void;
  get_smooth_faces(): boolean;
}

declare namespace CSGCylinder3D {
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
