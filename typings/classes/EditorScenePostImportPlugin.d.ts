// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** Plugin to control and modifying the process of importing a scene. */
declare class EditorScenePostImportPlugin extends RefCounted {
  /**
   * Override to add general import options. These will appear in the main import dock on the editor. Add options via {@link add_import_option} and {@link add_import_option_advanced}.
   */
  _get_import_options(path: string | NodePath): void;
  /**
   * Override to add internal import options. These will appear in the 3D scene import dialog. Add options via {@link add_import_option} and {@link add_import_option_advanced}.
   */
  _get_internal_import_options(category: int): void;
  /**
   * Should return `true` if the 3D view of the import dialog needs to update when changing the given option.
   */
  _get_internal_option_update_view_required(category: int, option: string | NodePath): unknown;
  /**
   * Should return `true` to show the given option, `false` to hide the given option, or `null` to ignore.
   */
  _get_internal_option_visibility(category: int, for_animation: boolean, option: string | NodePath): unknown;
  /**
   * Should return `true` to show the given option, `false` to hide the given option, or `null` to ignore.
   */
  _get_option_visibility(path: string | NodePath, for_animation: boolean, option: string | NodePath): unknown;
  /** Process a specific node or resource for a given category. */
  _internal_process(category: int, base_node: Node, node: Node, resource: Resource): void;
  /** Post-process the scene. This function is called after the final scene has been configured. */
  _post_process(scene: Node): void;
  /**
   * Pre-process the scene. This function is called right after the scene format loader loaded the scene and no changes have been made.
   * Pre-process may be used to adjust internal import options in the `"nodes"`, `"meshes"`, `"animations"` or `"materials"` keys inside `get_option_value("_subresources")`.
   */
  _pre_process(scene: Node): void;
  /**
   * Add a specific import option (name and default value only). This function can only be called from {@link _get_import_options} and {@link _get_internal_import_options}.
   */
  add_import_option(name: string | NodePath, value: unknown): void;
  /**
   * Add a specific import option. This function can only be called from {@link _get_import_options} and {@link _get_internal_import_options}.
   */
  add_import_option_advanced(type_: Variant.Type, name: string | NodePath, default_value: unknown, hint?: PropertyHint, hint_string?: string | NodePath, usage_flags?: int): void;
  /**
   * Query the value of an option. This function can only be called from those querying visibility, or processing.
   */
  get_option_value(name: string): unknown;

  // enum InternalImportCategory
  static readonly INTERNAL_IMPORT_CATEGORY_NODE: _GDNativeEnums.EditorScenePostImportPlugin.InternalImportCategory;
  static readonly INTERNAL_IMPORT_CATEGORY_MESH_3D_NODE: _GDNativeEnums.EditorScenePostImportPlugin.InternalImportCategory;
  static readonly INTERNAL_IMPORT_CATEGORY_MESH: _GDNativeEnums.EditorScenePostImportPlugin.InternalImportCategory;
  static readonly INTERNAL_IMPORT_CATEGORY_MATERIAL: _GDNativeEnums.EditorScenePostImportPlugin.InternalImportCategory;
  static readonly INTERNAL_IMPORT_CATEGORY_ANIMATION: _GDNativeEnums.EditorScenePostImportPlugin.InternalImportCategory;
  static readonly INTERNAL_IMPORT_CATEGORY_ANIMATION_NODE: _GDNativeEnums.EditorScenePostImportPlugin.InternalImportCategory;
  static readonly INTERNAL_IMPORT_CATEGORY_SKELETON_3D_NODE: _GDNativeEnums.EditorScenePostImportPlugin.InternalImportCategory;
  static readonly INTERNAL_IMPORT_CATEGORY_MAX: _GDNativeEnums.EditorScenePostImportPlugin.InternalImportCategory;
  static readonly InternalImportCategory: typeof _GDNativeEnums.EditorScenePostImportPlugin.InternalImportCategory;
  static readonly [__native_enum_qualifiers]: Record<"InternalImportCategory" | "ConnectFlags", true>;
}

declare interface EditorScenePostImportPlugin extends _GDGetClassStaticProps<typeof EditorScenePostImportPlugin> {}

declare namespace EditorScenePostImportPlugin {
  export type InternalImportCategory = _GDNativeEnums.EditorScenePostImportPlugin.InternalImportCategory;
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}

declare namespace _GDNativeEnums.EditorScenePostImportPlugin {
  const enum InternalImportCategory {
    INTERNAL_IMPORT_CATEGORY_NODE = 0,
    INTERNAL_IMPORT_CATEGORY_MESH_3D_NODE = 1,
    INTERNAL_IMPORT_CATEGORY_MESH = 2,
    INTERNAL_IMPORT_CATEGORY_MATERIAL = 3,
    INTERNAL_IMPORT_CATEGORY_ANIMATION = 4,
    INTERNAL_IMPORT_CATEGORY_ANIMATION_NODE = 5,
    INTERNAL_IMPORT_CATEGORY_SKELETON_3D_NODE = 6,
    INTERNAL_IMPORT_CATEGORY_MAX = 7,
  }
}
