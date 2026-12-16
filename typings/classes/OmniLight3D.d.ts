// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** Omnidirectional light, such as a light bulb or a candle. */
declare class OmniLight3D extends Light3D {
  light_specular: float;
  /**
   * Controls the distance attenuation function for omnilights.
   * A value of `0.0` will maintain a constant brightness through most of the range, but smoothly attenuate the light at the edge of the range. Use a value of `2.0` for physically accurate lights as it results in the proper inverse square attenutation.
   * **Note:** Setting attenuation to `2.0` or higher may result in distant objects receiving minimal light, even within range. For example, with a range of `4096`, an object at `100` units is attenuated by a factor of `0.0001`. With a default brightness of `1`, the light would not be visible at that distance.
   * **Note:** Using negative or values higher than `10.0` may lead to unexpected results.
   */
  omni_attenuation: float;
  /**
   * The light's radius. Note that the effectively lit area may appear to be smaller depending on the {@link omni_attenuation} in use. No matter the {@link omni_attenuation} in use, the light will never reach anything outside this radius.
   * **Note:** {@link omni_range} is not affected by {@link Node3D.scale} (the light's scale or its parent's scale).
   */
  omni_range: float;
  omni_shadow_mode: _GDNativeEnums.OmniLight3D.ShadowMode;
  shadow_normal_bias: float;
  set_shadow_mode(value: _GDNativeEnums.OmniLight3D.ShadowMode): void;
  get_shadow_mode(): _GDNativeEnums.OmniLight3D.ShadowMode;

  // enum ShadowMode
  /**
   * Shadows are rendered to a dual-paraboloid texture. Faster than {@link SHADOW_CUBE}, but lower-quality.
   */
  static readonly SHADOW_DUAL_PARABOLOID: _GDNativeEnums.OmniLight3D.ShadowMode;
  /** Shadows are rendered to a cubemap. Slower than {@link SHADOW_DUAL_PARABOLOID}, but higher-quality. */
  static readonly SHADOW_CUBE: _GDNativeEnums.OmniLight3D.ShadowMode;
  static readonly ShadowMode: typeof _GDNativeEnums.OmniLight3D.ShadowMode;
  static readonly [__native_enum_qualifiers]: Record<"ShadowMode" | "Param" | "BakeMode" | "RotationEditMode" | "ProcessMode" | "ProcessThreadGroup" | "ProcessThreadMessages" | "PhysicsInterpolationMode" | "DuplicateFlags" | "InternalMode" | "AutoTranslateMode" | "ConnectFlags", true>;
}

declare interface OmniLight3D extends _GDGetClassStaticProps<typeof OmniLight3D> {}

declare namespace OmniLight3D {
  export type ShadowMode = _GDNativeEnums.OmniLight3D.ShadowMode;
  export type Param = _GDNativeEnums.Light3D.Param;
  export type BakeMode = _GDNativeEnums.Light3D.BakeMode;
  export type RotationEditMode = _GDNativeEnums.Node3D.RotationEditMode;
  export type ProcessMode = _GDNativeEnums.Node.ProcessMode;
  export type ProcessThreadGroup = _GDNativeEnums.Node.ProcessThreadGroup;
  export type ProcessThreadMessages = _GDNativeEnums.Node.ProcessThreadMessages;
  export type PhysicsInterpolationMode = _GDNativeEnums.Node.PhysicsInterpolationMode;
  export type DuplicateFlags = _GDNativeEnums.Node.DuplicateFlags;
  export type InternalMode = _GDNativeEnums.Node.InternalMode;
  export type AutoTranslateMode = _GDNativeEnums.Node.AutoTranslateMode;
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}

declare namespace _GDNativeEnums.OmniLight3D {
  const enum ShadowMode {
    SHADOW_DUAL_PARABOLOID = 0,
    SHADOW_CUBE = 1,
  }
}
