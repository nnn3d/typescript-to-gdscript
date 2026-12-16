// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** A control used to edit properties of an object. */
declare class EditorInspector extends ScrollContainer {
  draw_focus_border: boolean;
  focus_mode: _GDNativeEnums.Control.FocusMode;
  follow_focus: boolean;
  horizontal_scroll_mode: _GDNativeEnums.ScrollContainer.ScrollMode;

  /** Collapses all foldable sections. */
  collapse_all_folding(): void;
  /**
   * Creates an inspector with the same configuration as the one used in the editor's Inspector dock. When passing a {@link LineEdit} into `filter_line_edit`, the inspector will filter its properties based on {@link LineEdit.text} whenever {@link LineEdit.text_changed} is emitted.
   */
  static create_default_inspector(filter_line_edit?: LineEdit): EditorInspector | null;
  /**
   * Shows the properties of the given `object` in this inspector for editing. To clear the inspector, call this method with `null`.
   * **Note:** If you want to edit an object in the editor's main inspector, use the `edit_*` methods in {@link EditorInterface} instead.
   */
  edit(object: GodotObject): void;
  /** Expands all foldable sections. */
  expand_all_folding(): void;
  /** Expands only the foldable sections that contain a revertable (i.e. non-default) property. */
  expand_revertable(): void;
  /** Returns the object currently selected in this inspector. */
  get_edited_object(): GodotObject | null;
  /** Gets the value currently in the property clipboard. */
  static get_property_clipboard(): unknown;
  /** Gets the path of the currently selected property. */
  get_selected_path(): string;
  /**
   * Creates a property editor that can be used by plugin UI to edit the specified property of an `object`.
   */
  static instantiate_property_editor(object: GodotObject, type_: Variant.Type, path: string | NodePath, hint: PropertyHint, hint_text: string | NodePath, usage: int, wide?: boolean): EditorProperty | null;
  /** Sets the property clipboard's content to the given value. */
  static set_property_clipboard(value: unknown): void;

  /** Emitted when the object being edited by the inspector has changed. */
  edited_object_changed: Signal<[]>;
  /**
   * Emitted when the Edit button of an {@link Object} has been pressed in the inspector. This is mainly used in the remote scene tree Inspector.
   */
  object_id_selected: Signal<[int]>;
  /** Emitted when a property is removed from the inspector. */
  property_deleted: Signal<[string]>;
  /** Emitted when a property is edited in the inspector. */
  property_edited: Signal<[string]>;
  /**
   * Emitted when a property is keyed in the inspector. Properties can be keyed by clicking the "key" icon next to a property when the Animation panel is toggled.
   */
  property_keyed: Signal<[string, unknown, boolean]>;
  /** Emitted when a property is selected in the inspector. */
  property_selected: Signal<[string]>;
  /**
   * Emitted when a boolean property is toggled in the inspector.
   * **Note:** This signal is never emitted if the internal `autoclear` property enabled. Since this property is always enabled in the editor inspector, this signal is never emitted by the editor itself.
   */
  property_toggled: Signal<[string, boolean]>;
  /** Emitted when a resource is selected in the inspector. */
  resource_selected: Signal<[Resource, string]>;
  /**
   * Emitted when a property that requires a restart to be applied is edited in the inspector. This is only used in the Project Settings and Editor Settings.
   */
  restart_requested: Signal<[]>;
}

declare interface EditorInspector extends _GDGetClassStaticProps<typeof EditorInspector> {}

declare namespace EditorInspector {
  export type ScrollMode = _GDNativeEnums.ScrollContainer.ScrollMode;
  export type ScrollHintMode = _GDNativeEnums.ScrollContainer.ScrollHintMode;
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
