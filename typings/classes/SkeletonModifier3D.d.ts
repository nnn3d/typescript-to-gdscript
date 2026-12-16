// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** A node that may modify a Skeleton3D's bones. */
declare class SkeletonModifier3D extends Node3D {
  /** If `true`, the {@link SkeletonModifier3D} will be processing. */
  active: boolean;
  /**
   * Sets the influence of the modification.
   * **Note:** This value is used by {@link Skeleton3D} to blend, so the {@link SkeletonModifier3D} should always apply only 100% of the result without interpolation.
   */
  influence: float;
  set_active(value: boolean): void;
  is_active(): boolean;
  set_influence(value: float): void;
  get_influence(): float;

  /**
   * Override this virtual method to implement a custom skeleton modifier. You should do things like get the {@link Skeleton3D}'s current pose and apply the pose here.
   * {@link _process_modification} must not apply {@link influence} to bone poses because the {@link Skeleton3D} automatically applies influence to all bone poses set by the modifier.
   */
  _process_modification(): void;
  /**
   * Override this virtual method to implement a custom skeleton modifier. You should do things like get the {@link Skeleton3D}'s current pose and apply the pose here.
   * {@link _process_modification_with_delta} must not apply {@link influence} to bone poses because the {@link Skeleton3D} automatically applies influence to all bone poses set by the modifier.
   * `delta` is passed from parent {@link Skeleton3D}. See also {@link Skeleton3D.advance}.
   * **Note:** This method may be called outside {@link Node._process} and {@link Node._physics_process} with `delta` is `0.0`, since the modification should be processed immediately after initialization of the {@link Skeleton3D}.
   */
  _process_modification_with_delta(delta: float): void;
  /** Called when the skeleton is changed. */
  _skeleton_changed(old_skeleton: Skeleton3D, new_skeleton: Skeleton3D): void;
  /**
   * Called when bone names and indices need to be validated, such as when entering the scene tree or changing skeleton.
   */
  _validate_bone_names(): void;
  /** Returns the parent {@link Skeleton3D} node if it exists. Otherwise, returns `null`. */
  get_skeleton(): Skeleton3D | null;

  /**
   * Notifies when the modification have been finished.
   * **Note:** If you want to get the modified bone pose by the modifier, you must use {@link Skeleton3D.get_bone_pose} or {@link Skeleton3D.get_bone_global_pose} at the moment this signal is fired.
   */
  modification_processed: Signal<[]>;

  // enum BoneAxis
  /** Enumerated value for the +X axis. */
  static readonly BONE_AXIS_PLUS_X: _GDNativeEnums.SkeletonModifier3D.BoneAxis;
  /** Enumerated value for the -X axis. */
  static readonly BONE_AXIS_MINUS_X: _GDNativeEnums.SkeletonModifier3D.BoneAxis;
  /** Enumerated value for the +Y axis. */
  static readonly BONE_AXIS_PLUS_Y: _GDNativeEnums.SkeletonModifier3D.BoneAxis;
  /** Enumerated value for the -Y axis. */
  static readonly BONE_AXIS_MINUS_Y: _GDNativeEnums.SkeletonModifier3D.BoneAxis;
  /** Enumerated value for the +Z axis. */
  static readonly BONE_AXIS_PLUS_Z: _GDNativeEnums.SkeletonModifier3D.BoneAxis;
  /** Enumerated value for the -Z axis. */
  static readonly BONE_AXIS_MINUS_Z: _GDNativeEnums.SkeletonModifier3D.BoneAxis;
  // enum BoneDirection
  /** Enumerated value for the +X axis. */
  static readonly BONE_DIRECTION_PLUS_X: _GDNativeEnums.SkeletonModifier3D.BoneDirection;
  /** Enumerated value for the -X axis. */
  static readonly BONE_DIRECTION_MINUS_X: _GDNativeEnums.SkeletonModifier3D.BoneDirection;
  /** Enumerated value for the +Y axis. */
  static readonly BONE_DIRECTION_PLUS_Y: _GDNativeEnums.SkeletonModifier3D.BoneDirection;
  /** Enumerated value for the -Y axis. */
  static readonly BONE_DIRECTION_MINUS_Y: _GDNativeEnums.SkeletonModifier3D.BoneDirection;
  /** Enumerated value for the +Z axis. */
  static readonly BONE_DIRECTION_PLUS_Z: _GDNativeEnums.SkeletonModifier3D.BoneDirection;
  /** Enumerated value for the -Z axis. */
  static readonly BONE_DIRECTION_MINUS_Z: _GDNativeEnums.SkeletonModifier3D.BoneDirection;
  /** Enumerated value for the axis from a parent bone to the child bone. */
  static readonly BONE_DIRECTION_FROM_PARENT: _GDNativeEnums.SkeletonModifier3D.BoneDirection;
  // enum SecondaryDirection
  /** Enumerated value for the case when the axis is undefined. */
  static readonly SECONDARY_DIRECTION_NONE: _GDNativeEnums.SkeletonModifier3D.SecondaryDirection;
  /** Enumerated value for the +X axis. */
  static readonly SECONDARY_DIRECTION_PLUS_X: _GDNativeEnums.SkeletonModifier3D.SecondaryDirection;
  /** Enumerated value for the -X axis. */
  static readonly SECONDARY_DIRECTION_MINUS_X: _GDNativeEnums.SkeletonModifier3D.SecondaryDirection;
  /** Enumerated value for the +Y axis. */
  static readonly SECONDARY_DIRECTION_PLUS_Y: _GDNativeEnums.SkeletonModifier3D.SecondaryDirection;
  /** Enumerated value for the -Y axis. */
  static readonly SECONDARY_DIRECTION_MINUS_Y: _GDNativeEnums.SkeletonModifier3D.SecondaryDirection;
  /** Enumerated value for the +Z axis. */
  static readonly SECONDARY_DIRECTION_PLUS_Z: _GDNativeEnums.SkeletonModifier3D.SecondaryDirection;
  /** Enumerated value for the -Z axis. */
  static readonly SECONDARY_DIRECTION_MINUS_Z: _GDNativeEnums.SkeletonModifier3D.SecondaryDirection;
  /** Enumerated value for an optional axis. */
  static readonly SECONDARY_DIRECTION_CUSTOM: _GDNativeEnums.SkeletonModifier3D.SecondaryDirection;
  // enum RotationAxis
  /** Enumerated value for the rotation of the X axis. */
  static readonly ROTATION_AXIS_X: _GDNativeEnums.SkeletonModifier3D.RotationAxis;
  /** Enumerated value for the rotation of the Y axis. */
  static readonly ROTATION_AXIS_Y: _GDNativeEnums.SkeletonModifier3D.RotationAxis;
  /** Enumerated value for the rotation of the Z axis. */
  static readonly ROTATION_AXIS_Z: _GDNativeEnums.SkeletonModifier3D.RotationAxis;
  /** Enumerated value for the unconstrained rotation. */
  static readonly ROTATION_AXIS_ALL: _GDNativeEnums.SkeletonModifier3D.RotationAxis;
  /** Enumerated value for an optional rotation axis. */
  static readonly ROTATION_AXIS_CUSTOM: _GDNativeEnums.SkeletonModifier3D.RotationAxis;
  static readonly BoneAxis: typeof _GDNativeEnums.SkeletonModifier3D.BoneAxis;
  static readonly BoneDirection: typeof _GDNativeEnums.SkeletonModifier3D.BoneDirection;
  static readonly SecondaryDirection: typeof _GDNativeEnums.SkeletonModifier3D.SecondaryDirection;
  static readonly RotationAxis: typeof _GDNativeEnums.SkeletonModifier3D.RotationAxis;
  static readonly [__native_enum_qualifiers]: Record<"BoneAxis" | "BoneDirection" | "SecondaryDirection" | "RotationAxis" | "RotationEditMode" | "ProcessMode" | "ProcessThreadGroup" | "ProcessThreadMessages" | "PhysicsInterpolationMode" | "DuplicateFlags" | "InternalMode" | "AutoTranslateMode" | "ConnectFlags", true>;
}

declare interface SkeletonModifier3D extends _GDGetClassStaticProps<typeof SkeletonModifier3D> {}

declare namespace SkeletonModifier3D {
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

declare namespace _GDNativeEnums.SkeletonModifier3D {
  const enum BoneAxis {
    BONE_AXIS_PLUS_X = 0,
    BONE_AXIS_MINUS_X = 1,
    BONE_AXIS_PLUS_Y = 2,
    BONE_AXIS_MINUS_Y = 3,
    BONE_AXIS_PLUS_Z = 4,
    BONE_AXIS_MINUS_Z = 5,
  }
  const enum BoneDirection {
    BONE_DIRECTION_PLUS_X = 0,
    BONE_DIRECTION_MINUS_X = 1,
    BONE_DIRECTION_PLUS_Y = 2,
    BONE_DIRECTION_MINUS_Y = 3,
    BONE_DIRECTION_PLUS_Z = 4,
    BONE_DIRECTION_MINUS_Z = 5,
    BONE_DIRECTION_FROM_PARENT = 6,
  }
  const enum SecondaryDirection {
    SECONDARY_DIRECTION_NONE = 0,
    SECONDARY_DIRECTION_PLUS_X = 1,
    SECONDARY_DIRECTION_MINUS_X = 2,
    SECONDARY_DIRECTION_PLUS_Y = 3,
    SECONDARY_DIRECTION_MINUS_Y = 4,
    SECONDARY_DIRECTION_PLUS_Z = 5,
    SECONDARY_DIRECTION_MINUS_Z = 6,
    SECONDARY_DIRECTION_CUSTOM = 7,
  }
  const enum RotationAxis {
    ROTATION_AXIS_X = 0,
    ROTATION_AXIS_Y = 1,
    ROTATION_AXIS_Z = 2,
    ROTATION_AXIS_ALL = 3,
    ROTATION_AXIS_CUSTOM = 4,
  }
}
