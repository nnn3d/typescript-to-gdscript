// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** A node that may modify Skeleton3D's bone with associating the two bones. */
declare class BoneConstraint3D extends SkeletonModifier3D {
  /** Clear all settings. */
  clear_setting(): void;
  /** Returns the apply amount of the setting at `index`. */
  get_amount(index: int): float;
  /** Returns the apply bone of the setting at `index`. This bone will be modified. */
  get_apply_bone(index: int): int;
  /** Returns the apply bone name of the setting at `index`. This bone will be modified. */
  get_apply_bone_name(index: int): string;
  /**
   * Returns the reference bone of the setting at `index`.
   * This bone will be only referenced and not modified by this modifier.
   */
  get_reference_bone(index: int): int;
  /**
   * Returns the reference bone name of the setting at `index`.
   * This bone will be only referenced and not modified by this modifier.
   */
  get_reference_bone_name(index: int): string;
  /**
   * Returns the reference node path of the setting at `index`.
   * This node will only be referenced and not modified by this modifier.
   */
  get_reference_node(index: int): NodePath;
  /** Returns the reference target type of the setting at `index`. See also {@link ReferenceType}. */
  get_reference_type(index: int): _GDNativeEnums.BoneConstraint3D.ReferenceType;
  /** Returns the number of settings in the modifier. */
  get_setting_count(): int;
  /** Sets the apply amount of the setting at `index` to `amount`. */
  set_amount(index: int, amount: float): void;
  /** Sets the apply bone of the setting at `index` to `bone`. This bone will be modified. */
  set_apply_bone(index: int, bone: int): void;
  /** Sets the apply bone of the setting at `index` to `bone_name`. This bone will be modified. */
  set_apply_bone_name(index: int, bone_name: string | NodePath): void;
  /**
   * Sets the reference bone of the setting at `index` to `bone`.
   * This bone will only be referenced and not modified by this modifier.
   */
  set_reference_bone(index: int, bone: int): void;
  /**
   * Sets the reference bone of the setting at `index` to `bone_name`.
   * This bone will only be referenced and not modified by this modifier.
   */
  set_reference_bone_name(index: int, bone_name: string | NodePath): void;
  /**
   * Sets the reference node path of the setting at `index` to `node`.
   * This node will only be referenced and not modified by this modifier.
   */
  set_reference_node(index: int, node: NodePath | string): void;
  /** Sets the reference target type of the setting at `index` to `type`. See also {@link ReferenceType}. */
  set_reference_type(index: int, type_: _GDNativeEnums.BoneConstraint3D.ReferenceType): void;
  /** Sets the number of settings in the modifier. */
  set_setting_count(count: int): void;

  // enum ReferenceType
  /** The reference target is a bone. In this case, the reference target space is local space. */
  static readonly REFERENCE_TYPE_BONE: _GDNativeEnums.BoneConstraint3D.ReferenceType;
  /**
   * The reference target is a {@link Node3D}. In this case, the reference target space is model space.
   * In other words, the reference target's coordinates are treated as if it was placed directly under the {@link Skeleton3D} parent of the {@link BoneConstraint3D}.
   */
  static readonly REFERENCE_TYPE_NODE: _GDNativeEnums.BoneConstraint3D.ReferenceType;
  static readonly ReferenceType: typeof _GDNativeEnums.BoneConstraint3D.ReferenceType;
  static readonly [__native_enum_qualifiers]: Record<"ReferenceType" | "BoneAxis" | "BoneDirection" | "SecondaryDirection" | "RotationAxis" | "RotationEditMode" | "ProcessMode" | "ProcessThreadGroup" | "ProcessThreadMessages" | "PhysicsInterpolationMode" | "DuplicateFlags" | "InternalMode" | "AutoTranslateMode" | "ConnectFlags", true>;
}

declare interface BoneConstraint3D extends _GDGetClassStaticProps<typeof BoneConstraint3D> {}

declare namespace BoneConstraint3D {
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

declare namespace _GDNativeEnums.BoneConstraint3D {
  const enum ReferenceType {
    REFERENCE_TYPE_BONE = 0,
    REFERENCE_TYPE_NODE = 1,
  }
}
