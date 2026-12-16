// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** Contains a {@link Curve3D} path for {@link PathFollow3D} nodes to follow. */
declare class Path3D extends Node3D {
  /** A {@link Curve3D} describing the path. */
  curve: Curve3D | null;
  /**
   * The custom color used to draw the path in the editor. If set to {@link Color.BLACK} (as by default), the color set in {@link ProjectSettings.debug/shapes/paths/geometry_color} is used.
   */
  debug_custom_color: Color;
  set_curve(value: Curve3D | null): void;
  get_curve(): Curve3D | null;
  set_debug_custom_color(value: Color): void;
  get_debug_custom_color(): Color;

  /** Emitted when the {@link curve} changes. */
  curve_changed: Signal<[]>;
  /** Emitted when the {@link debug_custom_color} changes. */
  debug_color_changed: Signal<[]>;
}

declare namespace Path3D {
  export type RotationEditMode = _GDNativeEnums.Node3D.RotationEditMode;
  export type ProcessMode = _GDNativeEnums.Node.ProcessMode;
  export type ProcessThreadGroup = _GDNativeEnums.Node.ProcessThreadGroup;
  export type ProcessThreadMessages = _GDNativeEnums.Node.ProcessThreadMessages;
  export type PhysicsInterpolationMode = _GDNativeEnums.Node.PhysicsInterpolationMode;
  export type DuplicateFlags = _GDNativeEnums.Node.DuplicateFlags;
  export type InternalMode = _GDNativeEnums.Node.InternalMode;
  export type AutoTranslateMode = _GDNativeEnums.Node.AutoTranslateMode;
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}
