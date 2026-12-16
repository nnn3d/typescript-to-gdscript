// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** Imports an image as a streaming-capable texture for dynamic mipmap loading. */
declare class ResourceImporterStreamedTexture extends ResourceImporter {
  /**
   * Controls how color channels should be used in the imported texture.
   * **sRGB Friendly:** Prevents the R and RG color formats from being used, as they do not support nonlinear sRGB encoding.
   * **Optimized:** Allows the RG color format to be used if the texture does not use the blue channel. This reduces memory usage if the texture's blue channel can be discarded (all pixels must have a blue value of `0`).
   */
  'compress/channel_pack': int;
  /**
   * Controls how VRAM compression should be performed for HDR images.
   * **Disabled:** Never use VRAM compression for HDR textures, regardless of whether they're opaque or transparent. Instead, the texture is converted to RGBE9995 (9-bits per channel + 5-bit exponent = 32 bits per pixel) to reduce memory usage compared to a half-float or single-precision float image format.
   * **Opaque Only:** Only uses VRAM compression for opaque HDR textures. This is due to a limitation of HDR formats, as there is no VRAM-compressed HDR format that supports transparency at the same time.
   * **Always:** Force VRAM compression even for HDR textures with an alpha channel. To perform this, the alpha channel is discarded on import.
   * **Note:** Only effective on Radiance HDR (`.hdr`) and OpenEXR (`.exr`) images.
   */
  'compress/hdr_compression': int;
  /**
   * If `true`, uses BPTC compression on desktop platforms and ASTC compression on mobile platforms. When using BPTC, BC7 is used for SDR textures and BC6H is used for HDR textures.
   * If `false`, uses the faster but lower-quality S3TC compression on desktop platforms and ETC2 on mobile/web platforms. When using S3TC, DXT1 (BC1) is used for opaque textures and DXT5 (BC3) is used for transparent or normal map (RGTC) textures.
   * BPTC and ASTC support VRAM compression for HDR textures, but S3TC and ETC2 do not (see {@link compress/hdr_compression}).
   */
  'compress/high_quality': boolean;
  /**
   * When using a texture as normal map, only the red and green channels are required. Given regular texture compression algorithms produce artifacts that don't look that nice in normal maps, the RGTC compression format is the best fit for this data. Forcing this option to Enable will make Godot import the image as RGTC compressed. By default, it's set to Detect. This means that if the texture is ever detected to be used as a normal map, it will be changed to Enable and reimported automatically.
   */
  'compress/normal_map': int;
  /**
   * The color channel to consider as a roughness map in this texture. Only effective if Roughness > Src Normal is not empty.
   */
  'roughness/mode': int;
  /**
   * The path to the texture to consider as a normal map for roughness filtering on import. Specifying this can help decrease specular aliasing slightly in 3D.
   */
  'roughness/src_normal': string;
  /**
   * The maximum LOD (mipmap level) that can be loaded for this texture. Lower values allow higher resolution. A value of `0` uses the global setting from {@link ProjectSettings.rendering/textures/streaming/max_lod}. Values `1` to `14` correspond to LOD levels `0` to `13`.
   */
  'streaming/max_lod_override': int;
  /**
   * The minimum LOD (mipmap level) the texture starts at when loaded. Higher values result in lower initial resolution. A value of `0` uses the global setting from {@link ProjectSettings.rendering/textures/streaming/min_lod}. Values `1` to `14` correspond to LOD levels `0` to `13`.
   */
  'streaming/min_lod_override': int;
}

declare namespace ResourceImporterStreamedTexture {
  export type ImportOrder = _GDNativeEnums.ResourceImporter.ImportOrder;
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}
