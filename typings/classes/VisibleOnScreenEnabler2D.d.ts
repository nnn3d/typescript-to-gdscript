// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** A rectangular region of 2D space that, when visible on screen, enables a target node. */
declare class VisibleOnScreenEnabler2D extends VisibleOnScreenNotifier2D {
  /**
   * Determines how the target node is enabled. Corresponds to {@link Node.ProcessMode}. When the node is disabled, it always uses {@link Node.PROCESS_MODE_DISABLED}.
   */
  enable_mode: _GDNativeEnums.VisibleOnScreenEnabler2D.EnableMode;
  /**
   * The path to the target node, relative to the {@link VisibleOnScreenEnabler2D}. The target node is cached; it's only assigned when setting this property (if the {@link VisibleOnScreenEnabler2D} is inside the scene tree) and every time the {@link VisibleOnScreenEnabler2D} enters the scene tree. If the path is empty, no node will be affected. If the path is invalid, an error is also generated.
   */
  enable_node_path: NodePath;
  set_enable_mode(value: _GDNativeEnums.VisibleOnScreenEnabler2D.EnableMode): void;
  get_enable_mode(): _GDNativeEnums.VisibleOnScreenEnabler2D.EnableMode;
  set_enable_node_path(value: NodePath | string): void;
  get_enable_node_path(): NodePath;

  // enum EnableMode
  /** Corresponds to {@link Node.PROCESS_MODE_INHERIT}. */
  static readonly ENABLE_MODE_INHERIT: _GDNativeEnums.VisibleOnScreenEnabler2D.EnableMode;
  /** Corresponds to {@link Node.PROCESS_MODE_ALWAYS}. */
  static readonly ENABLE_MODE_ALWAYS: _GDNativeEnums.VisibleOnScreenEnabler2D.EnableMode;
  /** Corresponds to {@link Node.PROCESS_MODE_WHEN_PAUSED}. */
  static readonly ENABLE_MODE_WHEN_PAUSED: _GDNativeEnums.VisibleOnScreenEnabler2D.EnableMode;
  static readonly EnableMode: typeof _GDNativeEnums.VisibleOnScreenEnabler2D.EnableMode;
  static readonly [__native_enum_qualifiers]: Record<"EnableMode" | "TextureFilter" | "TextureRepeat" | "ClipChildrenMode" | "OversamplingWithScale" | "ProcessMode" | "ProcessThreadGroup" | "ProcessThreadMessages" | "PhysicsInterpolationMode" | "DuplicateFlags" | "InternalMode" | "AutoTranslateMode" | "ConnectFlags", true>;
}

declare interface VisibleOnScreenEnabler2D extends _GDGetClassStaticProps<typeof VisibleOnScreenEnabler2D> {}

declare namespace VisibleOnScreenEnabler2D {
  export type EnableMode = _GDNativeEnums.VisibleOnScreenEnabler2D.EnableMode;
  export type TextureFilter = _GDNativeEnums.CanvasItem.TextureFilter;
  export type TextureRepeat = _GDNativeEnums.CanvasItem.TextureRepeat;
  export type ClipChildrenMode = _GDNativeEnums.CanvasItem.ClipChildrenMode;
  export type OversamplingWithScale = _GDNativeEnums.CanvasItem.OversamplingWithScale;
  export type ProcessMode = _GDNativeEnums.Node.ProcessMode;
  export type ProcessThreadGroup = _GDNativeEnums.Node.ProcessThreadGroup;
  export type ProcessThreadMessages = _GDNativeEnums.Node.ProcessThreadMessages;
  export type PhysicsInterpolationMode = _GDNativeEnums.Node.PhysicsInterpolationMode;
  export type DuplicateFlags = _GDNativeEnums.Node.DuplicateFlags;
  export type InternalMode = _GDNativeEnums.Node.InternalMode;
  export type AutoTranslateMode = _GDNativeEnums.Node.AutoTranslateMode;
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}

declare namespace _GDNativeEnums.VisibleOnScreenEnabler2D {
  const enum EnableMode {
    ENABLE_MODE_INHERIT = 0,
    ENABLE_MODE_ALWAYS = 1,
    ENABLE_MODE_WHEN_PAUSED = 2,
  }
}
