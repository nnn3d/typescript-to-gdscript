// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** Object for storing the queries plane alignment result data. */
declare class OpenXRSpatialComponentPlaneAlignmentList extends OpenXRSpatialComponentData {
  /** Returns the plane alignment for the parent entity at this `index`. */
  get_plane_alignment(index: int): _GDNativeEnums.OpenXRSpatialComponentPlaneAlignmentList.PlaneAlignment;

  // enum PlaneAlignment
  /** Plane is facing upward. */
  static readonly PLANE_ALIGNMENT_HORIZONTAL_UPWARD: _GDNativeEnums.OpenXRSpatialComponentPlaneAlignmentList.PlaneAlignment;
  /** Plane is facing downwards. */
  static readonly PLANE_ALIGNMENT_HORIZONTAL_DOWNWARD: _GDNativeEnums.OpenXRSpatialComponentPlaneAlignmentList.PlaneAlignment;
  /** Plane is vertically aligned. */
  static readonly PLANE_ALIGNMENT_VERTICAL: _GDNativeEnums.OpenXRSpatialComponentPlaneAlignmentList.PlaneAlignment;
  /** Plane has an arbitrary alignment. */
  static readonly PLANE_ALIGNMENT_ARBITRARY: _GDNativeEnums.OpenXRSpatialComponentPlaneAlignmentList.PlaneAlignment;
  static readonly PlaneAlignment: typeof _GDNativeEnums.OpenXRSpatialComponentPlaneAlignmentList.PlaneAlignment;
  static readonly [__native_enum_qualifiers]: Record<"PlaneAlignment" | "ConnectFlags", true>;
}

declare interface OpenXRSpatialComponentPlaneAlignmentList extends _GDGetClassStaticProps<typeof OpenXRSpatialComponentPlaneAlignmentList> {}

declare namespace OpenXRSpatialComponentPlaneAlignmentList {
  export type PlaneAlignment = _GDNativeEnums.OpenXRSpatialComponentPlaneAlignmentList.PlaneAlignment;
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}

declare namespace _GDNativeEnums.OpenXRSpatialComponentPlaneAlignmentList {
  const enum PlaneAlignment {
    PLANE_ALIGNMENT_HORIZONTAL_UPWARD = 0,
    PLANE_ALIGNMENT_HORIZONTAL_DOWNWARD = 1,
    PLANE_ALIGNMENT_VERTICAL = 2,
    PLANE_ALIGNMENT_ARBITRARY = 3,
  }
}
