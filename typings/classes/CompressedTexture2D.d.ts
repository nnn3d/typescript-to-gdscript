// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** Texture with 2 dimensions, optionally compressed. */
declare class CompressedTexture2D extends Texture2D {
  /** The {@link CompressedTexture2D}'s file path to a `.ctex` file. */
  load_path: string;
  resource_local_to_scene: boolean;
  get_load_path(): string;

  /** Loads the texture from the specified `path`. */
  load(path: string | NodePath): Error;
}

declare namespace CompressedTexture2D {
  export type DeepDuplicateMode = _GDNativeEnums.Resource.DeepDuplicateMode;
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}
