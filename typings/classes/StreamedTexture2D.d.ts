// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** A texture that supports dynamic mipmap streaming for optimized VRAM usage. */
declare class StreamedTexture2D extends Texture2D {
  /** The {@link StreamedTexture2D}'s file path to a `.stex` file. */
  load_path: string;
  /**
   * Overrides the maximum LOD (mipmap level) that can be loaded for this specific texture. Lower values allow higher resolution. A value of `0` uses the global setting from {@link ProjectSettings.rendering/textures/streaming/max_lod}. Values `1` to `14` correspond to LOD levels `0` to `13`.
   */
  max_lod_override: int;
  /**
   * Overrides the minimum LOD (mipmap level) this texture starts at when loaded. Higher values result in lower initial resolution. A value of `0` uses the global setting from {@link ProjectSettings.rendering/textures/streaming/min_lod}. Values `1` to `14` correspond to LOD levels `0` to `13`.
   */
  min_lod_override: int;
  resource_local_to_scene: boolean;
  get_load_path(): string;
  set_max_lod_override(value: int): void;
  get_max_lod_override(): int;
  set_min_lod_override(value: int): void;
  get_min_lod_override(): int;

  /** Loads the texture from the specified `path`. */
  load(path: string | NodePath): Error;
}

declare namespace StreamedTexture2D {
  export type DeepDuplicateMode = _GDNativeEnums.Resource.DeepDuplicateMode;
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}
