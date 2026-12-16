// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** Defines a 3D environment's background by using a {@link Material}. */
declare class Sky extends Resource {
  /**
   * The method for generating the radiance map from the sky. The radiance map is a cubemap with increasingly blurry versions of the sky corresponding to different levels of roughness. Radiance maps can be expensive to calculate.
   */
  process_mode: _GDNativeEnums.Sky.ProcessMode;
  /**
   * The {@link Sky}'s radiance map size. The higher the radiance map size, the more detailed the lighting from the {@link Sky} will be.
   * **Note:** Some hardware will have trouble with higher radiance sizes, especially {@link RADIANCE_SIZE_512} and above. Only use such high values on high-end hardware.
   */
  radiance_size: _GDNativeEnums.Sky.RadianceSize;
  /**
   * {@link Material} used to draw the background. Can be {@link PanoramaSkyMaterial}, {@link ProceduralSkyMaterial}, {@link PhysicalSkyMaterial}, or even a {@link ShaderMaterial} if you want to use your own custom shader.
   */
  sky_material: Material | null;
  set_process_mode(value: _GDNativeEnums.Sky.ProcessMode): void;
  get_process_mode(): _GDNativeEnums.Sky.ProcessMode;
  set_radiance_size(value: _GDNativeEnums.Sky.RadianceSize): void;
  get_radiance_size(): _GDNativeEnums.Sky.RadianceSize;
  set_material(value: Material | null): void;
  get_material(): Material | null;

  // enum RadianceSize
  /** Radiance texture size is 32×32 pixels. */
  static readonly RADIANCE_SIZE_32: _GDNativeEnums.Sky.RadianceSize;
  /** Radiance texture size is 64×64 pixels. */
  static readonly RADIANCE_SIZE_64: _GDNativeEnums.Sky.RadianceSize;
  /** Radiance texture size is 128×128 pixels. */
  static readonly RADIANCE_SIZE_128: _GDNativeEnums.Sky.RadianceSize;
  /** Radiance texture size is 256×256 pixels. */
  static readonly RADIANCE_SIZE_256: _GDNativeEnums.Sky.RadianceSize;
  /** Radiance texture size is 512×512 pixels. */
  static readonly RADIANCE_SIZE_512: _GDNativeEnums.Sky.RadianceSize;
  /** Radiance texture size is 1024×1024 pixels. */
  static readonly RADIANCE_SIZE_1024: _GDNativeEnums.Sky.RadianceSize;
  /** Radiance texture size is 2048×2048 pixels. */
  static readonly RADIANCE_SIZE_2048: _GDNativeEnums.Sky.RadianceSize;
  /** Represents the size of the {@link RadianceSize} enum. */
  static readonly RADIANCE_SIZE_MAX: _GDNativeEnums.Sky.RadianceSize;
  // enum ProcessMode
  /**
   * Automatically selects the appropriate process mode based on your sky shader. If your shader uses `TIME` or `POSITION`, this will use {@link PROCESS_MODE_REALTIME}. If your shader uses any of the `LIGHT_*` variables or any custom uniforms, this uses {@link PROCESS_MODE_INCREMENTAL}. Otherwise, this defaults to {@link PROCESS_MODE_QUALITY}.
   */
  static readonly PROCESS_MODE_AUTOMATIC: _GDNativeEnums.Sky.ProcessMode;
  /**
   * Uses high quality importance sampling to process the radiance map. In general, this results in much higher quality than {@link PROCESS_MODE_REALTIME} but takes much longer to generate. This should not be used if you plan on changing the sky at runtime. If you are finding that the reflection is not blurry enough and is showing sparkles or fireflies, try increasing {@link ProjectSettings.rendering/reflections/sky_reflections/ggx_samples}.
   */
  static readonly PROCESS_MODE_QUALITY: _GDNativeEnums.Sky.ProcessMode;
  /**
   * Uses the same high quality importance sampling to process the radiance map as {@link PROCESS_MODE_QUALITY}, but updates over several frames. The number of frames is determined by {@link ProjectSettings.rendering/reflections/sky_reflections/roughness_layers}. Use this when you need highest quality radiance maps, but have a sky that updates slowly.
   */
  static readonly PROCESS_MODE_INCREMENTAL: _GDNativeEnums.Sky.ProcessMode;
  /**
   * Uses the fast filtering algorithm to process the radiance map. In general this results in lower quality, but substantially faster run times. If you need better quality, but still need to update the sky every frame, consider turning on {@link ProjectSettings.rendering/reflections/sky_reflections/fast_filter_high_quality}.
   * **Note:** The fast filtering algorithm is limited to 256×256 cubemaps, so {@link radiance_size} must be set to {@link RADIANCE_SIZE_256}. Otherwise, a warning is printed and the overridden radiance size is ignored.
   */
  static readonly PROCESS_MODE_REALTIME: _GDNativeEnums.Sky.ProcessMode;
  static readonly RadianceSize: typeof _GDNativeEnums.Sky.RadianceSize;
  static readonly ProcessMode: typeof _GDNativeEnums.Sky.ProcessMode;
  static readonly [__native_enum_qualifiers]: Record<"RadianceSize" | "ProcessMode" | "DeepDuplicateMode" | "ConnectFlags", true>;
}

declare interface Sky extends _GDGetClassStaticProps<typeof Sky> {}

declare namespace Sky {
  export type RadianceSize = _GDNativeEnums.Sky.RadianceSize;
  export type ProcessMode = _GDNativeEnums.Sky.ProcessMode;
  export type DeepDuplicateMode = _GDNativeEnums.Resource.DeepDuplicateMode;
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}

declare namespace _GDNativeEnums.Sky {
  const enum RadianceSize {
    RADIANCE_SIZE_32 = 0,
    RADIANCE_SIZE_64 = 1,
    RADIANCE_SIZE_128 = 2,
    RADIANCE_SIZE_256 = 3,
    RADIANCE_SIZE_512 = 4,
    RADIANCE_SIZE_1024 = 5,
    RADIANCE_SIZE_2048 = 6,
    RADIANCE_SIZE_MAX = 7,
  }
  const enum ProcessMode {
    PROCESS_MODE_AUTOMATIC = 0,
    PROCESS_MODE_QUALITY = 1,
    PROCESS_MODE_INCREMENTAL = 2,
    PROCESS_MODE_REALTIME = 3,
  }
}
