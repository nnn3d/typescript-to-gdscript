// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/**
 * RemoteTransform2D pushes its own {@link Transform2D} to another {@link Node2D} derived node in the scene.
 */
declare class RemoteTransform2D extends Node2D {
  /** The {@link NodePath} to the remote node, relative to the RemoteTransform2D's position in the scene. */
  remote_path: NodePath;
  /** If `true`, the remote node's position is updated. */
  update_position: boolean;
  /** If `true`, the remote node's rotation is updated. */
  update_rotation: boolean;
  /** If `true`, the remote node's scale is updated. */
  update_scale: boolean;
  /** If `true`, global coordinates are used. If `false`, local coordinates are used. */
  use_global_coordinates: boolean;
  set_remote_node(value: NodePath | string): void;
  get_remote_node(): NodePath;
  set_update_position(value: boolean): void;
  get_update_position(): boolean;
  set_update_rotation(value: boolean): void;
  get_update_rotation(): boolean;
  set_update_scale(value: boolean): void;
  get_update_scale(): boolean;
  set_use_global_coordinates(value: boolean): void;
  get_use_global_coordinates(): boolean;

  /**
   * {@link RemoteTransform2D} caches the remote node. It may not notice if the remote node disappears; {@link force_update_cache} forces it to update the cache again.
   */
  force_update_cache(): void;
}

declare namespace RemoteTransform2D {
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
