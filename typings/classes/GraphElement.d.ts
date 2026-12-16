// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** A container that represents a basic element that can be placed inside a {@link GraphEdit} control. */
declare class GraphElement extends Container {
  /** If `true`, the user can drag the GraphElement. */
  draggable: boolean;
  /** The offset of the GraphElement, relative to the scroll offset of the {@link GraphEdit}. */
  position_offset: Vector2;
  /**
   * If `true`, the user can resize the GraphElement.
   * **Note:** Dragging the handle will only emit the {@link resize_request} and {@link resize_end} signals, the GraphElement needs to be resized manually.
   */
  resizable: boolean;
  /**
   * If `true`, {@link PopupMenu}s that are descendants of the GraphElement are scaled with the {@link GraphEdit} zoom.
   */
  scaling_menus: boolean;
  /** If `true`, the user can select the GraphElement. */
  selectable: boolean;
  /** If `true`, the GraphElement is selected. */
  selected: boolean;
  set_draggable(value: boolean): void;
  is_draggable(): boolean;
  set_position_offset(value: Vector2 | Vector2i): void;
  get_position_offset(): Vector2;
  set_resizable(value: boolean): void;
  is_resizable(): boolean;
  set_scaling_menus(value: boolean): void;
  is_scaling_menus(): boolean;
  set_selectable(value: boolean): void;
  is_selectable(): boolean;
  set_selected(value: boolean): void;
  is_selected(): boolean;

  /** Emitted when removing the GraphElement is requested. */
  delete_request: Signal<[]>;
  /** Emitted when the GraphElement is dragged. */
  dragged: Signal<[Vector2, Vector2]>;
  /** Emitted when the GraphElement is deselected. */
  node_deselected: Signal<[]>;
  /** Emitted when the GraphElement is selected. */
  node_selected: Signal<[]>;
  /** Emitted when the GraphElement is moved. */
  position_offset_changed: Signal<[]>;
  /**
   * Emitted when displaying the GraphElement over other ones is requested. Happens on focusing (clicking into) the GraphElement.
   */
  raise_request: Signal<[]>;
  /** Emitted when releasing the mouse button after dragging the resizer handle (see {@link resizable}). */
  resize_end: Signal<[Vector2]>;
  /**
   * Emitted when resizing the GraphElement is requested. Happens on dragging the resizer handle (see {@link resizable}).
   */
  resize_request: Signal<[Vector2]>;
}

declare namespace GraphElement {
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
