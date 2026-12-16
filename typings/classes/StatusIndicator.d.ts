// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** Application status indicator (also known as notification area icon, or tray icon). */
declare class StatusIndicator extends Node {
  /** Status indicator icon. */
  icon: Texture2D | null;
  /**
   * Status indicator native popup menu. If this is set, the {@link pressed} signal is not emitted.
   * **Note:** Native popup is only supported if {@link NativeMenu} supports {@link NativeMenu.FEATURE_POPUP_MENU} feature.
   */
  menu: NodePath;
  /** Status indicator tooltip. */
  tooltip: string;
  /** If `true`, the status indicator is visible. */
  visible: boolean;
  set_icon(value: Texture2D | null): void;
  get_icon(): Texture2D | null;
  set_menu(value: NodePath | string): void;
  get_menu(): NodePath;
  set_tooltip(value: string | NodePath): void;
  get_tooltip(): string;
  set_visible(value: boolean): void;
  is_visible(): boolean;

  /**
   * Returns the status indicator rectangle in screen coordinates. If this status indicator is not visible, returns an empty {@link Rect2}.
   */
  get_rect(): Rect2;

  /** Emitted when the status indicator is pressed. */
  pressed: Signal<[int, Vector2i]>;
}

declare namespace StatusIndicator {
  export type ProcessMode = _GDNativeEnums.Node.ProcessMode;
  export type ProcessThreadGroup = _GDNativeEnums.Node.ProcessThreadGroup;
  export type ProcessThreadMessages = _GDNativeEnums.Node.ProcessThreadMessages;
  export type PhysicsInterpolationMode = _GDNativeEnums.Node.PhysicsInterpolationMode;
  export type DuplicateFlags = _GDNativeEnums.Node.DuplicateFlags;
  export type InternalMode = _GDNativeEnums.Node.InternalMode;
  export type AutoTranslateMode = _GDNativeEnums.Node.AutoTranslateMode;
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}
