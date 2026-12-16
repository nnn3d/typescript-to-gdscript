// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** Texture for 3D that is bound to a texture created on the {@link RenderingDevice}. */
declare class Texture3DRD extends Texture3D {
  /** The RID of the texture object created on the {@link RenderingDevice}. */
  texture_rd_rid: RID;
  set_texture_rd_rid(value: RID): void;
  get_texture_rd_rid(): RID;
}

declare namespace Texture3DRD {
  export type DeepDuplicateMode = _GDNativeEnums.Resource.DeepDuplicateMode;
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}
