// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** A node used for advanced animation transitions in an {@link AnimationPlayer}. */
declare class AnimationTree extends AnimationMixer {
  /**
   * The path to the {@link Node} used to evaluate the {@link AnimationNode} {@link Expression} if one is not explicitly specified internally.
   */
  advance_expression_base_node: NodePath;
  /** The path to the {@link AnimationPlayer} used for animating. */
  anim_player: NodePath;
  callback_mode_discrete: _GDNativeEnums.AnimationMixer.AnimationCallbackModeDiscrete;
  deterministic: boolean;
  /** The root animation node of this {@link AnimationTree}. See {@link AnimationRootNode}. */
  tree_root: AnimationRootNode | null;
  set_advance_expression_base_node(value: NodePath | string): void;
  get_advance_expression_base_node(): NodePath;
  set_animation_player(value: NodePath | string): void;
  get_animation_player(): NodePath;
  set_tree_root(value: AnimationRootNode | null): void;
  get_tree_root(): AnimationRootNode | null;

  /** Returns the process notification in which to update animations. */
  get_process_callback(): _GDNativeEnums.AnimationTree.AnimationProcessCallback;
  /** Sets the process notification in which to update animations. */
  set_process_callback(mode: _GDNativeEnums.AnimationTree.AnimationProcessCallback): void;

  /** Emitted when the {@link anim_player} is changed. */
  animation_player_changed: Signal<[]>;

  // enum AnimationProcessCallback
  static readonly ANIMATION_PROCESS_PHYSICS: _GDNativeEnums.AnimationTree.AnimationProcessCallback;
  static readonly ANIMATION_PROCESS_IDLE: _GDNativeEnums.AnimationTree.AnimationProcessCallback;
  static readonly ANIMATION_PROCESS_MANUAL: _GDNativeEnums.AnimationTree.AnimationProcessCallback;
  static readonly AnimationProcessCallback: typeof _GDNativeEnums.AnimationTree.AnimationProcessCallback;
  static readonly [__native_enum_qualifiers]: Record<"AnimationProcessCallback" | "AnimationCallbackModeProcess" | "AnimationCallbackModeMethod" | "AnimationCallbackModeDiscrete" | "ProcessMode" | "ProcessThreadGroup" | "ProcessThreadMessages" | "PhysicsInterpolationMode" | "DuplicateFlags" | "InternalMode" | "AutoTranslateMode" | "ConnectFlags", true>;
}

declare interface AnimationTree extends _GDGetClassStaticProps<typeof AnimationTree> {}

declare namespace AnimationTree {
  export type AnimationProcessCallback = _GDNativeEnums.AnimationTree.AnimationProcessCallback;
  export type AnimationCallbackModeProcess = _GDNativeEnums.AnimationMixer.AnimationCallbackModeProcess;
  export type AnimationCallbackModeMethod = _GDNativeEnums.AnimationMixer.AnimationCallbackModeMethod;
  export type AnimationCallbackModeDiscrete = _GDNativeEnums.AnimationMixer.AnimationCallbackModeDiscrete;
  export type ProcessMode = _GDNativeEnums.Node.ProcessMode;
  export type ProcessThreadGroup = _GDNativeEnums.Node.ProcessThreadGroup;
  export type ProcessThreadMessages = _GDNativeEnums.Node.ProcessThreadMessages;
  export type PhysicsInterpolationMode = _GDNativeEnums.Node.PhysicsInterpolationMode;
  export type DuplicateFlags = _GDNativeEnums.Node.DuplicateFlags;
  export type InternalMode = _GDNativeEnums.Node.InternalMode;
  export type AutoTranslateMode = _GDNativeEnums.Node.AutoTranslateMode;
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}

declare namespace _GDNativeEnums.AnimationTree {
  const enum AnimationProcessCallback {
    ANIMATION_PROCESS_PHYSICS = 0,
    ANIMATION_PROCESS_IDLE = 1,
    ANIMATION_PROCESS_MANUAL = 2,
  }
}
