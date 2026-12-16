// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** Flat plane shape for use with occlusion culling in {@link OccluderInstance3D}. */
declare class QuadOccluder3D extends Occluder3D {
  /** The quad's size in 3D units. */
  size: Vector2;
  set_size(value: Vector2 | Vector2i): void;
  get_size(): Vector2;
}

declare namespace QuadOccluder3D {
  export type DeepDuplicateMode = _GDNativeEnums.Resource.DeepDuplicateMode;
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}
