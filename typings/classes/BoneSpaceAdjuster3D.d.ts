// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** Inputs a scale and converts it to the position of a child bone. */
declare class BoneSpaceAdjuster3D extends SkeletonModifier3D {
  /** The number of settings in the modifier. */
  setting_size: int;
  /**
   * If `true`, this modifier processes all bones for which {@link Skeleton3D.get_bone_skin_scale} is not `Vector3(1, 1, 1)`.
   * If `false`, this modifier allows you to configure whether to process bone skin scaling individually in the settings.
   */
  use_bone_skin_scale_for_all_bones: boolean;
  set_setting_size(value: int): void;
  get_setting_size(): int;
  set_use_bone_skin_scale_for_all_bones(value: boolean): void;
  are_all_bones_using_bone_skin_scale(): boolean;

  /** Clears all settings. */
  clear_setting(): void;
  /** Returns the scaled bone of the setting at `index`. */
  get_bone(index: int): int;
  /** Returns the scaled bone name of the setting at `index`. */
  get_bone_name(index: int): string;
  /** Returns the scale of the setting at `index`. */
  get_bone_scale(index: int): Vector3;
  /**
   * Returns whether to use the `skin_scale` property of a {@link Skeleton3D}'s bone of the setting at `index`.
   */
  is_using_bone_skin_scale(index: int): boolean;
  /** Sets the scaled bone of the setting at `index`. */
  set_bone(index: int, bone: int): void;
  /** Sets the scaled bone name of the setting at `index`. */
  set_bone_name(index: int, bone_name: string): void;
  /**
   * When {@link is_using_bone_skin_scale} returns `false`, sets the scale of the setting at `index`.
   * **Note:** The `scale` value is recommended to be non-zero.
   */
  set_bone_scale(index: int, scale: Vector3 | Vector3i): void;
  /**
   * Sets whether to use the `skin_scale` property of a {@link Skeleton3D}'s bone of the setting at `index`.
   */
  set_use_bone_skin_scale(index: int, enabled: boolean): void;
}

declare namespace BoneSpaceAdjuster3D {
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
