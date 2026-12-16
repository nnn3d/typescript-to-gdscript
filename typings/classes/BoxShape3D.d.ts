// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** A 3D box shape used for physics collision. */
declare class BoxShape3D extends Shape3D {
  /** The box's width, height and depth. */
  size: Vector3;
  set_size(value: Vector3 | Vector3i): void;
  get_size(): Vector3;
}

declare namespace BoxShape3D {
  export type DeepDuplicateMode = _GDNativeEnums.Resource.DeepDuplicateMode;
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}
