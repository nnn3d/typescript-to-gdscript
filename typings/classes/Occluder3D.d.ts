// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** Occluder shape resource for use with occlusion culling in {@link OccluderInstance3D}. */
declare class Occluder3D extends Resource {
  /** Returns the occluder shape's vertex indices. */
  get_indices(): PackedInt32Array;
  /** Returns the occluder shape's vertex positions. */
  get_vertices(): PackedVector3Array;
}

declare namespace Occluder3D {
  export type DeepDuplicateMode = _GDNativeEnums.Resource.DeepDuplicateMode;
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}
