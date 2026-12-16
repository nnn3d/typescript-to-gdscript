// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** A list of inverse bind poses and corresponding bones. */
declare class Skin extends Resource {
  /**
   * Adds a bind pose matrix of `pose` and associated bone index `bone` to the bind pose list and increases the bind count by 1.
   */
  add_bind(bone: int, pose: Transform3D | Projection): void;
  /** Like {@link add_bind} but adds a bone `name` instead of a bone index. */
  add_named_bind(name: string | NodePath, pose: Transform3D | Projection): void;
  /** Clears the bind pose list. */
  clear_binds(): void;
  /** Returns the bone index associated with bind pose `bind_index`. */
  get_bind_bone(bind_index: int): int;
  /** Returns the length of the bind pose list. */
  get_bind_count(): int;
  /** Returns the bone name associated with bind pose `bind_index`. */
  get_bind_name(bind_index: int): string;
  /** Returns the bind pose matrix at `bind_index`. */
  get_bind_pose(bind_index: int): Transform3D;
  /** Sets the bone index of bind pose `bind_index` to the given index `bone`. */
  set_bind_bone(bind_index: int, bone: int): void;
  /** Resizes the bind pose list to a length of `bind_count`. */
  set_bind_count(bind_count: int): void;
  /** Sets the name of the bone in bind pose `bind_index` to `name`. */
  set_bind_name(bind_index: int, name: string): void;
  /** Sets the bind pose `bind_index` with the given offset matrix `pose`. */
  set_bind_pose(bind_index: int, pose: Transform3D | Projection): void;
}

declare namespace Skin {
  export type DeepDuplicateMode = _GDNativeEnums.Resource.DeepDuplicateMode;
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}
