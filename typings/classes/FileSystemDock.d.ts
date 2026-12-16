// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** Godot editor's dock for managing files in the project. */
declare class FileSystemDock extends EditorDock {
  /** Registers a new {@link EditorResourceTooltipPlugin}. */
  add_resource_tooltip_plugin(plugin: EditorResourceTooltipPlugin): void;
  /** Sets the given `path` as currently selected, ensuring that the selected file/directory is visible. */
  navigate_to_path(path: string | NodePath): void;
  /** Removes an {@link EditorResourceTooltipPlugin}. Fails if the plugin wasn't previously added. */
  remove_resource_tooltip_plugin(plugin: EditorResourceTooltipPlugin): void;

  /** Emitted when the user switches file display mode or split mode. */
  display_mode_changed: Signal<[]>;
  /** Emitted when the given `file` was removed. */
  file_removed: Signal<[string]>;
  /** Emitted when a file is moved from `old_file` path to `new_file` path. */
  files_moved: Signal<[string, string]>;
  /** Emitted when folders change color. */
  folder_color_changed: Signal<[]>;
  /** Emitted when a folder is moved from `old_folder` path to `new_folder` path. */
  folder_moved: Signal<[string, string]>;
  /** Emitted when the given `folder` was removed. */
  folder_removed: Signal<[string]>;
  /** Emitted when a new scene is created that inherits the scene at `file` path. */
  inherit: Signal<[string]>;
  /** Emitted when the given scenes are being instantiated in the editor. */
  instantiate: Signal<[PackedStringArray]>;
  /** Emitted when an external `resource` had its file removed. */
  resource_removed: Signal<[Resource]>;
  /**
   * Emitted when the selection changes. Use {@link EditorInterface.get_selected_paths} in the connected method to get the selected paths.
   */
  selection_changed: Signal<[]>;
}

declare namespace FileSystemDock {
  export type DockLayout = _GDNativeEnums.EditorDock.DockLayout;
  export type DockSlot = _GDNativeEnums.EditorDock.DockSlot;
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
