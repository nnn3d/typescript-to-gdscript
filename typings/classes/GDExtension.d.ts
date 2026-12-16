// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** A native library for GDExtension. */
declare class GDExtension extends Resource {
  /**
   * Returns the lowest level required for this extension to be properly initialized (see the {@link InitializationLevel} enum).
   */
  get_minimum_library_initialization_level(): _GDNativeEnums.GDExtension.InitializationLevel;
  /** Returns `true` if this extension's library has been opened. */
  is_library_open(): boolean;

  // enum InitializationLevel
  /** The library is initialized at the same time as the core features of the engine. */
  static readonly INITIALIZATION_LEVEL_CORE: _GDNativeEnums.GDExtension.InitializationLevel;
  /**
   * The library is initialized at the same time as the engine's servers (such as {@link RenderingServer} or {@link PhysicsServer3D}).
   */
  static readonly INITIALIZATION_LEVEL_SERVERS: _GDNativeEnums.GDExtension.InitializationLevel;
  /** The library is initialized at the same time as the engine's scene-related classes. */
  static readonly INITIALIZATION_LEVEL_SCENE: _GDNativeEnums.GDExtension.InitializationLevel;
  /**
   * The library is initialized at the same time as the engine's editor classes. Only happens when loading the GDExtension in the editor.
   */
  static readonly INITIALIZATION_LEVEL_EDITOR: _GDNativeEnums.GDExtension.InitializationLevel;
  static readonly InitializationLevel: typeof _GDNativeEnums.GDExtension.InitializationLevel;
  static readonly [__native_enum_qualifiers]: Record<"InitializationLevel" | "DeepDuplicateMode" | "ConnectFlags", true>;
}

declare interface GDExtension extends _GDGetClassStaticProps<typeof GDExtension> {}

declare namespace GDExtension {
  export type InitializationLevel = _GDNativeEnums.GDExtension.InitializationLevel;
  export type DeepDuplicateMode = _GDNativeEnums.Resource.DeepDuplicateMode;
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}

declare namespace _GDNativeEnums.GDExtension {
  const enum InitializationLevel {
    INITIALIZATION_LEVEL_CORE = 0,
    INITIALIZATION_LEVEL_SERVERS = 1,
    INITIALIZATION_LEVEL_SCENE = 2,
    INITIALIZATION_LEVEL_EDITOR = 3,
  }
}
