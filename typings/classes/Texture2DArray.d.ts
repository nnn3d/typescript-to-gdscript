// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/**
 * A single texture resource which consists of multiple, separate images. Each image has the same dimensions and number of mipmap levels.
 */
declare class Texture2DArray extends ImageTextureLayered {
  /** Creates a placeholder version of this resource ({@link PlaceholderTexture2DArray}). */
  create_placeholder(): Resource;
}

declare namespace Texture2DArray {
  export type LayeredType = _GDNativeEnums.TextureLayered.LayeredType;
  export type DeepDuplicateMode = _GDNativeEnums.Resource.DeepDuplicateMode;
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}
