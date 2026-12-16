// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** A container used to provide scrollbars to a child control when needed. */
declare class ScrollContainer extends Container {
  clip_contents: boolean;
  /** If `true`,  is drawn when the ScrollContainer or one of its descendant nodes is focused. */
  draw_focus_border: boolean;
  /**
   * If `true`, the ScrollContainer will automatically scroll to focused children (including indirect children) to make sure they are fully visible.
   */
  follow_focus: boolean;
  /** Controls whether horizontal scrollbar can be used and when it should be visible. */
  horizontal_scroll_mode: _GDNativeEnums.ScrollContainer.ScrollMode;
  propagate_maximum_size: boolean;
  /** Deadzone for touch scrolling. Lower deadzone makes the scrolling more sensitive. */
  scroll_deadzone: int;
  /**
   * The way which scroll hints (indicators that show that the content can still be scrolled in a certain direction) will be shown.
   * **Note:** Modes with perpendicular hints won't be shown if the content can be scrolled both vertically and horizontally.
   */
  scroll_hint_mode: _GDNativeEnums.ScrollContainer.ScrollHintMode;
  /**
   * The current horizontal scroll value.
   * **Note:** If you are setting this value in the {@link Node._ready} function or earlier, it needs to be wrapped with {@link Object.set_deferred}, since scroll bar's {@link Range.max_value} is not initialized yet.
   */
  scroll_horizontal: int;
  /**
   * If `true`, the mouse wheel scrolls the view horizontally, and holding `Shift` scrolls vertically.
   * If `false` (default), the mouse wheel scrolls the view vertically, and holding `Shift` scrolls horizontally.
   */
  scroll_horizontal_by_default: boolean;
  /**
   * Overrides the {@link ScrollBar.custom_step} used when clicking the internal scroll bar's horizontal increment and decrement buttons or when using arrow keys when the {@link ScrollBar} is focused.
   */
  scroll_horizontal_custom_step: float;
  /**
   * The current vertical scroll value.
   * **Note:** Setting it early needs to be deferred, just like in {@link scroll_horizontal}.
   */
  scroll_vertical: int;
  /**
   * Overrides the {@link ScrollBar.custom_step} used when clicking the internal scroll bar's vertical increment and decrement buttons or when using arrow keys when the {@link ScrollBar} is focused.
   */
  scroll_vertical_custom_step: float;
  /**
   * If `true`, the scroll hint texture will be tiled instead of stretched. See {@link scroll_hint_mode}.
   */
  tile_scroll_hint: boolean;
  /** Controls whether vertical scrollbar can be used and when it should be visible. */
  vertical_scroll_mode: _GDNativeEnums.ScrollContainer.ScrollMode;
  set_draw_focus_border(value: boolean): void;
  get_draw_focus_border(): boolean;
  set_follow_focus(value: boolean): void;
  is_following_focus(): boolean;
  set_horizontal_scroll_mode(value: _GDNativeEnums.ScrollContainer.ScrollMode): void;
  get_horizontal_scroll_mode(): _GDNativeEnums.ScrollContainer.ScrollMode;
  set_deadzone(value: int): void;
  get_deadzone(): int;
  set_scroll_hint_mode(value: _GDNativeEnums.ScrollContainer.ScrollHintMode): void;
  get_scroll_hint_mode(): _GDNativeEnums.ScrollContainer.ScrollHintMode;
  set_h_scroll(value: int): void;
  get_h_scroll(): int;
  set_scroll_horizontal_by_default(value: boolean): void;
  is_scroll_horizontal_by_default(): boolean;
  set_horizontal_custom_step(value: float): void;
  get_horizontal_custom_step(): float;
  set_v_scroll(value: int): void;
  get_v_scroll(): int;
  set_vertical_custom_step(value: float): void;
  get_vertical_custom_step(): float;
  set_tile_scroll_hint(value: boolean): void;
  is_scroll_hint_tiled(): boolean;
  set_vertical_scroll_mode(value: _GDNativeEnums.ScrollContainer.ScrollMode): void;
  get_vertical_scroll_mode(): _GDNativeEnums.ScrollContainer.ScrollMode;

  /**
   * Ensures the given `control` is visible (must be a direct or indirect child of the ScrollContainer). Used by {@link follow_focus}.
   * **Note:** This will not work on a node that was just added during the same frame. If you want to scroll to a newly added child, you must wait until the next frame using {@link SceneTree.process_frame}:
   */
  ensure_control_visible(control: Control): void;
  /**
   * Returns the horizontal scrollbar {@link HScrollBar} of this {@link ScrollContainer}.
   * **Warning:** This is a required internal node, removing and freeing it may cause a crash. If you wish to disable or hide a scrollbar, you can use {@link horizontal_scroll_mode}.
   */
  get_h_scroll_bar(): HScrollBar;
  /**
   * Returns the vertical scrollbar {@link VScrollBar} of this {@link ScrollContainer}.
   * **Warning:** This is a required internal node, removing and freeing it may cause a crash. If you wish to disable or hide a scrollbar, you can use {@link vertical_scroll_mode}.
   */
  get_v_scroll_bar(): VScrollBar;

  /**
   * Emitted when scrolling stops when dragging the scrollable area *with a touch event*. This signal is *not* emitted when scrolling by dragging the scrollbar, scrolling with the mouse wheel or scrolling with keyboard/gamepad events.
   * **Note:** This signal is only emitted on Android or iOS, or on desktop/web platforms when {@link ProjectSettings.input_devices/pointing/emulate_touch_from_mouse} is enabled.
   */
  scroll_ended: Signal<[]>;
  /**
   * Emitted when scrolling starts when dragging the scrollable area *with a touch event*. This signal is *not* emitted when scrolling by dragging the scrollbar, scrolling with the mouse wheel or scrolling with keyboard/gamepad events.
   * **Note:** This signal is only emitted on Android or iOS, or on desktop/web platforms when {@link ProjectSettings.input_devices/pointing/emulate_touch_from_mouse} is enabled.
   */
  scroll_started: Signal<[]>;

  // enum ScrollMode
  /** Scrolling disabled, scrollbar will be invisible. */
  static readonly SCROLL_MODE_DISABLED: _GDNativeEnums.ScrollContainer.ScrollMode;
  /**
   * Scrolling enabled, scrollbar will be visible only if necessary, i.e. container's content is bigger than the container.
   */
  static readonly SCROLL_MODE_AUTO: _GDNativeEnums.ScrollContainer.ScrollMode;
  /** Scrolling enabled, scrollbar will be always visible. */
  static readonly SCROLL_MODE_SHOW_ALWAYS: _GDNativeEnums.ScrollContainer.ScrollMode;
  /** Scrolling enabled, scrollbar will be hidden. */
  static readonly SCROLL_MODE_SHOW_NEVER: _GDNativeEnums.ScrollContainer.ScrollMode;
  /**
   * Combines {@link SCROLL_MODE_AUTO} and {@link SCROLL_MODE_SHOW_ALWAYS}. The scrollbar is only visible if necessary, but the content size is adjusted as if it was always visible. It's useful for ensuring that content size stays the same regardless if the scrollbar is visible.
   */
  static readonly SCROLL_MODE_RESERVE: _GDNativeEnums.ScrollContainer.ScrollMode;
  /**
   * Behaves like {@link SCROLL_MODE_AUTO}, but makes the {@link ScrollContainer} report a minimum size based on its content (limited by {@link Control.custom_maximum_size} when set on the corresponding axis). This allows it to grow first and only start scrolling once constrained.
   */
  static readonly SCROLL_MODE_MAXIMIZE_FIRST: _GDNativeEnums.ScrollContainer.ScrollMode;
  // enum ScrollHintMode
  /** Scroll hints will never be shown. */
  static readonly SCROLL_HINT_MODE_DISABLED: _GDNativeEnums.ScrollContainer.ScrollHintMode;
  /** Scroll hints will be shown at the top and bottom (if vertical), or left and right (if horizontal). */
  static readonly SCROLL_HINT_MODE_ALL: _GDNativeEnums.ScrollContainer.ScrollHintMode;
  /** Scroll hints will be shown at the top (if vertical), or the left (if horizontal). */
  static readonly SCROLL_HINT_MODE_TOP_AND_LEFT: _GDNativeEnums.ScrollContainer.ScrollHintMode;
  /** Scroll hints will be shown at the bottom (if horizontal), or the right (if horizontal). */
  static readonly SCROLL_HINT_MODE_BOTTOM_AND_RIGHT: _GDNativeEnums.ScrollContainer.ScrollHintMode;
  /** Scroll hints will be shown at the top and bottom. */
  static readonly SCROLL_HINT_MODE_TOP_AND_BOTTOM: _GDNativeEnums.ScrollContainer.ScrollHintMode;
  /** Scroll hints will be shown on the left and right. */
  static readonly SCROLL_HINT_MODE_LEFT_AND_RIGHT: _GDNativeEnums.ScrollContainer.ScrollHintMode;
  /** Scroll hint will be shown at the top. */
  static readonly SCROLL_HINT_MODE_TOP: _GDNativeEnums.ScrollContainer.ScrollHintMode;
  /** Scroll hint will be shown at the bottom. */
  static readonly SCROLL_HINT_MODE_BOTTOM: _GDNativeEnums.ScrollContainer.ScrollHintMode;
  /** Scroll hint will be shown on the left. */
  static readonly SCROLL_HINT_MODE_LEFT: _GDNativeEnums.ScrollContainer.ScrollHintMode;
  /** Scroll hint will be shown on the right. */
  static readonly SCROLL_HINT_MODE_RIGHT: _GDNativeEnums.ScrollContainer.ScrollHintMode;
  static readonly ScrollMode: typeof _GDNativeEnums.ScrollContainer.ScrollMode;
  static readonly ScrollHintMode: typeof _GDNativeEnums.ScrollContainer.ScrollHintMode;
  static readonly [__native_enum_qualifiers]: Record<"ScrollMode" | "ScrollHintMode" | "FocusMode" | "FocusBehaviorRecursive" | "MouseBehaviorRecursive" | "CursorShape" | "LayoutPreset" | "LayoutPresetMode" | "SizeFlags" | "MouseFilter" | "GrowDirection" | "Anchor" | "LayoutDirection" | "TextDirection" | "TextureFilter" | "TextureRepeat" | "ClipChildrenMode" | "OversamplingWithScale" | "ProcessMode" | "ProcessThreadGroup" | "ProcessThreadMessages" | "PhysicsInterpolationMode" | "DuplicateFlags" | "InternalMode" | "AutoTranslateMode" | "ConnectFlags", true>;
}

declare interface ScrollContainer extends _GDGetClassStaticProps<typeof ScrollContainer> {}

declare namespace ScrollContainer {
  export type ScrollMode = _GDNativeEnums.ScrollContainer.ScrollMode;
  export type ScrollHintMode = _GDNativeEnums.ScrollContainer.ScrollHintMode;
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

declare namespace _GDNativeEnums.ScrollContainer {
  const enum ScrollMode {
    SCROLL_MODE_DISABLED = 0,
    SCROLL_MODE_AUTO = 1,
    SCROLL_MODE_SHOW_ALWAYS = 2,
    SCROLL_MODE_SHOW_NEVER = 3,
    SCROLL_MODE_RESERVE = 4,
    SCROLL_MODE_MAXIMIZE_FIRST = 5,
  }
  const enum ScrollHintMode {
    SCROLL_HINT_MODE_DISABLED = 0,
    SCROLL_HINT_MODE_ALL = 1,
    SCROLL_HINT_MODE_TOP_AND_LEFT = 2,
    SCROLL_HINT_MODE_BOTTOM_AND_RIGHT = 3,
    SCROLL_HINT_MODE_TOP_AND_BOTTOM = 4,
    SCROLL_HINT_MODE_LEFT_AND_RIGHT = 5,
    SCROLL_HINT_MODE_TOP = 6,
    SCROLL_HINT_MODE_BOTTOM = 7,
    SCROLL_HINT_MODE_LEFT = 8,
    SCROLL_HINT_MODE_RIGHT = 9,
  }
}
