// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/**
 * Imports a 3-dimensional texture ({@link Texture3D}), a {@link Texture2DArray}, a {@link Cubemap} or a {@link CubemapArray}.
 */
declare class ResourceImporterLayeredTexture extends ResourceImporter {
  /**
   * Controls how color channels should be used in the imported texture.
   * **sRGB Friendly:**, prevents the R and RG color formats from being used, as they do not support nonlinear sRGB encoding.
   * **Optimized:**, allows the RG color format to be used if the texture does not use the blue channel. This reduces memory usage if the texture's blue channel can be discarded (all pixels must have a blue value of `0`).
   * **Normal Map (RG Channels):** This forces all layers from the texture to be imported with the RG color format, with only the red and green channels preserved. RGTC (Red-Green Texture Compression) compression is able to preserve its detail much better, while using the same amount of memory as a standard RGBA VRAM-compressed texture. This only has an effect on textures with the VRAM Compressed or Basis Universal compression modes. This mode is only available in layered textures ({@link Cubemap}, {@link CubemapArray}, {@link Texture2DArray} and {@link Texture3D}).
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
   * Controls the priorities of the VRAM compression when {@link compress/high_quality} is enabled.
   * **Automatic:** Automatically adjusts the quality level based on the number of unique color channels present in the image. For ASTC, this corresponds to picking 8×8 when only one channel is detected (R, L), 6×6 when two channels are detected (RG, LA), and 4×4 in all other cases.
   * **Max Quality:** Prioritizes highest quality over compression. For ASTC, this corresponds to using a 4×4 block size.
   * **Compressed:** Prioritizes some compression over quality. For ASTC, this corresponds to using a 6×6 block size.
   * **Max Compression:** Prioritizes highest compression over quality. For ASTC, this corresponds to using an 8×8 block size.
   * **Note:** Currently, only the ASTC compressor uses this setting. Other compressors will ignore it.
   */
  'compress/high_quality_mode': int;
  /**
   * The quality to use when using the **Lossy** compression mode. Higher values result in better quality, at the cost of larger file sizes. Lossy quality does not affect memory usage of the imported texture, only its file size on disk.
   */
  'compress/lossy_quality': float;
  /**
   * The compression mode to use. Each compression mode provides a different tradeoff:
   * **Lossless**: Original quality, high memory usage, high size on disk, fast import.
   * **Lossy:** Reduced quality, high memory usage, low size on disk, fast import.
   * **VRAM Compressed:** Reduced quality, low memory usage, low size on disk, slowest import. Only use for textures in 3D scenes, not for 2D elements.
   * **VRAM Uncompressed:** Original quality, high memory usage, highest size on disk, fastest import.
   * **Basis Universal:** Reduced quality, low memory usage, lowest size on disk, slow import. Only use for textures in 3D scenes, not for 2D elements.
   * See Compress mode ($DOCS_URL/tutorials/assets_pipeline/importing_images.html#compress-mode) in the manual for more details.
   */
  'compress/mode': int;
  /**
   * If greater than or equal to `0.01`, enables Rate-Distortion Optimization (RDO) to reduce file size. Higher values result in smaller file sizes but lower quality.
   * **Note:** Enabling RDO makes encoding times significantly longer, especially when the image is large.
   * See also {@link ProjectSettings.rendering/textures/basis_universal/rdo_dict_size} and {@link ProjectSettings.rendering/textures/basis_universal/zstd_supercompression_level} if you want to reduce the file size further.
   */
  'compress/rdo_quality_loss': float;
  /** The UASTC encoding level. Higher values result in better quality but make encoding times longer. */
  'compress/uastc_level': int;
  /**
   * If `true`, smaller versions of the texture are generated on import. For example, a 64×64 texture will generate 6 mipmaps (32×32, 16×16, 8×8, 4×4, 2×2, 1×1). This has several benefits:
   * - Textures will not become grainy in the distance (in 3D), or if scaled down due to {@link Camera2D} zoom or {@link CanvasItem} scale (in 2D).
   * - Performance will improve if the texture is displayed in the distance, since sampling smaller versions of the original texture is faster and requires less memory bandwidth.
   * The downside of mipmaps is that they increase memory usage by roughly 33% (for {@link Texture2DArray}, {@link Cubemap} and {@link CubemapArray}) or 14% (for {@link Texture3D}).
   * It's recommended to enable mipmaps in 3D. However, in 2D, this should only be enabled if your project visibly benefits from having mipmaps enabled. If the camera never zooms out significantly, there won't be a benefit to enabling mipmaps but memory usage will increase.
   */
  'mipmaps/generate': boolean;
  /** Unimplemented. This currently has no effect when changed. */
  'mipmaps/limit': int;
  /**
   * Controls how the cubemap's texture is internally laid out. When using high-resolution cubemaps, **2×3** and **3×2** are less prone to exceeding hardware texture size limits compared to **1×6** and **6×1**.
   */
  'slices/arrangement': int;
}

declare namespace ResourceImporterLayeredTexture {
  export type ImportOrder = _GDNativeEnums.ResourceImporter.ImportOrder;
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}
