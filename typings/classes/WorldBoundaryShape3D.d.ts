// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** A 3D world boundary (half-space) shape used for physics collision. */
declare class WorldBoundaryShape3D extends Shape3D {
  /** The {@link Plane} used by the {@link WorldBoundaryShape3D} for collision. */
  plane: Plane;
  set_plane(value: Plane): void;
  get_plane(): Plane;
}

declare namespace WorldBoundaryShape3D {
  export type DeepDuplicateMode = _GDNativeEnums.Resource.DeepDuplicateMode;
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}
