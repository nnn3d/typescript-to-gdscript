// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** Base class for texture arrays that can optionally be compressed. */
declare class CompressedTextureLayered extends TextureLayered {
  /** The path the texture should be loaded from. */
  load_path: string;
  get_load_path(): string;

  /** Loads the texture at `path`. */
  load(path: string | NodePath): Error;
}

declare namespace CompressedTextureLayered {
  export type LayeredType = _GDNativeEnums.TextureLayered.LayeredType;
  export type DeepDuplicateMode = _GDNativeEnums.Resource.DeepDuplicateMode;
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}
