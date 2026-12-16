// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** Cuboid shape for use with occlusion culling in {@link OccluderInstance3D}. */
declare class BoxOccluder3D extends Occluder3D {
  /** The box's size in 3D units. */
  size: Vector3;
  set_size(value: Vector3 | Vector3i): void;
  get_size(): Vector3;
}

declare namespace BoxOccluder3D {
  export type DeepDuplicateMode = _GDNativeEnums.Resource.DeepDuplicateMode;
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}
