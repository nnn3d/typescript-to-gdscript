// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** Base class for all GUI containers. */
declare class Container extends Control {
  /**
   * If `true`, this container is marked as a region for accessibility. Use {@link Control.accessibility_name} to give the region a descriptive name. Screen readers can navigate between regions using landmark navigation.
   */
  accessibility_region: boolean;
  mouse_filter: _GDNativeEnums.Control.MouseFilter;
  propagate_maximum_size: boolean;
  set_accessibility_region(value: boolean): void;
  is_accessibility_region(): boolean;

  /**
   * Implement to return a list of allowed horizontal {@link Control.SizeFlags} for child nodes. This doesn't technically prevent the usages of any other size flags, if your implementation requires that. This only limits the options available to the user in the Inspector dock.
   * **Note:** Having no size flags is equal to having {@link Control.SIZE_SHRINK_BEGIN}. As such, this value is always implicitly allowed.
   */
  _get_allowed_size_flags_horizontal(): PackedInt32Array;
  /**
   * Implement to return a list of allowed vertical {@link Control.SizeFlags} for child nodes. This doesn't technically prevent the usages of any other size flags, if your implementation requires that. This only limits the options available to the user in the Inspector dock.
   * **Note:** Having no size flags is equal to having {@link Control.SIZE_SHRINK_BEGIN}. As such, this value is always implicitly allowed.
   */
  _get_allowed_size_flags_vertical(): PackedInt32Array;
  /** Fit a child control in a given rect. This is mainly a helper for creating custom container classes. */
  fit_child_in_rect(child: Control, rect: Rect2 | Rect2i): void;
  /**
   * Queue resort of the contained children. This is called automatically anyway, but can be called upon request.
   */
  queue_sort(): void;

  /** Emitted when children are going to be sorted. */
  pre_sort_children: Signal<[]>;
  /** Emitted when sorting the children is needed. */
  sort_children: Signal<[]>;

  /**
   * Notification just before children are going to be sorted, in case there's something to process beforehand.
   */
  static readonly NOTIFICATION_PRE_SORT_CHILDREN: int;
  /** Notification for when sorting the children, it must be obeyed immediately. */
  static readonly NOTIFICATION_SORT_CHILDREN: int;
}

declare interface Container extends _GDGetClassStaticProps<typeof Container> {}

declare namespace Container {
  export type FocusMode = _GDNativeEnums.Control.FocusMode;
  export type FocusBehaviorRecursive = _GDNativeEnums.Control.FocusBehaviorRecursive;
  export type MouseBehaviorRecursive = _GDNativeEnums.Control.MouseBehaviorRecursive;
  export type CursorShape = _GDNativeEnums.Control.CursorShape;
  export type LayoutPreset = _GDNativeEnums.Control.LayoutPreset;
  export type LayoutPresetMode = _GDNativeEnums.Control.LayoutPresetMode;
  export type SizeFlags = _GDNativeEnums.Control.SizeFlags;
  export type MouseFilter = _GDNativeEnums.Control.MouseFilter;
  export type GrowDirection = _GDNativeEnums.Control.GrowDirection;
  export type Anchor = _GDNativeEnums.Control.Anchor;
  export type LayoutDirection = _GDNativeEnums.Control.LayoutDirection;
  export type TextDirection = _GDNativeEnums.Control.TextDirection;
  export type TextureFilter = _GDNativeEnums.CanvasItem.TextureFilter;
  export type TextureRepeat = _GDNativeEnums.CanvasItem.TextureRepeat;
  export type ClipChildrenMode = _GDNativeEnums.CanvasItem.ClipChildrenMode;
  export type OversamplingWithScale = _GDNativeEnums.CanvasItem.OversamplingWithScale;
  export type ProcessMode = _GDNativeEnums.Node.ProcessMode;
  export type ProcessThreadGroup = _GDNativeEnums.Node.ProcessThreadGroup;
  export type ProcessThreadMessages = _GDNativeEnums.Node.ProcessThreadMessages;
  export type PhysicsInterpolationMode = _GDNativeEnums.Node.PhysicsInterpolationMode;
  export type DuplicateFlags = _GDNativeEnums.Node.DuplicateFlags;
  export type InternalMode = _GDNativeEnums.Node.InternalMode;
  export type AutoTranslateMode = _GDNativeEnums.Node.AutoTranslateMode;
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}
