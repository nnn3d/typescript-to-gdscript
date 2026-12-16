// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** Editor-only helper for setting up root motion in {@link AnimationMixer}. */
declare class RootMotionView extends VisualInstance3D {
  /** Path to an {@link AnimationMixer} node to use as a basis for root motion. */
  animation_path: NodePath;
  /** The grid's cell size in 3D units. */
  cell_size: float;
  /** The grid's color. */
  color: Color;
  /**
   * The grid's radius in 3D units. The grid's opacity will fade gradually as the distance from the origin increases until this {@link radius} is reached.
   */
  radius: float;
  /**
   * If `true`, the grid's points will all be on the same Y coordinate (*local* Y = 0). If `false`, the points' original Y coordinate is preserved.
   */
  zero_y: boolean;
  set_animation_path(value: NodePath | string): void;
  get_animation_path(): NodePath;
  set_cell_size(value: float): void;
  get_cell_size(): float;
  set_color(value: Color): void;
  get_color(): Color;
  set_radius(value: float): void;
  get_radius(): float;
  set_zero_y(value: boolean): void;
  get_zero_y(): boolean;
}

declare namespace RootMotionView {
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
