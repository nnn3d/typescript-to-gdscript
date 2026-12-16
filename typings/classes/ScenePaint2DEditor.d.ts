// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** Class for interacting with the 2D editor's Scene Paint Mode. */
declare class ScenePaint2DEditor extends Control {
  /**
   * Returns the painted scene, or `null` if none is selected. The returned scene's properties can be edited.
   * **Warning:** Removing and freeing this node will render the editor useless and may cause a crash.
   */
  get_painted_scene(): Node2D | null;
  /**
   * Registers a custom scene provider.
   * When the scene picker tool is active and the user clicks on `control`, the `callback` is invoked and must return a {@link Node2D}.
   * The returned scene becomes the new painting sample.
   */
  register_scene_provider(control: Control, callback: Callable): void;
  /** Sets the scene sample to be painted. */
  set_painted_scene(scene: Node2D): void;
  /** Removes a previously registered scene provider. */
  unregister_scene_provider(control: Control): void;

  /**
   * Emitted for each new node created during drawing.
   * **Example:**
   */
  scene_painted: Signal<[Node2D]>;
}

declare namespace ScenePaint2DEditor {
  export type FocusMode = _GDNativeEnums.Control.FocusMode;
  export type FocusBehaviorRecursive = _GDNativeEnums.Control.FocusBehaviorRecursive;
  export type MouseBehaviorRecursive = _GDNativeEnums.Control.MouseBehaviorRecursive;
  export type CursorShape = _GDNativeEnums.Control.CursorShape;
  export type LayoutPreset = _GDNativeEnums.Control.LayoutPreset;
  export type LayoutPresetMode = _GDNativeEnums.Control.LayoutPresetMode;
  export type SizeFlags = _GDNativeEnums.Control.SizeFlags;
  export type MouseFilter = _GDNativeEnums.Control.MouseFilter;
  export type GrowDirection = _GDNativeEnums.Control.GrowDirection;
  export type Anchor = _GDNativeEnums.Control.Anchor;
  export type LayoutDirection = _GDNativeEnums.Control.LayoutDirection;
  export type TextDirection = _GDNativeEnums.Control.TextDirection;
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
