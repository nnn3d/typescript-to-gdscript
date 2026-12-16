// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** A node for driving hand meshes from {@link XRHandTracker} data. */
declare class XRHandModifier3D extends SkeletonModifier3D {
  /** Specifies the type of updates to perform on the bones. */
  bone_update: _GDNativeEnums.XRHandModifier3D.BoneUpdate;
  /**
   * The name of the {@link XRHandTracker} registered with {@link XRServer} to obtain the hand tracking data from.
   */
  hand_tracker: string;
  set_bone_update(value: _GDNativeEnums.XRHandModifier3D.BoneUpdate): void;
  get_bone_update(): _GDNativeEnums.XRHandModifier3D.BoneUpdate;
  set_hand_tracker(value: string): void;
  get_hand_tracker(): string;

  // enum BoneUpdate
  /** The skeleton's bones are fully updated (both position and rotation) to match the tracked bones. */
  static readonly BONE_UPDATE_FULL: _GDNativeEnums.XRHandModifier3D.BoneUpdate;
  /** The skeleton's bones are only rotated to align with the tracked bones, preserving bone length. */
  static readonly BONE_UPDATE_ROTATION_ONLY: _GDNativeEnums.XRHandModifier3D.BoneUpdate;
  /** Represents the size of the {@link BoneUpdate} enum. */
  static readonly BONE_UPDATE_MAX: _GDNativeEnums.XRHandModifier3D.BoneUpdate;
  static readonly BoneUpdate: typeof _GDNativeEnums.XRHandModifier3D.BoneUpdate;
  static readonly [__native_enum_qualifiers]: Record<"BoneUpdate" | "BoneAxis" | "BoneDirection" | "SecondaryDirection" | "RotationAxis" | "RotationEditMode" | "ProcessMode" | "ProcessThreadGroup" | "ProcessThreadMessages" | "PhysicsInterpolationMode" | "DuplicateFlags" | "InternalMode" | "AutoTranslateMode" | "ConnectFlags", true>;
}

declare interface XRHandModifier3D extends _GDGetClassStaticProps<typeof XRHandModifier3D> {}

declare namespace XRHandModifier3D {
  export type BoneUpdate = _GDNativeEnums.XRHandModifier3D.BoneUpdate;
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

declare namespace _GDNativeEnums.XRHandModifier3D {
  const enum BoneUpdate {
    BONE_UPDATE_FULL = 0,
    BONE_UPDATE_ROTATION_ONLY = 1,
    BONE_UPDATE_MAX = 2,
  }
}
