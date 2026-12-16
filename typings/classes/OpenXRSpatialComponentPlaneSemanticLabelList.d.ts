// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** Object for storing the queries plane semantic label result data. */
declare class OpenXRSpatialComponentPlaneSemanticLabelList extends OpenXRSpatialComponentData {
  /** Returns the plane semantic label for the parent entity at this `index`. */
  get_plane_semantic_label(index: int): _GDNativeEnums.OpenXRSpatialComponentPlaneSemanticLabelList.PlaneSemanticLabel;

  // enum PlaneSemanticLabel
  /** Uncategorized plane. */
  static readonly PLANE_SEMANTIC_LABEL_UNCATEGORIZED: _GDNativeEnums.OpenXRSpatialComponentPlaneSemanticLabelList.PlaneSemanticLabel;
  /** Plane represents a floor. */
  static readonly PLANE_SEMANTIC_LABEL_FLOOR: _GDNativeEnums.OpenXRSpatialComponentPlaneSemanticLabelList.PlaneSemanticLabel;
  /** Plane represents a wall. */
  static readonly PLANE_SEMANTIC_LABEL_WALL: _GDNativeEnums.OpenXRSpatialComponentPlaneSemanticLabelList.PlaneSemanticLabel;
  /** Plane represents a ceiling. */
  static readonly PLANE_SEMANTIC_LABEL_CEILING: _GDNativeEnums.OpenXRSpatialComponentPlaneSemanticLabelList.PlaneSemanticLabel;
  /** Plane represents the surface of a table. */
  static readonly PLANE_SEMANTIC_LABEL_TABLE: _GDNativeEnums.OpenXRSpatialComponentPlaneSemanticLabelList.PlaneSemanticLabel;
  static readonly PlaneSemanticLabel: typeof _GDNativeEnums.OpenXRSpatialComponentPlaneSemanticLabelList.PlaneSemanticLabel;
  static readonly [__native_enum_qualifiers]: Record<"PlaneSemanticLabel" | "ConnectFlags", true>;
}

declare interface OpenXRSpatialComponentPlaneSemanticLabelList extends _GDGetClassStaticProps<typeof OpenXRSpatialComponentPlaneSemanticLabelList> {}

declare namespace OpenXRSpatialComponentPlaneSemanticLabelList {
  export type PlaneSemanticLabel = _GDNativeEnums.OpenXRSpatialComponentPlaneSemanticLabelList.PlaneSemanticLabel;
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}

declare namespace _GDNativeEnums.OpenXRSpatialComponentPlaneSemanticLabelList {
  const enum PlaneSemanticLabel {
    PLANE_SEMANTIC_LABEL_UNCATEGORIZED = 1,
    PLANE_SEMANTIC_LABEL_FLOOR = 2,
    PLANE_SEMANTIC_LABEL_WALL = 3,
    PLANE_SEMANTIC_LABEL_CEILING = 4,
    PLANE_SEMANTIC_LABEL_TABLE = 5,
  }
}
