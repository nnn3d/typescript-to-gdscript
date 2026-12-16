// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** Provides access to GDExtension functionality. */
declare interface GDExtensionManager extends GodotObject {
  /**
   * Returns the {@link GDExtension} at the given file `path`, or `null` if it has not been loaded or does not exist.
   */
  get_extension(path: string | NodePath): GDExtension | null;
  /** Returns the file paths of all currently loaded extensions. */
  get_loaded_extensions(): PackedStringArray;
  /**
   * Returns `true` if the extension at the given file `path` has already been loaded successfully. See also {@link get_loaded_extensions}.
   */
  is_extension_loaded(path: string | NodePath): boolean;
  /**
   * Loads an extension by absolute file path. The `path` needs to point to a valid {@link GDExtension}. Returns {@link LOAD_STATUS_OK} if successful.
   */
  load_extension(path: string | NodePath): _GDNativeEnums.GDExtensionManager.LoadStatus;
  /**
   * Loads the extension already in address space via the given path and initialization function. The `path` needs to be unique and start with `"libgodot://"`. Returns {@link LOAD_STATUS_OK} if successful.
   */
  load_extension_from_function(path: string | NodePath, init_func: unknown): _GDNativeEnums.GDExtensionManager.LoadStatus;
  /**
   * Reloads the extension at the given file path. The `path` needs to point to a valid {@link GDExtension}, otherwise this method may return either {@link LOAD_STATUS_NOT_LOADED} or {@link LOAD_STATUS_FAILED}.
   * **Note:** You can only reload extensions in the editor. In release builds, this method always fails and returns {@link LOAD_STATUS_FAILED}.
   */
  reload_extension(path: string | NodePath): _GDNativeEnums.GDExtensionManager.LoadStatus;
  /**
   * Unloads an extension by file path. The `path` needs to point to an already loaded {@link GDExtension}, otherwise this method returns {@link LOAD_STATUS_NOT_LOADED}.
   */
  unload_extension(path: string | NodePath): _GDNativeEnums.GDExtensionManager.LoadStatus;

  /**
   * Emitted after the editor has finished loading a new extension.
   * **Note:** This signal is only emitted in editor builds.
   */
  extension_loaded: Signal<[GDExtension]>;
  /**
   * Emitted before the editor starts unloading an extension.
   * **Note:** This signal is only emitted in editor builds.
   */
  extension_unloading: Signal<[GDExtension]>;
  /** Emitted after the editor has finished reloading one or more extensions. */
  extensions_reloaded: Signal<[]>;

  // enum LoadStatus
  /** The extension has loaded successfully. */
  readonly LOAD_STATUS_OK: _GDNativeEnums.GDExtensionManager.LoadStatus;
  /** The extension has failed to load, possibly because it does not exist or has missing dependencies. */
  readonly LOAD_STATUS_FAILED: _GDNativeEnums.GDExtensionManager.LoadStatus;
  /** The extension has already been loaded. */
  readonly LOAD_STATUS_ALREADY_LOADED: _GDNativeEnums.GDExtensionManager.LoadStatus;
  /** The extension has not been loaded. */
  readonly LOAD_STATUS_NOT_LOADED: _GDNativeEnums.GDExtensionManager.LoadStatus;
  /** The extension requires the application to restart to fully load. */
  readonly LOAD_STATUS_NEEDS_RESTART: _GDNativeEnums.GDExtensionManager.LoadStatus;
}
declare const GDExtensionManager: GDExtensionManager & {
  readonly LoadStatus: typeof _GDNativeEnums.GDExtensionManager.LoadStatus;
  readonly [__native_enum_qualifiers]: Record<"LoadStatus" | "ConnectFlags", true>;
} & Pick<typeof GodotObject, "ConnectFlags">;

declare namespace GDExtensionManager {
  export type LoadStatus = _GDNativeEnums.GDExtensionManager.LoadStatus;
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}

declare namespace _GDNativeEnums.GDExtensionManager {
  const enum LoadStatus {
    LOAD_STATUS_OK = 0,
    LOAD_STATUS_FAILED = 1,
    LOAD_STATUS_ALREADY_LOADED = 2,
    LOAD_STATUS_NOT_LOADED = 3,
    LOAD_STATUS_NEEDS_RESTART = 4,
  }
}
