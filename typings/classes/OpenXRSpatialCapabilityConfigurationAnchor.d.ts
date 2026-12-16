// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** Configuration header for spatial anchors. */
declare class OpenXRSpatialCapabilityConfigurationAnchor extends OpenXRSpatialCapabilityConfigurationBaseHeader {
  /**
   * Returns the components enabled by this configuration.
   * **Note:** Only valid after this configuration was used to create a spatial context.
   */
  get_enabled_components(): PackedInt64Array;
}

declare namespace OpenXRSpatialCapabilityConfigurationAnchor {
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}
