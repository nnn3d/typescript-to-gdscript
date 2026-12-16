// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** Texture for 2D that is bound to a texture created on the {@link RenderingDevice}. */
declare class Texture2DRD extends Texture2D {
  resource_local_to_scene: boolean;
  /** The RID of the texture object created on the {@link RenderingDevice}. */
  texture_rd_rid: RID;
  set_texture_rd_rid(value: RID): void;
  get_texture_rd_rid(): RID;
}

declare namespace Texture2DRD {
  export type DeepDuplicateMode = _GDNativeEnums.Resource.DeepDuplicateMode;
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}
