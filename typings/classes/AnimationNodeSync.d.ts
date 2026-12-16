// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** Base class for {@link AnimationNode}s with multiple input ports that must be synchronized. */
declare class AnimationNodeSync extends AnimationNode {
  /**
   * If `false`, the blended animations' frame are stopped when the blend value is `0`.
   * If `true`, forcing the blended animations to advance frame.
   */
  sync: boolean;
  set_use_sync(value: boolean): void;
  is_using_sync(): boolean;
}

declare namespace AnimationNodeSync {
  export type FilterAction = _GDNativeEnums.AnimationNode.FilterAction;
  export type DeepDuplicateMode = _GDNativeEnums.Resource.DeepDuplicateMode;
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}
