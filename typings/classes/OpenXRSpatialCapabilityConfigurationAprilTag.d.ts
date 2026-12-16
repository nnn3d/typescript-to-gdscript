// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** Configuration header for April tag markers. */
declare class OpenXRSpatialCapabilityConfigurationAprilTag extends OpenXRSpatialCapabilityConfigurationBaseHeader {
  /**
   * Dictionary to use to decode April tags.
   * **Note:** Must be set before using this configuration to create a spatial context.
   */
  april_dict: _GDNativeEnums.OpenXRSpatialCapabilityConfigurationAprilTag.AprilTagDict;
  set_april_dict(value: _GDNativeEnums.OpenXRSpatialCapabilityConfigurationAprilTag.AprilTagDict): void;
  get_april_dict(): _GDNativeEnums.OpenXRSpatialCapabilityConfigurationAprilTag.AprilTagDict;

  /**
   * Returns the components enabled by this configuration.
   * **Note:** Only valid after this configuration was used to create a spatial context.
   */
  get_enabled_components(): PackedInt64Array;

  // enum AprilTagDict
  /** 4 by 4 bits, minimum Hamming distance between any two codes = 5, 30 codes. */
  static readonly APRIL_TAG_DICT_16H5: _GDNativeEnums.OpenXRSpatialCapabilityConfigurationAprilTag.AprilTagDict;
  /** 5 by 5 bits, minimum Hamming distance between any two codes = 9, 35 codes. */
  static readonly APRIL_TAG_DICT_25H9: _GDNativeEnums.OpenXRSpatialCapabilityConfigurationAprilTag.AprilTagDict;
  /** 6 by 6 bits, minimum Hamming distance between any two codes = 10, 2320 codes. */
  static readonly APRIL_TAG_DICT_36H10: _GDNativeEnums.OpenXRSpatialCapabilityConfigurationAprilTag.AprilTagDict;
  /** 6 by 6 bits, minimum Hamming distance between any two codes = 11, 587 codes. */
  static readonly APRIL_TAG_DICT_36H11: _GDNativeEnums.OpenXRSpatialCapabilityConfigurationAprilTag.AprilTagDict;
  static readonly AprilTagDict: typeof _GDNativeEnums.OpenXRSpatialCapabilityConfigurationAprilTag.AprilTagDict;
  static readonly [__native_enum_qualifiers]: Record<"AprilTagDict" | "ConnectFlags", true>;
}

declare interface OpenXRSpatialCapabilityConfigurationAprilTag extends _GDGetClassStaticProps<typeof OpenXRSpatialCapabilityConfigurationAprilTag> {}

declare namespace OpenXRSpatialCapabilityConfigurationAprilTag {
  export type AprilTagDict = _GDNativeEnums.OpenXRSpatialCapabilityConfigurationAprilTag.AprilTagDict;
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}

declare namespace _GDNativeEnums.OpenXRSpatialCapabilityConfigurationAprilTag {
  const enum AprilTagDict {
    APRIL_TAG_DICT_16H5 = 1,
    APRIL_TAG_DICT_25H9 = 2,
    APRIL_TAG_DICT_36H10 = 3,
    APRIL_TAG_DICT_36H11 = 4,
  }
}
