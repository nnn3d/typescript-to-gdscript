// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** Image datatype. */
declare class Image extends Resource {
  /** Holds all the image's color data in a given format. See {@link Format} constants. */
  data: Dictionary;
  _set_data(value: Dictionary): void;
  _get_data(): Dictionary;

  /**
   * Adjusts this image's `brightness`, `contrast`, and `saturation` by the given values. Does not work if the image is compressed (see {@link is_compressed}).
   */
  adjust_bcs(brightness: float, contrast: float, saturation: float): void;
  /**
   * Alpha-blends `src_rect` from `src` image to this image at coordinates `dst`, clipped accordingly to both image bounds. This image and `src` image **must** have the same format. `src_rect` with non-positive size is treated as empty.
   * **Note:** Simultaneously reading and writing to the same image reference may lead to unexpected results.
   */
  blend_rect(src: Image, src_rect: Rect2i | Rect2, dst: Vector2i | Vector2): void;
  /**
   * Alpha-blends `src_rect` from `src` image to this image using `mask` image at coordinates `dst`, clipped accordingly to both image bounds. Alpha channels are required for both `src` and `mask`. `dst` pixels and `src` pixels will blend if the corresponding mask pixel's alpha value is not 0. This image and `src` image **must** have the same format. `src` image and `mask` image **must** have the same size (width and height) but they can have different formats. `src_rect` with non-positive size is treated as empty.
   */
  blend_rect_mask(src: Image, mask: Image, src_rect: Rect2i | Rect2, dst: Vector2i | Vector2): void;
  /**
   * Copies `src_rect` from `src` image to this image at coordinates `dst`, clipped accordingly to both image bounds. This image and `src` image **must** have the same format. `src_rect` with non-positive size is treated as empty.
   * **Note:** The alpha channel data in `src` will overwrite the corresponding data in this image at the target position. To blend alpha channels, use {@link blend_rect} instead.
   */
  blit_rect(src: Image, src_rect: Rect2i | Rect2, dst: Vector2i | Vector2): void;
  /**
   * Blits `src_rect` area from `src` image to this image at the coordinates given by `dst`, clipped accordingly to both image bounds. `src` pixel is copied onto `dst` if the corresponding `mask` pixel's alpha value is not 0. This image and `src` image **must** have the same format. `src` image and `mask` image **must** have the same size (width and height) but they can have different formats. `src_rect` with non-positive size is treated as empty.
   */
  blit_rect_mask(src: Image, mask: Image, src_rect: Rect2i | Rect2, dst: Vector2i | Vector2): void;
  /**
   * Converts a bump map to a normal map. A bump map provides a height offset per-pixel, while a normal map provides a normal direction per pixel.
   */
  bump_map_to_normal_map(bump_scale?: float): void;
  /** Removes the image's mipmaps. */
  clear_mipmaps(): void;
  /**
   * Compresses the image with a VRAM-compressed format to use less memory. Can not directly access pixel data while the image is compressed. Returns error if the chosen compression mode is not available.
   * The `source` parameter helps to pick the best compression method for DXT and ETC2 formats. It is ignored for ASTC compression.
   * The `profile` lets the user pick whether the compression should prioritize quality or a smaller size. Only ASTC compression uses this currently.
   * **Note:** {@link compress} is only supported in editor builds. When run in an exported project, this method always returns {@link ERR_UNAVAILABLE}.
   */
  compress(mode: _GDNativeEnums.Image.CompressMode, source?: _GDNativeEnums.Image.CompressSource, profile?: _GDNativeEnums.Image.CompressProfile): Error;
  /**
   * Compresses the image with a VRAM-compressed format to use less memory. Can not directly access pixel data while the image is compressed. Returns error if the chosen compression mode is not available.
   * This is an alternative to {@link compress} that lets the user supply the channels used in order for the compressor to pick the best DXT, ETC2, and ASTC formats. For other formats (non DXT, ETC2, or ASTC), this argument is ignored.
   * The `profile` lets the user pick whether the compression should prioritize quality or a smaller size. Only ASTC compression uses this currently.
   * **Note:** {@link compress_from_channels} is only supported in editor builds. When run in an exported project, this method always returns {@link ERR_UNAVAILABLE}.
   */
  compress_from_channels(mode: _GDNativeEnums.Image.CompressMode, channels: _GDNativeEnums.Image.UsedChannels, profile?: _GDNativeEnums.Image.CompressProfile): Error;
  /**
   * Compute image metrics on the current image and the compared image. This can be used to calculate the similarity between two images.
   * The dictionary contains `max`, `mean`, `mean_squared`, `root_mean_squared` and `peak_snr`.
   */
  compute_image_metrics(compared_image: Image, use_luma: boolean): Dictionary;
  /** Converts this image's format to the given `format`. */
  convert(format: _GDNativeEnums.Image.Format): void;
  /** Copies `src` image to this image. */
  copy_from(src: Image): void;
  /**
   * Creates an empty image of the given size and format. If `use_mipmaps` is `true`, generates mipmaps for this image (see {@link generate_mipmaps}).
   */
  static create(width: int, height: int, use_mipmaps: boolean, format: _GDNativeEnums.Image.Format): Image;
  /**
   * Creates an empty image of the given size and format. If `use_mipmaps` is `true`, generates mipmaps for this image (see {@link generate_mipmaps}).
   */
  static create_empty(width: int, height: int, use_mipmaps: boolean, format: _GDNativeEnums.Image.Format): Image;
  /**
   * Creates a new image of the given size and format. Fills the image with the given raw data. If `use_mipmaps` is `true`, loads the mipmaps for this image from `data`. See {@link generate_mipmaps}.
   */
  static create_from_data(width: int, height: int, use_mipmaps: boolean, format: _GDNativeEnums.Image.Format, data: PackedByteArray | Array<unknown>): Image;
  /**
   * Crops the image to the given `width` and `height`. If the specified size is larger than the current size, the extra area is filled with black pixels.
   */
  crop(width: int, height: int): void;
  /**
   * Decompresses the image if it is VRAM-compressed in a supported format. This increases memory utilization, but allows modifying the image. Returns {@link OK} if the format is supported, otherwise {@link ERR_UNAVAILABLE}. All VRAM-compressed formats supported by Godot can be decompressed with this method, except {@link FORMAT_ETC2_R11S}, {@link FORMAT_ETC2_RG11S}, and {@link FORMAT_ETC2_RGB8A1}.
   */
  decompress(): Error;
  /**
   * Returns {@link ALPHA_BLEND} if the image has data for alpha values. Returns {@link ALPHA_BIT} if all the alpha values are stored in a single bit. Returns {@link ALPHA_NONE} if no data for alpha values is found.
   */
  detect_alpha(): _GDNativeEnums.Image.AlphaMode;
  /**
   * Returns the color channels used by this image. If the image is compressed, the original `source` must be specified.
   */
  detect_used_channels(source?: _GDNativeEnums.Image.CompressSource): _GDNativeEnums.Image.UsedChannels;
  /** Fills the image with `color`. */
  fill(color: Color): void;
  /** Fills `rect` with `color`. */
  fill_rect(rect: Rect2i | Rect2, color: Color): void;
  /** Blends low-alpha pixels with nearby pixels. */
  fix_alpha_edges(): void;
  /** Flips the image horizontally. */
  flip_x(): void;
  /** Flips the image vertically. */
  flip_y(): void;
  /**
   * Generates mipmaps for the image. Mipmaps are precalculated lower-resolution copies of the image that are automatically used if the image needs to be scaled down when rendered. They help improve image quality and performance when rendering. This method returns an error if the image is compressed, in a custom format, or if the image's width/height is `0`. Enabling `renormalize` when generating mipmaps for normal map textures will make sure all resulting vector values are normalized.
   * It is possible to check if the image has mipmaps by calling {@link has_mipmaps} or {@link get_mipmap_count}. Calling {@link generate_mipmaps} on an image that already has mipmaps will replace existing mipmaps in the image.
   * If `preserve_alpha_test_coverage` is `true` it automatically adjusts alpha values to maintain consistent coverage when alpha testing is used. This is especially useful for hair, foliage, or other alpha-tested materials, as it prevents fading or popping artifacts across mipmap levels (LODs). This option is intended for color textures and clamps the alpha channel in the 0.0 - 1.0 range.
   * The `alpha_test_threshold` parameter is the alpha threshold used when preserving alpha test coverage across mipmap levels. The coverage is measured at mipmap 0 using the setting and the lower mipmaps are adjusted to match that coverage. Higher values preserve more detail, lower values create softer edges. Note that this threshold is independent from the `Alpha Scissor Threshold` set on the material and they both may need to be tuned for optimal results.
   */
  generate_mipmaps(renormalize?: boolean, preserve_alpha_test_coverage?: boolean, alpha_test_threshold?: float): Error;
  /** Returns a copy of the image's raw data. */
  get_data(): PackedByteArray;
  /** Returns size (in bytes) of the image's raw data. */
  get_data_size(): int;
  /** Returns this image's format. */
  get_format(): _GDNativeEnums.Image.Format;
  /** Returns the image's height. */
  get_height(): int;
  /**
   * Returns the number of mipmap levels or 0 if the image has no mipmaps. The largest main level image is not counted as a mipmap level by this method, so if you want to include it you can add 1 to this count.
   */
  get_mipmap_count(): int;
  /**
   * Returns the offset where the image's mipmap with index `mipmap` is stored in the {@link data} dictionary.
   */
  get_mipmap_offset(mipmap: int): int;
  /**
   * Returns the color of the pixel at `(x, y)`.
   * This is the same as {@link get_pixelv}, but with two integer arguments instead of a {@link Vector2i} argument.
   */
  get_pixel(x: int, y: int): Color;
  /**
   * Returns the color of the pixel at `point`.
   * This is the same as {@link get_pixel}, but with a {@link Vector2i} argument instead of two integer arguments.
   */
  get_pixelv(point: Vector2i | Vector2): Color;
  /** Returns a new {@link Image} that is a copy of this {@link Image}'s area specified with `region`. */
  get_region(region: Rect2i | Rect2): Image | null;
  /** Returns the image's size (width and height). */
  get_size(): Vector2i;
  /**
   * Returns a {@link Rect2i} enclosing the visible portion of the image, considering each pixel with a non-zero alpha channel as visible.
   */
  get_used_rect(): Rect2i;
  /** Returns the image's width. */
  get_width(): int;
  /** Returns `true` if the image has generated mipmaps. */
  has_mipmaps(): boolean;
  /** Returns `true` if the image is compressed. */
  is_compressed(): boolean;
  /** Returns `true` if the image has no data. */
  is_empty(): boolean;
  /**
   * Returns `true` if all the image's pixels have an alpha value of 0. Returns `false` if any pixel has an alpha value higher than 0.
   */
  is_invisible(): boolean;
  /**
   * Converts the entire image from linear encoding to nonlinear sRGB encoding. Only works on images with {@link FORMAT_RGB8}, {@link FORMAT_RGBA8}, {@link FORMAT_RGBH}, or {@link FORMAT_RGBAH} format.
   */
  linear_to_srgb(): void;
  /**
   * Loads an image from file `path`. See Supported image formats ($DOCS_URL/tutorials/assets_pipeline/importing_images.html#supported-image-formats) for a list of supported image formats and limitations.
   * **Warning:** This method should only be used in the editor or in cases when you need to load external images at run-time, such as images located at the `user://` directory, and may not work in exported projects.
   * See also {@link ImageTexture} description for usage examples.
   */
  load(path: string | NodePath): Error;
  /**
   * Loads an image from the binary contents of a BMP file.
   * **Note:** Godot's BMP module doesn't support 16-bit per pixel images. Only 1-bit, 4-bit, 8-bit, 24-bit, and 32-bit per pixel images are supported.
   * **Note:** This method is only available in engine builds with the BMP module enabled. By default, the BMP module is enabled, but it can be disabled at build-time using the `module_bmp_enabled=no` SCons option.
   */
  load_bmp_from_buffer(buffer: PackedByteArray | Array<unknown>): Error;
  /**
   * Loads an image from the binary contents of a DDS file.
   * **Note:** This method is only available in engine builds with the DDS module enabled. By default, the DDS module is enabled, but it can be disabled at build-time using the `module_dds_enabled=no` SCons option.
   */
  load_dds_from_buffer(buffer: PackedByteArray | Array<unknown>): Error;
  /** Loads an image from the binary contents of an OpenEXR file. */
  load_exr_from_buffer(buffer: PackedByteArray | Array<unknown>): Error;
  /** Creates a new {@link Image} and loads data from the specified file. */
  static load_from_file(path: string | NodePath): Image | null;
  /** Loads an image from the binary contents of a JPEG file. */
  load_jpg_from_buffer(buffer: PackedByteArray | Array<unknown>): Error;
  /**
   * Loads an image from the binary contents of a KTX (https://github.com/KhronosGroup/KTX-Software) file. Unlike most image formats, KTX can store VRAM-compressed data and embed mipmaps.
   * **Note:** Godot's libktx implementation only supports 2D images. Cubemaps, texture arrays, and de-padding are not supported.
   * **Note:** This method is only available in engine builds with the KTX module enabled. By default, the KTX module is enabled, but it can be disabled at build-time using the `module_ktx_enabled=no` SCons option.
   */
  load_ktx_from_buffer(buffer: PackedByteArray | Array<unknown>): Error;
  /** Loads an image from the binary contents of a PNG file. */
  load_png_from_buffer(buffer: PackedByteArray | Array<unknown>): Error;
  /**
   * Loads an image from the UTF-8 binary contents of an **uncompressed** SVG file (**.svg**).
   * **Note:** Beware when using compressed SVG files (like **.svgz**), they need to be `decompressed` before loading.
   * **Note:** This method is only available in engine builds with the SVG module enabled. By default, the SVG module is enabled, but it can be disabled at build-time using the `module_svg_enabled=no` SCons option.
   */
  load_svg_from_buffer(buffer: PackedByteArray | Array<unknown>, scale?: float): Error;
  /**
   * Loads an image from the string contents of an SVG file (**.svg**).
   * **Note:** This method is only available in engine builds with the SVG module enabled. By default, the SVG module is enabled, but it can be disabled at build-time using the `module_svg_enabled=no` SCons option.
   */
  load_svg_from_string(svg_str: string | NodePath, scale?: float): Error;
  /**
   * Loads an image from the binary contents of a TGA file.
   * **Note:** This method is only available in engine builds with the TGA module enabled. By default, the TGA module is enabled, but it can be disabled at build-time using the `module_tga_enabled=no` SCons option.
   */
  load_tga_from_buffer(buffer: PackedByteArray | Array<unknown>): Error;
  /** Loads an image from the binary contents of a WebP file. */
  load_webp_from_buffer(buffer: PackedByteArray | Array<unknown>): Error;
  /**
   * Converts the image's data to represent coordinates on a 3D plane. This is used when the image represents a normal map. A normal map can add lots of detail to a 3D surface without increasing the polygon count.
   */
  normal_map_to_xy(): void;
  /**
   * Multiplies color values with alpha values. Resulting color values for a pixel are `(color * alpha)/256`. See also {@link CanvasItemMaterial.blend_mode}.
   */
  premultiply_alpha(): void;
  /**
   * Resizes the image to the given `width` and `height`. New pixels are calculated using the `interpolation` mode defined via {@link Interpolation} constants.
   * **Note:** If the image's format is {@link FORMAT_RGBA4444}, {@link FORMAT_RGB565}, or {@link FORMAT_RGBE9995}, it will be temporarily converted to either {@link FORMAT_RGBA8} or {@link FORMAT_RGBAH}. This can affect the quality of the resized image.
   */
  resize(width: int, height: int, interpolation?: _GDNativeEnums.Image.Interpolation): void;
  /**
   * Resizes the image to the nearest power of 2 for the width and height. If `square` is `true`, sets width and height to be the same. New pixels are calculated using the `interpolation` mode defined via {@link Interpolation} constants.
   */
  resize_to_po2(square?: boolean, interpolation?: _GDNativeEnums.Image.Interpolation): void;
  /**
   * Converts a standard linear RGBE (Red Green Blue Exponent) image to an image that uses nonlinear sRGB encoding.
   */
  rgbe_to_srgb(): Image | null;
  /**
   * Rotates the image in the specified `direction` by `90` degrees. The width and height of the image must be greater than `1`. If the width and height are not equal, the image will be resized.
   */
  rotate_90(direction: ClockDirection): void;
  /** Rotates the image by `180` degrees. The width and height of the image must be greater than `1`. */
  rotate_180(): void;
  /**
   * Saves the image as a DDS (DirectDraw Surface) file to `path`. DDS is a container format that can store textures in various compression formats, such as DXT1, DXT5, or BC7. This function will return {@link ERR_UNAVAILABLE} if Godot was compiled without the DDS module.
   * **Note:** The DDS module may be disabled in certain builds, which means {@link save_dds} will return {@link ERR_UNAVAILABLE} when it is called from an exported project.
   */
  save_dds(path: string | NodePath): Error;
  /**
   * Saves the image as a DDS (DirectDraw Surface) file to a byte array. DDS is a container format that can store textures in various compression formats, such as DXT1, DXT5, or BC7. This function will return an empty byte array if Godot was compiled without the DDS module.
   * **Note:** The DDS module may be disabled in certain builds, which means {@link save_dds_to_buffer} will return an empty byte array when it is called from an exported project.
   */
  save_dds_to_buffer(): PackedByteArray;
  /**
   * Saves the image as an EXR file to `path`. If `grayscale` is `true` and the image has only one channel, it will be saved explicitly as monochrome rather than one red channel. Set `color_image` to `true` when saving a color image, such as a screenshot. Negative values will be included when `color_image` is `false`, which may be useful for saving raw floating point data such as a lightmap that includes negative light information. Color component values in the resulting EXR file will not exceed `max_linear_value` if `max_linear_value` is not negative. This function will return {@link ERR_UNAVAILABLE} if Godot was compiled without the TinyEXR module.
   * When saving screenshots of a project that uses HDR output, use {@link Window.get_output_max_linear_value} for `max_linear_value`.
   */
  save_exr(path: string | NodePath, grayscale?: boolean, color_image?: boolean, max_linear_value?: float): Error;
  /**
   * Saves the image as an EXR file to a byte array. If `grayscale` is `true` and the image has only one channel, it will be saved explicitly as monochrome rather than one red channel. Set `color_image` to `true` when saving a color image, such as a screenshot. Negative values will be included when `color_image` is `false`, which may be useful for saving raw floating point data such as a lightmap that includes negative light information. Color component values in the resulting EXR file will not exceed `max_linear_value` if `max_linear_value` is not negative. This function will return an empty byte array if Godot was compiled without the TinyEXR module.
   * When saving screenshots of a project that uses HDR output, use {@link Window.get_output_max_linear_value} for `max_linear_value`.
   */
  save_exr_to_buffer(grayscale?: boolean, color_image?: boolean, max_linear_value?: float): PackedByteArray;
  /**
   * Saves the image as a JPEG file to `path` with the specified `quality` between `0.01` and `1.0` (inclusive). Higher `quality` values result in better-looking output at the cost of larger file sizes. Recommended `quality` values are between `0.75` and `0.90`. Even at quality `1.00`, JPEG compression remains lossy.
   * **Note:** JPEG does not save an alpha channel. If the {@link Image} contains an alpha channel, the image will still be saved, but the resulting JPEG file won't contain the alpha channel.
   */
  save_jpg(path: string | NodePath, quality?: float): Error;
  /**
   * Saves the image as a JPEG file to a byte array with the specified `quality` between `0.01` and `1.0` (inclusive). Higher `quality` values result in better-looking output at the cost of larger byte array sizes (and therefore memory usage). Recommended `quality` values are between `0.75` and `0.90`. Even at quality `1.00`, JPEG compression remains lossy.
   * **Note:** JPEG does not save an alpha channel. If the {@link Image} contains an alpha channel, the image will still be saved, but the resulting byte array won't contain the alpha channel.
   */
  save_jpg_to_buffer(quality?: float): PackedByteArray;
  /** Saves the image as a PNG file to the file at `path`. */
  save_png(path: string | NodePath): Error;
  /** Saves the image as a PNG file to a byte array. */
  save_png_to_buffer(): PackedByteArray;
  /**
   * Saves the image as a WebP (Web Picture) file to the file at `path`. By default it will save lossless. If `lossy` is `true`, the image will be saved lossy, using the `quality` setting between `0.0` and `1.0` (inclusive). Lossless WebP offers more efficient compression than PNG.
   * **Note:** The WebP format is limited to a size of 16383×16383 pixels, while PNG can save larger images.
   */
  save_webp(path: string | NodePath, lossy?: boolean, quality?: float): Error;
  /**
   * Saves the image as a WebP (Web Picture) file to a byte array. By default it will save lossless. If `lossy` is `true`, the image will be saved lossy, using the `quality` setting between `0.0` and `1.0` (inclusive). Lossless WebP offers more efficient compression than PNG.
   * **Note:** The WebP format is limited to a size of 16383×16383 pixels, while PNG can save larger images.
   */
  save_webp_to_buffer(lossy?: boolean, quality?: float): PackedByteArray;
  /** Overwrites data of an existing {@link Image}. Non-static equivalent of {@link create_from_data}. */
  set_data(width: int, height: int, use_mipmaps: boolean, format: _GDNativeEnums.Image.Format, data: PackedByteArray | Array<unknown>): void;
  /**
   * Sets the {@link Color} of the pixel at `(x, y)` to `color`.
   * This is the same as {@link set_pixelv}, but with a two integer arguments instead of a {@link Vector2i} argument.
   * **Note:** Depending on the image's format, the color set here may be clamped or lose precision. Do not assume the color returned by {@link get_pixel} to be identical to the one set here; any comparisons will likely need to use an approximation like {@link Color.is_equal_approx}.
   * **Note:** On grayscale image formats, only the red channel of `color` is used (and alpha if relevant). The green and blue channels are ignored.
   */
  set_pixel(x: int, y: int, color: Color): void;
  /**
   * Sets the {@link Color} of the pixel at `point` to `color`.
   * This is the same as {@link set_pixel}, but with a {@link Vector2i} argument instead of two integer arguments.
   * **Note:** Depending on the image's format, the color set here may be clamped or lose precision. Do not assume the color returned by {@link get_pixelv} to be identical to the one set here; any comparisons will likely need to use an approximation like {@link Color.is_equal_approx}.
   * **Note:** On grayscale image formats, only the red channel of `color` is used (and alpha if relevant). The green and blue channels are ignored.
   */
  set_pixelv(point: Vector2i | Vector2, color: Color): void;
  /** Shrinks the image by a factor of 2 on each axis (this divides the pixel count by 4). */
  shrink_x2(): void;
  /**
   * Converts the raw data from nonlinear sRGB encoding to linear encoding. Only works on images with {@link FORMAT_RGB8}, {@link FORMAT_RGBA8}, {@link FORMAT_RGBH}, or {@link FORMAT_RGBAH} format.
   * **Note:** The 8-bit formats are not suitable for storing linearly encoded values; a significant amount of color information will be lost in darker values. Use this function on images that use a floating point format instead.
   */
  srgb_to_linear(): void;

  // enum Format
  /** Texture format with a single 8-bit depth representing luminance. */
  static readonly FORMAT_L8: _GDNativeEnums.Image.Format;
  /** OpenGL texture format with two values, luminance and alpha each stored with 8 bits. */
  static readonly FORMAT_LA8: _GDNativeEnums.Image.Format;
  /** OpenGL texture format `RED` with a single component and a bitdepth of 8. */
  static readonly FORMAT_R8: _GDNativeEnums.Image.Format;
  /** OpenGL texture format `RG` with two components and a bitdepth of 8 for each. */
  static readonly FORMAT_RG8: _GDNativeEnums.Image.Format;
  /**
   * OpenGL texture format `RGB` with three components, each with a bitdepth of 8.
   * **Note:** When creating an {@link ImageTexture}, a nonlinear sRGB to linear encoding conversion is performed.
   */
  static readonly FORMAT_RGB8: _GDNativeEnums.Image.Format;
  /**
   * OpenGL texture format `RGBA` with four components, each with a bitdepth of 8.
   * **Note:** When creating an {@link ImageTexture}, a nonlinear sRGB to linear encoding conversion is performed.
   */
  static readonly FORMAT_RGBA8: _GDNativeEnums.Image.Format;
  /** OpenGL texture format `RGBA` with four components, each with a bitdepth of 4. */
  static readonly FORMAT_RGBA4444: _GDNativeEnums.Image.Format;
  /**
   * OpenGL texture format `RGB` with three components. Red and blue have a bitdepth of 5, and green has a bitdepth of 6.
   */
  static readonly FORMAT_RGB565: _GDNativeEnums.Image.Format;
  /** OpenGL texture format `GL_R32F` where there's one component, a 32-bit floating-point value. */
  static readonly FORMAT_RF: _GDNativeEnums.Image.Format;
  /**
   * OpenGL texture format `GL_RG32F` where there are two components, each a 32-bit floating-point values.
   */
  static readonly FORMAT_RGF: _GDNativeEnums.Image.Format;
  /**
   * OpenGL texture format `GL_RGB32F` where there are three components, each a 32-bit floating-point values.
   */
  static readonly FORMAT_RGBF: _GDNativeEnums.Image.Format;
  /**
   * OpenGL texture format `GL_RGBA32F` where there are four components, each a 32-bit floating-point values.
   */
  static readonly FORMAT_RGBAF: _GDNativeEnums.Image.Format;
  /**
   * OpenGL texture format `GL_R16F` where there's one component, a 16-bit "half-precision" floating-point value.
   */
  static readonly FORMAT_RH: _GDNativeEnums.Image.Format;
  /**
   * OpenGL texture format `GL_RG16F` where there are two components, each a 16-bit "half-precision" floating-point value.
   */
  static readonly FORMAT_RGH: _GDNativeEnums.Image.Format;
  /**
   * OpenGL texture format `GL_RGB16F` where there are three components, each a 16-bit "half-precision" floating-point value.
   */
  static readonly FORMAT_RGBH: _GDNativeEnums.Image.Format;
  /**
   * OpenGL texture format `GL_RGBA16F` where there are four components, each a 16-bit "half-precision" floating-point value.
   */
  static readonly FORMAT_RGBAH: _GDNativeEnums.Image.Format;
  /**
   * A special OpenGL texture format where the three color components have 9 bits of precision and all three share a single 5-bit exponent.
   */
  static readonly FORMAT_RGBE9995: _GDNativeEnums.Image.Format;
  /**
   * The S3TC (https://en.wikipedia.org/wiki/S3_Texture_Compression) texture format that uses Block Compression 1, and is the smallest variation of S3TC, only providing 1 bit of alpha and color data being premultiplied with alpha.
   * **Note:** When creating an {@link ImageTexture}, a nonlinear sRGB to linear encoding conversion is performed.
   */
  static readonly FORMAT_DXT1: _GDNativeEnums.Image.Format;
  /**
   * The S3TC (https://en.wikipedia.org/wiki/S3_Texture_Compression) texture format that uses Block Compression 2, and color data is interpreted as not having been premultiplied by alpha. Well suited for images with sharp alpha transitions between translucent and opaque areas.
   * **Note:** When creating an {@link ImageTexture}, a nonlinear sRGB to linear encoding conversion is performed.
   */
  static readonly FORMAT_DXT3: _GDNativeEnums.Image.Format;
  /**
   * The S3TC (https://en.wikipedia.org/wiki/S3_Texture_Compression) texture format also known as Block Compression 3 or BC3 that contains 64 bits of alpha channel data followed by 64 bits of DXT1-encoded color data. Color data is not premultiplied by alpha, same as DXT3. DXT5 generally produces superior results for transparent gradients compared to DXT3.
   * **Note:** When creating an {@link ImageTexture}, a nonlinear sRGB to linear encoding conversion is performed.
   */
  static readonly FORMAT_DXT5: _GDNativeEnums.Image.Format;
  /**
   * Texture format that uses Red Green Texture Compression (https://www.khronos.org/opengl/wiki/Red_Green_Texture_Compression), normalizing the red channel data using the same compression algorithm that DXT5 uses for the alpha channel.
   */
  static readonly FORMAT_RGTC_R: _GDNativeEnums.Image.Format;
  /**
   * Texture format that uses Red Green Texture Compression (https://www.khronos.org/opengl/wiki/Red_Green_Texture_Compression), normalizing the red and green channel data using the same compression algorithm that DXT5 uses for the alpha channel.
   */
  static readonly FORMAT_RGTC_RG: _GDNativeEnums.Image.Format;
  /**
   * Texture format that uses BPTC (https://www.khronos.org/opengl/wiki/BPTC_Texture_Compression) compression with unsigned normalized RGBA components.
   * **Note:** When creating an {@link ImageTexture}, a nonlinear sRGB to linear encoding conversion is performed.
   */
  static readonly FORMAT_BPTC_RGBA: _GDNativeEnums.Image.Format;
  /**
   * Texture format that uses BPTC (https://www.khronos.org/opengl/wiki/BPTC_Texture_Compression) compression with signed floating-point RGB components.
   */
  static readonly FORMAT_BPTC_RGBF: _GDNativeEnums.Image.Format;
  /**
   * Texture format that uses BPTC (https://www.khronos.org/opengl/wiki/BPTC_Texture_Compression) compression with unsigned floating-point RGB components.
   */
  static readonly FORMAT_BPTC_RGBFU: _GDNativeEnums.Image.Format;
  /**
   * Ericsson Texture Compression format 1 (https://en.wikipedia.org/wiki/Ericsson_Texture_Compression#ETC1), also referred to as "ETC1", and is part of the OpenGL ES graphics standard. This format cannot store an alpha channel.
   */
  static readonly FORMAT_ETC: _GDNativeEnums.Image.Format;
  /**
   * Ericsson Texture Compression format 2 (https://en.wikipedia.org/wiki/Ericsson_Texture_Compression#ETC2_and_EAC) (`R11_EAC` variant), which provides one channel of unsigned data.
   */
  static readonly FORMAT_ETC2_R11: _GDNativeEnums.Image.Format;
  /**
   * Ericsson Texture Compression format 2 (https://en.wikipedia.org/wiki/Ericsson_Texture_Compression#ETC2_and_EAC) (`SIGNED_R11_EAC` variant), which provides one channel of signed data.
   */
  static readonly FORMAT_ETC2_R11S: _GDNativeEnums.Image.Format;
  /**
   * Ericsson Texture Compression format 2 (https://en.wikipedia.org/wiki/Ericsson_Texture_Compression#ETC2_and_EAC) (`RG11_EAC` variant), which provides two channels of unsigned data.
   */
  static readonly FORMAT_ETC2_RG11: _GDNativeEnums.Image.Format;
  /**
   * Ericsson Texture Compression format 2 (https://en.wikipedia.org/wiki/Ericsson_Texture_Compression#ETC2_and_EAC) (`SIGNED_RG11_EAC` variant), which provides two channels of signed data.
   */
  static readonly FORMAT_ETC2_RG11S: _GDNativeEnums.Image.Format;
  /**
   * Ericsson Texture Compression format 2 (https://en.wikipedia.org/wiki/Ericsson_Texture_Compression#ETC2_and_EAC) (`RGB8` variant), which is a follow-up of ETC1 and compresses RGB888 data.
   * **Note:** When creating an {@link ImageTexture}, a nonlinear sRGB to linear encoding conversion is performed.
   */
  static readonly FORMAT_ETC2_RGB8: _GDNativeEnums.Image.Format;
  /**
   * Ericsson Texture Compression format 2 (https://en.wikipedia.org/wiki/Ericsson_Texture_Compression#ETC2_and_EAC) (`RGBA8`variant), which compresses RGBA8888 data with full alpha support.
   * **Note:** When creating an {@link ImageTexture}, a nonlinear sRGB to linear encoding conversion is performed.
   */
  static readonly FORMAT_ETC2_RGBA8: _GDNativeEnums.Image.Format;
  /**
   * Ericsson Texture Compression format 2 (https://en.wikipedia.org/wiki/Ericsson_Texture_Compression#ETC2_and_EAC) (`RGB8_PUNCHTHROUGH_ALPHA1` variant), which compresses RGBA data to make alpha either fully transparent or fully opaque.
   * **Note:** When creating an {@link ImageTexture}, a nonlinear sRGB to linear encoding conversion is performed.
   */
  static readonly FORMAT_ETC2_RGB8A1: _GDNativeEnums.Image.Format;
  /**
   * Ericsson Texture Compression format 2 (https://en.wikipedia.org/wiki/Ericsson_Texture_Compression#ETC2_and_EAC) (`RGBA8` variant), which compresses RA data and interprets it as two channels (red and green). See also {@link FORMAT_ETC2_RGBA8}.
   */
  static readonly FORMAT_ETC2_RA_AS_RG: _GDNativeEnums.Image.Format;
  /**
   * The S3TC (https://en.wikipedia.org/wiki/S3_Texture_Compression) texture format also known as Block Compression 3 or BC3, which compresses RA data and interprets it as two channels (red and green). See also {@link FORMAT_DXT5}.
   */
  static readonly FORMAT_DXT5_RA_AS_RG: _GDNativeEnums.Image.Format;
  /**
   * Adaptive Scalable Texture Compression (https://en.wikipedia.org/wiki/Adaptive_scalable_texture_compression). This implements the 4×4 (high quality) mode.
   */
  static readonly FORMAT_ASTC_4x4: _GDNativeEnums.Image.Format;
  /** Same format as {@link FORMAT_ASTC_4x4}, but with the hint to let the GPU know it is used for HDR. */
  static readonly FORMAT_ASTC_4x4_HDR: _GDNativeEnums.Image.Format;
  /**
   * Adaptive Scalable Texture Compression (https://en.wikipedia.org/wiki/Adaptive_scalable_texture_compression). This implements the 8×8 (low quality) mode.
   */
  static readonly FORMAT_ASTC_8x8: _GDNativeEnums.Image.Format;
  /** Same format as {@link FORMAT_ASTC_8x8}, but with the hint to let the GPU know it is used for HDR. */
  static readonly FORMAT_ASTC_8x8_HDR: _GDNativeEnums.Image.Format;
  /**
   * OpenGL texture format `GL_R16` where there's one component, a 16-bit unsigned normalized integer value. Since the value is normalized, each component is clamped between `0.0` and `1.0` (inclusive).
   * **Note:** Due to limited hardware support, it is mainly recommended to be used on desktop or console devices. It may be unsupported on mobile or web, and will consequently be converted to {@link FORMAT_RF}.
   */
  static readonly FORMAT_R16: _GDNativeEnums.Image.Format;
  /**
   * OpenGL texture format `GL_RG16` where there are two components, each a 16-bit unsigned normalized integer value. Since the value is normalized, each component is clamped between `0.0` and `1.0` (inclusive).
   * **Note:** Due to limited hardware support, it is mainly recommended to be used on desktop or console devices. It may be unsupported on mobile or web, and will consequently be converted to {@link FORMAT_RGF}.
   */
  static readonly FORMAT_RG16: _GDNativeEnums.Image.Format;
  /**
   * OpenGL texture format `GL_RGB16` where there are three components, each a 16-bit unsigned normalized integer value. Since the value is normalized, each component is clamped between `0.0` and `1.0` (inclusive).
   * **Note:** Due to limited hardware support, it is mainly recommended to be used on desktop or console devices. It may be unsupported on mobile or web, and will consequently be converted to {@link FORMAT_RGBF}.
   */
  static readonly FORMAT_RGB16: _GDNativeEnums.Image.Format;
  /**
   * OpenGL texture format `GL_RGBA16` where there are four components, each a 16-bit unsigned normalized integer value. Since the value is normalized, each component is clamped between `0.0` and `1.0` (inclusive).
   * **Note:** Due to limited hardware support, it is mainly recommended to be used on desktop or console devices. It may be unsupported on mobile or web, and will consequently be converted to {@link FORMAT_RGBAF}.
   */
  static readonly FORMAT_RGBA16: _GDNativeEnums.Image.Format;
  /**
   * OpenGL texture format `GL_R16UI` where there's one component, a 16-bit unsigned integer value. Each component is clamped between `0` and `65535` (inclusive).
   * **Note:** When used in a shader, the texture requires usage of `usampler` samplers. Additionally, it only supports nearest-neighbor filtering under the Compatibility renderer.
   * **Note:** When sampling using {@link Image.get_pixel}, returned {@link Color}s have to be divided by `65535` to get the correct color value.
   */
  static readonly FORMAT_R16I: _GDNativeEnums.Image.Format;
  /**
   * OpenGL texture format `GL_RG16UI` where there are two components, each a 16-bit unsigned integer value. Each component is clamped between `0` and `65535` (inclusive).
   * **Note:** When used in a shader, the texture requires usage of `usampler` samplers. Additionally, it only supports nearest-neighbor filtering under the Compatibility renderer.
   * **Note:** When sampling using {@link Image.get_pixel}, returned {@link Color}s have to be divided by `65535` to get the correct color value.
   */
  static readonly FORMAT_RG16I: _GDNativeEnums.Image.Format;
  /**
   * OpenGL texture format `GL_RGB16UI` where there are three components, each a 16-bit unsigned integer value. Each component is clamped between `0` and `65535` (inclusive).
   * **Note:** When used in a shader, the texture requires usage of `usampler` samplers. Additionally, it only supports nearest-neighbor filtering under the Compatibility renderer.
   * **Note:** When sampling using {@link Image.get_pixel}, returned {@link Color}s have to be divided by `65535` to get the correct color value.
   */
  static readonly FORMAT_RGB16I: _GDNativeEnums.Image.Format;
  /**
   * OpenGL texture format `GL_RGBA16UI` where there are four components, each a 16-bit unsigned integer value. Each component is clamped between `0` and `65535` (inclusive).
   * **Note:** When used in a shader, the texture requires usage of `usampler` samplers. Additionally, it only supports nearest-neighbor filtering under the Compatibility renderer.
   * **Note:** When sampling using {@link Image.get_pixel}, returned {@link Color}s have to be divided by `65535` to get the correct color value.
   */
  static readonly FORMAT_RGBA16I: _GDNativeEnums.Image.Format;
  /**
   * Adaptive Scalable Texture Compression (https://en.wikipedia.org/wiki/Adaptive_scalable_texture_compression). This implements the 6×6 (medium quality) mode.
   */
  static readonly FORMAT_ASTC_6x6: _GDNativeEnums.Image.Format;
  /** Same format as {@link FORMAT_ASTC_6x6}, but with the hint to let the GPU know it is used for HDR. */
  static readonly FORMAT_ASTC_6x6_HDR: _GDNativeEnums.Image.Format;
  /** Represents the size of the {@link Format} enum. */
  static readonly FORMAT_MAX: _GDNativeEnums.Image.Format;
  // enum Interpolation
  /** Performs nearest-neighbor interpolation. If the image is resized, it will be pixelated. */
  static readonly INTERPOLATE_NEAREST: _GDNativeEnums.Image.Interpolation;
  /**
   * Performs bilinear interpolation. If the image is resized, it will be blurry. This mode is faster than {@link INTERPOLATE_CUBIC}, but it results in lower quality.
   */
  static readonly INTERPOLATE_BILINEAR: _GDNativeEnums.Image.Interpolation;
  /**
   * Performs cubic interpolation. If the image is resized, it will be blurry. This mode often gives better results compared to {@link INTERPOLATE_BILINEAR}, at the cost of being slower.
   */
  static readonly INTERPOLATE_CUBIC: _GDNativeEnums.Image.Interpolation;
  /**
   * Performs bilinear separately on the two most-suited mipmap levels, then linearly interpolates between them.
   * It's slower than {@link INTERPOLATE_BILINEAR}, but produces higher-quality results with far fewer aliasing artifacts.
   * If the image does not have mipmaps, they will be generated and used internally, but no mipmaps will be generated on the resulting image.
   * **Note:** If you intend to scale multiple copies of the original image, it's better to call {@link generate_mipmaps} on it in advance, to avoid wasting processing power in generating them again and again.
   * On the other hand, if the image already has mipmaps, they will be used, and a new set will be generated for the resulting image.
   */
  static readonly INTERPOLATE_TRILINEAR: _GDNativeEnums.Image.Interpolation;
  /**
   * Performs Lanczos interpolation. This is the slowest image resizing mode, but it typically gives the best results, especially when downscaling images.
   */
  static readonly INTERPOLATE_LANCZOS: _GDNativeEnums.Image.Interpolation;
  // enum AlphaMode
  /** Image is fully opaque. It does not store alpha data. */
  static readonly ALPHA_NONE: _GDNativeEnums.Image.AlphaMode;
  /** Image stores either fully opaque or fully transparent pixels. Also known as punchthrough alpha. */
  static readonly ALPHA_BIT: _GDNativeEnums.Image.AlphaMode;
  /** Image stores alpha data with values varying between `0.0` and `1.0`. */
  static readonly ALPHA_BLEND: _GDNativeEnums.Image.AlphaMode;
  // enum CompressMode
  /** Use S3TC compression. */
  static readonly COMPRESS_S3TC: _GDNativeEnums.Image.CompressMode;
  /** Use ETC compression. */
  static readonly COMPRESS_ETC: _GDNativeEnums.Image.CompressMode;
  /** Use ETC2 compression. */
  static readonly COMPRESS_ETC2: _GDNativeEnums.Image.CompressMode;
  /** Use BPTC compression. */
  static readonly COMPRESS_BPTC: _GDNativeEnums.Image.CompressMode;
  /** Use ASTC compression. */
  static readonly COMPRESS_ASTC: _GDNativeEnums.Image.CompressMode;
  /** Represents the size of the {@link CompressMode} enum. */
  static readonly COMPRESS_MAX: _GDNativeEnums.Image.CompressMode;
  // enum UsedChannels
  /** The image only uses one channel for luminance (grayscale). */
  static readonly USED_CHANNELS_L: _GDNativeEnums.Image.UsedChannels;
  /** The image uses two channels for luminance and alpha, respectively. */
  static readonly USED_CHANNELS_LA: _GDNativeEnums.Image.UsedChannels;
  /** The image only uses the red channel. */
  static readonly USED_CHANNELS_R: _GDNativeEnums.Image.UsedChannels;
  /** The image uses two channels for red and green. */
  static readonly USED_CHANNELS_RG: _GDNativeEnums.Image.UsedChannels;
  /** The image uses three channels for red, green, and blue. */
  static readonly USED_CHANNELS_RGB: _GDNativeEnums.Image.UsedChannels;
  /** The image uses four channels for red, green, blue, and alpha. */
  static readonly USED_CHANNELS_RGBA: _GDNativeEnums.Image.UsedChannels;
  // enum CompressSource
  /** Source texture (before compression) is a regular texture. Default for all textures. */
  static readonly COMPRESS_SOURCE_GENERIC: _GDNativeEnums.Image.CompressSource;
  /** Source texture (before compression) uses nonlinear sRGB encoding. */
  static readonly COMPRESS_SOURCE_SRGB: _GDNativeEnums.Image.CompressSource;
  /**
   * Source texture (before compression) is a normal texture (e.g. it can be compressed into two channels).
   */
  static readonly COMPRESS_SOURCE_NORMAL: _GDNativeEnums.Image.CompressSource;
  // enum CompressProfile
  /**
   * Automatically adjusts the quality level based on the number of unique color channels present in the image. For ASTC, this corresponds to picking 8×8 when only one channel is detected (R, L), 6×6 when two channels are detected (RG, LA), and 4×4 in all other cases.
   */
  static readonly COMPRESS_PROFILE_AUTOMATIC: _GDNativeEnums.Image.CompressProfile;
  /** Prioritizes highest quality over compression. For ASTC, this corresponds to using a 4×4 block size. */
  static readonly COMPRESS_PROFILE_MAX_QUALITY: _GDNativeEnums.Image.CompressProfile;
  /** Prioritizes some compression over quality. For ASTC, this corresponds to using a 6×6 block size. */
  static readonly COMPRESS_PROFILE_COMPRESSED: _GDNativeEnums.Image.CompressProfile;
  /**
   * Prioritizes highest compression over quality. For ASTC, this corresponds to using an 8×8 block size.
   */
  static readonly COMPRESS_PROFILE_MAX_COMPRESSION: _GDNativeEnums.Image.CompressProfile;
  /** Represents the size of the {@link CompressProfile} enum. */
  static readonly COMPRESS_PROFILE_MAX: _GDNativeEnums.Image.CompressProfile;
  // enum ASTCFormat
  /** Hint to indicate that the high quality 4×4 ASTC compression format should be used. */
  static readonly ASTC_FORMAT_4x4: _GDNativeEnums.Image.ASTCFormat;
  /** Hint to indicate that the low quality 8×8 ASTC compression format should be used. */
  static readonly ASTC_FORMAT_8x8: _GDNativeEnums.Image.ASTCFormat;
  static readonly Format: typeof _GDNativeEnums.Image.Format;
  static readonly Interpolation: typeof _GDNativeEnums.Image.Interpolation;
  static readonly AlphaMode: typeof _GDNativeEnums.Image.AlphaMode;
  static readonly CompressMode: typeof _GDNativeEnums.Image.CompressMode;
  static readonly UsedChannels: typeof _GDNativeEnums.Image.UsedChannels;
  static readonly CompressSource: typeof _GDNativeEnums.Image.CompressSource;
  static readonly CompressProfile: typeof _GDNativeEnums.Image.CompressProfile;
  static readonly ASTCFormat: typeof _GDNativeEnums.Image.ASTCFormat;
  static readonly [__native_enum_qualifiers]: Record<"Format" | "Interpolation" | "AlphaMode" | "CompressMode" | "UsedChannels" | "CompressSource" | "CompressProfile" | "ASTCFormat" | "DeepDuplicateMode" | "ConnectFlags", true>;

  /** The maximal width allowed for {@link Image} resources. */
  static readonly MAX_WIDTH: int;
  /** The maximal height allowed for {@link Image} resources. */
  static readonly MAX_HEIGHT: int;
}

declare interface Image extends _GDGetClassStaticProps<typeof Image> {}

declare namespace Image {
  export type Format = _GDNativeEnums.Image.Format;
  export type Interpolation = _GDNativeEnums.Image.Interpolation;
  export type AlphaMode = _GDNativeEnums.Image.AlphaMode;
  export type CompressMode = _GDNativeEnums.Image.CompressMode;
  export type UsedChannels = _GDNativeEnums.Image.UsedChannels;
  export type CompressSource = _GDNativeEnums.Image.CompressSource;
  export type CompressProfile = _GDNativeEnums.Image.CompressProfile;
  export type ASTCFormat = _GDNativeEnums.Image.ASTCFormat;
  export type DeepDuplicateMode = _GDNativeEnums.Resource.DeepDuplicateMode;
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}

declare namespace _GDNativeEnums.Image {
  const enum Format {
    FORMAT_L8 = 0,
    FORMAT_LA8 = 1,
    FORMAT_R8 = 2,
    FORMAT_RG8 = 3,
    FORMAT_RGB8 = 4,
    FORMAT_RGBA8 = 5,
    FORMAT_RGBA4444 = 6,
    FORMAT_RGB565 = 7,
    FORMAT_RF = 8,
    FORMAT_RGF = 9,
    FORMAT_RGBF = 10,
    FORMAT_RGBAF = 11,
    FORMAT_RH = 12,
    FORMAT_RGH = 13,
    FORMAT_RGBH = 14,
    FORMAT_RGBAH = 15,
    FORMAT_RGBE9995 = 16,
    FORMAT_DXT1 = 17,
    FORMAT_DXT3 = 18,
    FORMAT_DXT5 = 19,
    FORMAT_RGTC_R = 20,
    FORMAT_RGTC_RG = 21,
    FORMAT_BPTC_RGBA = 22,
    FORMAT_BPTC_RGBF = 23,
    FORMAT_BPTC_RGBFU = 24,
    FORMAT_ETC = 25,
    FORMAT_ETC2_R11 = 26,
    FORMAT_ETC2_R11S = 27,
    FORMAT_ETC2_RG11 = 28,
    FORMAT_ETC2_RG11S = 29,
    FORMAT_ETC2_RGB8 = 30,
    FORMAT_ETC2_RGBA8 = 31,
    FORMAT_ETC2_RGB8A1 = 32,
    FORMAT_ETC2_RA_AS_RG = 33,
    FORMAT_DXT5_RA_AS_RG = 34,
    FORMAT_ASTC_4x4 = 35,
    FORMAT_ASTC_4x4_HDR = 36,
    FORMAT_ASTC_8x8 = 37,
    FORMAT_ASTC_8x8_HDR = 38,
    FORMAT_R16 = 39,
    FORMAT_RG16 = 40,
    FORMAT_RGB16 = 41,
    FORMAT_RGBA16 = 42,
    FORMAT_R16I = 43,
    FORMAT_RG16I = 44,
    FORMAT_RGB16I = 45,
    FORMAT_RGBA16I = 46,
    FORMAT_ASTC_6x6 = 47,
    FORMAT_ASTC_6x6_HDR = 48,
    FORMAT_MAX = 49,
  }
  const enum Interpolation {
    INTERPOLATE_NEAREST = 0,
    INTERPOLATE_BILINEAR = 1,
    INTERPOLATE_CUBIC = 2,
    INTERPOLATE_TRILINEAR = 3,
    INTERPOLATE_LANCZOS = 4,
  }
  const enum AlphaMode {
    ALPHA_NONE = 0,
    ALPHA_BIT = 1,
    ALPHA_BLEND = 2,
  }
  const enum CompressMode {
    COMPRESS_S3TC = 0,
    COMPRESS_ETC = 1,
    COMPRESS_ETC2 = 2,
    COMPRESS_BPTC = 3,
    COMPRESS_ASTC = 4,
    COMPRESS_MAX = 5,
  }
  const enum UsedChannels {
    USED_CHANNELS_L = 0,
    USED_CHANNELS_LA = 1,
    USED_CHANNELS_R = 2,
    USED_CHANNELS_RG = 3,
    USED_CHANNELS_RGB = 4,
    USED_CHANNELS_RGBA = 5,
  }
  const enum CompressSource {
    COMPRESS_SOURCE_GENERIC = 0,
    COMPRESS_SOURCE_SRGB = 1,
    COMPRESS_SOURCE_NORMAL = 2,
  }
  const enum CompressProfile {
    COMPRESS_PROFILE_AUTOMATIC = 0,
    COMPRESS_PROFILE_MAX_QUALITY = 1,
    COMPRESS_PROFILE_COMPRESSED = 2,
    COMPRESS_PROFILE_MAX_COMPRESSION = 3,
    COMPRESS_PROFILE_MAX = 4,
  }
  const enum ASTCFormat {
    ASTC_FORMAT_4x4 = 0,
    ASTC_FORMAT_8x8 = 1,
  }
}
