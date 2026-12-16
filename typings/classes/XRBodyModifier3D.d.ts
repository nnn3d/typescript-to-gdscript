// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** A node for driving body meshes from {@link XRBodyTracker} data. */
declare class XRBodyModifier3D extends SkeletonModifier3D {
  /**
   * The name of the {@link XRBodyTracker} registered with {@link XRServer} to obtain the body tracking data from.
   */
  body_tracker: string;
  /** Specifies the body parts to update. */
  body_update: int;
  /** Specifies the type of updates to perform on the bones. */
  bone_update: _GDNativeEnums.XRBodyModifier3D.BoneUpdate;
  set_body_tracker(value: string): void;
  get_body_tracker(): string;
  set_body_update(value: int): void;
  get_body_update(): int;
  set_bone_update(value: _GDNativeEnums.XRBodyModifier3D.BoneUpdate): void;
  get_bone_update(): _GDNativeEnums.XRBodyModifier3D.BoneUpdate;

  // enum BodyUpdate
  /** The skeleton's upper body joints are updated. */
  static readonly BODY_UPDATE_UPPER_BODY: int;
  /** The skeleton's lower body joints are updated. */
  static readonly BODY_UPDATE_LOWER_BODY: int;
  /** The skeleton's hand joints are updated. */
  static readonly BODY_UPDATE_HANDS: int;
  // enum BoneUpdate
  /** The skeleton's bones are fully updated (both position and rotation) to match the tracked bones. */
  static readonly BONE_UPDATE_FULL: _GDNativeEnums.XRBodyModifier3D.BoneUpdate;
  /** The skeleton's bones are only rotated to align with the tracked bones, preserving bone length. */
  static readonly BONE_UPDATE_ROTATION_ONLY: _GDNativeEnums.XRBodyModifier3D.BoneUpdate;
  /** Represents the size of the {@link BoneUpdate} enum. */
  static readonly BONE_UPDATE_MAX: _GDNativeEnums.XRBodyModifier3D.BoneUpdate;
  static readonly BodyUpdate: typeof _GDNativeEnums.XRBodyModifier3D.BodyUpdate;
  static readonly BoneUpdate: typeof _GDNativeEnums.XRBodyModifier3D.BoneUpdate;
  static readonly [__native_enum_qualifiers]: Record<"BodyUpdate" | "BoneUpdate" | "BoneAxis" | "BoneDirection" | "SecondaryDirection" | "RotationAxis" | "RotationEditMode" | "ProcessMode" | "ProcessThreadGroup" | "ProcessThreadMessages" | "PhysicsInterpolationMode" | "DuplicateFlags" | "InternalMode" | "AutoTranslateMode" | "ConnectFlags", true>;
}

declare interface XRBodyModifier3D extends _GDGetClassStaticProps<typeof XRBodyModifier3D> {}

declare namespace XRBodyModifier3D {
  export type BodyUpdate = _GDNativeEnums.XRBodyModifier3D.BodyUpdate;
  export type BoneUpdate = _GDNativeEnums.XRBodyModifier3D.BoneUpdate;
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

declare namespace _GDNativeEnums.XRBodyModifier3D {
  const enum BodyUpdate {
    BODY_UPDATE_UPPER_BODY = 1,
    BODY_UPDATE_LOWER_BODY = 2,
    BODY_UPDATE_HANDS = 4,
  }
  const enum BoneUpdate {
    BONE_UPDATE_FULL = 0,
    BONE_UPDATE_ROTATION_ONLY = 1,
    BONE_UPDATE_MAX = 2,
  }
}
