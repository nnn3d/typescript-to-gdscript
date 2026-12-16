// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** Node supporting hand and finger tracking in OpenXR. */
declare class OpenXRHand extends Node3D {
  /** Specify the type of updates to perform on the bone. */
  bone_update: _GDNativeEnums.OpenXRHand.BoneUpdate;
  /** Specifies whether this node tracks the left or right hand of the player. */
  hand: _GDNativeEnums.OpenXRHand.Hands;
  /** Set a {@link Skeleton3D} node for which the pose positions will be updated. */
  hand_skeleton: NodePath;
  /** Set the motion range (if supported) limiting the hand motion. */
  motion_range: _GDNativeEnums.OpenXRHand.MotionRange;
  /** Set the type of skeleton rig the {@link hand_skeleton} is compliant with. */
  skeleton_rig: _GDNativeEnums.OpenXRHand.SkeletonRig;
  set_bone_update(value: _GDNativeEnums.OpenXRHand.BoneUpdate): void;
  get_bone_update(): _GDNativeEnums.OpenXRHand.BoneUpdate;
  set_hand(value: _GDNativeEnums.OpenXRHand.Hands): void;
  get_hand(): _GDNativeEnums.OpenXRHand.Hands;
  set_hand_skeleton(value: NodePath | string): void;
  get_hand_skeleton(): NodePath;
  set_motion_range(value: _GDNativeEnums.OpenXRHand.MotionRange): void;
  get_motion_range(): _GDNativeEnums.OpenXRHand.MotionRange;
  set_skeleton_rig(value: _GDNativeEnums.OpenXRHand.SkeletonRig): void;
  get_skeleton_rig(): _GDNativeEnums.OpenXRHand.SkeletonRig;

  // enum Hands
  /** Tracking the player's left hand. */
  static readonly HAND_LEFT: _GDNativeEnums.OpenXRHand.Hands;
  /** Tracking the player's right hand. */
  static readonly HAND_RIGHT: _GDNativeEnums.OpenXRHand.Hands;
  /** Maximum supported hands. */
  static readonly HAND_MAX: _GDNativeEnums.OpenXRHand.Hands;
  // enum MotionRange
  /** When player grips, hand skeleton will form a full fist. */
  static readonly MOTION_RANGE_UNOBSTRUCTED: _GDNativeEnums.OpenXRHand.MotionRange;
  /** When player grips, hand skeleton conforms to the controller the player is holding. */
  static readonly MOTION_RANGE_CONFORM_TO_CONTROLLER: _GDNativeEnums.OpenXRHand.MotionRange;
  /** Maximum supported motion ranges. */
  static readonly MOTION_RANGE_MAX: _GDNativeEnums.OpenXRHand.MotionRange;
  // enum SkeletonRig
  /** An OpenXR compliant skeleton. */
  static readonly SKELETON_RIG_OPENXR: _GDNativeEnums.OpenXRHand.SkeletonRig;
  /** A {@link SkeletonProfileHumanoid} compliant skeleton. */
  static readonly SKELETON_RIG_HUMANOID: _GDNativeEnums.OpenXRHand.SkeletonRig;
  /** Maximum supported hands. */
  static readonly SKELETON_RIG_MAX: _GDNativeEnums.OpenXRHand.SkeletonRig;
  // enum BoneUpdate
  /** The skeletons bones are fully updated (both position and rotation) to match the tracked bones. */
  static readonly BONE_UPDATE_FULL: _GDNativeEnums.OpenXRHand.BoneUpdate;
  /** The skeletons bones are only rotated to align with the tracked bones, preserving bone length. */
  static readonly BONE_UPDATE_ROTATION_ONLY: _GDNativeEnums.OpenXRHand.BoneUpdate;
  /** Maximum supported bone update mode. */
  static readonly BONE_UPDATE_MAX: _GDNativeEnums.OpenXRHand.BoneUpdate;
  static readonly Hands: typeof _GDNativeEnums.OpenXRHand.Hands;
  static readonly MotionRange: typeof _GDNativeEnums.OpenXRHand.MotionRange;
  static readonly SkeletonRig: typeof _GDNativeEnums.OpenXRHand.SkeletonRig;
  static readonly BoneUpdate: typeof _GDNativeEnums.OpenXRHand.BoneUpdate;
  static readonly [__native_enum_qualifiers]: Record<"Hands" | "MotionRange" | "SkeletonRig" | "BoneUpdate" | "RotationEditMode" | "ProcessMode" | "ProcessThreadGroup" | "ProcessThreadMessages" | "PhysicsInterpolationMode" | "DuplicateFlags" | "InternalMode" | "AutoTranslateMode" | "ConnectFlags", true>;
}

declare interface OpenXRHand extends _GDGetClassStaticProps<typeof OpenXRHand> {}

declare namespace OpenXRHand {
  export type Hands = _GDNativeEnums.OpenXRHand.Hands;
  export type MotionRange = _GDNativeEnums.OpenXRHand.MotionRange;
  export type SkeletonRig = _GDNativeEnums.OpenXRHand.SkeletonRig;
  export type BoneUpdate = _GDNativeEnums.OpenXRHand.BoneUpdate;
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

declare namespace _GDNativeEnums.OpenXRHand {
  const enum Hands {
    HAND_LEFT = 0,
    HAND_RIGHT = 1,
    HAND_MAX = 2,
  }
  const enum MotionRange {
    MOTION_RANGE_UNOBSTRUCTED = 0,
    MOTION_RANGE_CONFORM_TO_CONTROLLER = 1,
    MOTION_RANGE_MAX = 2,
  }
  const enum SkeletonRig {
    SKELETON_RIG_OPENXR = 0,
    SKELETON_RIG_HUMANOID = 1,
    SKELETON_RIG_MAX = 2,
  }
  const enum BoneUpdate {
    BONE_UPDATE_FULL = 0,
    BONE_UPDATE_ROTATION_ONLY = 1,
    BONE_UPDATE_MAX = 2,
  }
}
