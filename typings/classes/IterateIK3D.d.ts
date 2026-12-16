// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** A {@link SkeletonModifier3D} to approach the goal by repeating small rotations. */
declare class IterateIK3D extends ChainIK3D {
  /**
   * The maximum amount each bone can rotate in a single iteration.
   * **Note:** This limitation is applied during each iteration. For example, if {@link max_iterations} is `4` and {@link angular_delta_limit} is `5` degrees, the maximum rotation possible in a single frame is `20` degrees.
   */
  angular_delta_limit: float;
  /**
   * If `false`, the result is calculated from the previous frame's {@link IterateIK3D} result as the initial state.
   * If `true`, the previous frame's {@link IterateIK3D} result is discarded. At this point, the new result is calculated from the bone pose excluding the {@link IterateIK3D} as the initial state. This means the result will be always equal as long as the target position and the previous bone pose are the same. However, if {@link angular_delta_limit} and {@link max_iterations} are set too small, the end bone of the chain will never reach the target.
   */
  deterministic: boolean;
  /** The number of iteration loops used by the IK solver to produce more accurate results. */
  max_iterations: int;
  /**
   * The minimum distance between the end bone and the target. If the distance is below this value, the IK solver stops any further iterations.
   */
  min_distance: float;
  /** The number of settings. */
  setting_count: int;
  set_angular_delta_limit(value: float): void;
  get_angular_delta_limit(): float;
  set_deterministic(value: boolean): void;
  is_deterministic(): boolean;
  set_max_iterations(value: int): void;
  get_max_iterations(): int;
  set_min_distance(value: float): void;
  get_min_distance(): float;

  /** Returns the joint limitation at `joint` in the bone chain's joint list. */
  get_joint_limitation(index: int, joint: int): JointLimitation3D | null;
  /** Returns the joint limitation right axis at `joint` in the bone chain's joint list. */
  get_joint_limitation_right_axis(index: int, joint: int): _GDNativeEnums.SkeletonModifier3D.SecondaryDirection;
  /**
   * Returns the joint limitation right axis vector at `joint` in the bone chain's joint list.
   * If {@link get_joint_limitation_right_axis} is {@link SkeletonModifier3D.SECONDARY_DIRECTION_NONE}, this method returns `Vector3(0, 0, 0)`.
   */
  get_joint_limitation_right_axis_vector(index: int, joint: int): Vector3;
  /**
   * Returns the joint limitation rotation offset at `joint` in the bone chain's joint list.
   * Rotation is done in the local space which is constructed by the bone direction (in general parent to child) as the +Y axis and {@link get_joint_limitation_right_axis_vector} as the +X axis.
   * If the +X and +Y axes are not orthogonal, the +X axis is implicitly modified to make it orthogonal.
   * Also, if the length of {@link get_joint_limitation_right_axis_vector} is zero, the space is created by rotating the reference pose using the shortest arc that rotates the +Y axis of the reference pose to match the bone direction.
   * In here, the reference pose is the bone rest or bone pose immediately before processing IK depending on the {@link is_joint_using_rest_for_limitation}.
   */
  get_joint_limitation_rotation_offset(index: int, joint: int): Quaternion;
  /** Returns the rotation axis at `joint` in the bone chain's joint list. */
  get_joint_rotation_axis(index: int, joint: int): _GDNativeEnums.SkeletonModifier3D.RotationAxis;
  /**
   * Returns the rotation axis vector for the specified joint in the bone chain. This vector represents the axis around which the joint can rotate. It is determined based on the rotation axis set for the joint.
   * If {@link get_joint_rotation_axis} is {@link SkeletonModifier3D.ROTATION_AXIS_ALL}, this method returns `Vector3(0, 0, 0)`.
   */
  get_joint_rotation_axis_vector(index: int, joint: int): Vector3;
  /** Returns the target node that the end bone is trying to reach. */
  get_target_node(index: int): NodePath;
  /**
   * Returns whether the limitation at `joint` in the bone chain's joint list is applied based on the {@link Skeleton3D.get_bone_rest}.
   */
  is_joint_using_rest_for_limitation(index: int, joint: int): boolean;
  /** Sets the joint limitation at `joint` in the bone chain's joint list. */
  set_joint_limitation(index: int, joint: int, limitation: JointLimitation3D): void;
  /** Sets the joint limitation right axis at `joint` in the bone chain's joint list. */
  set_joint_limitation_right_axis(index: int, joint: int, direction: _GDNativeEnums.SkeletonModifier3D.SecondaryDirection): void;
  /** Sets the optional joint limitation right axis vector at `joint` in the bone chain's joint list. */
  set_joint_limitation_right_axis_vector(index: int, joint: int, vector: Vector3 | Vector3i): void;
  /**
   * Sets the joint limitation rotation offset at `joint` in the bone chain's joint list.
   * Rotation is done in the local space which is constructed by the bone direction (in general parent to child) as the +Y axis and {@link get_joint_limitation_right_axis_vector} as the +X axis.
   * If the +X and +Y axes are not orthogonal, the +X axis is implicitly modified to make it orthogonal.
   * Also, if the length of {@link get_joint_limitation_right_axis_vector} is zero, the space is created by rotating the reference pose using the shortest arc that rotates the +Y axis of the reference pose to match the bone direction.
   * In here, the reference pose is the bone pose immediately before processing IK.
   */
  set_joint_limitation_rotation_offset(index: int, joint: int, offset: Quaternion | Basis): void;
  /**
   * Sets the rotation axis at `joint` in the bone chain's joint list.
   * The axes are based on the reference pose's space, if `axis` is {@link SkeletonModifier3D.ROTATION_AXIS_CUSTOM}, you can specify any axis.
   * In here, the reference pose is the bone pose immediately before processing IK.
   * **Note:** The rotation axis and the forward vector shouldn't be colinear to avoid unintended rotation since {@link ChainIK3D} does not factor in twisting forces.
   * **Note:** Since {@link IterateIK3D} never modifies the twist, the twist is not fixed by {@link set_joint_rotation_axis} even if {@link is_joint_using_rest_for_limitation} is `true`.
   */
  set_joint_rotation_axis(index: int, joint: int, axis: _GDNativeEnums.SkeletonModifier3D.RotationAxis): void;
  /**
   * Sets the rotation axis vector for the specified joint in the bone chain.
   * This vector is normalized by an internal process and represents the axis around which the bone chain can rotate.
   * If the vector length is `0`, it is considered synonymous with {@link SkeletonModifier3D.ROTATION_AXIS_ALL}.
   */
  set_joint_rotation_axis_vector(index: int, joint: int, axis_vector: Vector3 | Vector3i): void;
  /**
   * Sets whether the limitation and the rotation axis at `joint` in the bone chain's joint list are applied based on the {@link Skeleton3D.get_bone_rest}. See also {@link set_joint_rotation_axis}.
   * **Note:** The limitation is applied to the rotation computed by this modifier. If the reference pose is rotated around the same axis, the limitation behaves as if it also limits the rotation of the reference pose. A rotation that this modifier does not change, such as the twist, is not limited.
   * **Note:** The rendered gizmo's limitation shape will only respect the reference pose when this option is `false` and the modifier is active.
   */
  set_joint_use_rest_for_limitation(index: int, joint: int, enabled: boolean): void;
  /** Sets the target node that the end bone is trying to reach. */
  set_target_node(index: int, target_node: NodePath | string): void;
}

declare namespace IterateIK3D {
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
