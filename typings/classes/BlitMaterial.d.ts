// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** A material that processes blit calls to a DrawableTexture. */
declare class BlitMaterial extends Material {
  /** The manner in which the newly blitted texture is blended with the original DrawableTexture. */
  blend_mode: _GDNativeEnums.BlitMaterial.BlendMode;
  set_blend_mode(value: _GDNativeEnums.BlitMaterial.BlendMode): void;
  get_blend_mode(): _GDNativeEnums.BlitMaterial.BlendMode;

  // enum BlendMode
  /** Mix blending mode. Colors are assumed to be independent of the alpha (opacity) value. */
  static readonly BLEND_MODE_MIX: _GDNativeEnums.BlitMaterial.BlendMode;
  /** Additive blending mode. */
  static readonly BLEND_MODE_ADD: _GDNativeEnums.BlitMaterial.BlendMode;
  /** Subtractive blending mode. */
  static readonly BLEND_MODE_SUB: _GDNativeEnums.BlitMaterial.BlendMode;
  /** Multiplicative blending mode. */
  static readonly BLEND_MODE_MUL: _GDNativeEnums.BlitMaterial.BlendMode;
  /** No blending mode, direct color copy. */
  static readonly BLEND_MODE_DISABLED: _GDNativeEnums.BlitMaterial.BlendMode;
  /** Mix blending mode. Colors are assumed to be premultiplied by the alpha (opacity) value. */
  static readonly BLEND_MODE_PREMULTIPLIED_ALPHA: _GDNativeEnums.BlitMaterial.BlendMode;
  static readonly BlendMode: typeof _GDNativeEnums.BlitMaterial.BlendMode;
  static readonly [__native_enum_qualifiers]: Record<"BlendMode" | "DeepDuplicateMode" | "ConnectFlags", true>;
}

declare interface BlitMaterial extends _GDGetClassStaticProps<typeof BlitMaterial> {}

declare namespace BlitMaterial {
  export type BlendMode = _GDNativeEnums.BlitMaterial.BlendMode;
  export type DeepDuplicateMode = _GDNativeEnums.Resource.DeepDuplicateMode;
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}

declare namespace _GDNativeEnums.BlitMaterial {
  const enum BlendMode {
    BLEND_MODE_MIX = 0,
    BLEND_MODE_ADD = 1,
    BLEND_MODE_SUB = 2,
    BLEND_MODE_MUL = 3,
    BLEND_MODE_DISABLED = 4,
    BLEND_MODE_PREMULTIPLIED_ALPHA = 5,
  }
}
