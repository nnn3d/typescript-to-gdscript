// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** A container that can be expanded/collapsed. */
declare class FoldableContainer extends Container {
  focus_mode: _GDNativeEnums.Control.FocusMode;
  /**
   * The {@link FoldableGroup} associated with the container. When multiple {@link FoldableContainer} nodes share the same group, only one of them is allowed to be unfolded.
   */
  foldable_group: FoldableGroup | null;
  /** If `true`, the container will become folded and will hide all its children. */
  folded: boolean;
  /** Language code used for text shaping algorithms. If left empty, the current locale is used instead. */
  language: string;
  mouse_filter: _GDNativeEnums.Control.MouseFilter;
  /** The container's title text. */
  title: string;
  /** Title's horizontal text alignment. */
  title_alignment: HorizontalAlignment;
  /** Title's position. */
  title_position: _GDNativeEnums.FoldableContainer.TitlePosition;
  /** Title text writing direction. */
  title_text_direction: _GDNativeEnums.Control.TextDirection;
  /** Defines the behavior of the title when the text is longer than the available space. */
  title_text_overrun_behavior: _GDNativeEnums.TextServer.OverrunBehavior;
  set_foldable_group(value: FoldableGroup | null): void;
  get_foldable_group(): FoldableGroup | null;
  set_folded(value: boolean): void;
  is_folded(): boolean;
  set_language(value: string | NodePath): void;
  get_language(): string;
  set_title(value: string | NodePath): void;
  get_title(): string;
  set_title_alignment(value: HorizontalAlignment): void;
  get_title_alignment(): HorizontalAlignment;
  set_title_position(value: _GDNativeEnums.FoldableContainer.TitlePosition): void;
  get_title_position(): _GDNativeEnums.FoldableContainer.TitlePosition;
  set_title_text_direction(value: _GDNativeEnums.Control.TextDirection): void;
  get_title_text_direction(): _GDNativeEnums.Control.TextDirection;
  set_title_text_overrun_behavior(value: _GDNativeEnums.TextServer.OverrunBehavior): void;
  get_title_text_overrun_behavior(): _GDNativeEnums.TextServer.OverrunBehavior;

  /**
   * Adds a {@link Control} that will be placed next to the container's title, obscuring the clickable area. Prime usage is adding {@link Button} nodes, but it can be any {@link Control}.
   * The control will be added as a child of this container and removed from previous parent if necessary. The controls will be placed aligned to the right, with the first added control being the leftmost one.
   */
  add_title_bar_control(control: Control): void;
  /** Expands the container and emits {@link folding_changed}. */
  expand(): void;
  /** Folds the container and emits {@link folding_changed}. */
  fold(): void;
  /**
   * Returns the title bar {@link Control} at the given `index`, or `null` if the index is out of bounds.
   * Use {@link get_title_bar_control_count} to get the total number of title bar controls.
   */
  get_title_bar_control(index: int): Control | null;
  /** Returns the number of controls added to the title bar via {@link add_title_bar_control}. */
  get_title_bar_control_count(): int;
  /**
   * Removes a {@link Control} added with {@link add_title_bar_control}. The node is not freed automatically, you need to use {@link Node.queue_free}.
   */
  remove_title_bar_control(control: Control): void;

  /** Emitted when the container is folded/expanded. */
  folding_changed: Signal<[boolean]>;

  // enum TitlePosition
  /** Makes the title appear at the top of the container. */
  static readonly POSITION_TOP: _GDNativeEnums.FoldableContainer.TitlePosition;
  /**
   * Makes the title appear at the bottom of the container. Also makes all StyleBoxes flipped vertically.
   */
  static readonly POSITION_BOTTOM: _GDNativeEnums.FoldableContainer.TitlePosition;
  static readonly TitlePosition: typeof _GDNativeEnums.FoldableContainer.TitlePosition;
  static readonly [__native_enum_qualifiers]: Record<"TitlePosition" | "FocusMode" | "FocusBehaviorRecursive" | "MouseBehaviorRecursive" | "CursorShape" | "LayoutPreset" | "LayoutPresetMode" | "SizeFlags" | "MouseFilter" | "GrowDirection" | "Anchor" | "LayoutDirection" | "TextDirection" | "TextureFilter" | "TextureRepeat" | "ClipChildrenMode" | "OversamplingWithScale" | "ProcessMode" | "ProcessThreadGroup" | "ProcessThreadMessages" | "PhysicsInterpolationMode" | "DuplicateFlags" | "InternalMode" | "AutoTranslateMode" | "ConnectFlags", true>;
}

declare interface FoldableContainer extends _GDGetClassStaticProps<typeof FoldableContainer> {}

declare namespace FoldableContainer {
  export type TitlePosition = _GDNativeEnums.FoldableContainer.TitlePosition;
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

declare namespace _GDNativeEnums.FoldableContainer {
  const enum TitlePosition {
    POSITION_TOP = 0,
    POSITION_BOTTOM = 1,
  }
}
