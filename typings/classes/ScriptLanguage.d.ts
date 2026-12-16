// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

declare class ScriptLanguage extends GodotObject {

  // enum ScriptNameCasing
  /**
   * Used by {@link ProjectSettings.editor/naming/script_name_casing} to set the default script name casing to the script language's preferred casing.
   */
  static readonly SCRIPT_NAME_CASING_AUTO: _GDNativeEnums.ScriptLanguage.ScriptNameCasing;
  /**
   * Used by {@link ProjectSettings.editor/naming/script_name_casing} to set the default script name casing to `PascalCase`.
   */
  static readonly SCRIPT_NAME_CASING_PASCAL_CASE: _GDNativeEnums.ScriptLanguage.ScriptNameCasing;
  /**
   * Used by {@link ProjectSettings.editor/naming/script_name_casing} to set the default script name casing to `snake_case`.
   */
  static readonly SCRIPT_NAME_CASING_SNAKE_CASE: _GDNativeEnums.ScriptLanguage.ScriptNameCasing;
  /**
   * Used by {@link ProjectSettings.editor/naming/script_name_casing} to set the default script name casing to `kebab-case`.
   */
  static readonly SCRIPT_NAME_CASING_KEBAB_CASE: _GDNativeEnums.ScriptLanguage.ScriptNameCasing;
  /**
   * Used by {@link ProjectSettings.editor/naming/script_name_casing} to set the default script name casing to `camelCase`.
   */
  static readonly SCRIPT_NAME_CASING_CAMEL_CASE: _GDNativeEnums.ScriptLanguage.ScriptNameCasing;
  static readonly ScriptNameCasing: typeof _GDNativeEnums.ScriptLanguage.ScriptNameCasing;
  static readonly [__native_enum_qualifiers]: Record<"ScriptNameCasing" | "ConnectFlags", true>;
}

declare interface ScriptLanguage extends _GDGetClassStaticProps<typeof ScriptLanguage> {}

declare namespace ScriptLanguage {
  export type ScriptNameCasing = _GDNativeEnums.ScriptLanguage.ScriptNameCasing;
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}

declare namespace _GDNativeEnums.ScriptLanguage {
  const enum ScriptNameCasing {
    SCRIPT_NAME_CASING_AUTO = 0,
    SCRIPT_NAME_CASING_PASCAL_CASE = 1,
    SCRIPT_NAME_CASING_SNAKE_CASE = 2,
    SCRIPT_NAME_CASING_KEBAB_CASE = 3,
    SCRIPT_NAME_CASING_CAMEL_CASE = 4,
  }
}
