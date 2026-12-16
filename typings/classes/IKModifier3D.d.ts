// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** A node for inverse kinematics which may modify more than one bone. */
declare class IKModifier3D extends SkeletonModifier3D {
  /**
   * If `true`, the solver retrieves the bone axis from the bone pose every frame.
   * If `false`, the solver retrieves the bone axis from the bone rest and caches it, which increases performance slightly, but position changes in the bone pose made before processing this {@link IKModifier3D} are ignored.
   * **Note:** The rendered gizmo's forward vector (a line between parent and child joints) will only respect the bone pose when this modifier is active.
   */
  mutable_bone_axes: boolean;
  set_mutable_bone_axes(value: boolean): void;
  are_bone_axes_mutable(): boolean;

  /** Clears all settings. */
  clear_settings(): void;
  /** Returns the number of settings. */
  get_setting_count(): int;
  /** Resets a state with respect to the current bone pose. */
  reset(): void;
  /** Sets the number of settings. */
  set_setting_count(count: int): void;
}

declare namespace IKModifier3D {
  export type BoneAxis = _GDNativeEnums.SkeletonModifier3D.BoneAxis;
  export type BoneDirection = _GDNativeEnums.SkeletonModifier3D.BoneDirection;
  export type SecondaryDirection = _GDNativeEnums.SkeletonModifier3D.SecondaryDirection;
  export type RotationAxis = _GDNativeEnums.SkeletonModifier3D.RotationAxis;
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
