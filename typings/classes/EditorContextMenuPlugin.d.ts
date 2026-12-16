// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** Plugin for adding custom context menus in the editor. */
declare class EditorContextMenuPlugin extends RefCounted {
  /**
   * Called when creating a context menu, custom options can be added by using the {@link add_context_menu_item} or {@link add_context_menu_item_from_shortcut} functions. `data` contains the context data, which differs depending on the context menu slot. See the descriptions of {@link ContextMenuSlot} for more information.
   */
  _get_menu_options(data: Dictionary): void;
  /**
   * **Note:** Implementing this method makes the shortcut callbacks receive legacy data (for compatibility reasons).
   */
  _popup_menu(paths: PackedStringArray | Array<unknown>): void;
  /**
   * Add custom option to the context menu of the plugin's specified slot. `callback` should be a method that takes a single argument of type {@link Dictionary}. It will be called when the option is activated and the data received in the callback is the same as in {@link _get_menu_options}.
   * If you want to assign shortcut to the menu item, use {@link add_context_menu_item_from_shortcut} instead.
   */
  add_context_menu_item(name: string | NodePath, callback: Callable, icon?: Texture2D): void;
  /**
   * Add custom option to the context menu of the plugin's specified slot. The option will have the `shortcut` assigned and reuse its callback. The shortcut has to be registered beforehand with {@link add_menu_shortcut}.
   */
  add_context_menu_item_from_shortcut(name: string | NodePath, shortcut: Shortcut, icon?: Texture2D): void;
  /**
   * Add a submenu to the context menu of the plugin's specified slot. The submenu is not automatically handled, you need to connect to its signals yourself. Also the submenu is freed on every popup, so provide a new {@link PopupMenu} every time.
   */
  add_context_submenu_item(name: string | NodePath, menu: PopupMenu, icon?: Texture2D): void;
  /**
   * Registers a shortcut associated with the plugin's context menu. This method should be called once (e.g. in the plugin's {@link Object._init}). `callback` will be called when user presses the specified `shortcut` while the menu's context is in effect (e.g. FileSystem dock is focused). Callback should take single data {@link Dictionary}, same as in {@link add_context_menu_item}.
   */
  add_menu_shortcut(shortcut: Shortcut, callback: Callable): void;

  // enum ContextMenuSlot
  /**
   * Context menu of Scene dock. The data {@link Dictionary} contains:
   * `&"selected_nodes": Array[Node]` - The list of currently selected nodes (same as {@link EditorSelection.get_top_selected_nodes}).
   */
  static readonly CONTEXT_SLOT_SCENE_TREE: _GDNativeEnums.EditorContextMenuPlugin.ContextMenuSlot;
  /**
   * Context menu of FileSystem dock. The data {@link Dictionary} contains:
   * `&"selected_files": PackedStringArray` - The list of selected files.
   */
  static readonly CONTEXT_SLOT_FILESYSTEM: _GDNativeEnums.EditorContextMenuPlugin.ContextMenuSlot;
  /**
   * Context menu of Script editor's script tabs and Shader editor's shader tabs. The data {@link Dictionary} contains:
   * `&"selected_resource": Resource` - The currently selected resource. Can be a {@link Script}, a {@link Shader}, a text file, or `null` in case of help pages.
   * `&"path": String` - The path of the selected file. If a help page is selected, the path will be the name of the opened class, prefixed with `help:`.
   */
  static readonly CONTEXT_SLOT_SCRIPT_EDITOR: _GDNativeEnums.EditorContextMenuPlugin.ContextMenuSlot;
  /**
   * The "Create..." submenu of FileSystem dock's context menu, or the "New" section of the main context menu when empty space is clicked. The data {@link Dictionary} contains:
   * `&"base_directory": String` - Path to the base directory where a file should be created.
   * `&"needs_prefix": bool` - Whether the option needs a "New" prefix (for consistency with native options).
   */
  static readonly CONTEXT_SLOT_FILESYSTEM_CREATE: _GDNativeEnums.EditorContextMenuPlugin.ContextMenuSlot;
  /**
   * Context menu of Script editor's code editor. The data {@link Dictionary} contains:
   * `&"code_edit": CodeEdit` - The code editor instance.
   * `&"file_path": String` - Path to the currently edited file.
   */
  static readonly CONTEXT_SLOT_SCRIPT_EDITOR_CODE: _GDNativeEnums.EditorContextMenuPlugin.ContextMenuSlot;
  /**
   * Context menu of scene tabs. The data {@link Dictionary} contains:
   * `&"selected_scene": String` - Scene path of the selected/clicked scene tab. Empty if empty space was clicked.
   */
  static readonly CONTEXT_SLOT_SCENE_TABS: _GDNativeEnums.EditorContextMenuPlugin.ContextMenuSlot;
  /**
   * Context menu of the 2D editor's viewport. The data {@link Dictionary} contains:
   * `&"hovered_nodes": Array[CanvasItem]` - The {@link CanvasItem} nodes under the cursor.
   * `&"mouse_position": Vector2` - The local mouse position in the 2D scene.
   */
  static readonly CONTEXT_SLOT_2D_EDITOR: _GDNativeEnums.EditorContextMenuPlugin.ContextMenuSlot;
  /**
   * Context menu of an editor property in the inspector. The data {@link Dictionary} contains:
   * `&"property": EditorProperty` - The clicked {@link EditorProperty} object.
   * `&"object": Object` - The object edited by the inspector.
   * `&"property_name": StringName` - The name of the object's property that was clicked.
   */
  static readonly CONTEXT_SLOT_INSPECTOR_PROPERTY: _GDNativeEnums.EditorContextMenuPlugin.ContextMenuSlot;
  static readonly ContextMenuSlot: typeof _GDNativeEnums.EditorContextMenuPlugin.ContextMenuSlot;
  static readonly [__native_enum_qualifiers]: Record<"ContextMenuSlot" | "ConnectFlags", true>;
}

declare interface EditorContextMenuPlugin extends _GDGetClassStaticProps<typeof EditorContextMenuPlugin> {}

declare namespace EditorContextMenuPlugin {
  export type ContextMenuSlot = _GDNativeEnums.EditorContextMenuPlugin.ContextMenuSlot;
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}

declare namespace _GDNativeEnums.EditorContextMenuPlugin {
  const enum ContextMenuSlot {
    CONTEXT_SLOT_SCENE_TREE = 0,
    CONTEXT_SLOT_FILESYSTEM = 1,
    CONTEXT_SLOT_SCRIPT_EDITOR = 2,
    CONTEXT_SLOT_FILESYSTEM_CREATE = 3,
    CONTEXT_SLOT_SCRIPT_EDITOR_CODE = 4,
    CONTEXT_SLOT_SCENE_TABS = 5,
    CONTEXT_SLOT_2D_EDITOR = 6,
    CONTEXT_SLOT_INSPECTOR_PROPERTY = 7,
  }
}
