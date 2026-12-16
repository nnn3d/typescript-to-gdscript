// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** Occludes light cast by a Light2D, casting shadows. */
declare class LightOccluder2D extends Node2D {
  /** The {@link OccluderPolygon2D} used to compute the shadow. */
  occluder: OccluderPolygon2D | null;
  /**
   * The LightOccluder2D's occluder light mask. The LightOccluder2D will cast shadows only from Light2D(s) that have the same light mask(s).
   */
  occluder_light_mask: int;
  /**
   * If enabled, the occluder will be part of a real-time generated signed distance field that can be used in custom shaders.
   */
  sdf_collision: boolean;
  set_occluder_polygon(value: OccluderPolygon2D | null): void;
  get_occluder_polygon(): OccluderPolygon2D | null;
  set_occluder_light_mask(value: int): void;
  get_occluder_light_mask(): int;
  set_as_sdf_collision(value: boolean): void;
  is_set_as_sdf_collision(): boolean;
}

declare namespace LightOccluder2D {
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
