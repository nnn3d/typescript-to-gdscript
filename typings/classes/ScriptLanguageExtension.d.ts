// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

declare class ScriptLanguageExtension extends ScriptLanguage {
  _add_global_constant(name: string, value: unknown): void;
  _add_named_global_constant(name: string, value: unknown): void;
  _auto_indent_code(code: string | NodePath, from_line: int, to_line: int): string;
  _can_inherit_from_file(): boolean;
  _can_make_function(): boolean;
  _complete_code(code: string | NodePath, path: string | NodePath, owner: GodotObject): Dictionary;
  _create_script(): GodotObject;
  _debug_get_current_stack_info(): Array<Dictionary>;
  _debug_get_error(): string;
  _debug_get_globals(max_subitems: int, max_depth: int): Dictionary;
  _debug_get_stack_level_count(): int;
  _debug_get_stack_level_function(level: int): string;
  _debug_get_stack_level_instance(level: int): void;
  _debug_get_stack_level_line(level: int): int;
  _debug_get_stack_level_locals(level: int, max_subitems: int, max_depth: int): Dictionary;
  _debug_get_stack_level_members(level: int, max_subitems: int, max_depth: int): Dictionary;
  /** Returns the source associated with a given debug stack position. */
  _debug_get_stack_level_source(level: int): string;
  _debug_parse_stack_level_expression(level: int, expression: string | NodePath, max_subitems: int, max_depth: int): string;
  /** Returns the line where the function is defined in the code, or `-1` if the function is not present. */
  _find_function(function_: string | NodePath, code: string | NodePath): int;
  _finish(): void;
  _frame(): void;
  _get_built_in_templates(object: string): Array<Dictionary>;
  _get_comment_delimiters(): PackedStringArray;
  _get_doc_comment_delimiters(): PackedStringArray;
  _get_extension(): string;
  _get_global_class_name(path: string | NodePath): Dictionary;
  _get_name(): string;
  _get_public_annotations(): Array<Dictionary>;
  _get_public_constants(): Dictionary;
  _get_public_functions(): Array<Dictionary>;
  _get_recognized_extensions(): PackedStringArray;
  _get_reserved_words(): PackedStringArray;
  _get_string_delimiters(): PackedStringArray;
  _get_type(): string;
  _handles_global_class_type(type_: string | NodePath): boolean;
  _has_named_classes(): boolean;
  _init(): void;
  _is_control_flow_keyword(keyword: string | NodePath): boolean;
  _is_using_templates(): boolean;
  _lookup_code(code: string | NodePath, symbol: string | NodePath, path: string | NodePath, owner: GodotObject): Dictionary;
  _make_function(class_name: string | NodePath, function_name: string | NodePath, function_args: PackedStringArray | Array<unknown>): string;
  _make_template(template: string | NodePath, class_name: string | NodePath, base_class_name: string | NodePath): Script;
  _open_in_external_editor(script: Script, line: int, column: int): Error;
  _overrides_external_editor(): boolean;
  _preferred_file_name_casing(): _GDNativeEnums.ScriptLanguage.ScriptNameCasing;
  _profiling_get_accumulated_data(info_array: unknown, info_max: int): int;
  _profiling_get_frame_data(info_array: unknown, info_max: int): int;
  _profiling_set_save_native_calls(enable: boolean): void;
  _profiling_start(): void;
  _profiling_stop(): void;
  _reload_all_scripts(): void;
  /**
   * Reloads all `scripts` from disk and the specifics of how that happens is {@link ScriptLanguageExtension} specific.
   * `soft_reload` is always `true`.
   */
  _reload_scripts(scripts: Array<unknown> | PackedByteArray | PackedColorArray | PackedFloat32Array | PackedFloat64Array | PackedInt32Array | PackedInt64Array | PackedStringArray | PackedVector2Array | PackedVector3Array | PackedVector4Array, soft_reload: boolean): void;
  /**
   * Reloads the given `script` from disk and the specifics of how that happens is {@link ScriptLanguageExtension} specific.
   * `soft_reload` is always `true`.
   */
  _reload_tool_script(script: Script, soft_reload: boolean): void;
  _remove_named_global_constant(name: string): void;
  _supports_builtin_mode(): boolean;
  _supports_documentation(): boolean;
  _thread_enter(): void;
  _thread_exit(): void;
  _validate(script: string | NodePath, path: string | NodePath, validate_functions: boolean, validate_errors: boolean, validate_warnings: boolean, validate_safe_lines: boolean): Dictionary;
  _validate_path(path: string | NodePath): string;

  // enum LookupResultType
  static readonly LOOKUP_RESULT_SCRIPT_LOCATION: _GDNativeEnums.ScriptLanguageExtension.LookupResultType;
  static readonly LOOKUP_RESULT_CLASS: _GDNativeEnums.ScriptLanguageExtension.LookupResultType;
  static readonly LOOKUP_RESULT_CLASS_CONSTANT: _GDNativeEnums.ScriptLanguageExtension.LookupResultType;
  static readonly LOOKUP_RESULT_CLASS_PROPERTY: _GDNativeEnums.ScriptLanguageExtension.LookupResultType;
  static readonly LOOKUP_RESULT_CLASS_METHOD: _GDNativeEnums.ScriptLanguageExtension.LookupResultType;
  static readonly LOOKUP_RESULT_CLASS_SIGNAL: _GDNativeEnums.ScriptLanguageExtension.LookupResultType;
  static readonly LOOKUP_RESULT_CLASS_ENUM: _GDNativeEnums.ScriptLanguageExtension.LookupResultType;
  static readonly LOOKUP_RESULT_CLASS_TBD_GLOBALSCOPE: _GDNativeEnums.ScriptLanguageExtension.LookupResultType;
  static readonly LOOKUP_RESULT_CLASS_ANNOTATION: _GDNativeEnums.ScriptLanguageExtension.LookupResultType;
  static readonly LOOKUP_RESULT_LOCAL_CONSTANT: _GDNativeEnums.ScriptLanguageExtension.LookupResultType;
  static readonly LOOKUP_RESULT_LOCAL_VARIABLE: _GDNativeEnums.ScriptLanguageExtension.LookupResultType;
  static readonly LOOKUP_RESULT_MAX: _GDNativeEnums.ScriptLanguageExtension.LookupResultType;
  // enum CodeCompletionLocation
  /**
   * The option is local to the location of the code completion query - e.g. a local variable. Subsequent value of location represent options from the outer class, the exact value represent how far they are (in terms of inner classes).
   */
  static readonly LOCATION_LOCAL: _GDNativeEnums.ScriptLanguageExtension.CodeCompletionLocation;
  /**
   * The option is from the containing class or a parent class, relative to the location of the code completion query. Perform a bitwise OR with the class depth (e.g. `0` for the local class, `1` for the parent, `2` for the grandparent, etc.) to store the depth of an option in the class or a parent class.
   */
  static readonly LOCATION_PARENT_MASK: _GDNativeEnums.ScriptLanguageExtension.CodeCompletionLocation;
  /**
   * The option is from user code which is not local and not in a derived class (e.g. Autoload Singletons).
   */
  static readonly LOCATION_OTHER_USER_CODE: _GDNativeEnums.ScriptLanguageExtension.CodeCompletionLocation;
  /**
   * The option is from other engine code, not covered by the other enum constants - e.g. built-in classes.
   */
  static readonly LOCATION_OTHER: _GDNativeEnums.ScriptLanguageExtension.CodeCompletionLocation;
  // enum CodeCompletionKind
  static readonly CODE_COMPLETION_KIND_CLASS: _GDNativeEnums.ScriptLanguageExtension.CodeCompletionKind;
  static readonly CODE_COMPLETION_KIND_FUNCTION: _GDNativeEnums.ScriptLanguageExtension.CodeCompletionKind;
  static readonly CODE_COMPLETION_KIND_SIGNAL: _GDNativeEnums.ScriptLanguageExtension.CodeCompletionKind;
  static readonly CODE_COMPLETION_KIND_VARIABLE: _GDNativeEnums.ScriptLanguageExtension.CodeCompletionKind;
  static readonly CODE_COMPLETION_KIND_MEMBER: _GDNativeEnums.ScriptLanguageExtension.CodeCompletionKind;
  static readonly CODE_COMPLETION_KIND_ENUM: _GDNativeEnums.ScriptLanguageExtension.CodeCompletionKind;
  static readonly CODE_COMPLETION_KIND_CONSTANT: _GDNativeEnums.ScriptLanguageExtension.CodeCompletionKind;
  static readonly CODE_COMPLETION_KIND_NODE_PATH: _GDNativeEnums.ScriptLanguageExtension.CodeCompletionKind;
  static readonly CODE_COMPLETION_KIND_FILE_PATH: _GDNativeEnums.ScriptLanguageExtension.CodeCompletionKind;
  static readonly CODE_COMPLETION_KIND_PLAIN_TEXT: _GDNativeEnums.ScriptLanguageExtension.CodeCompletionKind;
  static readonly CODE_COMPLETION_KIND_KEYWORD: _GDNativeEnums.ScriptLanguageExtension.CodeCompletionKind;
  static readonly CODE_COMPLETION_KIND_MAX: _GDNativeEnums.ScriptLanguageExtension.CodeCompletionKind;
  static readonly LookupResultType: typeof _GDNativeEnums.ScriptLanguageExtension.LookupResultType;
  static readonly CodeCompletionLocation: typeof _GDNativeEnums.ScriptLanguageExtension.CodeCompletionLocation;
  static readonly CodeCompletionKind: typeof _GDNativeEnums.ScriptLanguageExtension.CodeCompletionKind;
  static readonly [__native_enum_qualifiers]: Record<"LookupResultType" | "CodeCompletionLocation" | "CodeCompletionKind" | "ScriptNameCasing" | "ConnectFlags", true>;
}

declare interface ScriptLanguageExtension extends _GDGetClassStaticProps<typeof ScriptLanguageExtension> {}

declare namespace ScriptLanguageExtension {
  export type LookupResultType = _GDNativeEnums.ScriptLanguageExtension.LookupResultType;
  export type CodeCompletionLocation = _GDNativeEnums.ScriptLanguageExtension.CodeCompletionLocation;
  export type CodeCompletionKind = _GDNativeEnums.ScriptLanguageExtension.CodeCompletionKind;
  export type ScriptNameCasing = _GDNativeEnums.ScriptLanguage.ScriptNameCasing;
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}

declare namespace _GDNativeEnums.ScriptLanguageExtension {
  const enum LookupResultType {
    LOOKUP_RESULT_SCRIPT_LOCATION = 0,
    LOOKUP_RESULT_CLASS = 1,
    LOOKUP_RESULT_CLASS_CONSTANT = 2,
    LOOKUP_RESULT_CLASS_PROPERTY = 3,
    LOOKUP_RESULT_CLASS_METHOD = 4,
    LOOKUP_RESULT_CLASS_SIGNAL = 5,
    LOOKUP_RESULT_CLASS_ENUM = 6,
    LOOKUP_RESULT_CLASS_TBD_GLOBALSCOPE = 7,
    LOOKUP_RESULT_CLASS_ANNOTATION = 8,
    LOOKUP_RESULT_LOCAL_CONSTANT = 9,
    LOOKUP_RESULT_LOCAL_VARIABLE = 10,
    LOOKUP_RESULT_MAX = 11,
  }
  const enum CodeCompletionLocation {
    LOCATION_LOCAL = 0,
    LOCATION_PARENT_MASK = 256,
    LOCATION_OTHER_USER_CODE = 512,
    LOCATION_OTHER = 1024,
  }
  const enum CodeCompletionKind {
    CODE_COMPLETION_KIND_CLASS = 0,
    CODE_COMPLETION_KIND_FUNCTION = 1,
    CODE_COMPLETION_KIND_SIGNAL = 2,
    CODE_COMPLETION_KIND_VARIABLE = 3,
    CODE_COMPLETION_KIND_MEMBER = 4,
    CODE_COMPLETION_KIND_ENUM = 5,
    CODE_COMPLETION_KIND_CONSTANT = 6,
    CODE_COMPLETION_KIND_NODE_PATH = 7,
    CODE_COMPLETION_KIND_FILE_PATH = 8,
    CODE_COMPLETION_KIND_PLAIN_TEXT = 9,
    CODE_COMPLETION_KIND_KEYWORD = 10,
    CODE_COMPLETION_KIND_MAX = 11,
  }
}
