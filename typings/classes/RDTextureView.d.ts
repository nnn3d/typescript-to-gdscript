// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** Texture view (used by {@link RenderingDevice}). */
declare class RDTextureView extends RefCounted {
  /**
   * Optional override for the data format to return sampled values in. The corresponding {@link RDTextureFormat} must have had this added as a shareable format. The default value of {@link RenderingDevice.DATA_FORMAT_MAX} does not override the format.
   */
  format_override: RenderingDevice.DataFormat;
  /** The channel to sample when sampling the alpha channel. */
  swizzle_a: RenderingDevice.TextureSwizzle;
  /** The channel to sample when sampling the blue color channel. */
  swizzle_b: RenderingDevice.TextureSwizzle;
  /** The channel to sample when sampling the green color channel. */
  swizzle_g: RenderingDevice.TextureSwizzle;
  /** The channel to sample when sampling the red color channel. */
  swizzle_r: RenderingDevice.TextureSwizzle;
  set_format_override(value: RenderingDevice.DataFormat): void;
  get_format_override(): RenderingDevice.DataFormat;
  set_swizzle_a(value: RenderingDevice.TextureSwizzle): void;
  get_swizzle_a(): RenderingDevice.TextureSwizzle;
  set_swizzle_b(value: RenderingDevice.TextureSwizzle): void;
  get_swizzle_b(): RenderingDevice.TextureSwizzle;
  set_swizzle_g(value: RenderingDevice.TextureSwizzle): void;
  get_swizzle_g(): RenderingDevice.TextureSwizzle;
  set_swizzle_r(value: RenderingDevice.TextureSwizzle): void;
  get_swizzle_r(): RenderingDevice.TextureSwizzle;
}

declare namespace RDTextureView {
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}
