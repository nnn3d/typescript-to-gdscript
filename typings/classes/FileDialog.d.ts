// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** A dialog for selecting files or directories in the filesystem. */
declare class FileDialog extends ConfirmationDialog {
  /**
   * The file system access scope.
   * **Warning:** In Web builds, FileDialog cannot access the host file system. In sandboxed Linux and macOS environments, {@link use_native_dialog} is automatically used to allow limited access to host file system.
   */
  access: _GDNativeEnums.FileDialog.Access;
  /**
   * The current working directory of the file dialog.
   * **Note:** For native file dialogs, this property is only treated as a hint and may not be respected by specific OS implementations.
   */
  current_dir: string;
  /** The currently selected file of the file dialog. */
  current_file: string;
  /** The currently selected file path of the file dialog. */
  current_path: string;
  /**
   * If `true`, the context menu will show the "Delete" option, which allows moving files and folders to trash.
   */
  deleting_enabled: boolean;
  dialog_hide_on_ok: boolean;
  /** Display mode of the dialog's file list. */
  display_mode: _GDNativeEnums.FileDialog.DisplayMode;
  /** If `true`, shows the drive select dropdown next to the current path. */
  drive_selector_enabled: boolean;
  /** If `true`, shows the toggle favorite button and favorite list on the left side of the dialog. */
  favorites_enabled: boolean;
  /** If `true`, shows the toggle file filter button. */
  file_filter_toggle_enabled: boolean;
  /** The dialog's open or save mode, which affects the selection behavior. */
  file_mode: _GDNativeEnums.FileDialog.FileMode;
  /** If `true`, shows the file sorting options button. */
  file_sort_options_enabled: boolean;
  /**
   * The filter for file names (case-insensitive). When set to a non-empty string, only files that contains the substring will be shown. {@link filename_filter} can be edited by the user with the filter button at the top of the file dialog.
   * See also {@link filters}, which should be used to restrict the file types that can be selected instead of {@link filename_filter} which is meant to be set by the user.
   */
  filename_filter: string;
  /**
   * The available file type filters. Each filter string in the array should be formatted like this: `*.png,*.jpg,*.jpeg;Image Files;image/png,image/jpeg`. The description text of the filter is optional and can be omitted. Both file extensions and MIME type should be always set.
   * **Note:** Embedded file dialogs and Windows file dialogs support only file extensions, while Android, Linux, and macOS file dialogs also support MIME types.
   */
  filters: PackedStringArray;
  /** If `true`, shows the file extension filter dropdown next to the file name. */
  filters_enabled: boolean;
  /**
   * If `true`, shows the button for creating new directories (when using {@link FILE_MODE_OPEN_DIR}, {@link FILE_MODE_OPEN_ANY}, or {@link FILE_MODE_SAVE_FILE}), and the context menu will have the "New Folder..." option.
   */
  folder_creation_enabled: boolean;
  /** If `true`, shows the toggle hidden files button. */
  hidden_files_toggle_enabled: boolean;
  /** If `true`, shows the layout switch buttons (list/thumbnails). */
  layout_toggle_enabled: boolean;
  /** Has no effect and always equals to `true`. */
  mode_overrides_title: boolean;
  /** If `true`, shows the go back/forward buttons on the toolbar. */
  navigation_buttons_enabled: boolean;
  /** The number of additional {@link OptionButton}s and {@link CheckBox}es in the dialog. */
  option_count: int;
  /**
   * The default value for the option at `index`.
   * **Note:** `index` is a value in the `0 .. option_count - 1` range.
   */
  'option_{index}/default': int;
  /**
   * The name of the option at `index`.
   * **Note:** `index` is a value in the `0 .. option_count - 1` range.
   */
  'option_{index}/name': string;
  /**
   * The list of values for the option at `index`.
   * **Note:** `index` is a value in the `0 .. option_count - 1` range.
   */
  'option_{index}/values': PackedStringArray;
  /** If `true`, the {@link FileDialog} will warn the user before overwriting files in save mode. */
  overwrite_warning_enabled: boolean;
  /** If `true`, shows the recent directories list on the left side of the dialog. */
  recent_list_enabled: boolean;
  /**
   * If non-empty, the given sub-folder will be "root" of this {@link FileDialog}, i.e. user won't be able to go to its parent directory.
   * **Note:** This property is ignored by native file dialogs.
   */
  root_subfolder: string;
  /**
   * If `true`, the dialog will show hidden files.
   * **Note:** This property is ignored by native file dialogs on Android and Linux.
   */
  show_hidden_files: boolean;
  size: Vector2i;
  /**
   * If `true`, and if supported by the current {@link DisplayServer}, OS native dialog will be used instead of custom one.
   * **Note:** Native dialogs can emit the following signals: {@link dir_selected}, {@link file_selected}, {@link files_selected}, and {@link AcceptDialog.canceled}.
   * **Note:** On Android, it is only supported when using {@link ACCESS_FILESYSTEM}. For access mode {@link ACCESS_RESOURCES} and {@link ACCESS_USERDATA}, the system will fall back to custom FileDialog.
   * **Note:** On Linux and macOS, sandboxed apps always use native dialogs to access the host file system.
   * **Note:** On macOS, sandboxed apps will save security-scoped bookmarks to retain access to the opened folders across multiple sessions. Use {@link OS.get_granted_permissions} to get a list of saved bookmarks.
   * **Note:** Native dialogs are isolated from the base process, file dialog properties can't be modified once the dialog is shown.
   * **Note:** This property is ignored in {@link EditorFileDialog}.
   */
  use_native_dialog: boolean;
  set_access(value: _GDNativeEnums.FileDialog.Access): void;
  get_access(): _GDNativeEnums.FileDialog.Access;
  set_current_dir(value: string | NodePath): void;
  get_current_dir(): string;
  set_current_file(value: string | NodePath): void;
  get_current_file(): string;
  set_current_path(value: string | NodePath): void;
  get_current_path(): string;
  set_display_mode(value: _GDNativeEnums.FileDialog.DisplayMode): void;
  get_display_mode(): _GDNativeEnums.FileDialog.DisplayMode;
  set_file_mode(value: _GDNativeEnums.FileDialog.FileMode): void;
  get_file_mode(): _GDNativeEnums.FileDialog.FileMode;
  set_filename_filter(value: string | NodePath): void;
  get_filename_filter(): string;
  set_filters(value: PackedStringArray | Array<unknown>): void;
  get_filters(): PackedStringArray;
  set_mode_overrides_title(value: boolean): void;
  is_mode_overriding_title(): boolean;
  set_option_count(value: int): void;
  get_option_count(): int;
  set_root_subfolder(value: string | NodePath): void;
  get_root_subfolder(): string;
  set_show_hidden_files(value: boolean): void;
  is_showing_hidden_files(): boolean;
  set_use_native_dialog(value: boolean): void;
  get_use_native_dialog(): boolean;

  /**
   * Adds a comma-separated file extension `filter` and comma-separated MIME type `mime_type` option to the {@link FileDialog} with an optional `description`, which restricts what files can be picked.
   * A `filter` should be of the form `"filename.extension"`, where filename and extension can be `*` to match any string. Filters starting with `.` (i.e. empty filenames) are not allowed.
   * For example, a `filter` of `"*.png, *.jpg"`, a `mime_type` of `image/png, image/jpeg`, and a `description` of `"Images"` results in filter text "Images (*.png, *.jpg)".
   * **Note:** Embedded file dialogs and Windows file dialogs support only file extensions, while Android, Linux, and macOS file dialogs also support MIME types.
   */
  add_filter(filter: string | NodePath, description?: string | NodePath, mime_type?: string | NodePath): void;
  /**
   * Adds an additional {@link OptionButton} to the file dialog. If `values` is empty, a {@link CheckBox} is added instead.
   * `default_value_index` should be an index of the value in the `values`. If `values` is empty it should be either `1` (checked), or `0` (unchecked).
   */
  add_option(name: string | NodePath, values: PackedStringArray | Array<unknown>, default_value_index: int): void;
  /** Clear the filter for file names. */
  clear_filename_filter(): void;
  /** Clear all the added filters in the dialog. */
  clear_filters(): void;
  /** Clear all currently selected items in the dialog. */
  deselect_all(): void;
  /**
   * Returns the list of favorite directories, which is shared by all {@link FileDialog} nodes. Useful to store the list of favorites between project sessions. This method can be called only from the main thread.
   */
  static get_favorite_list(): PackedStringArray;
  /**
   * Returns the LineEdit for the selected file.
   * **Warning:** This is a required internal node, removing and freeing it may cause a crash. If you wish to hide it or any of its children, use their {@link CanvasItem.visible} property.
   */
  get_line_edit(): LineEdit;
  /**
   * Returns the default value index of the {@link OptionButton} or {@link CheckBox} with index `option`.
   */
  get_option_default(option: int): int;
  /** Returns the name of the {@link OptionButton} or {@link CheckBox} with index `option`. */
  get_option_name(option: int): string;
  /** Returns an array of values of the {@link OptionButton} with index `option`. */
  get_option_values(option: int): PackedStringArray;
  /**
   * Returns the list of recent directories, which is shared by all {@link FileDialog} nodes. Useful to store the list of recents between project sessions. This method can be called only from the main thread.
   */
  static get_recent_list(): PackedStringArray;
  /**
   * Returns a {@link Dictionary} with the selected values of the additional {@link OptionButton}s and/or {@link CheckBox}es. {@link Dictionary} keys are names and values are selected value indices.
   */
  get_selected_options(): Dictionary;
  /**
   * Returns the vertical box container of the dialog, custom controls can be added to it.
   * **Warning:** This is a required internal node, removing and freeing it may cause a crash. If you wish to hide it or any of its children, use their {@link CanvasItem.visible} property.
   * **Note:** Changes to this node are ignored by native file dialogs, use {@link add_option} to add custom elements to the dialog instead.
   */
  get_vbox(): VBoxContainer;
  /**
   * Invalidates and updates this dialog's content list.
   * **Note:** This method does nothing on native file dialogs.
   */
  invalidate(): void;
  /** Returns `true` if the provided `flag` is enabled. */
  is_customization_flag_enabled(flag: _GDNativeEnums.FileDialog.Customization): boolean;
  /**
   * Shows the {@link FileDialog} using the default size and position for file dialogs, and selects the file name if there is a current file.
   */
  popup_file_dialog(): void;
  /**
   * Sets the specified customization `flag`, allowing to customize the features available in this {@link FileDialog}.
   */
  set_customization_flag_enabled(flag: _GDNativeEnums.FileDialog.Customization, enabled: boolean): void;
  /**
   * Sets the list of favorite directories, which is shared by all {@link FileDialog} nodes. Useful to restore the list of favorites saved with {@link get_favorite_list}. This method can be called only from the main thread.
   * **Note:** {@link FileDialog} will update its internal {@link ItemList} of favorites when its visibility changes. Be sure to call this method earlier if you want your changes to have effect.
   */
  static set_favorite_list(favorites: PackedStringArray | Array<unknown>): void;
  /**
   * Sets the callback used by the {@link FileDialog} nodes to get a file icon, when {@link DISPLAY_LIST} mode is used. The callback should take a single {@link String} argument (file path), and return a {@link Texture2D}. If an invalid texture is returned, the  icon will be used instead.
   */
  static set_get_icon_callback(callback: Callable): void;
  /**
   * Sets the callback used by the {@link FileDialog} nodes to get a file icon, when {@link DISPLAY_THUMBNAILS} mode is used. The callback should take a single {@link String} argument (file path), and return a {@link Texture2D}. If an invalid texture is returned, the  icon will be used instead.
   * Thumbnails are usually more complex and may take a while to load. To avoid stalling the application, you can use {@link ImageTexture} to asynchronously create the thumbnail.
   */
  static set_get_thumbnail_callback(callback: Callable): void;
  /** Sets the default value index of the {@link OptionButton} or {@link CheckBox} with index `option`. */
  set_option_default(option: int, default_value_index: int): void;
  /** Sets the name of the {@link OptionButton} or {@link CheckBox} with index `option`. */
  set_option_name(option: int, name: string | NodePath): void;
  /** Sets the option values of the {@link OptionButton} with index `option`. */
  set_option_values(option: int, values: PackedStringArray | Array<unknown>): void;
  /**
   * Sets the list of recent directories, which is shared by all {@link FileDialog} nodes. Useful to restore the list of recents saved with {@link set_recent_list}. This method can be called only from the main thread.
   * **Note:** {@link FileDialog} will update its internal {@link ItemList} of recent directories when its visibility changes. Be sure to call this method earlier if you want your changes to have effect.
   */
  static set_recent_list(recents: PackedStringArray | Array<unknown>): void;

  /** Emitted when the user selects a directory. */
  dir_selected: Signal<[string]>;
  /** Emitted when the user selects a file by double-clicking it or pressing the **OK** button. */
  file_selected: Signal<[string]>;
  /** Emitted when the filter for file names changes. */
  filename_filter_changed: Signal<[string]>;
  /** Emitted when the user selects multiple files. */
  files_selected: Signal<[PackedStringArray]>;

  // enum FileMode
  /** The dialog allows selecting one, and only one file. */
  static readonly FILE_MODE_OPEN_FILE: _GDNativeEnums.FileDialog.FileMode;
  /** The dialog allows selecting multiple files. */
  static readonly FILE_MODE_OPEN_FILES: _GDNativeEnums.FileDialog.FileMode;
  /** The dialog only allows selecting a directory, disallowing the selection of any file. */
  static readonly FILE_MODE_OPEN_DIR: _GDNativeEnums.FileDialog.FileMode;
  /** The dialog allows selecting one file or directory. */
  static readonly FILE_MODE_OPEN_ANY: _GDNativeEnums.FileDialog.FileMode;
  /** The dialog will warn when a file exists. */
  static readonly FILE_MODE_SAVE_FILE: _GDNativeEnums.FileDialog.FileMode;
  // enum Access
  /** The dialog only allows accessing files under the {@link Resource} path (`res://`). */
  static readonly ACCESS_RESOURCES: _GDNativeEnums.FileDialog.Access;
  /** The dialog only allows accessing files under user data path (`user://`). */
  static readonly ACCESS_USERDATA: _GDNativeEnums.FileDialog.Access;
  /** The dialog allows accessing files on the whole file system. */
  static readonly ACCESS_FILESYSTEM: _GDNativeEnums.FileDialog.Access;
  // enum DisplayMode
  /** The dialog displays files as a grid of thumbnails. Use  to adjust their size. */
  static readonly DISPLAY_THUMBNAILS: _GDNativeEnums.FileDialog.DisplayMode;
  /** The dialog displays files as a list of filenames. */
  static readonly DISPLAY_LIST: _GDNativeEnums.FileDialog.DisplayMode;
  // enum Customization
  /**
   * If enabled, shows the toggle hidden files button.
   * Equivalent to {@link hidden_files_toggle_enabled}.
   */
  static readonly CUSTOMIZATION_HIDDEN_FILES: _GDNativeEnums.FileDialog.Customization;
  /**
   * If enabled, shows the button for creating new directories (when using {@link FILE_MODE_OPEN_DIR}, {@link FILE_MODE_OPEN_ANY}, or {@link FILE_MODE_SAVE_FILE}).
   * Equivalent to {@link folder_creation_enabled}.
   */
  static readonly CUSTOMIZATION_CREATE_FOLDER: _GDNativeEnums.FileDialog.Customization;
  /**
   * If enabled, shows the toggle file filter button.
   * Equivalent to {@link file_filter_toggle_enabled}.
   */
  static readonly CUSTOMIZATION_FILE_FILTER: _GDNativeEnums.FileDialog.Customization;
  /**
   * If enabled, shows the file sorting options button.
   * Equivalent to {@link file_sort_options_enabled}.
   */
  static readonly CUSTOMIZATION_FILE_SORT: _GDNativeEnums.FileDialog.Customization;
  /**
   * If enabled, shows the toggle favorite button and favorite list on the left side of the dialog.
   * Equivalent to {@link favorites_enabled}.
   */
  static readonly CUSTOMIZATION_FAVORITES: _GDNativeEnums.FileDialog.Customization;
  /**
   * If enabled, shows the recent directories list on the left side of the dialog.
   * Equivalent to {@link recent_list_enabled}.
   */
  static readonly CUSTOMIZATION_RECENT: _GDNativeEnums.FileDialog.Customization;
  /**
   * If enabled, shows the layout switch buttons (list/thumbnails).
   * Equivalent to {@link layout_toggle_enabled}.
   */
  static readonly CUSTOMIZATION_LAYOUT: _GDNativeEnums.FileDialog.Customization;
  /**
   * If enabled, the {@link FileDialog} will warn the user before overwriting files in save mode.
   * Equivalent to {@link overwrite_warning_enabled}.
   */
  static readonly CUSTOMIZATION_OVERWRITE_WARNING: _GDNativeEnums.FileDialog.Customization;
  /**
   * If enabled, the context menu will show the "Delete" option, which allows moving files and folders to trash.
   * Equivalent to {@link deleting_enabled}.
   */
  static readonly CUSTOMIZATION_DELETE: _GDNativeEnums.FileDialog.Customization;
  /**
   * If enabled, shows the go back/forward buttons on the toolbar.
   * Equivalent to {@link navigation_buttons_enabled}.
   */
  static readonly CUSTOMIZATION_NAVIGATION_BUTTONS: _GDNativeEnums.FileDialog.Customization;
  /**
   * If enabled, shows the drive select dropdown next to the current path.
   * Equivalent to {@link drive_selector_enabled}.
   */
  static readonly CUSTOMIZATION_DRIVE_SELECTOR: _GDNativeEnums.FileDialog.Customization;
  /**
   * If enabled, shows the file extension filter dropdown next to the file name.
   * Equivalent to {@link filters_enabled}.
   */
  static readonly CUSTOMIZATION_FILTERS: _GDNativeEnums.FileDialog.Customization;
  static readonly FileMode: typeof _GDNativeEnums.FileDialog.FileMode;
  static readonly Access: typeof _GDNativeEnums.FileDialog.Access;
  static readonly DisplayMode: typeof _GDNativeEnums.FileDialog.DisplayMode;
  static readonly Customization: typeof _GDNativeEnums.FileDialog.Customization;
  static readonly [__native_enum_qualifiers]: Record<"FileMode" | "Access" | "DisplayMode" | "Customization" | "Mode" | "Flags" | "ContentScaleMode" | "ContentScaleAspect" | "ContentScaleStretch" | "LayoutDirection" | "WindowInitialPosition" | "PositionalShadowAtlasQuadrantSubdiv" | "Scaling3DMode" | "MSAA" | "AnisotropicFiltering" | "ScreenSpaceAA" | "RenderInfo" | "RenderInfoType" | "DebugDraw" | "DefaultCanvasItemTextureFilter" | "DefaultCanvasItemTextureRepeat" | "SDFOversize" | "SDFScale" | "VRSMode" | "VRSUpdateMode" | "ProcessMode" | "ProcessThreadGroup" | "ProcessThreadMessages" | "PhysicsInterpolationMode" | "DuplicateFlags" | "InternalMode" | "AutoTranslateMode" | "ConnectFlags", true>;
}

declare interface FileDialog extends _GDGetClassStaticProps<typeof FileDialog> {}

declare namespace FileDialog {
  export type FileMode = _GDNativeEnums.FileDialog.FileMode;
  export type Access = _GDNativeEnums.FileDialog.Access;
  export type DisplayMode = _GDNativeEnums.FileDialog.DisplayMode;
  export type Customization = _GDNativeEnums.FileDialog.Customization;
  export type Mode = _GDNativeEnums.Window.Mode;
  export type Flags = _GDNativeEnums.Window.Flags;
  export type ContentScaleMode = _GDNativeEnums.Window.ContentScaleMode;
  export type ContentScaleAspect = _GDNativeEnums.Window.ContentScaleAspect;
  export type ContentScaleStretch = _GDNativeEnums.Window.ContentScaleStretch;
  export type LayoutDirection = _GDNativeEnums.Window.LayoutDirection;
  export type WindowInitialPosition = _GDNativeEnums.Window.WindowInitialPosition;
  export type PositionalShadowAtlasQuadrantSubdiv = _GDNativeEnums.Viewport.PositionalShadowAtlasQuadrantSubdiv;
  export type Scaling3DMode = _GDNativeEnums.Viewport.Scaling3DMode;
  export type MSAA = _GDNativeEnums.Viewport.MSAA;
  export type AnisotropicFiltering = _GDNativeEnums.Viewport.AnisotropicFiltering;
  export type ScreenSpaceAA = _GDNativeEnums.Viewport.ScreenSpaceAA;
  export type RenderInfo = _GDNativeEnums.Viewport.RenderInfo;
  export type RenderInfoType = _GDNativeEnums.Viewport.RenderInfoType;
  export type DebugDraw = _GDNativeEnums.Viewport.DebugDraw;
  export type DefaultCanvasItemTextureFilter = _GDNativeEnums.Viewport.DefaultCanvasItemTextureFilter;
  export type DefaultCanvasItemTextureRepeat = _GDNativeEnums.Viewport.DefaultCanvasItemTextureRepeat;
  export type SDFOversize = _GDNativeEnums.Viewport.SDFOversize;
  export type SDFScale = _GDNativeEnums.Viewport.SDFScale;
  export type VRSMode = _GDNativeEnums.Viewport.VRSMode;
  export type VRSUpdateMode = _GDNativeEnums.Viewport.VRSUpdateMode;
  export type ProcessMode = _GDNativeEnums.Node.ProcessMode;
  export type ProcessThreadGroup = _GDNativeEnums.Node.ProcessThreadGroup;
  export type ProcessThreadMessages = _GDNativeEnums.Node.ProcessThreadMessages;
  export type PhysicsInterpolationMode = _GDNativeEnums.Node.PhysicsInterpolationMode;
  export type DuplicateFlags = _GDNativeEnums.Node.DuplicateFlags;
  export type InternalMode = _GDNativeEnums.Node.InternalMode;
  export type AutoTranslateMode = _GDNativeEnums.Node.AutoTranslateMode;
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}

declare namespace _GDNativeEnums.FileDialog {
  const enum FileMode {
    FILE_MODE_OPEN_FILE = 0,
    FILE_MODE_OPEN_FILES = 1,
    FILE_MODE_OPEN_DIR = 2,
    FILE_MODE_OPEN_ANY = 3,
    FILE_MODE_SAVE_FILE = 4,
  }
  const enum Access {
    ACCESS_RESOURCES = 0,
    ACCESS_USERDATA = 1,
    ACCESS_FILESYSTEM = 2,
  }
  const enum DisplayMode {
    DISPLAY_THUMBNAILS = 0,
    DISPLAY_LIST = 1,
  }
  const enum Customization {
    CUSTOMIZATION_HIDDEN_FILES = 0,
    CUSTOMIZATION_CREATE_FOLDER = 1,
    CUSTOMIZATION_FILE_FILTER = 2,
    CUSTOMIZATION_FILE_SORT = 3,
    CUSTOMIZATION_FAVORITES = 4,
    CUSTOMIZATION_RECENT = 5,
    CUSTOMIZATION_LAYOUT = 6,
    CUSTOMIZATION_OVERWRITE_WARNING = 7,
    CUSTOMIZATION_DELETE = 8,
    CUSTOMIZATION_NAVIGATION_BUTTONS = 9,
    CUSTOMIZATION_DRIVE_SELECTOR = 10,
    CUSTOMIZATION_FILTERS = 11,
  }
}
