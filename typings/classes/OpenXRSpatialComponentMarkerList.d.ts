// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** Object for storing the queries marker result data. */
declare class OpenXRSpatialComponentMarkerList extends OpenXRSpatialComponentData {
  /**
   * Returns either a {@link String} or a {@link PackedByteArray} buffer with data for the marker at this `index`. Only applicable for QR code markers.
   */
  get_marker_data(snapshot: RID, index: int): unknown;
  /**
   * Returns the marker ID for the marker at this `index`. Only applicable for ArUco or April Tag markers.
   */
  get_marker_id(index: int): int;
  /** Returns the marker type for the marker at this `index`. */
  get_marker_type(index: int): _GDNativeEnums.OpenXRSpatialComponentMarkerList.MarkerType;

  // enum MarkerType
  /** Unknown or unset marker type. */
  static readonly MARKER_TYPE_UNKNOWN: _GDNativeEnums.OpenXRSpatialComponentMarkerList.MarkerType;
  /** Marker based on a QR code. */
  static readonly MARKER_TYPE_QRCODE: _GDNativeEnums.OpenXRSpatialComponentMarkerList.MarkerType;
  /** Marker based on a micro QR code. */
  static readonly MARKER_TYPE_MICRO_QRCODE: _GDNativeEnums.OpenXRSpatialComponentMarkerList.MarkerType;
  /** Marker based on an ArUco code. */
  static readonly MARKER_TYPE_ARUCO: _GDNativeEnums.OpenXRSpatialComponentMarkerList.MarkerType;
  /** Marker based on an April Tag. */
  static readonly MARKER_TYPE_APRIL_TAG: _GDNativeEnums.OpenXRSpatialComponentMarkerList.MarkerType;
  /** Maximum value for this enum. */
  static readonly MARKER_TYPE_MAX: _GDNativeEnums.OpenXRSpatialComponentMarkerList.MarkerType;
  static readonly MarkerType: typeof _GDNativeEnums.OpenXRSpatialComponentMarkerList.MarkerType;
  static readonly [__native_enum_qualifiers]: Record<"MarkerType" | "ConnectFlags", true>;
}

declare interface OpenXRSpatialComponentMarkerList extends _GDGetClassStaticProps<typeof OpenXRSpatialComponentMarkerList> {}

declare namespace OpenXRSpatialComponentMarkerList {
  export type MarkerType = _GDNativeEnums.OpenXRSpatialComponentMarkerList.MarkerType;
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}

declare namespace _GDNativeEnums.OpenXRSpatialComponentMarkerList {
  const enum MarkerType {
    MARKER_TYPE_UNKNOWN = 0,
    MARKER_TYPE_QRCODE = 1,
    MARKER_TYPE_MICRO_QRCODE = 2,
    MARKER_TYPE_ARUCO = 3,
    MARKER_TYPE_APRIL_TAG = 4,
    MARKER_TYPE_MAX = 5,
  }
}
