// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** Abstract base class for all 3D physics joints. */
declare class Joint3D extends Node3D {
  /** If `true`, the two bodies bound together do not collide with each other. */
  exclude_nodes_from_collision: boolean;
  /**
   * Path to the first node (A) attached to the joint. The node must inherit {@link PhysicsBody3D}.
   * If left empty and {@link node_b} is set, the body is attached to a fixed {@link StaticBody3D} without collision shapes.
   */
  node_a: NodePath;
  /**
   * Path to the second node (B) attached to the joint. The node must inherit {@link PhysicsBody3D}.
   * If left empty and {@link node_a} is set, the body is attached to a fixed {@link StaticBody3D} without collision shapes.
   */
  node_b: NodePath;
  /**
   * The priority specifies how accurately a joint is solved. Generally, higher values improve accuracy. This has very different implementations between Godot Physics and Jolt Physics:
   * **Godot Physics:** *Values above 1 have a performance impact*. Joint is solved `max(1, solver_priority) * iterations` times. A value of `4` would solve the same joint *4× additional times per physics step*.
   * **Jolt Physics:** Aside from sorting the joints, there is no performance impact with higher values. Joints with *high* priorities are solved *later*. A value of `4` would solve *after priorities of 0, 1, 2, and 3*. Later joints have the final say between the two bodies they connect.
   * Negative values are not allowed and will be silently `max(0, solver_priority)` when set.
   */
  solver_priority: int;
  set_exclude_nodes_from_collision(value: boolean): void;
  get_exclude_nodes_from_collision(): boolean;
  set_node_a(value: NodePath | string): void;
  get_node_a(): NodePath;
  set_node_b(value: NodePath | string): void;
  get_node_b(): NodePath;
  set_solver_priority(value: int): void;
  get_solver_priority(): int;

  /** Returns the joint's internal {@link RID} from the {@link PhysicsServer3D}. */
  get_rid(): RID;
}

declare namespace Joint3D {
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
