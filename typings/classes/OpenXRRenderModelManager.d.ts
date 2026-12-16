// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** Helper node that will automatically manage displaying render models. */
declare class OpenXRRenderModelManager extends Node3D {
  /**
   * Position render models local to this pose (this will adjust the position of the render models container node).
   */
  make_local_to_pose: string;
  /**
   * Limits render models to the specified tracker. Include: 0 = All render models, 1 = Render models not related to a tracker, 2 = Render models related to the left hand tracker, 3 = Render models related to the right hand tracker.
   */
  tracker: _GDNativeEnums.OpenXRRenderModelManager.RenderModelTracker;
  set_make_local_to_pose(value: string | NodePath): void;
  get_make_local_to_pose(): string;
  set_tracker(value: _GDNativeEnums.OpenXRRenderModelManager.RenderModelTracker): void;
  get_tracker(): _GDNativeEnums.OpenXRRenderModelManager.RenderModelTracker;

  /** Emitted when a render model node is added as a child to this node. */
  render_model_added: Signal<[OpenXRRenderModel]>;
  /** Emitted when a render model child node is about to be removed from this node. */
  render_model_removed: Signal<[OpenXRRenderModel]>;

  // enum RenderModelTracker
  /** All active render models are shown regardless of what tracker they relate to. */
  static readonly RENDER_MODEL_TRACKER_ANY: _GDNativeEnums.OpenXRRenderModelManager.RenderModelTracker;
  /** Only active render models are shown that are not related to any tracker we manage. */
  static readonly RENDER_MODEL_TRACKER_NONE_SET: _GDNativeEnums.OpenXRRenderModelManager.RenderModelTracker;
  /** Only active render models are shown that are related to the left hand tracker. */
  static readonly RENDER_MODEL_TRACKER_LEFT_HAND: _GDNativeEnums.OpenXRRenderModelManager.RenderModelTracker;
  /** Only active render models are shown that are related to the right hand tracker. */
  static readonly RENDER_MODEL_TRACKER_RIGHT_HAND: _GDNativeEnums.OpenXRRenderModelManager.RenderModelTracker;
  static readonly RenderModelTracker: typeof _GDNativeEnums.OpenXRRenderModelManager.RenderModelTracker;
  static readonly [__native_enum_qualifiers]: Record<"RenderModelTracker" | "RotationEditMode" | "ProcessMode" | "ProcessThreadGroup" | "ProcessThreadMessages" | "PhysicsInterpolationMode" | "DuplicateFlags" | "InternalMode" | "AutoTranslateMode" | "ConnectFlags", true>;
}

declare interface OpenXRRenderModelManager extends _GDGetClassStaticProps<typeof OpenXRRenderModelManager> {}

declare namespace OpenXRRenderModelManager {
  export type RenderModelTracker = _GDNativeEnums.OpenXRRenderModelManager.RenderModelTracker;
  export type RotationEditMode = _GDNativeEnums.Node3D.RotationEditMode;
  export type ProcessMode = _GDNativeEnums.Node.ProcessMode;
  export type ProcessThreadGroup = _GDNativeEnums.Node.ProcessThreadGroup;
  export type ProcessThreadMessages = _GDNativeEnums.Node.ProcessThreadMessages;
  export type PhysicsInterpolationMode = _GDNativeEnums.Node.PhysicsInterpolationMode;
  export type DuplicateFlags = _GDNativeEnums.Node.DuplicateFlags;
  export type InternalMode = _GDNativeEnums.Node.InternalMode;
  export type AutoTranslateMode = _GDNativeEnums.Node.AutoTranslateMode;
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}

declare namespace _GDNativeEnums.OpenXRRenderModelManager {
  const enum RenderModelTracker {
    RENDER_MODEL_TRACKER_ANY = 0,
    RENDER_MODEL_TRACKER_NONE_SET = 1,
    RENDER_MODEL_TRACKER_LEFT_HAND = 2,
    RENDER_MODEL_TRACKER_RIGHT_HAND = 3,
  }
}
