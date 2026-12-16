// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** A {@link SkeletonModifier3D} that apply transform to the bone which converted from reference. */
declare class ConvertTransformModifier3D extends BoneConstraint3D {
  /** The number of settings in the modifier. */
  setting_count: int;

  /** Returns the axis of the remapping destination transform. */
  get_apply_axis(index: int): _GDNativeEnums.Vector3.Axis;
  /** Returns the maximum value of the remapping destination range. */
  get_apply_range_max(index: int): float;
  /** Returns the minimum value of the remapping destination range. */
  get_apply_range_min(index: int): float;
  /** Returns the operation of the remapping destination transform. */
  get_apply_transform_mode(index: int): _GDNativeEnums.ConvertTransformModifier3D.TransformMode;
  /** Returns the axis of the remapping source transform. */
  get_reference_axis(index: int): _GDNativeEnums.Vector3.Axis;
  /** Returns the maximum value of the remapping source range. */
  get_reference_range_max(index: int): float;
  /** Returns the minimum value of the remapping source range. */
  get_reference_range_min(index: int): float;
  /** Returns the operation of the remapping source transform. */
  get_reference_transform_mode(index: int): _GDNativeEnums.ConvertTransformModifier3D.TransformMode;
  /** Returns `true` if the additive option is enabled in the setting at `index`. */
  is_additive(index: int): boolean;
  /** Returns `true` if the global option is enabled in the setting at `index`. */
  is_global(index: int): boolean;
  /** Returns `true` if the relative option is enabled in the setting at `index`. */
  is_relative(index: int): boolean;
  /**
   * Sets additive option in the setting at `index` to `enabled`. This mainly affects the process of applying transform to the {@link BoneConstraint3D.set_apply_bone}.
   * If `enabled` is `true`, the processed transform is added to the pose of the current apply bone.
   * If `enabled` is `false`, the pose of the current apply bone is replaced with the processed transform. However, if set {@link set_relative} to `true`, the transform is relative to rest.
   */
  set_additive(index: int, enabled: boolean): void;
  /** Sets the axis of the remapping destination transform. */
  set_apply_axis(index: int, axis: _GDNativeEnums.Vector3.Axis): void;
  /** Sets the maximum value of the remapping destination range. */
  set_apply_range_max(index: int, range_max: float): void;
  /** Sets the minimum value of the remapping destination range. */
  set_apply_range_min(index: int, range_min: float): void;
  /** Sets the operation of the remapping destination transform. */
  set_apply_transform_mode(index: int, transform_mode: _GDNativeEnums.ConvertTransformModifier3D.TransformMode): void;
  /**
   * Sets the global option in the setting at `index` to `enabled`.
   * If `enabled` is `true`, the global pose of the reference bone is used as the remapping source.
   * If `enabled` is `false`, the local pose of the reference bone is used as the remapping source.
   * **Note:** If the parent of the reference bone has a non-uniform scale, the reference bone is sheared as seen from global space. Since the local pose cannot bring in the shear, the scale may not be applied as intended.
   */
  set_global(index: int, enabled: boolean): void;
  /** Sets the axis of the remapping source transform. */
  set_reference_axis(index: int, axis: _GDNativeEnums.Vector3.Axis): void;
  /** Sets the maximum value of the remapping source range. */
  set_reference_range_max(index: int, range_max: float): void;
  /** Sets the minimum value of the remapping source range. */
  set_reference_range_min(index: int, range_min: float): void;
  /** Sets the operation of the remapping source transform. */
  set_reference_transform_mode(index: int, transform_mode: _GDNativeEnums.ConvertTransformModifier3D.TransformMode): void;
  /**
   * Sets relative option in the setting at `index` to `enabled`.
   * If `enabled` is `true`, the extracted and applying transform is relative to the rest.
   * If `enabled` is `false`, the extracted transform is absolute.
   */
  set_relative(index: int, enabled: boolean): void;

  // enum TransformMode
  /** Convert with position. Transfer the difference. */
  static readonly TRANSFORM_MODE_POSITION: _GDNativeEnums.ConvertTransformModifier3D.TransformMode;
  /** Convert with rotation. The angle is the roll for the specified axis. */
  static readonly TRANSFORM_MODE_ROTATION: _GDNativeEnums.ConvertTransformModifier3D.TransformMode;
  /** Convert with scale. Transfers the ratio, not the difference. */
  static readonly TRANSFORM_MODE_SCALE: _GDNativeEnums.ConvertTransformModifier3D.TransformMode;
  static readonly TransformMode: typeof _GDNativeEnums.ConvertTransformModifier3D.TransformMode;
  static readonly [__native_enum_qualifiers]: Record<"TransformMode" | "ReferenceType" | "BoneAxis" | "BoneDirection" | "SecondaryDirection" | "RotationAxis" | "RotationEditMode" | "ProcessMode" | "ProcessThreadGroup" | "ProcessThreadMessages" | "PhysicsInterpolationMode" | "DuplicateFlags" | "InternalMode" | "AutoTranslateMode" | "ConnectFlags", true>;
}

declare interface ConvertTransformModifier3D extends _GDGetClassStaticProps<typeof ConvertTransformModifier3D> {}

declare namespace ConvertTransformModifier3D {
  export type TransformMode = _GDNativeEnums.ConvertTransformModifier3D.TransformMode;
  export type ReferenceType = _GDNativeEnums.BoneConstraint3D.ReferenceType;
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

declare namespace _GDNativeEnums.ConvertTransformModifier3D {
  const enum TransformMode {
    TRANSFORM_MODE_POSITION = 0,
    TRANSFORM_MODE_ROTATION = 1,
    TRANSFORM_MODE_SCALE = 2,
  }
}
