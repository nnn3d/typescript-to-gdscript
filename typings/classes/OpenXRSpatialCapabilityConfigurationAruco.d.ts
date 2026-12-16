// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** Configuration header for ArUco markers. */
declare class OpenXRSpatialCapabilityConfigurationAruco extends OpenXRSpatialCapabilityConfigurationBaseHeader {
  /**
   * Dictionary to use to decode ArUco markers.
   * **Note:** Must be set before using this configuration to create a spatial context.
   */
  aruco_dict: _GDNativeEnums.OpenXRSpatialCapabilityConfigurationAruco.ArucoDict;
  set_aruco_dict(value: _GDNativeEnums.OpenXRSpatialCapabilityConfigurationAruco.ArucoDict): void;
  get_aruco_dict(): _GDNativeEnums.OpenXRSpatialCapabilityConfigurationAruco.ArucoDict;

  /**
   * Returns the components enabled by this configuration.
   * **Note:** Only valid after this configuration was used to create a spatial context.
   */
  get_enabled_components(): PackedInt64Array;

  // enum ArucoDict
  /** 4 by 4 pixel ArUco marker dictionary with 50 IDs. */
  static readonly ARUCO_DICT_4X4_50: _GDNativeEnums.OpenXRSpatialCapabilityConfigurationAruco.ArucoDict;
  /** 4 by 4 pixel ArUco marker dictionary with 100 IDs. */
  static readonly ARUCO_DICT_4X4_100: _GDNativeEnums.OpenXRSpatialCapabilityConfigurationAruco.ArucoDict;
  /** 4 by 4 pixel ArUco marker dictionary with 250 IDs. */
  static readonly ARUCO_DICT_4X4_250: _GDNativeEnums.OpenXRSpatialCapabilityConfigurationAruco.ArucoDict;
  /** 4 by 4 pixel ArUco marker dictionary with 1000 IDs. */
  static readonly ARUCO_DICT_4X4_1000: _GDNativeEnums.OpenXRSpatialCapabilityConfigurationAruco.ArucoDict;
  /** 5 by 5 pixel ArUco marker dictionary with 50 IDs. */
  static readonly ARUCO_DICT_5X5_50: _GDNativeEnums.OpenXRSpatialCapabilityConfigurationAruco.ArucoDict;
  /** 5 by 5 pixel ArUco marker dictionary with 100 IDs. */
  static readonly ARUCO_DICT_5X5_100: _GDNativeEnums.OpenXRSpatialCapabilityConfigurationAruco.ArucoDict;
  /** 5 by 5 pixel ArUco marker dictionary with 250 IDs. */
  static readonly ARUCO_DICT_5X5_250: _GDNativeEnums.OpenXRSpatialCapabilityConfigurationAruco.ArucoDict;
  /** 5 by 5 pixel ArUco marker dictionary with 1000 IDs. */
  static readonly ARUCO_DICT_5X5_1000: _GDNativeEnums.OpenXRSpatialCapabilityConfigurationAruco.ArucoDict;
  /** 6 by 6 pixel ArUco marker dictionary with 50 IDs. */
  static readonly ARUCO_DICT_6X6_50: _GDNativeEnums.OpenXRSpatialCapabilityConfigurationAruco.ArucoDict;
  /** 6 by 6 pixel ArUco marker dictionary with 100 IDs. */
  static readonly ARUCO_DICT_6X6_100: _GDNativeEnums.OpenXRSpatialCapabilityConfigurationAruco.ArucoDict;
  /** 6 by 6 pixel ArUco marker dictionary with 250 IDs. */
  static readonly ARUCO_DICT_6X6_250: _GDNativeEnums.OpenXRSpatialCapabilityConfigurationAruco.ArucoDict;
  /** 6 by 6 pixel ArUco marker dictionary with 1000 IDs. */
  static readonly ARUCO_DICT_6X6_1000: _GDNativeEnums.OpenXRSpatialCapabilityConfigurationAruco.ArucoDict;
  /** 7 by 7 pixel ArUco marker dictionary with 50 IDs. */
  static readonly ARUCO_DICT_7X7_50: _GDNativeEnums.OpenXRSpatialCapabilityConfigurationAruco.ArucoDict;
  /** 7 by 7 pixel ArUco marker dictionary with 100 IDs. */
  static readonly ARUCO_DICT_7X7_100: _GDNativeEnums.OpenXRSpatialCapabilityConfigurationAruco.ArucoDict;
  /** 7 by 7 pixel ArUco marker dictionary with 250 IDs. */
  static readonly ARUCO_DICT_7X7_250: _GDNativeEnums.OpenXRSpatialCapabilityConfigurationAruco.ArucoDict;
  /** 7 by 7 pixel ArUco marker dictionary with 1000 IDs. */
  static readonly ARUCO_DICT_7X7_1000: _GDNativeEnums.OpenXRSpatialCapabilityConfigurationAruco.ArucoDict;
  static readonly ArucoDict: typeof _GDNativeEnums.OpenXRSpatialCapabilityConfigurationAruco.ArucoDict;
  static readonly [__native_enum_qualifiers]: Record<"ArucoDict" | "ConnectFlags", true>;
}

declare interface OpenXRSpatialCapabilityConfigurationAruco extends _GDGetClassStaticProps<typeof OpenXRSpatialCapabilityConfigurationAruco> {}

declare namespace OpenXRSpatialCapabilityConfigurationAruco {
  export type ArucoDict = _GDNativeEnums.OpenXRSpatialCapabilityConfigurationAruco.ArucoDict;
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}

declare namespace _GDNativeEnums.OpenXRSpatialCapabilityConfigurationAruco {
  const enum ArucoDict {
    ARUCO_DICT_4X4_50 = 1,
    ARUCO_DICT_4X4_100 = 2,
    ARUCO_DICT_4X4_250 = 3,
    ARUCO_DICT_4X4_1000 = 4,
    ARUCO_DICT_5X5_50 = 5,
    ARUCO_DICT_5X5_100 = 6,
    ARUCO_DICT_5X5_250 = 7,
    ARUCO_DICT_5X5_1000 = 8,
    ARUCO_DICT_6X6_50 = 9,
    ARUCO_DICT_6X6_100 = 10,
    ARUCO_DICT_6X6_250 = 11,
    ARUCO_DICT_6X6_1000 = 12,
    ARUCO_DICT_7X7_50 = 13,
    ARUCO_DICT_7X7_100 = 14,
    ARUCO_DICT_7X7_250 = 15,
    ARUCO_DICT_7X7_1000 = 16,
  }
}
