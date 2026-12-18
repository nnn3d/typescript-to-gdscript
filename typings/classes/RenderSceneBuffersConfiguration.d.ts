// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** Configuration object used to setup a {@link RenderSceneBuffers} object. */
declare class RenderSceneBuffersConfiguration extends RefCounted {
  /** Level of the anisotropic filter. */
  anisotropic_filtering_level: RenderingServer.ViewportAnisotropicFiltering;
  /** FSR Sharpness applicable if FSR upscaling is used. */
  fsr_sharpness: float;
  /** The size of the 3D render buffer used for rendering. */
  internal_size: Vector2i;
  /** The MSAA mode we're using for 3D rendering. */
  msaa_3d: RenderingServer.ViewportMSAA;
  /** The render target associated with these buffer. */
  render_target: RID;
  /**
   * The requested scaling mode with which we upscale/downscale if {@link internal_size} and {@link target_size} are not equal.
   */
  scaling_3d_mode: RenderingServer.ViewportScaling3DMode;
  /** The requested screen space AA applied in post processing. */
  screen_space_aa: RenderingServer.ViewportScreenSpaceAA;
  /** The target (upscale) size if scaling is used. */
  target_size: Vector2i;
  /**
   * Bias applied to mipmaps.
   * **Note:** This property is only supported in the Forward+ and Mobile renderers, not Compatibility. In Compatibility, this property is always treated as if it was set to `0.0`.
   */
  texture_mipmap_bias: float;
  /** The number of views we're rendering. */
  view_count: int;
  set_anisotropic_filtering_level(value: RenderingServer.ViewportAnisotropicFiltering): void;
  get_anisotropic_filtering_level(): RenderingServer.ViewportAnisotropicFiltering;
  set_fsr_sharpness(value: float): void;
  get_fsr_sharpness(): float;
  set_internal_size(value: Vector2i | Vector2): void;
  get_internal_size(): Vector2i;
  set_msaa_3d(value: RenderingServer.ViewportMSAA): void;
  get_msaa_3d(): RenderingServer.ViewportMSAA;
  set_render_target(value: RID): void;
  get_render_target(): RID;
  set_scaling_3d_mode(value: RenderingServer.ViewportScaling3DMode): void;
  get_scaling_3d_mode(): RenderingServer.ViewportScaling3DMode;
  set_screen_space_aa(value: RenderingServer.ViewportScreenSpaceAA): void;
  get_screen_space_aa(): RenderingServer.ViewportScreenSpaceAA;
  set_target_size(value: Vector2i | Vector2): void;
  get_target_size(): Vector2i;
  set_texture_mipmap_bias(value: float): void;
  get_texture_mipmap_bias(): float;
  set_view_count(value: int): void;
  get_view_count(): int;
}

declare namespace RenderSceneBuffersConfiguration {
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}
