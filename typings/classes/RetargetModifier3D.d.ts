// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/**
 * A modifier to transfer parent skeleton poses (or global poses) to child skeletons in model space with different rests.
 */
declare class RetargetModifier3D extends SkeletonModifier3D {
  /**
   * If `true`, copies {@link Skeleton3D.get_bone_skin_scale} of the source skeleton's bones to the child skeletons' mapped bones.
   * If `false`, the skin scale of the child skeletons' mapped bones are reset to `Vector3(1, 1, 1)` once and will not be overwritten after that.
   * **Note:** If you want to use {@link Skeleton3D.set_bone_skin_scale} on a child skeleton's mapped bone, set this to `false`. Even if you are not using {@link Skeleton3D.set_bone_skin_scale} with parent skeleton, `Vector3(1, 1, 1)` will always be set for the child skeletons' mapped bones.
   */
  copy_bone_skin_scale: boolean;
  /**
   * Flags to control the process of the transform elements individually when {@link use_global_pose} is disabled.
   */
  enable: int;
  /** {@link SkeletonProfile} for retargeting bones with names matching the bone list. */
  profile: SkeletonProfile | null;
  /**
   * If `false`, in case the target skeleton has fewer bones than the source skeleton, the source bone parent's transform will be ignored.
   * Instead, it is possible to retarget between models with different body shapes, and position, rotation, and scale can be retargeted separately.
   * If `true`, retargeting is performed taking into account global pose.
   * In case the target skeleton has fewer bones than the source skeleton, the source bone parent's transform is taken into account. However, bone length between skeletons must match exactly, if not, the bones will be forced to expand or shrink.
   * This is useful for using dummy bone with length `0` to match postures when retargeting between models with different number of bones.
   */
  use_global_pose: boolean;
  set_copy_bone_skin_scale(value: boolean): void;
  is_copying_bone_skin_scale(): boolean;
  set_enable_flags(value: int): void;
  get_enable_flags(): int;
  set_profile(value: SkeletonProfile | null): void;
  get_profile(): SkeletonProfile | null;
  set_use_global_pose(value: boolean): void;
  is_using_global_pose(): boolean;

  /** Returns `true` if {@link enable} has {@link TRANSFORM_FLAG_POSITION}. */
  is_position_enabled(): boolean;
  /** Returns `true` if {@link enable} has {@link TRANSFORM_FLAG_ROTATION}. */
  is_rotation_enabled(): boolean;
  /** Returns `true` if {@link enable} has {@link TRANSFORM_FLAG_SCALE}. */
  is_scale_enabled(): boolean;
  /** Sets {@link TRANSFORM_FLAG_POSITION} into {@link enable}. */
  set_position_enabled(enabled: boolean): void;
  /** Sets {@link TRANSFORM_FLAG_ROTATION} into {@link enable}. */
  set_rotation_enabled(enabled: boolean): void;
  /** Sets {@link TRANSFORM_FLAG_SCALE} into {@link enable}. */
  set_scale_enabled(enabled: boolean): void;

  // enum TransformFlag
  /** If set, allows to retarget the position. */
  static readonly TRANSFORM_FLAG_POSITION: int;
  /** If set, allows to retarget the rotation. */
  static readonly TRANSFORM_FLAG_ROTATION: int;
  /** If set, allows to retarget the scale. */
  static readonly TRANSFORM_FLAG_SCALE: int;
  /** If set, allows to retarget the position/rotation/scale. */
  static readonly TRANSFORM_FLAG_ALL: int;
  static readonly TransformFlag: typeof _GDNativeEnums.RetargetModifier3D.TransformFlag;
  static readonly [__native_enum_qualifiers]: Record<"TransformFlag" | "BoneAxis" | "BoneDirection" | "SecondaryDirection" | "RotationAxis" | "RotationEditMode" | "ProcessMode" | "ProcessThreadGroup" | "ProcessThreadMessages" | "PhysicsInterpolationMode" | "DuplicateFlags" | "InternalMode" | "AutoTranslateMode" | "ConnectFlags", true>;
}

declare interface RetargetModifier3D extends _GDGetClassStaticProps<typeof RetargetModifier3D> {}

declare namespace RetargetModifier3D {
  export type TransformFlag = _GDNativeEnums.RetargetModifier3D.TransformFlag;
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

declare namespace _GDNativeEnums.RetargetModifier3D {
  const enum TransformFlag {
    TRANSFORM_FLAG_POSITION = 1,
    TRANSFORM_FLAG_ROTATION = 2,
    TRANSFORM_FLAG_SCALE = 4,
    TRANSFORM_FLAG_ALL = 7,
  }
}
