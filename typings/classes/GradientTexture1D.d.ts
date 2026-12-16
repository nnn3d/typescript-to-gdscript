// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** A 1D texture that uses colors obtained from a {@link Gradient}. */
declare class GradientTexture1D extends Texture2D {
  /** The {@link Gradient} used to fill the texture. */
  gradient: Gradient | null;
  resource_local_to_scene: boolean;
  /**
   * If `true`, the generated texture will support high dynamic range ({@link Image.FORMAT_RGBAF} format). This allows for glow effects to work if {@link Environment.glow_enabled} is `true`. If `false`, the generated texture will use low dynamic range; overbright colors will be clamped ({@link Image.FORMAT_RGBA8} format).
   */
  use_hdr: boolean;
  /** The number of color samples that will be obtained from the {@link Gradient}. */
  width: int;
  set_gradient(value: Gradient | null): void;
  get_gradient(): Gradient | null;
  set_use_hdr(value: boolean): void;
  is_using_hdr(): boolean;
  set_width(value: int): void;
}

declare namespace GradientTexture1D {
  export type DeepDuplicateMode = _GDNativeEnums.Resource.DeepDuplicateMode;
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}
