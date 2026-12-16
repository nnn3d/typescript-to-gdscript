// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** visionOS XR implementation for rendering in immersive mode, hand tracking, and controller tracking. */
declare class VisionOSXRInterface extends XRInterface {
  /**
   * Immersion style of the immersive scene. Its initial value comes from the {@link EditorExportPlatformVisionOS.application/immersion_style} export setting.
   */
  immersion_style: _GDNativeEnums.VisionOSXRInterface.ImmersionStyle;
  /**
   * Visibility of the system overlays, such as the Home indicator. Its initial value comes from the {@link ProjectSettings.xr/visionos/persistent_system_overlays} project setting. See persistentSystemOverlays(_:) (https://developer.apple.com/documentation/swiftui/view/persistentsystemoverlays(_:)).
   */
  persistent_system_overlays: _GDNativeEnums.VisionOSXRInterface.Visibility;
  /**
   * Visibility of the user's upper limbs. Its initial value comes from the {@link ProjectSettings.xr/visionos/upper_limb_visibility} project setting. See upperLimbVisibility(_:) (https://developer.apple.com/documentation/swiftui/scene/upperlimbvisibility(_:)).
   */
  upper_limb_visibility: _GDNativeEnums.VisionOSXRInterface.Visibility;
  xr_play_area_mode: _GDNativeEnums.XRInterface.PlayAreaMode;
  set_immersion_style(value: _GDNativeEnums.VisionOSXRInterface.ImmersionStyle): void;
  get_immersion_style(): _GDNativeEnums.VisionOSXRInterface.ImmersionStyle;
  set_persistent_system_overlays(value: _GDNativeEnums.VisionOSXRInterface.Visibility): void;
  get_persistent_system_overlays(): _GDNativeEnums.VisionOSXRInterface.Visibility;
  set_upper_limb_visibility(value: _GDNativeEnums.VisionOSXRInterface.Visibility): void;
  get_upper_limb_visibility(): _GDNativeEnums.VisionOSXRInterface.Visibility;

  // enum ImmersionStyle
  /** The rendered content replaces the passthrough view of the real environment. */
  static readonly IMMERSION_STYLE_FULL: _GDNativeEnums.VisionOSXRInterface.ImmersionStyle;
  /** The rendered content is displayed along with the passthrough view of the real environment. */
  static readonly IMMERSION_STYLE_MIXED: _GDNativeEnums.VisionOSXRInterface.ImmersionStyle;
  /**
   * The rendered content is displayed in a portal whose immersion level the user controls with the Digital Crown.
   */
  static readonly IMMERSION_STYLE_PROGRESSIVE: _GDNativeEnums.VisionOSXRInterface.ImmersionStyle;
  // enum Visibility
  /** The system decides whether the element is visible. */
  static readonly VISIBILITY_AUTOMATIC: _GDNativeEnums.VisionOSXRInterface.Visibility;
  /** The element is visible. */
  static readonly VISIBILITY_VISIBLE: _GDNativeEnums.VisionOSXRInterface.Visibility;
  /** The element is hidden. */
  static readonly VISIBILITY_HIDDEN: _GDNativeEnums.VisionOSXRInterface.Visibility;
  static readonly ImmersionStyle: typeof _GDNativeEnums.VisionOSXRInterface.ImmersionStyle;
  static readonly Visibility: typeof _GDNativeEnums.VisionOSXRInterface.Visibility;
  static readonly [__native_enum_qualifiers]: Record<"ImmersionStyle" | "Visibility" | "Capabilities" | "TrackingStatus" | "PlayAreaMode" | "EnvironmentBlendMode" | "VRSTextureFormat" | "ConnectFlags", true>;
}

declare interface VisionOSXRInterface extends _GDGetClassStaticProps<typeof VisionOSXRInterface> {}

declare namespace VisionOSXRInterface {
  export type ImmersionStyle = _GDNativeEnums.VisionOSXRInterface.ImmersionStyle;
  export type Visibility = _GDNativeEnums.VisionOSXRInterface.Visibility;
  export type Capabilities = _GDNativeEnums.XRInterface.Capabilities;
  export type TrackingStatus = _GDNativeEnums.XRInterface.TrackingStatus;
  export type PlayAreaMode = _GDNativeEnums.XRInterface.PlayAreaMode;
  export type EnvironmentBlendMode = _GDNativeEnums.XRInterface.EnvironmentBlendMode;
  export type VRSTextureFormat = _GDNativeEnums.XRInterface.VRSTextureFormat;
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}

declare namespace _GDNativeEnums.VisionOSXRInterface {
  const enum ImmersionStyle {
    IMMERSION_STYLE_FULL = 0,
    IMMERSION_STYLE_MIXED = 1,
    IMMERSION_STYLE_PROGRESSIVE = 2,
  }
  const enum Visibility {
    VISIBILITY_AUTOMATIC = 0,
    VISIBILITY_VISIBLE = 1,
    VISIBILITY_HIDDEN = 2,
  }
}
