// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** An OpenXR action. */
declare class OpenXRAction extends Resource {
  /** The type of action. */
  action_type: _GDNativeEnums.OpenXRAction.ActionType;
  /** The localized description of this action. */
  localized_name: string;
  /** A collections of toplevel paths to which this action can be bound. */
  toplevel_paths: PackedStringArray;
  set_action_type(value: _GDNativeEnums.OpenXRAction.ActionType): void;
  get_action_type(): _GDNativeEnums.OpenXRAction.ActionType;
  set_localized_name(value: string | NodePath): void;
  get_localized_name(): string;
  set_toplevel_paths(value: PackedStringArray | Array<unknown>): void;
  get_toplevel_paths(): PackedStringArray;

  // enum ActionType
  /** This action provides a boolean value. */
  static readonly OPENXR_ACTION_BOOL: _GDNativeEnums.OpenXRAction.ActionType;
  /** This action provides a float value between `0.0` and `1.0` for any analog input such as triggers. */
  static readonly OPENXR_ACTION_FLOAT: _GDNativeEnums.OpenXRAction.ActionType;
  /** This action provides a {@link Vector2} value and can be bound to embedded trackpads and joysticks. */
  static readonly OPENXR_ACTION_VECTOR2: _GDNativeEnums.OpenXRAction.ActionType;
  static readonly OPENXR_ACTION_POSE: _GDNativeEnums.OpenXRAction.ActionType;
  static readonly ActionType: typeof _GDNativeEnums.OpenXRAction.ActionType;
  static readonly [__native_enum_qualifiers]: Record<"ActionType" | "DeepDuplicateMode" | "ConnectFlags", true>;
}

declare interface OpenXRAction extends _GDGetClassStaticProps<typeof OpenXRAction> {}

declare namespace OpenXRAction {
  export type ActionType = _GDNativeEnums.OpenXRAction.ActionType;
  export type DeepDuplicateMode = _GDNativeEnums.Resource.DeepDuplicateMode;
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}

declare namespace _GDNativeEnums.OpenXRAction {
  const enum ActionType {
    OPENXR_ACTION_BOOL = 0,
    OPENXR_ACTION_FLOAT = 1,
    OPENXR_ACTION_VECTOR2 = 2,
    OPENXR_ACTION_POSE = 3,
  }
}
