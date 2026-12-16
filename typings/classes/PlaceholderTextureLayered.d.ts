// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** Placeholder class for a 2-dimensional texture array. */
declare class PlaceholderTextureLayered extends TextureLayered {
  /** The number of layers in the texture array. */
  layers: int;
  /** The size of each texture layer (in pixels). */
  size: Vector2i;
  set_layers(value: int): void;
  set_size(value: Vector2i | Vector2): void;
  get_size(): Vector2i;
}

declare namespace PlaceholderTextureLayered {
  export type LayeredType = _GDNativeEnums.TextureLayered.LayeredType;
  export type DeepDuplicateMode = _GDNativeEnums.Resource.DeepDuplicateMode;
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}
