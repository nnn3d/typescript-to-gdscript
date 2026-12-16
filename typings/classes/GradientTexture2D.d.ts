// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** A 2D texture that creates a pattern with colors obtained from a {@link Gradient}. */
declare class GradientTexture2D extends Texture2D {
  /** The gradient's fill type. */
  fill: _GDNativeEnums.GradientTexture2D.Fill;
  /** The initial offset used to fill the texture specified in UV coordinates. */
  fill_from: Vector2;
  /** The final offset used to fill the texture specified in UV coordinates. */
  fill_to: Vector2;
  /** The {@link Gradient} used to fill the texture. */
  gradient: Gradient | null;
  /**
   * The number of vertical color samples that will be obtained from the {@link Gradient}, which also represents the texture's height.
   */
  height: int;
  /** The gradient's repeat type. */
  repeat: _GDNativeEnums.GradientTexture2D.Repeat;
  resource_local_to_scene: boolean;
  /**
   * If `true`, the generated texture will support high dynamic range ({@link Image.FORMAT_RGBAF} format). This allows for glow effects to work if {@link Environment.glow_enabled} is `true`. If `false`, the generated texture will use low dynamic range; overbright colors will be clamped ({@link Image.FORMAT_RGBA8} format).
   */
  use_hdr: boolean;
  /**
   * The number of horizontal color samples that will be obtained from the {@link Gradient}, which also represents the texture's width.
   */
  width: int;
  set_fill(value: _GDNativeEnums.GradientTexture2D.Fill): void;
  get_fill(): _GDNativeEnums.GradientTexture2D.Fill;
  set_fill_from(value: Vector2 | Vector2i): void;
  get_fill_from(): Vector2;
  set_fill_to(value: Vector2 | Vector2i): void;
  get_fill_to(): Vector2;
  set_gradient(value: Gradient | null): void;
  get_gradient(): Gradient | null;
  set_height(value: int): void;
  set_repeat(value: _GDNativeEnums.GradientTexture2D.Repeat): void;
  get_repeat(): _GDNativeEnums.GradientTexture2D.Repeat;
  set_use_hdr(value: boolean): void;
  is_using_hdr(): boolean;
  set_width(value: int): void;

  // enum Fill
  /** The colors are linearly interpolated in a straight line. */
  static readonly FILL_LINEAR: _GDNativeEnums.GradientTexture2D.Fill;
  /** The colors are linearly interpolated in a circular pattern. */
  static readonly FILL_RADIAL: _GDNativeEnums.GradientTexture2D.Fill;
  /** The colors are linearly interpolated in a square pattern. */
  static readonly FILL_SQUARE: _GDNativeEnums.GradientTexture2D.Fill;
  /** The colors are linearly interpolated in a cone pattern. */
  static readonly FILL_CONIC: _GDNativeEnums.GradientTexture2D.Fill;
  // enum Repeat
  /**
   * The gradient fill is restricted to the range defined by {@link fill_from} to {@link fill_to} offsets.
   */
  static readonly REPEAT_NONE: _GDNativeEnums.GradientTexture2D.Repeat;
  /**
   * The texture is filled starting from {@link fill_from} to {@link fill_to} offsets, repeating the same pattern in both directions.
   */
  static readonly REPEAT: _GDNativeEnums.GradientTexture2D.Repeat;
  /**
   * The texture is filled starting from {@link fill_from} to {@link fill_to} offsets, mirroring the pattern in both directions.
   */
  static readonly REPEAT_MIRROR: _GDNativeEnums.GradientTexture2D.Repeat;
  static readonly Fill: typeof _GDNativeEnums.GradientTexture2D.Fill;
  static readonly Repeat: typeof _GDNativeEnums.GradientTexture2D.Repeat;
  static readonly [__native_enum_qualifiers]: Record<"Fill" | "Repeat" | "DeepDuplicateMode" | "ConnectFlags", true>;
}

declare interface GradientTexture2D extends _GDGetClassStaticProps<typeof GradientTexture2D> {}

declare namespace GradientTexture2D {
  export type Fill = _GDNativeEnums.GradientTexture2D.Fill;
  export type Repeat = _GDNativeEnums.GradientTexture2D.Repeat;
  export type DeepDuplicateMode = _GDNativeEnums.Resource.DeepDuplicateMode;
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}

declare namespace _GDNativeEnums.GradientTexture2D {
  const enum Fill {
    FILL_LINEAR = 0,
    FILL_RADIAL = 1,
    FILL_SQUARE = 2,
    FILL_CONIC = 3,
  }
  const enum Repeat {
    REPEAT_NONE = 0,
    REPEAT = 1,
    REPEAT_MIRROR = 2,
  }
}
