// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** Base class for resource importers. */
declare class ResourceImporter extends RefCounted {
  /**
   * Called when the engine compilation profile editor wants to check what build options an imported resource needs. For example, {@link ResourceImporterDynamicFont} has a property called {@link ResourceImporterDynamicFont.multichannel_signed_distance_field}, that depends on the engine to be build with the "msdfgen" module. If that resource happened to be a custom one, it would be handled like this:
   */
  _get_build_dependencies(path: string | NodePath): PackedStringArray;

  // enum ImportOrder
  /** The default import order. */
  static readonly IMPORT_ORDER_DEFAULT: _GDNativeEnums.ResourceImporter.ImportOrder;
  /**
   * The import order for scenes, which ensures scenes are imported *after* all other core resources such as textures. Custom importers should generally have an import order lower than `100` to avoid issues when importing scenes that rely on custom resources.
   */
  static readonly IMPORT_ORDER_SCENE: _GDNativeEnums.ResourceImporter.ImportOrder;
  static readonly ImportOrder: typeof _GDNativeEnums.ResourceImporter.ImportOrder;
  static readonly [__native_enum_qualifiers]: Record<"ImportOrder" | "ConnectFlags", true>;
}

declare interface ResourceImporter extends _GDGetClassStaticProps<typeof ResourceImporter> {}

declare namespace ResourceImporter {
  export type ImportOrder = _GDNativeEnums.ResourceImporter.ImportOrder;
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}

declare namespace _GDNativeEnums.ResourceImporter {
  const enum ImportOrder {
    IMPORT_ORDER_DEFAULT = 0,
    IMPORT_ORDER_SCENE = 100,
  }
}
