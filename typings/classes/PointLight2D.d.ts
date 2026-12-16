// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** Positional 2D light source. */
declare class PointLight2D extends Light2D {
  /**
   * The height of the light. Used with 2D normal mapping. The units are in pixels, e.g. if the height is 100, then it will illuminate an object 100 pixels away at a 45° angle to the plane.
   */
  height: float;
  /** The offset of the light's {@link texture}. */
  offset: Vector2;
  /** {@link Texture2D} used for the light's appearance. */
  texture: Texture2D | null;
  /** The {@link texture}'s scale factor. */
  texture_scale: float;
  set_texture_offset(value: Vector2 | Vector2i): void;
  get_texture_offset(): Vector2;
  set_texture(value: Texture2D | null): void;
  get_texture(): Texture2D | null;
  set_texture_scale(value: float): void;
  get_texture_scale(): float;
}

declare namespace PointLight2D {
  export type ShadowFilter = _GDNativeEnums.Light2D.ShadowFilter;
  export type BlendMode = _GDNativeEnums.Light2D.BlendMode;
  export type TextureFilter = _GDNativeEnums.CanvasItem.TextureFilter;
  export type TextureRepeat = _GDNativeEnums.CanvasItem.TextureRepeat;
  export type ClipChildrenMode = _GDNativeEnums.CanvasItem.ClipChildrenMode;
  export type OversamplingWithScale = _GDNativeEnums.CanvasItem.OversamplingWithScale;
  export type ProcessMode = _GDNativeEnums.Node.ProcessMode;
  export type ProcessThreadGroup = _GDNativeEnums.Node.ProcessThreadGroup;
  export type ProcessThreadMessages = _GDNativeEnums.Node.ProcessThreadMessages;
  export type PhysicsInterpolationMode = _GDNativeEnums.Node.PhysicsInterpolationMode;
  export type DuplicateFlags = _GDNativeEnums.Node.DuplicateFlags;
  export type InternalMode = _GDNativeEnums.Node.InternalMode;
  export type AutoTranslateMode = _GDNativeEnums.Node.AutoTranslateMode;
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}
