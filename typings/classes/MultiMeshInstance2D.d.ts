// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** Node that instances a {@link MultiMesh} in 2D. */
declare class MultiMeshInstance2D extends Node2D {
  /** The {@link MultiMesh} that will be drawn by the {@link MultiMeshInstance2D}. */
  multimesh: MultiMesh | null;
  /**
   * The {@link Texture2D} that will be used if using the default {@link CanvasItemMaterial}. Can be accessed as `TEXTURE` in CanvasItem shader.
   */
  texture: Texture2D | null;
  set_multimesh(value: MultiMesh | null): void;
  get_multimesh(): MultiMesh | null;
  set_texture(value: Texture2D | null): void;
  get_texture(): Texture2D | null;

  /** Emitted when the {@link texture} is changed. */
  texture_changed: Signal<[]>;
}

declare namespace MultiMeshInstance2D {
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
