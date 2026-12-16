// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** An object representing the state of an OpenXR spatial container. */
declare class OpenXRSpatialContainerState extends RefCounted {
  /** Returns the current bounds mode of the spatial container. */
  get_bounds_mode(): _GDNativeEnums.OpenXRSpatialContainerState.BoundsMode;
  /** Returns the current interactability of the spatial container. */
  is_interactable(): boolean;
  /** Returns the current visibility state of the spatial container. */
  is_visible(): boolean;

  // enum BoundsMode
  /** The spatial container is in bounded mode. */
  static readonly BOUNDS_MODE_BOUNDED: _GDNativeEnums.OpenXRSpatialContainerState.BoundsMode;
  /** The spatial container is in immersive mode. */
  static readonly BOUNDS_MODE_IMMERSIVE: _GDNativeEnums.OpenXRSpatialContainerState.BoundsMode;
  static readonly BoundsMode: typeof _GDNativeEnums.OpenXRSpatialContainerState.BoundsMode;
  static readonly [__native_enum_qualifiers]: Record<"BoundsMode" | "ConnectFlags", true>;
}

declare interface OpenXRSpatialContainerState extends _GDGetClassStaticProps<typeof OpenXRSpatialContainerState> {}

declare namespace OpenXRSpatialContainerState {
  export type BoundsMode = _GDNativeEnums.OpenXRSpatialContainerState.BoundsMode;
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}

declare namespace _GDNativeEnums.OpenXRSpatialContainerState {
  const enum BoundsMode {
    BOUNDS_MODE_BOUNDED = 0,
    BOUNDS_MODE_IMMERSIVE = 1,
  }
}
