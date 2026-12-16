// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** Base editor for editing scripts in the {@link ScriptEditor}. */
declare class ScriptEditorBase extends VBoxContainer {
  /** Adds an {@link EditorSyntaxHighlighter} to the open script. */
  add_syntax_highlighter(highlighter: EditorSyntaxHighlighter): void;
  /**
   * Returns the underlying {@link Control} used for editing scripts. For text scripts, this is a {@link CodeEdit}.
   */
  get_base_editor(): Control;

  /** Emitted after script validation. */
  edited_script_changed: Signal<[]>;
  /** Emitted when the user requests a specific documentation page. */
  go_to_help: Signal<[string]>;
  /**
   * Emitted when the user requests to view a specific method of a script, similar to {@link request_open_script_at_line}.
   */
  go_to_method: Signal<[GodotObject, string]>;
  /** Emitted after script validation or when the edited resource has changed. */
  name_changed: Signal<[]>;
  /** Emitted when the user request to find and replace text in the file system. */
  replace_in_files_requested: Signal<[string]>;
  /** Emitted when the user requests contextual help. */
  request_help: Signal<[string]>;
  /**
   * Emitted when the user requests to view a specific line of a script, similar to {@link go_to_method}.
   */
  request_open_script_at_line: Signal<[GodotObject, int]>;
  /** Emitted when the editor requests to save a new history navigation point. */
  request_save_history: Signal<[]>;
  /** Emitted when the editor requests an update to its navigation point. */
  request_save_previous_state: Signal<[Dictionary]>;
  /** Emitted when the user request to search text in the file system. */
  search_in_files_requested: Signal<[string]>;
}

declare namespace ScriptEditorBase {
  export type AlignmentMode = _GDNativeEnums.BoxContainer.AlignmentMode;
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
