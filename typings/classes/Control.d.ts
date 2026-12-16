// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** Base class for all GUI controls. Adapts its position and size based on its parent control. */
declare class Control extends CanvasItem {
  /** The paths to the nodes which are controlled by this node. */
  accessibility_controls_nodes: Array<NodePath>;
  /** The paths to the nodes which are describing this node. */
  accessibility_described_by_nodes: Array<NodePath>;
  /** The human-readable node description that is reported to assistive apps. */
  accessibility_description: string;
  /** The paths to the nodes which this node flows into. */
  accessibility_flow_to_nodes: Array<NodePath>;
  /** The paths to the nodes which label this node. */
  accessibility_labeled_by_nodes: Array<NodePath>;
  /**
   * The mode with which a live region updates. A live region is a {@link Node} that is updated as a result of an external event when the user's focus may be elsewhere.
   */
  accessibility_live: _GDNativeEnums.AccessibilityServer.AccessibilityLiveMode;
  /** The human-readable node name that is reported to assistive apps. */
  accessibility_name: string;
  /**
   * Anchors the bottom edge of the node to the origin, the center, or the end of its parent control. It changes how the bottom offset updates when the node moves or changes size. You can use one of the {@link Anchor} constants for convenience.
   */
  anchor_bottom: float;
  /**
   * Anchors the left edge of the node to the origin, the center or the end of its parent control. It changes how the left offset updates when the node moves or changes size. You can use one of the {@link Anchor} constants for convenience.
   */
  anchor_left: float;
  /**
   * Anchors the right edge of the node to the origin, the center or the end of its parent control. It changes how the right offset updates when the node moves or changes size. You can use one of the {@link Anchor} constants for convenience.
   */
  anchor_right: float;
  /**
   * Anchors the top edge of the node to the origin, the center or the end of its parent control. It changes how the top offset updates when the node moves or changes size. You can use one of the {@link Anchor} constants for convenience.
   */
  anchor_top: float;
  /**
   * Toggles if any text should automatically change to its translated version depending on the current locale.
   */
  auto_translate: boolean;
  /**
   * Enables whether rendering of {@link CanvasItem} based children should be clipped to this control's rectangle. If `true`, parts of a child which would be visibly outside of this control's rectangle will not be rendered and won't receive input.
   */
  clip_contents: boolean;
  /**
   * The maximum size of the node's bounding rectangle. If set to a value greater than or equal to `(0, 0)`, the node's bounding rectangle will never exceed this size. A value below `(0, 0)` means there is no maximum size. This value has priority over {@link custom_minimum_size} if the two conflict.
   * **Note:** The final effective maximum size may be subject to the parent's maximum size (via {@link propagate_maximum_size}), so it is recommended to use {@link get_combined_maximum_size} instead of {@link get_maximum_size}. Likewise, use {@link get_bound_minimum_size} instead of {@link get_combined_minimum_size} to account for the maximum size.
   * **Note:** Not all {@link Control} subtypes handle this gracefully, and their contents may extend beyond the bounding rectangle. Set {@link clip_contents} to `true` to prevent child controls from rendering outside of this size, especially when this node is a {@link Container}.
   */
  custom_maximum_size: Vector2;
  /**
   * The minimum size of the node's bounding rectangle. If you set it to a value greater than `(0, 0)`, the node's bounding rectangle will always have at least this size. Note that {@link Control} nodes have their internal minimum size returned by {@link get_minimum_size}. It depends on the control's contents, like text, textures, or style boxes. The actual minimum size is the maximum value of this property and the internal minimum size (see {@link get_combined_minimum_size}).
   * **Note:** {@link custom_maximum_size} has priority over this property. For example, if you set {@link custom_minimum_size} to `(200, 200)` and {@link custom_maximum_size} to `(100, 100)`, the resulting size will be `(100, 100)`.
   */
  custom_minimum_size: Vector2;
  /**
   * Determines which controls can be focused together with {@link focus_mode}. See {@link get_focus_mode_with_override}. Since the default behavior is {@link FOCUS_BEHAVIOR_INHERITED}, this can be used to prevent all children controls from getting focused.
   */
  focus_behavior_recursive: _GDNativeEnums.Control.FocusBehaviorRecursive;
  /**
   * Determines which controls can be focused. Only one control can be focused at a time, and the focused control will receive keyboard, gamepad, and mouse events in {@link _gui_input}. Use {@link get_focus_mode_with_override} to determine if a control can grab focus, since {@link focus_behavior_recursive} also affects it. See also {@link grab_focus}.
   */
  focus_mode: _GDNativeEnums.Control.FocusMode;
  /**
   * Tells Godot which node it should give focus to if the user presses the down arrow on the keyboard or down on a gamepad by default. You can change the key by editing the {@link ProjectSettings.input/ui_down} input action. The node must be a {@link Control}. If this property is not set, Godot will give focus to the closest {@link Control} to the bottom of this one.
   */
  focus_neighbor_bottom: NodePath;
  /**
   * Tells Godot which node it should give focus to if the user presses the left arrow on the keyboard or left on a gamepad by default. You can change the key by editing the {@link ProjectSettings.input/ui_left} input action. The node must be a {@link Control}. If this property is not set, Godot will give focus to the closest {@link Control} to the left of this one.
   */
  focus_neighbor_left: NodePath;
  /**
   * Tells Godot which node it should give focus to if the user presses the right arrow on the keyboard or right on a gamepad by default. You can change the key by editing the {@link ProjectSettings.input/ui_right} input action. The node must be a {@link Control}. If this property is not set, Godot will give focus to the closest {@link Control} to the right of this one.
   */
  focus_neighbor_right: NodePath;
  /**
   * Tells Godot which node it should give focus to if the user presses the top arrow on the keyboard or top on a gamepad by default. You can change the key by editing the {@link ProjectSettings.input/ui_up} input action. The node must be a {@link Control}. If this property is not set, Godot will give focus to the closest {@link Control} to the top of this one.
   */
  focus_neighbor_top: NodePath;
  /**
   * Tells Godot which node it should give focus to if the user presses `Tab` on a keyboard by default. You can change the key by editing the {@link ProjectSettings.input/ui_focus_next} input action.
   * If this property is not set, Godot will select a "best guess" based on surrounding nodes in the scene tree.
   */
  focus_next: NodePath;
  /**
   * Tells Godot which node it should give focus to if the user presses `Shift + Tab` on a keyboard by default. You can change the key by editing the {@link ProjectSettings.input/ui_focus_prev} input action.
   * If this property is not set, Godot will select a "best guess" based on surrounding nodes in the scene tree.
   */
  focus_previous: NodePath;
  /** The node's global position, relative to the world (usually to the {@link CanvasLayer}). */
  global_position: Vector2;
  /**
   * Controls the direction on the horizontal axis in which the control should grow or shrink if its horizontal size is changed.
   */
  grow_horizontal: _GDNativeEnums.Control.GrowDirection;
  /**
   * Controls the direction on the vertical axis in which the control should grow or shrink if its vertical size is changed.
   */
  grow_vertical: _GDNativeEnums.Control.GrowDirection;
  /**
   * Controls layout direction and text writing direction. Right-to-left layouts are necessary for certain languages (e.g. Arabic and Hebrew). See also {@link is_layout_rtl}.
   */
  layout_direction: _GDNativeEnums.Control.LayoutDirection;
  /**
   * If `true`, automatically converts code line numbers, list indices, {@link SpinBox} and {@link ProgressBar} values from the Western Arabic (0..9) to the numeral systems used in current locale.
   * **Note:** Numbers within the text are not automatically converted, it can be done manually, using {@link TextServer.format_number}.
   */
  localize_numeral_system: boolean;
  /**
   * Determines which controls can receive mouse input together with {@link mouse_filter}. See {@link get_mouse_filter_with_override}. Since the default behavior is {@link MOUSE_BEHAVIOR_INHERITED}, this can be used to prevent all children controls from receiving mouse input.
   */
  mouse_behavior_recursive: _GDNativeEnums.Control.MouseBehaviorRecursive;
  /**
   * The default cursor shape for this control. Useful for Godot plugins and applications or games that use the system's mouse cursors.
   * **Note:** On Linux, shapes may vary depending on the cursor theme of the system.
   */
  mouse_default_cursor_shape: _GDNativeEnums.Control.CursorShape;
  /**
   * Determines which controls will be able to receive mouse button input events through {@link _gui_input} and the {@link mouse_entered}, and {@link mouse_exited} signals. Also determines how these events should be propagated. See the constants to learn what each does. Use {@link get_mouse_filter_with_override} to determine if a control can receive mouse input, since {@link mouse_behavior_recursive} also affects it.
   */
  mouse_filter: _GDNativeEnums.Control.MouseFilter;
  /**
   * When enabled, scroll wheel events processed by {@link _gui_input} will be passed to the parent control even if {@link mouse_filter} is set to {@link MOUSE_FILTER_STOP}.
   * You should disable it on the root of your UI if you do not want scroll events to go to the {@link Node._unhandled_input} processing.
   * **Note:** Because this property defaults to `true`, this allows nested scrollable containers to work out of the box.
   */
  mouse_force_pass_scroll_events: boolean;
  /**
   * Distance between the node's bottom edge and its parent control, based on {@link anchor_bottom}.
   * Offsets are often controlled by one or multiple parent {@link Container} nodes, so you should not modify them manually if your node is a direct child of a {@link Container}. Offsets update automatically when you move or resize the node.
   */
  offset_bottom: float;
  /**
   * Distance between the node's left edge and its parent control, based on {@link anchor_left}.
   * Offsets are often controlled by one or multiple parent {@link Container} nodes, so you should not modify them manually if your node is a direct child of a {@link Container}. Offsets update automatically when you move or resize the node.
   */
  offset_left: float;
  /**
   * Distance between the node's right edge and its parent control, based on {@link anchor_right}.
   * Offsets are often controlled by one or multiple parent {@link Container} nodes, so you should not modify them manually if your node is a direct child of a {@link Container}. Offsets update automatically when you move or resize the node.
   */
  offset_right: float;
  /**
   * Distance between the node's top edge and its parent control, based on {@link anchor_top}.
   * Offsets are often controlled by one or multiple parent {@link Container} nodes, so you should not modify them manually if your node is a direct child of a {@link Container}. Offsets update automatically when you move or resize the node.
   */
  offset_top: float;
  /**
   * If `true`, applies all offset transform properties. Otherwise, no offset transform is applied and the properties have no effect.
   */
  offset_transform_enabled: boolean;
  /**
   * Pivot used by {@link offset_transform_rotation} and {@link offset_transform_scale} in absolute units.
   * The final pivot position is the combined value of this property and {@link offset_transform_pivot_ratio}.
   * Has no effect unless {@link offset_transform_enabled} is `true`.
   */
  offset_transform_pivot: Vector2;
  /**
   * Same as {@link offset_transform_pivot} but expressed in units relative to the {@link Control} {@link size} where `Vector2(0, 0)` is the top-left corner of this control, and `Vector2(1, 1)` is its bottom-right corner.
   * The final pivot position is the combined value of this property and {@link offset_transform_pivot}.
   * Has no effect unless {@link offset_transform_enabled} is `true`.
   */
  offset_transform_pivot_ratio: Vector2;
  /**
   * Position offset in absolute units. The final offset is the combined value of this property and {@link offset_transform_position_ratio}.
   * Has no effect unless {@link offset_transform_enabled} is `true`.
   */
  offset_transform_position: Vector2;
  /**
   * Same as {@link offset_transform_position} but expressed in units relative to the {@link Control} {@link size} where `Vector2(0, 0)` is the top-left corner of this control, and `Vector2(1, 1)` is its bottom-right corner.
   * The final offset is the combined value of this property and {@link offset_transform_position}.
   * Has no effect unless {@link offset_transform_enabled} is `true`.
   */
  offset_transform_position_ratio: Vector2;
  /**
   * Rotation offset. The rotation pivot is defined by {@link offset_transform_pivot} and {@link offset_transform_pivot_ratio}.
   * Has no effect unless {@link offset_transform_enabled} is `true`.
   */
  offset_transform_rotation: float;
  /**
   * Scale offset. The scale pivot is defined by {@link offset_transform_pivot} and {@link offset_transform_pivot_ratio}.
   * Has no effect unless {@link offset_transform_enabled} is `true`.
   */
  offset_transform_scale: Vector2;
  /**
   * If `true`, the offset transforms is only applied visually and does not affect input. In other words, this Control will still receive input events at its original location before the offset transform is applied.
   * If `false`, the entire transform of this Control is affected and input events will register where the Control is visually.
   * Has no effect unless {@link offset_transform_enabled} is `true`.
   */
  offset_transform_visual_only: boolean;
  physics_interpolation_mode: _GDNativeEnums.Node.PhysicsInterpolationMode;
  /**
   * By default, the node's pivot is its top-left corner. When you change its {@link rotation} or {@link scale}, it will rotate or scale around this pivot.
   * The actual offset is the combined value of this property and {@link pivot_offset_ratio}.
   */
  pivot_offset: Vector2;
  /**
   * Same as {@link pivot_offset}, but expressed as uniform vector, where `Vector2(0, 0)` is the top-left corner of this control, and `Vector2(1, 1)` is its bottom-right corner. Set this property to `Vector2(0.5, 0.5)` to pivot around this control's center.
   * The actual offset is the combined value of this property and {@link pivot_offset}.
   */
  pivot_offset_ratio: Vector2;
  /**
   * The node's position, relative to its containing node. It corresponds to the rectangle's top-left corner. The property is not affected by {@link pivot_offset}.
   */
  position: Vector2;
  /**
   * If `true`, this Control's children will use the value returned by {@link get_combined_maximum_size} in their own size calculations.
   */
  propagate_maximum_size: boolean;
  /**
   * The node's rotation around its pivot, in radians. See {@link pivot_offset} to change the pivot's position.
   * **Note:** This property is edited in the inspector in degrees. If you want to use degrees in a script, use {@link rotation_degrees}.
   */
  rotation: float;
  /** Helper property to access {@link rotation} in degrees instead of radians. */
  rotation_degrees: float;
  /**
   * The node's scale, relative to its {@link size}. Change this property to scale the node around its {@link pivot_offset}. The Control's tooltip will also scale according to this value.
   * **Note:** This property is mainly intended to be used for animation purposes. To support multiple resolutions in your project, use an appropriate viewport stretch mode as described in the documentation ($DOCS_URL/tutorials/rendering/multiple_resolutions.html) instead of scaling Controls individually.
   * **Note:** {@link FontFile.oversampling} does *not* take {@link Control} {@link scale} into account. This means that scaling up/down will cause bitmap fonts and rasterized (non-MSDF) dynamic fonts to appear blurry or pixelated. To ensure text remains crisp regardless of scale, you can enable MSDF font rendering by enabling {@link ProjectSettings.gui/theme/default_font_multichannel_signed_distance_field} (applies to the default project font only), or enabling **Multichannel Signed Distance Field** in the import options of a DynamicFont for custom fonts. On system fonts, {@link SystemFont.multichannel_signed_distance_field} can be enabled in the inspector.
   * **Note:** If the Control node is a child of a {@link Container} node, the scale will be reset to `Vector2(1, 1)` when the scene is instantiated. To set the Control's scale when it's instantiated, wait for one frame using `await get_tree().process_frame` then set its {@link scale} property.
   */
  scale: Vector2;
  /**
   * The {@link Node} which must be a parent of the focused {@link Control} for the shortcut to be activated. If `null`, the shortcut can be activated when any control is focused (a global shortcut). This allows shortcuts to be accepted only when the user has a certain area of the GUI focused.
   */
  shortcut_context: Node | null;
  /**
   * The size of the node's bounding rectangle, in the node's coordinate system. {@link Container} nodes update this property automatically.
   */
  size: Vector2;
  /**
   * Tells the parent {@link Container} nodes how they should resize and place the node on the X axis. Use a combination of the {@link SizeFlags} constants to change the flags. See the constants to learn what each does.
   */
  size_flags_horizontal: int;
  /**
   * If the node and at least one of its neighbors uses the {@link SIZE_EXPAND} size flag, the parent {@link Container} will let it take more or less space depending on this property. If this node has a stretch ratio of 2 and its neighbor a ratio of 1, this node will take two thirds of the available space.
   */
  size_flags_stretch_ratio: float;
  /**
   * Tells the parent {@link Container} nodes how they should resize and place the node on the Y axis. Use a combination of the {@link SizeFlags} constants to change the flags. See the constants to learn what each does.
   */
  size_flags_vertical: int;
  /**
   * The {@link Theme} resource this node and all its {@link Control} and {@link Window} children use. If a child node has its own {@link Theme} resource set, theme items are merged with child's definitions having higher priority.
   * **Note:** {@link Window} styles will have no effect unless the window is embedded.
   */
  theme: Theme | null;
  /**
   * The name of a theme type variation used by this {@link Control} to look up its own theme items. When empty, the class name of the node is used (e.g. `Button` for the {@link Button} control), as well as the class names of all parent classes (in order of inheritance).
   * When set, this property gives the highest priority to the type of the specified name. This type can in turn extend another type, forming a dependency chain. See {@link Theme.set_type_variation}. If the theme item cannot be found using this type or its base types, lookup falls back on the class names.
   * **Note:** To look up {@link Control}'s own items use various `get_theme_*` methods without specifying `theme_type`.
   * **Note:** Theme items are looked for in the tree order, from branch to root, where each {@link Control} node is checked for its {@link theme} property. The earliest match against any type/class name is returned. The project-level Theme and the default Theme are checked last.
   */
  theme_type_variation: string;
  /**
   * Defines if tooltip text should automatically change to its translated version depending on the current locale. Uses the same auto translate mode as this control when set to {@link Node.AUTO_TRANSLATE_MODE_INHERIT}.
   * **Note:** Tooltips customized using {@link _make_custom_tooltip} do not use this auto translate mode automatically.
   */
  tooltip_auto_translate_mode: _GDNativeEnums.Node.AutoTranslateMode;
  /**
   * The default tooltip text. The tooltip appears when the user's mouse cursor stays idle over this control for a few moments, provided that the {@link mouse_filter} property is not {@link MOUSE_FILTER_IGNORE}. The time required for the tooltip to appear can be changed with the {@link ProjectSettings.gui/timers/tooltip_delay_sec} setting.
   * This string is the default return value of {@link get_tooltip}. Override {@link _get_tooltip} to generate tooltip text dynamically. Override {@link _make_custom_tooltip} to customize the tooltip interface and behavior.
   * The tooltip popup will use either a default implementation, or a custom one that you can provide by overriding {@link _make_custom_tooltip}. The default tooltip includes a {@link PopupPanel} and {@link Label} whose theme properties can be customized using {@link Theme} methods with the `"TooltipPanel"` and `"TooltipLabel"` respectively. For example:
   */
  tooltip_text: string;
  /**
   * The translation context used when translating this control's displayed text, if it has any. Also used when generating translation templates.
   */
  translation_context: string;
  set_accessibility_controls_nodes(value: Array<NodePath>): void;
  get_accessibility_controls_nodes(): Array<NodePath>;
  set_accessibility_described_by_nodes(value: Array<NodePath>): void;
  get_accessibility_described_by_nodes(): Array<NodePath>;
  set_accessibility_description(value: string | NodePath): void;
  get_accessibility_description(): string;
  set_accessibility_flow_to_nodes(value: Array<NodePath>): void;
  get_accessibility_flow_to_nodes(): Array<NodePath>;
  set_accessibility_labeled_by_nodes(value: Array<NodePath>): void;
  get_accessibility_labeled_by_nodes(): Array<NodePath>;
  set_accessibility_live(value: _GDNativeEnums.AccessibilityServer.AccessibilityLiveMode): void;
  get_accessibility_live(): _GDNativeEnums.AccessibilityServer.AccessibilityLiveMode;
  set_accessibility_name(value: string | NodePath): void;
  get_accessibility_name(): string;
  _set_anchor(value: float): void;
  _set_anchor(value: float): void;
  _set_anchor(value: float): void;
  _set_anchor(value: float): void;
  set_auto_translate(value: boolean): void;
  is_auto_translating(): boolean;
  set_clip_contents(value: boolean): void;
  is_clipping_contents(): boolean;
  set_custom_maximum_size(value: Vector2 | Vector2i): void;
  get_custom_maximum_size(): Vector2;
  set_custom_minimum_size(value: Vector2 | Vector2i): void;
  get_custom_minimum_size(): Vector2;
  set_focus_behavior_recursive(value: _GDNativeEnums.Control.FocusBehaviorRecursive): void;
  get_focus_behavior_recursive(): _GDNativeEnums.Control.FocusBehaviorRecursive;
  set_focus_mode(value: _GDNativeEnums.Control.FocusMode): void;
  get_focus_mode(): _GDNativeEnums.Control.FocusMode;
  set_focus_next(value: NodePath | string): void;
  get_focus_next(): NodePath;
  set_focus_previous(value: NodePath | string): void;
  get_focus_previous(): NodePath;
  _set_global_position(value: Vector2 | Vector2i): void;
  get_global_position(): Vector2;
  set_h_grow_direction(value: _GDNativeEnums.Control.GrowDirection): void;
  get_h_grow_direction(): _GDNativeEnums.Control.GrowDirection;
  set_v_grow_direction(value: _GDNativeEnums.Control.GrowDirection): void;
  get_v_grow_direction(): _GDNativeEnums.Control.GrowDirection;
  set_layout_direction(value: _GDNativeEnums.Control.LayoutDirection): void;
  get_layout_direction(): _GDNativeEnums.Control.LayoutDirection;
  set_localize_numeral_system(value: boolean): void;
  is_localizing_numeral_system(): boolean;
  set_mouse_behavior_recursive(value: _GDNativeEnums.Control.MouseBehaviorRecursive): void;
  get_mouse_behavior_recursive(): _GDNativeEnums.Control.MouseBehaviorRecursive;
  set_default_cursor_shape(value: _GDNativeEnums.Control.CursorShape): void;
  get_default_cursor_shape(): _GDNativeEnums.Control.CursorShape;
  set_mouse_filter(value: _GDNativeEnums.Control.MouseFilter): void;
  get_mouse_filter(): _GDNativeEnums.Control.MouseFilter;
  set_force_pass_scroll_events(value: boolean): void;
  is_force_pass_scroll_events(): boolean;
  set_offset_transform_enabled(value: boolean): void;
  is_offset_transform_enabled(): boolean;
  set_offset_transform_pivot(value: Vector2 | Vector2i): void;
  get_offset_transform_pivot(): Vector2;
  set_offset_transform_pivot_ratio(value: Vector2 | Vector2i): void;
  get_offset_transform_pivot_ratio(): Vector2;
  set_offset_transform_position(value: Vector2 | Vector2i): void;
  get_offset_transform_position(): Vector2;
  set_offset_transform_position_ratio(value: Vector2 | Vector2i): void;
  get_offset_transform_position_ratio(): Vector2;
  set_offset_transform_rotation(value: float): void;
  get_offset_transform_rotation(): float;
  set_offset_transform_scale(value: Vector2 | Vector2i): void;
  get_offset_transform_scale(): Vector2;
  set_offset_transform_visual_only(value: boolean): void;
  is_offset_transform_visual_only(): boolean;
  set_pivot_offset(value: Vector2 | Vector2i): void;
  get_pivot_offset(): Vector2;
  set_pivot_offset_ratio(value: Vector2 | Vector2i): void;
  get_pivot_offset_ratio(): Vector2;
  _set_position(value: Vector2 | Vector2i): void;
  get_position(): Vector2;
  set_propagate_maximum_size(value: boolean): void;
  is_propagating_maximum_size(): boolean;
  set_rotation(value: float): void;
  get_rotation(): float;
  set_rotation_degrees(value: float): void;
  get_rotation_degrees(): float;
  set_scale(value: Vector2 | Vector2i): void;
  get_scale(): Vector2;
  set_shortcut_context(value: Node | null): void;
  get_shortcut_context(): Node | null;
  _set_size(value: Vector2 | Vector2i): void;
  get_size(): Vector2;
  set_h_size_flags(value: int): void;
  get_h_size_flags(): int;
  set_stretch_ratio(value: float): void;
  get_stretch_ratio(): float;
  set_v_size_flags(value: int): void;
  get_v_size_flags(): int;
  set_theme(value: Theme | null): void;
  get_theme(): Theme | null;
  set_theme_type_variation(value: string): void;
  get_theme_type_variation(): string;
  set_tooltip_auto_translate_mode(value: _GDNativeEnums.Node.AutoTranslateMode): void;
  get_tooltip_auto_translate_mode(): _GDNativeEnums.Node.AutoTranslateMode;
  set_tooltip_text(value: string | NodePath): void;
  get_tooltip_text(): string;
  set_translation_context(value: string): void;
  get_translation_context(): string;

  /** Return the description of the keyboard shortcuts and other contextual help for this control. */
  _accessibility_get_contextual_info(): string;
  /**
   * Godot calls this method to test if `data` from a control's {@link _get_drag_data} can be dropped at `at_position`. `at_position` is local to this control.
   * This method should only be used to test the data. Process the data in {@link _drop_data}.
   * **Note:** If the drag was initiated by a keyboard shortcut or {@link accessibility_drag}, `at_position` is set to {@link Vector2.INF}, and the currently selected item/text position should be used as the drop position.
   */
  _can_drop_data(at_position: Vector2 | Vector2i, data: unknown): boolean;
  /**
   * Godot calls this method to pass you the `data` from a control's {@link _get_drag_data} result. Godot first calls {@link _can_drop_data} to test if `data` is allowed to drop at `at_position` where `at_position` is local to this control.
   * **Note:** If the drag was initiated by a keyboard shortcut or {@link accessibility_drag}, `at_position` is set to {@link Vector2.INF}, and the currently selected item/text position should be used as the drop position.
   */
  _drop_data(at_position: Vector2 | Vector2i, data: unknown): void;
  /**
   * Override this method to return a human-readable description of the position of the child `node` in the custom container, added to the {@link accessibility_name}.
   */
  _get_accessibility_container_name(node: Node): string;
  /**
   * Virtual method to be implemented by the user. Returns the cursor shape for the position `at_position` in the control's local coordinates, which will typically be used while hovering over this control. See {@link get_cursor_shape}.
   * If not overridden, defaults to {@link mouse_default_cursor_shape}.
   */
  _get_cursor_shape(at_position: Vector2 | Vector2i): int;
  /**
   * Godot calls this method to get data that can be dragged and dropped onto controls that expect drop data. Returns `null` if there is no data to drag. Controls that want to receive drop data should implement {@link _can_drop_data} and {@link _drop_data}. `at_position` is local to this control. Drag may be forced with {@link force_drag}.
   * A preview that will follow the mouse that should represent the data can be set with {@link set_drag_preview}. A good time to set the preview is in this method.
   * **Note:** If the drag was initiated by a keyboard shortcut or {@link accessibility_drag}, `at_position` is set to {@link Vector2.INF}, and the currently selected item/text position should be used as the drag position.
   */
  _get_drag_data(at_position: Vector2 | Vector2i): unknown;
  /**
   * Virtual method to be implemented by the user. Returns the maximum size for this control. Alternative to {@link custom_maximum_size} for controlling maximum size via code. The actual maximum size will be the max value of these two (in each axis separately).
   * If not overridden, defaults to {@link Vector2.ZERO}.
   * **Note:** This method will not be called when the script is attached to a {@link Control} node that already overrides its maximum size (e.g. {@link ScrollContainer}).
   * **Note:** It is recommended to use {@link get_bound_minimum_size} instead of {@link get_combined_minimum_size} when implementing this method, as the former respects maximum size limits when calculating the minimum size, while the latter does not.
   */
  _get_maximum_size(): Vector2;
  /**
   * Virtual method to be implemented by the user. Returns the minimum size for this control. Alternative to {@link custom_minimum_size} for controlling minimum size via code. The actual minimum size will be the max value of these two (in each axis separately).
   * If not overridden, defaults to {@link Vector2.ZERO}.
   * **Note:** This method will not be called when the script is attached to a {@link Control} node that already overrides its minimum size (e.g. {@link Label}, {@link Button}, {@link PanelContainer} etc.). It can only be used with most basic GUI nodes, like {@link Control}, {@link Container}, {@link Panel} etc.
   */
  _get_minimum_size(): Vector2;
  /**
   * Virtual method to be implemented by the user. Returns the tooltip text for the position `at_position` in the control's local coordinates, which will typically appear when the cursor is resting over this control. See {@link get_tooltip}.
   * **Note:** If this method returns an empty {@link String} and {@link _make_custom_tooltip} is not overridden, no tooltip is displayed.
   */
  _get_tooltip(at_position: Vector2 | Vector2i): string;
  /**
   * Return the auto-translation mode at the given `at_position`. If not implemented, the {@link tooltip_auto_translate_mode} property will be used instead.
   */
  _get_tooltip_auto_translate_mode_at(at_position: Vector2 | Vector2i): _GDNativeEnums.Node.AutoTranslateMode;
  /**
   * Virtual method to be implemented by the user. Override this method to handle and accept inputs on UI elements. See also {@link accept_event}.
   * **Example:** Click on the control to print a message:
   * If the `event` inherits {@link InputEventMouse}, this method will **not** be called when:
   * - the control's {@link mouse_filter} is set to {@link MOUSE_FILTER_IGNORE};
   * - the control is obstructed by another control on top, that doesn't have {@link mouse_filter} set to {@link MOUSE_FILTER_IGNORE};
   * - a child of the control received the event and has {@link mouse_filter} set to {@link MOUSE_FILTER_STOP} or has accepted the event;
   * - the control's parent has {@link clip_contents} enabled and the `event`'s position is outside the parent's rectangle;
   * - the `event`'s position is outside the control (see {@link _has_point}).
   * **Note:** The `event`'s position is relative to this control's origin.
   */
  _gui_input(event: InputEvent): void;
  /**
   * Virtual method to be implemented by the user. Returns whether the given `point` is inside this control.
   * If not overridden, default behavior is checking if the point is within the control's Rect.
   * **Note:** If you want to check if a point is inside the control, you can use `Rect2(Vector2.ZERO, size).has_point(point)`.
   */
  _has_point(point: Vector2 | Vector2i): boolean;
  /**
   * Virtual method to be implemented by the user. Returns a {@link Control} node that should be used as a tooltip instead of the default one. `for_text` is the return value of {@link get_tooltip}.
   * The returned node must be of type {@link Control} or Control-derived. It can have child nodes of any type. It is freed when the tooltip disappears, so make sure you always provide a new instance (if you want to use a pre-existing node from your scene tree, you can duplicate it and pass the duplicated instance). When `null` or a non-Control node is returned, the default tooltip will be used instead.
   * The returned node will be added as child to a {@link PopupPanel}, so you should only provide the contents of that panel. That {@link PopupPanel} can be themed using {@link Theme.set_stylebox} for the type `"TooltipPanel"` (see {@link tooltip_text} for an example).
   * **Note:** The tooltip is shrunk to minimal size. If you want to ensure it's fully visible, you might want to set its {@link custom_minimum_size} to some non-zero value.
   * **Note:** The node (and any relevant children) should have their {@link CanvasItem.visible} set to `true` when returned, otherwise, the viewport that instantiates it will not be able to calculate its minimum size reliably.
   * **Note:** If overridden, this method is called even if {@link get_tooltip} returns an empty string. When this happens with the default tooltip, it is not displayed. To copy this behavior, return `null` in this method when `for_text` is empty.
   * **Example:** Use a constructed node as a tooltip:
   * **Example:** Use a scene instance as a tooltip:
   */
  _make_custom_tooltip(for_text: string | NodePath): GodotObject | null;
  /**
   * User defined BiDi algorithm override function.
   * Returns an {@link Array} of {@link Vector3i} text ranges and text base directions, in the left-to-right order. Ranges should cover full source `text` without overlaps. BiDi algorithm will be used on each range separately.
   */
  _structured_text_parser(args: Array<unknown> | PackedByteArray | PackedColorArray | PackedFloat32Array | PackedFloat64Array | PackedInt32Array | PackedInt64Array | PackedStringArray | PackedVector2Array | PackedVector3Array | PackedVector4Array, text: string | NodePath): Array<Vector3i>;
  /**
   * Marks an input event as handled. Once you accept an input event, it stops propagating, even to nodes listening to {@link Node._unhandled_input} or {@link Node._unhandled_key_input}.
   * **Note:** This does not affect the methods in {@link Input}, only the way events are propagated.
   */
  accept_event(): void;
  /** Starts drag-and-drop operation without using a mouse. */
  accessibility_drag(): void;
  /** Ends drag-and-drop operation without using a mouse. */
  accessibility_drop(): void;
  /**
   * Creates a local override for a theme {@link Color} with the specified `name`. Local overrides always take precedence when fetching theme items for the control. An override can be removed with {@link remove_theme_color_override}.
   * See also {@link get_theme_color}.
   * **Example:** Override a {@link Label}'s color and reset it later:
   */
  add_theme_color_override(name: string, color: Color): void;
  /**
   * Creates a local override for a theme constant with the specified `name`. Local overrides always take precedence when fetching theme items for the control. An override can be removed with {@link remove_theme_constant_override}.
   * See also {@link get_theme_constant}.
   */
  add_theme_constant_override(name: string, constant: int): void;
  /**
   * Creates a local override for a theme {@link Font} with the specified `name`. Local overrides always take precedence when fetching theme items for the control. An override can be removed with {@link remove_theme_font_override}.
   * See also {@link get_theme_font}.
   */
  add_theme_font_override(name: string, font: Font): void;
  /**
   * Creates a local override for a theme font size with the specified `name`. Local overrides always take precedence when fetching theme items for the control. An override can be removed with {@link remove_theme_font_size_override}.
   * See also {@link get_theme_font_size}.
   */
  add_theme_font_size_override(name: string, font_size: int): void;
  /**
   * Creates a local override for a theme icon with the specified `name`. Local overrides always take precedence when fetching theme items for the control. An override can be removed with {@link remove_theme_icon_override}.
   * See also {@link get_theme_icon}.
   */
  add_theme_icon_override(name: string, texture: Texture2D): void;
  /**
   * Creates a local override for a theme sound with the specified `name`. Local overrides always take precedence when fetching theme items for the control. An override can be removed with {@link remove_theme_sound_override}.
   * See also {@link get_theme_sound}.
   */
  add_theme_sound_override(name: string, audio: AudioStream): void;
  /**
   * Creates a local override for a theme {@link StyleBox} with the specified `name`. Local overrides always take precedence when fetching theme items for the control. An override can be removed with {@link remove_theme_stylebox_override}.
   * See also {@link get_theme_stylebox}.
   * **Example:** Modify a property in a {@link StyleBox} by duplicating it:
   */
  add_theme_stylebox_override(name: string, stylebox: StyleBox): void;
  /**
   * Prevents `*_theme_*_override` methods from emitting {@link NOTIFICATION_THEME_CHANGED} until {@link end_bulk_theme_override} is called.
   */
  begin_bulk_theme_override(): void;
  /** Ends a bulk theme override update. See {@link begin_bulk_theme_override}. */
  end_bulk_theme_override(): void;
  /** Finds the next (below in the tree) {@link Control} that can receive the focus. */
  find_next_valid_focus(): Control | null;
  /** Finds the previous (above in the tree) {@link Control} that can receive the focus. */
  find_prev_valid_focus(): Control | null;
  /**
   * Finds the next {@link Control} that can receive the focus on the specified {@link Side}.
   * **Note:** This is different from {@link get_focus_neighbor}, which returns the path of a specified focus neighbor.
   */
  find_valid_focus_neighbor(side: Side): Control | null;
  /**
   * Forces drag and bypasses {@link _get_drag_data} and {@link set_drag_preview} by passing `data` and `preview`. Drag will start even if the mouse is neither over nor pressed on this control.
   * The methods {@link _can_drop_data} and {@link _drop_data} must be implemented on controls that want to receive drop data.
   */
  force_drag(data: unknown, preview: Control): void;
  /**
   * Returns the anchor for the specified {@link Side}. A getter method for {@link anchor_bottom}, {@link anchor_left}, {@link anchor_right} and {@link anchor_top}.
   */
  get_anchor(side: Side): float;
  /** Returns {@link offset_left} and {@link offset_top}. See also {@link position}. */
  get_begin(): Vector2;
  /**
   * Returns the bound value of {@link get_combined_minimum_size} by {@link get_combined_maximum_size}.
   * This value is the true minimum size of the container, as the maximum size has priority over the minimum size.
   * For example, if the combined minimum size is (100, 100) and the combined maximum size is (50, 150), the bound minimum size will be (50, 100).
   */
  get_bound_minimum_size(): Vector2;
  /**
   * Returns the combined maximum size from {@link custom_maximum_size} and {@link get_maximum_size}, as well as the {@link custom_maximum_size} of this node's parent if it is a Control node with {@link propagate_maximum_size} set to `true`.
   */
  get_combined_maximum_size(): Vector2;
  /** Returns the combined minimum size from {@link custom_minimum_size} and {@link get_minimum_size}. */
  get_combined_minimum_size(): Vector2;
  /**
   * Returns the combined value of {@link pivot_offset} and {@link pivot_offset_ratio}, in pixels. The ratio is multiplied by the control's size.
   */
  get_combined_pivot_offset(): Vector2;
  /**
   * Returns the mouse cursor shape for this control when hovered over `at_position` in local coordinates. For most controls, this is the same as {@link mouse_default_cursor_shape}, but some built-in controls implement more complex logic.
   * You can override {@link _get_cursor_shape} to implement custom behavior for this method.
   */
  get_cursor_shape(at_position?: Vector2 | Vector2i): _GDNativeEnums.Control.CursorShape;
  /** Returns {@link offset_right} and {@link offset_bottom}. */
  get_end(): Vector2;
  /**
   * Returns the {@link focus_mode}, but takes the {@link focus_behavior_recursive} into account. If {@link focus_behavior_recursive} is set to {@link FOCUS_BEHAVIOR_DISABLED}, or it is set to {@link FOCUS_BEHAVIOR_INHERITED} and its ancestor is set to {@link FOCUS_BEHAVIOR_DISABLED}, then this returns {@link FOCUS_NONE}.
   */
  get_focus_mode_with_override(): _GDNativeEnums.Control.FocusMode;
  /**
   * Returns the focus neighbor for the specified {@link Side}. A getter method for {@link focus_neighbor_bottom}, {@link focus_neighbor_left}, {@link focus_neighbor_right} and {@link focus_neighbor_top}.
   * **Note:** To find the next {@link Control} on the specific {@link Side}, even if a neighbor is not assigned, use {@link find_valid_focus_neighbor}.
   */
  get_focus_neighbor(side: Side): NodePath;
  /**
   * Returns the position and size of the control relative to the containing canvas. See {@link global_position} and {@link size}.
   * **Note:** If the node itself or any parent {@link CanvasItem} between the node and the canvas have a non default rotation or skew, the resulting size is likely not meaningful.
   * **Note:** Setting {@link Viewport.gui_snap_controls_to_pixels} to `true` can lead to rounding inaccuracies between the displayed control and the returned {@link Rect2}.
   */
  get_global_rect(): Rect2;
  /** Returns the maximum size for this control. See {@link custom_maximum_size}. */
  get_maximum_size(): Vector2;
  /** Returns the minimum size for this control. See {@link custom_minimum_size}. */
  get_minimum_size(): Vector2;
  /**
   * Returns the {@link mouse_filter}, but takes the {@link mouse_behavior_recursive} into account. If {@link mouse_behavior_recursive} is set to {@link MOUSE_BEHAVIOR_DISABLED}, or it is set to {@link MOUSE_BEHAVIOR_INHERITED} and its ancestor is set to {@link MOUSE_BEHAVIOR_DISABLED}, then this returns {@link MOUSE_FILTER_IGNORE}.
   */
  get_mouse_filter_with_override(): _GDNativeEnums.Control.MouseFilter;
  /**
   * Returns the offset for the specified {@link Side}. A getter method for {@link offset_bottom}, {@link offset_left}, {@link offset_right} and {@link offset_top}.
   */
  get_offset(offset: Side): float;
  /** Returns the width/height occupied in the parent control. */
  get_parent_area_size(): Vector2;
  /** Returns the parent control node. */
  get_parent_control(): Control | null;
  /**
   * Returns the position and size of the control in the coordinate system of the containing node. See {@link position}, {@link scale} and {@link size}.
   * **Note:** If {@link rotation} is not the default rotation, the resulting size is not meaningful.
   * **Note:** Setting {@link Viewport.gui_snap_controls_to_pixels} to `true` can lead to rounding inaccuracies between the displayed control and the returned {@link Rect2}.
   */
  get_rect(): Rect2;
  /**
   * Returns the position of this {@link Control} in global screen coordinates (i.e. taking window position into account). Mostly useful for editor plugins.
   * Equivalent to `get_screen_transform().origin` (see {@link CanvasItem.get_screen_transform}).
   * **Example:** Show a popup at the mouse position:
   */
  get_screen_position(): Vector2;
  /**
   * Returns a {@link Color} from the first matching {@link Theme} in the tree if that {@link Theme} has a color item with the specified `name` and `theme_type`. If `theme_type` is omitted the class name of the current control is used as the type, or {@link theme_type_variation} if it is defined. If the type is a class name its parent classes are also checked, in order of inheritance. If the type is a variation its base types are checked, in order of dependency, then the control's class name and its parent classes are checked.
   * For the current control its local overrides are considered first (see {@link add_theme_color_override}), then its assigned {@link theme}. After the current control, each parent control and its assigned {@link theme} are considered; controls without a {@link theme} assigned are skipped. If no matching {@link Theme} is found in the tree, the custom project {@link Theme} (see {@link ProjectSettings.gui/theme/custom}) and the default {@link Theme} are used (see {@link ThemeDB}).
   */
  get_theme_color(name: string, theme_type?: string): Color;
  /**
   * Returns a constant from the first matching {@link Theme} in the tree if that {@link Theme} has a constant item with the specified `name` and `theme_type`.
   * See {@link get_theme_color} for details.
   */
  get_theme_constant(name: string, theme_type?: string): int;
  /**
   * Returns the default base scale value from the first matching {@link Theme} in the tree if that {@link Theme} has a valid {@link Theme.default_base_scale} value.
   * See {@link get_theme_color} for details.
   */
  get_theme_default_base_scale(): float;
  /**
   * Returns the default font from the first matching {@link Theme} in the tree if that {@link Theme} has a valid {@link Theme.default_font} value.
   * See {@link get_theme_color} for details.
   */
  get_theme_default_font(): Font | null;
  /**
   * Returns the default font size value from the first matching {@link Theme} in the tree if that {@link Theme} has a valid {@link Theme.default_font_size} value.
   * See {@link get_theme_color} for details.
   */
  get_theme_default_font_size(): int;
  /**
   * Returns a {@link Font} from the first matching {@link Theme} in the tree if that {@link Theme} has a font item with the specified `name` and `theme_type`.
   * See {@link get_theme_color} for details.
   */
  get_theme_font(name: string, theme_type?: string): Font | null;
  /**
   * Returns a font size from the first matching {@link Theme} in the tree if that {@link Theme} has a font size item with the specified `name` and `theme_type`.
   * See {@link get_theme_color} for details.
   */
  get_theme_font_size(name: string, theme_type?: string): int;
  /**
   * Returns an icon from the first matching {@link Theme} in the tree if that {@link Theme} has an icon item with the specified `name` and `theme_type`.
   * See {@link get_theme_color} for details.
   */
  get_theme_icon(name: string, theme_type?: string): Texture2D | null;
  /**
   * Returns a sound from the first matching {@link Theme} in the tree if that {@link Theme} has a sound item with the specified `name` and `theme_type`.
   * See {@link get_theme_color} for details.
   */
  get_theme_sound(name: string, theme_type?: string): AudioStream | null;
  /**
   * Returns a {@link StyleBox} from the first matching {@link Theme} in the tree if that {@link Theme} has a stylebox item with the specified `name` and `theme_type`.
   * See {@link get_theme_color} for details.
   */
  get_theme_stylebox(name: string, theme_type?: string): StyleBox | null;
  /**
   * Returns the tooltip text for the position `at_position` in the control's local coordinates, which will typically appear when the cursor is resting over this control. By default, it returns {@link tooltip_text}.
   * You can override {@link _get_tooltip} to implement custom behavior for this method.
   * **Note:** If this method returns an empty {@link String} and {@link _make_custom_tooltip} is not overridden, no tooltip is displayed.
   */
  get_tooltip(at_position?: Vector2 | Vector2i): string;
  /**
   * Creates an {@link InputEventMouseButton} that attempts to click the control. If the event is received, the control gains focus.
   */
  grab_click_focus(): void;
  /**
   * Steal the focus from another control and become the focused control (see {@link focus_mode}).
   * If `hide_focus` is `true`, the control will not visually show its focused state. Has no effect for {@link LineEdit} and {@link TextEdit} when {@link ProjectSettings.gui/common/show_focus_state_on_pointer_event} is set to `Text Input Controls`, or for any control when it is set to `Always`.
   * **Note:** Using this method together with {@link Callable.call_deferred} makes it more reliable, especially when called inside {@link Node._ready}.
   */
  grab_focus(hide_focus?: boolean): void;
  /**
   * Returns `true` if this is the current focused control. See {@link focus_mode}.
   * If `ignore_hidden_focus` is `true`, controls that have their focus hidden will always return `false`. Hidden focus happens automatically when controls gain focus via mouse input, or manually using {@link grab_focus} with `hide_focus` set to `true`.
   */
  has_focus(ignore_hidden_focus?: boolean): boolean;
  /**
   * Returns `true` if there is a matching {@link Theme} in the tree that has a color item with the specified `name` and `theme_type`.
   * See {@link get_theme_color} for details.
   */
  has_theme_color(name: string, theme_type?: string): boolean;
  /**
   * Returns `true` if there is a local override for a theme {@link Color} with the specified `name` in this {@link Control} node.
   * See {@link add_theme_color_override}.
   */
  has_theme_color_override(name: string): boolean;
  /**
   * Returns `true` if there is a matching {@link Theme} in the tree that has a constant item with the specified `name` and `theme_type`.
   * See {@link get_theme_color} for details.
   */
  has_theme_constant(name: string, theme_type?: string): boolean;
  /**
   * Returns `true` if there is a local override for a theme constant with the specified `name` in this {@link Control} node.
   * See {@link add_theme_constant_override}.
   */
  has_theme_constant_override(name: string): boolean;
  /**
   * Returns `true` if there is a matching {@link Theme} in the tree that has a font item with the specified `name` and `theme_type`.
   * See {@link get_theme_color} for details.
   */
  has_theme_font(name: string, theme_type?: string): boolean;
  /**
   * Returns `true` if there is a local override for a theme {@link Font} with the specified `name` in this {@link Control} node.
   * See {@link add_theme_font_override}.
   */
  has_theme_font_override(name: string): boolean;
  /**
   * Returns `true` if there is a matching {@link Theme} in the tree that has a font size item with the specified `name` and `theme_type`.
   * See {@link get_theme_color} for details.
   */
  has_theme_font_size(name: string, theme_type?: string): boolean;
  /**
   * Returns `true` if there is a local override for a theme font size with the specified `name` in this {@link Control} node.
   * See {@link add_theme_font_size_override}.
   */
  has_theme_font_size_override(name: string): boolean;
  /**
   * Returns `true` if there is a matching {@link Theme} in the tree that has an icon item with the specified `name` and `theme_type`.
   * See {@link get_theme_color} for details.
   */
  has_theme_icon(name: string, theme_type?: string): boolean;
  /**
   * Returns `true` if there is a local override for a theme icon with the specified `name` in this {@link Control} node.
   * See {@link add_theme_icon_override}.
   */
  has_theme_icon_override(name: string): boolean;
  /**
   * Returns `true` if there is a matching {@link Theme} in the tree that has a sound item with the specified `name` and `theme_type`.
   * See {@link get_theme_color} for details.
   */
  has_theme_sound(name: string, theme_type?: string): boolean;
  /**
   * Returns `true` if there is a local override for a theme sound with the specified `name` in this {@link Control} node.
   * See {@link add_theme_sound_override}.
   */
  has_theme_sound_override(name: string): boolean;
  /**
   * Returns `true` if there is a matching {@link Theme} in the tree that has a stylebox item with the specified `name` and `theme_type`.
   * See {@link get_theme_color} for details.
   */
  has_theme_stylebox(name: string, theme_type?: string): boolean;
  /**
   * Returns `true` if there is a local override for a theme {@link StyleBox} with the specified `name` in this {@link Control} node.
   * See {@link add_theme_stylebox_override}.
   */
  has_theme_stylebox_override(name: string): boolean;
  /**
   * Returns `true` if a drag operation is successful. Alternative to {@link Viewport.gui_is_drag_successful}.
   * Best used with {@link Node.NOTIFICATION_DRAG_END}.
   */
  is_drag_successful(): boolean;
  /** Returns `true` if the layout is right-to-left. See also {@link layout_direction}. */
  is_layout_rtl(): boolean;
  /**
   * Plays the sound from the `stream` resource non-positionally in the bus specified by the {@link ProjectSettings.audio/buses/gui_theme_bus} project setting. Typically, the `stream` resource is obtained using {@link get_theme_sound}.
   * **Note:** This method should only be used to play UI-related sounds. It should not be used to play general game sounds, as it offers very limited control. Use the {@link AudioStreamPlayer}, {@link AudioStreamPlayer2D}, and {@link AudioStreamPlayer3D} nodes for general game audio instead.
   */
  play_theme_sound(stream: AudioStream): void;
  /** Give up the focus. No other control will be able to receive input. */
  release_focus(): void;
  /**
   * Removes a local override for a theme {@link Color} with the specified `name` previously added by {@link add_theme_color_override} or via the Inspector dock.
   */
  remove_theme_color_override(name: string): void;
  /**
   * Removes a local override for a theme constant with the specified `name` previously added by {@link add_theme_constant_override} or via the Inspector dock.
   */
  remove_theme_constant_override(name: string): void;
  /**
   * Removes a local override for a theme {@link Font} with the specified `name` previously added by {@link add_theme_font_override} or via the Inspector dock.
   */
  remove_theme_font_override(name: string): void;
  /**
   * Removes a local override for a theme font size with the specified `name` previously added by {@link add_theme_font_size_override} or via the Inspector dock.
   */
  remove_theme_font_size_override(name: string): void;
  /**
   * Removes a local override for a theme icon with the specified `name` previously added by {@link add_theme_icon_override} or via the Inspector dock.
   */
  remove_theme_icon_override(name: string): void;
  /**
   * Removes a local override for a theme sound with the specified `name` previously added by {@link add_theme_sound_override} or via the Inspector dock.
   */
  remove_theme_sound_override(name: string): void;
  /**
   * Removes a local override for a theme {@link StyleBox} with the specified `name` previously added by {@link add_theme_stylebox_override} or via the Inspector dock.
   */
  remove_theme_stylebox_override(name: string): void;
  /**
   * Resets the size to {@link get_combined_minimum_size}. This is equivalent to calling `set_size(Vector2())` (or any size below the minimum).
   */
  reset_size(): void;
  /**
   * Sets the anchor for the specified {@link Side} to `anchor`. A setter method for {@link anchor_bottom}, {@link anchor_left}, {@link anchor_right} and {@link anchor_top}.
   * If `keep_offset` is `true`, offsets aren't updated after this operation.
   * If `push_opposite_anchor` is `true` and the opposite anchor overlaps this anchor, the opposite one will have its value overridden. For example, when setting left anchor to 1 and the right anchor has value of 0.5, the right anchor will also get value of 1. If `push_opposite_anchor` was `false`, the left anchor would get value 0.5.
   */
  set_anchor(side: Side, anchor: float, keep_offset?: boolean, push_opposite_anchor?: boolean): void;
  /**
   * Works the same as {@link set_anchor}, but instead of `keep_offset` argument and automatic update of offset, it allows to set the offset yourself (see {@link set_offset}).
   */
  set_anchor_and_offset(side: Side, anchor: float, offset: float, push_opposite_anchor?: boolean): void;
  /**
   * Sets both anchor preset and offset preset. See {@link set_anchors_preset} and {@link set_offsets_preset}.
   */
  set_anchors_and_offsets_preset(preset: _GDNativeEnums.Control.LayoutPreset, resize_mode?: _GDNativeEnums.Control.LayoutPresetMode, margin?: int): void;
  /**
   * Sets the anchors to a `preset` from {@link Control.LayoutPreset} enum. This is the code equivalent to using the Layout menu in the 2D editor.
   * If `keep_offsets` is `true`, control's position will also be updated.
   */
  set_anchors_preset(preset: _GDNativeEnums.Control.LayoutPreset, keep_offsets?: boolean): void;
  /**
   * Sets {@link offset_left} and {@link offset_top} at the same time. Equivalent of changing {@link position}.
   */
  set_begin(position: Vector2 | Vector2i): void;
  /**
   * Sets the given callables to be used instead of the control's own drag-and-drop virtual methods. If a callable is empty, its respective virtual method is used as normal.
   * The arguments for each callable should be exactly the same as their respective virtual methods, which would be:
   * - `drag_func` corresponds to {@link _get_drag_data} and requires a {@link Vector2};
   * - `can_drop_func` corresponds to {@link _can_drop_data} and requires both a {@link Vector2} and a {@link Variant};
   * - `drop_func` corresponds to {@link _drop_data} and requires both a {@link Vector2} and a {@link Variant}.
   */
  set_drag_forwarding(drag_func: Callable, can_drop_func: Callable, drop_func: Callable): void;
  /**
   * Shows the given control at the mouse pointer. A good time to call this method is in {@link _get_drag_data}. The control must not be in the scene tree. You should not free the control, and you should not keep a reference to the control beyond the duration of the drag. It will be deleted automatically after the drag has ended.
   */
  set_drag_preview(control: Control): void;
  /** Sets {@link offset_right} and {@link offset_bottom} at the same time. */
  set_end(position: Vector2 | Vector2i): void;
  /**
   * Sets the focus neighbor for the specified {@link Side} to the {@link Control} at `neighbor` node path. A setter method for {@link focus_neighbor_bottom}, {@link focus_neighbor_left}, {@link focus_neighbor_right} and {@link focus_neighbor_top}.
   */
  set_focus_neighbor(side: Side, neighbor: NodePath | string): void;
  /**
   * Sets the {@link global_position} to given `position`.
   * If `keep_offsets` is `true`, control's anchors will be updated instead of offsets.
   */
  set_global_position(position: Vector2 | Vector2i, keep_offsets?: boolean): void;
  /**
   * Sets the offset for the specified {@link Side} to `offset`. A setter method for {@link offset_bottom}, {@link offset_left}, {@link offset_right} and {@link offset_top}.
   */
  set_offset(side: Side, offset: float): void;
  /**
   * Sets the offsets to a `preset` from {@link Control.LayoutPreset} enum. This is the code equivalent to using the Layout menu in the 2D editor.
   * Use parameter `resize_mode` with constants from {@link Control.LayoutPresetMode} to better determine the resulting size of the {@link Control}. Constant size will be ignored if used with presets that change size, e.g. {@link PRESET_LEFT_WIDE}.
   * Use parameter `margin` to determine the gap between the {@link Control} and the edges.
   */
  set_offsets_preset(preset: _GDNativeEnums.Control.LayoutPreset, resize_mode?: _GDNativeEnums.Control.LayoutPresetMode, margin?: int): void;
  /**
   * Sets the {@link position} to given `position`.
   * If `keep_offsets` is `true`, control's anchors will be updated instead of offsets.
   */
  set_position(position: Vector2 | Vector2i, keep_offsets?: boolean): void;
  /**
   * Sets the size (see {@link size}).
   * If `keep_offsets` is `true`, control's anchors will be updated instead of offsets.
   */
  set_size(size: Vector2 | Vector2i, keep_offsets?: boolean): void;
  /**
   * Invalidates the maximum size cache in this node and in child nodes with {@link CanvasItem.top_level} set to `false`. Intended to be used with {@link get_maximum_size} when the return value is changed. Setting {@link custom_maximum_size} directly calls this method automatically.
   * **Note:** Calling this method also calls {@link update_minimum_size} since the combined minimum size may be affected by the maximum size change.
   */
  update_maximum_size(): void;
  /**
   * Invalidates the minimum size cache in this node and in parent nodes up to top level. Intended to be used with {@link get_minimum_size} when the return value is changed. Setting {@link custom_minimum_size} directly calls this method automatically.
   */
  update_minimum_size(): void;
  /**
   * Moves the mouse cursor to `position`, relative to {@link position} of this {@link Control}.
   * **Note:** {@link warp_mouse} is only supported on Windows, macOS and Linux. It has no effect on Android, iOS and Web.
   */
  warp_mouse(position: Vector2 | Vector2i): void;

  /** Emitted when the node gains focus. */
  focus_entered: Signal<[]>;
  /** Emitted when the node loses focus. */
  focus_exited: Signal<[]>;
  /** Emitted when the node receives an {@link InputEvent}. */
  gui_input: Signal<[InputEvent]>;
  /** Emitted when the node's maximum size changes. */
  maximum_size_changed: Signal<[]>;
  /** Emitted when the node's minimum size changes. */
  minimum_size_changed: Signal<[]>;
  /**
   * Emitted when the mouse cursor enters the control's (or any child control's) visible area, that is not occluded behind other Controls or Windows, provided its {@link mouse_filter} lets the event reach it and regardless if it's currently focused or not.
   * **Note:** {@link CanvasItem.z_index} doesn't affect, which Control receives the signal.
   */
  mouse_entered: Signal<[]>;
  /**
   * Emitted when the mouse cursor leaves the control's (and all child control's) visible area, that is not occluded behind other Controls or Windows, provided its {@link mouse_filter} lets the event reach it and regardless if it's currently focused or not.
   * **Note:** {@link CanvasItem.z_index} doesn't affect, which Control receives the signal.
   * **Note:** If you want to check whether the mouse truly left the area, ignoring any top nodes, you can use code like this:
   */
  mouse_exited: Signal<[]>;
  /** Emitted when the control changes size. */
  resized: Signal<[]>;
  /**
   * Emitted when one of the size flags changes. See {@link size_flags_horizontal} and {@link size_flags_vertical}.
   */
  size_flags_changed: Signal<[]>;
  /** Emitted when the {@link NOTIFICATION_THEME_CHANGED} notification is sent. */
  theme_changed: Signal<[]>;

  // enum FocusMode
  /** The node cannot grab focus. Use with {@link focus_mode}. */
  static readonly FOCUS_NONE: _GDNativeEnums.Control.FocusMode;
  /** The node can only grab focus on mouse clicks. Use with {@link focus_mode}. */
  static readonly FOCUS_CLICK: _GDNativeEnums.Control.FocusMode;
  /**
   * The node can grab focus on mouse click, using the arrows and the Tab keys on the keyboard, or using the D-pad buttons on a gamepad. Use with {@link focus_mode}.
   */
  static readonly FOCUS_ALL: _GDNativeEnums.Control.FocusMode;
  /** The node can grab focus only when screen reader is active. Use with {@link focus_mode}. */
  static readonly FOCUS_ACCESSIBILITY: _GDNativeEnums.Control.FocusMode;
  // enum FocusBehaviorRecursive
  /**
   * Inherits the {@link focus_behavior_recursive} from the parent control. If there is no parent control, this is the same as {@link FOCUS_BEHAVIOR_ENABLED}.
   */
  static readonly FOCUS_BEHAVIOR_INHERITED: _GDNativeEnums.Control.FocusBehaviorRecursive;
  /**
   * Prevents the control from getting focused. {@link get_focus_mode_with_override} will return {@link FOCUS_NONE}.
   */
  static readonly FOCUS_BEHAVIOR_DISABLED: _GDNativeEnums.Control.FocusBehaviorRecursive;
  /**
   * Allows the control to be focused, depending on the {@link focus_mode}. This can be used to ignore the parent's {@link focus_behavior_recursive}. {@link get_focus_mode_with_override} will return the {@link focus_mode}.
   */
  static readonly FOCUS_BEHAVIOR_ENABLED: _GDNativeEnums.Control.FocusBehaviorRecursive;
  // enum MouseBehaviorRecursive
  /**
   * Inherits the {@link mouse_behavior_recursive} from the parent control. If there is no parent control, this is the same as {@link MOUSE_BEHAVIOR_ENABLED}.
   */
  static readonly MOUSE_BEHAVIOR_INHERITED: _GDNativeEnums.Control.MouseBehaviorRecursive;
  /**
   * Prevents the control from receiving mouse input. {@link get_mouse_filter_with_override} will return {@link MOUSE_FILTER_IGNORE}.
   */
  static readonly MOUSE_BEHAVIOR_DISABLED: _GDNativeEnums.Control.MouseBehaviorRecursive;
  /**
   * Allows the control to receive mouse input, depending on the {@link mouse_filter}. This can be used to ignore the parent's {@link mouse_behavior_recursive}. {@link get_mouse_filter_with_override} will return the {@link mouse_filter}.
   */
  static readonly MOUSE_BEHAVIOR_ENABLED: _GDNativeEnums.Control.MouseBehaviorRecursive;
  // enum CursorShape
  /**
   * Show the system's arrow mouse cursor when the user hovers the node. Use with {@link mouse_default_cursor_shape}.
   */
  static readonly CURSOR_ARROW: _GDNativeEnums.Control.CursorShape;
  /**
   * Show the system's I-beam mouse cursor when the user hovers the node. The I-beam pointer has a shape similar to "I". It tells the user they can highlight or insert text.
   */
  static readonly CURSOR_IBEAM: _GDNativeEnums.Control.CursorShape;
  /** Show the system's pointing hand mouse cursor when the user hovers the node. */
  static readonly CURSOR_POINTING_HAND: _GDNativeEnums.Control.CursorShape;
  /** Show the system's cross mouse cursor when the user hovers the node. */
  static readonly CURSOR_CROSS: _GDNativeEnums.Control.CursorShape;
  /** Show the system's wait mouse cursor when the user hovers the node. Often an hourglass. */
  static readonly CURSOR_WAIT: _GDNativeEnums.Control.CursorShape;
  /**
   * Show the system's busy mouse cursor when the user hovers the node. Often an arrow with a small hourglass.
   */
  static readonly CURSOR_BUSY: _GDNativeEnums.Control.CursorShape;
  /**
   * Show the system's drag mouse cursor, often a closed fist or a cross symbol, when the user hovers the node. It tells the user they're currently dragging an item, like a node in the Scene dock.
   */
  static readonly CURSOR_DRAG: _GDNativeEnums.Control.CursorShape;
  /**
   * Show the system's drop mouse cursor when the user hovers the node. It can be an open hand. It tells the user they can drop an item they're currently grabbing, like a node in the Scene dock.
   */
  static readonly CURSOR_CAN_DROP: _GDNativeEnums.Control.CursorShape;
  /** Show the system's forbidden mouse cursor when the user hovers the node. Often a crossed circle. */
  static readonly CURSOR_FORBIDDEN: _GDNativeEnums.Control.CursorShape;
  /**
   * Show the system's vertical resize mouse cursor when the user hovers the node. A double-headed vertical arrow. It tells the user they can resize the window or the panel vertically.
   */
  static readonly CURSOR_VSIZE: _GDNativeEnums.Control.CursorShape;
  /**
   * Show the system's horizontal resize mouse cursor when the user hovers the node. A double-headed horizontal arrow. It tells the user they can resize the window or the panel horizontally.
   */
  static readonly CURSOR_HSIZE: _GDNativeEnums.Control.CursorShape;
  /**
   * Show the system's window resize mouse cursor when the user hovers the node. The cursor is a double-headed arrow that goes from the bottom left to the top right. It tells the user they can resize the window or the panel both horizontally and vertically.
   */
  static readonly CURSOR_BDIAGSIZE: _GDNativeEnums.Control.CursorShape;
  /**
   * Show the system's window resize mouse cursor when the user hovers the node. The cursor is a double-headed arrow that goes from the top left to the bottom right, the opposite of {@link CURSOR_BDIAGSIZE}. It tells the user they can resize the window or the panel both horizontally and vertically.
   */
  static readonly CURSOR_FDIAGSIZE: _GDNativeEnums.Control.CursorShape;
  /**
   * Show the system's move mouse cursor when the user hovers the node. It shows 2 double-headed arrows at a 90 degree angle. It tells the user they can move a UI element freely.
   */
  static readonly CURSOR_MOVE: _GDNativeEnums.Control.CursorShape;
  /**
   * Show the system's vertical split mouse cursor when the user hovers the node. On Windows, it's the same as {@link CURSOR_VSIZE}.
   */
  static readonly CURSOR_VSPLIT: _GDNativeEnums.Control.CursorShape;
  /**
   * Show the system's horizontal split mouse cursor when the user hovers the node. On Windows, it's the same as {@link CURSOR_HSIZE}.
   */
  static readonly CURSOR_HSPLIT: _GDNativeEnums.Control.CursorShape;
  /** Show the system's help mouse cursor when the user hovers the node, a question mark. */
  static readonly CURSOR_HELP: _GDNativeEnums.Control.CursorShape;
  // enum LayoutPreset
  /**
   * Snap all 4 anchors to the top-left of the parent control's bounds. Use with {@link set_anchors_preset}.
   */
  static readonly PRESET_TOP_LEFT: _GDNativeEnums.Control.LayoutPreset;
  /**
   * Snap all 4 anchors to the top-right of the parent control's bounds. Use with {@link set_anchors_preset}.
   */
  static readonly PRESET_TOP_RIGHT: _GDNativeEnums.Control.LayoutPreset;
  /**
   * Snap all 4 anchors to the bottom-left of the parent control's bounds. Use with {@link set_anchors_preset}.
   */
  static readonly PRESET_BOTTOM_LEFT: _GDNativeEnums.Control.LayoutPreset;
  /**
   * Snap all 4 anchors to the bottom-right of the parent control's bounds. Use with {@link set_anchors_preset}.
   */
  static readonly PRESET_BOTTOM_RIGHT: _GDNativeEnums.Control.LayoutPreset;
  /**
   * Snap all 4 anchors to the center of the left edge of the parent control's bounds. Use with {@link set_anchors_preset}.
   */
  static readonly PRESET_CENTER_LEFT: _GDNativeEnums.Control.LayoutPreset;
  /**
   * Snap all 4 anchors to the center of the top edge of the parent control's bounds. Use with {@link set_anchors_preset}.
   */
  static readonly PRESET_CENTER_TOP: _GDNativeEnums.Control.LayoutPreset;
  /**
   * Snap all 4 anchors to the center of the right edge of the parent control's bounds. Use with {@link set_anchors_preset}.
   */
  static readonly PRESET_CENTER_RIGHT: _GDNativeEnums.Control.LayoutPreset;
  /**
   * Snap all 4 anchors to the center of the bottom edge of the parent control's bounds. Use with {@link set_anchors_preset}.
   */
  static readonly PRESET_CENTER_BOTTOM: _GDNativeEnums.Control.LayoutPreset;
  /**
   * Snap all 4 anchors to the center of the parent control's bounds. Use with {@link set_anchors_preset}.
   */
  static readonly PRESET_CENTER: _GDNativeEnums.Control.LayoutPreset;
  /**
   * Snap all 4 anchors to the left edge of the parent control. The left offset becomes relative to the left edge and the top offset relative to the top left corner of the node's parent. Use with {@link set_anchors_preset}.
   */
  static readonly PRESET_LEFT_WIDE: _GDNativeEnums.Control.LayoutPreset;
  /**
   * Snap all 4 anchors to the top edge of the parent control. The left offset becomes relative to the top left corner, the top offset relative to the top edge, and the right offset relative to the top right corner of the node's parent. Use with {@link set_anchors_preset}.
   */
  static readonly PRESET_TOP_WIDE: _GDNativeEnums.Control.LayoutPreset;
  /**
   * Snap all 4 anchors to the right edge of the parent control. The right offset becomes relative to the right edge and the top offset relative to the top right corner of the node's parent. Use with {@link set_anchors_preset}.
   */
  static readonly PRESET_RIGHT_WIDE: _GDNativeEnums.Control.LayoutPreset;
  /**
   * Snap all 4 anchors to the bottom edge of the parent control. The left offset becomes relative to the bottom left corner, the bottom offset relative to the bottom edge, and the right offset relative to the bottom right corner of the node's parent. Use with {@link set_anchors_preset}.
   */
  static readonly PRESET_BOTTOM_WIDE: _GDNativeEnums.Control.LayoutPreset;
  /**
   * Snap all 4 anchors to a vertical line that cuts the parent control in half. Use with {@link set_anchors_preset}.
   */
  static readonly PRESET_VCENTER_WIDE: _GDNativeEnums.Control.LayoutPreset;
  /**
   * Snap all 4 anchors to a horizontal line that cuts the parent control in half. Use with {@link set_anchors_preset}.
   */
  static readonly PRESET_HCENTER_WIDE: _GDNativeEnums.Control.LayoutPreset;
  /**
   * Snap all 4 anchors to the respective corners of the parent control. Set all 4 offsets to 0 after you applied this preset and the {@link Control} will fit its parent control. Use with {@link set_anchors_preset}.
   */
  static readonly PRESET_FULL_RECT: _GDNativeEnums.Control.LayoutPreset;
  // enum LayoutPresetMode
  /** The control will be resized to its minimum size. */
  static readonly PRESET_MODE_MINSIZE: _GDNativeEnums.Control.LayoutPresetMode;
  /** The control's width will not change. */
  static readonly PRESET_MODE_KEEP_WIDTH: _GDNativeEnums.Control.LayoutPresetMode;
  /** The control's height will not change. */
  static readonly PRESET_MODE_KEEP_HEIGHT: _GDNativeEnums.Control.LayoutPresetMode;
  /** The control's size will not change. */
  static readonly PRESET_MODE_KEEP_SIZE: _GDNativeEnums.Control.LayoutPresetMode;
  // enum SizeFlags
  /**
   * Tells the parent {@link Container} to align the node with its start, either the top or the left edge. It is mutually exclusive with {@link SIZE_FILL} and other shrink size flags, but can be used with {@link SIZE_EXPAND} in some containers. Use with {@link size_flags_horizontal} and {@link size_flags_vertical}.
   * **Note:** Setting this flag is equal to not having any size flags.
   */
  static readonly SIZE_SHRINK_BEGIN: int;
  /**
   * Tells the parent {@link Container} to expand the bounds of this node to fill all the available space without pushing any other node. It is mutually exclusive with shrink size flags. Use with {@link size_flags_horizontal} and {@link size_flags_vertical}.
   */
  static readonly SIZE_FILL: int;
  /**
   * Tells the parent {@link Container} to let this node take all the available space on the axis you flag. If multiple neighboring nodes are set to expand, they'll share the space based on their stretch ratio. See {@link size_flags_stretch_ratio}. Use with {@link size_flags_horizontal} and {@link size_flags_vertical}.
   */
  static readonly SIZE_EXPAND: int;
  /**
   * Sets the node's size flags to both fill and expand. See {@link SIZE_FILL} and {@link SIZE_EXPAND} for more information.
   */
  static readonly SIZE_EXPAND_FILL: int;
  /**
   * Tells the parent {@link Container} to center the node in the available space. It is mutually exclusive with {@link SIZE_FILL} and other shrink size flags, but can be used with {@link SIZE_EXPAND} in some containers. Use with {@link size_flags_horizontal} and {@link size_flags_vertical}.
   */
  static readonly SIZE_SHRINK_CENTER: int;
  /**
   * Tells the parent {@link Container} to align the node with its end, either the bottom or the right edge. It is mutually exclusive with {@link SIZE_FILL} and other shrink size flags, but can be used with {@link SIZE_EXPAND} in some containers. Use with {@link size_flags_horizontal} and {@link size_flags_vertical}.
   */
  static readonly SIZE_SHRINK_END: int;
  /**
   * Tells the parent {@link Container} to use the node's {@link custom_maximum_size} when doing minimum size calculations. Use with {@link size_flags_horizontal} and {@link size_flags_vertical}.
   * **Note:** Setting this flag does not necessarily mean the node will be resized to its maximum size, as the parent container may not have enough space to do so.
   * **Note:** If this node is a child of a Container that enables the {@link size_flags_stretch_ratio} property on its children for layout, nodes with this flag set will be given priority in stretching. If multiple nodes have this flag set, their relative stretch ratios will still be respected.
   */
  static readonly SIZE_MAXIMIZE: int;
  // enum MouseFilter
  /**
   * The control will receive mouse movement input events and mouse button input events if clicked on through {@link _gui_input}. The control will also receive the {@link mouse_entered} and {@link mouse_exited} signals. These events are automatically marked as handled, and they will not propagate further to other controls. This also results in blocking signals in other controls.
   */
  static readonly MOUSE_FILTER_STOP: _GDNativeEnums.Control.MouseFilter;
  /**
   * The control will receive mouse movement input events and mouse button input events if clicked on through {@link _gui_input}. The control will also receive the {@link mouse_entered} and {@link mouse_exited} signals.
   * If this control does not handle the event, the event will propagate up to its parent control if it has one. The event is bubbled up the node hierarchy until it reaches a non-{@link CanvasItem}, a control with {@link MOUSE_FILTER_STOP}, or a {@link CanvasItem} with {@link CanvasItem.top_level} enabled. This will allow signals to fire in all controls it reaches. If no control handled it, the event will be passed to {@link Node._shortcut_input} for further processing.
   */
  static readonly MOUSE_FILTER_PASS: _GDNativeEnums.Control.MouseFilter;
  /**
   * The control will not receive any mouse movement input events nor mouse button input events through {@link _gui_input}. The control will also not receive the {@link mouse_entered} nor {@link mouse_exited} signals. This will not block other controls from receiving these events or firing the signals. Ignored events will not be handled automatically. If a child has {@link MOUSE_FILTER_PASS} and an event was passed to this control, the event will further propagate up to the control's parent.
   * **Note:** If the control has received {@link mouse_entered} but not {@link mouse_exited}, changing the {@link mouse_filter} to {@link MOUSE_FILTER_IGNORE} will cause {@link mouse_exited} to be emitted.
   */
  static readonly MOUSE_FILTER_IGNORE: _GDNativeEnums.Control.MouseFilter;
  // enum GrowDirection
  /**
   * The control will grow/shrink to the left or top if its size is changed to be larger/smaller than its current size on the respective axis.
   */
  static readonly GROW_DIRECTION_BEGIN: _GDNativeEnums.Control.GrowDirection;
  /**
   * The control will grow/shrink to the right or bottom if its size is changed to be larger/smaller than its current size on the respective axis.
   */
  static readonly GROW_DIRECTION_END: _GDNativeEnums.Control.GrowDirection;
  /**
   * The control will grow/shrink in both directions equally if its size is changed to be larger/smaller than its current size.
   */
  static readonly GROW_DIRECTION_BOTH: _GDNativeEnums.Control.GrowDirection;
  // enum Anchor
  /**
   * Snaps one of the 4 anchor's sides to the origin of the node's `Rect`, in the top left. Use it with one of the `anchor_*` member variables, like {@link anchor_left}. To change all 4 anchors at once, use {@link set_anchors_preset}.
   */
  static readonly ANCHOR_BEGIN: _GDNativeEnums.Control.Anchor;
  /**
   * Snaps one of the 4 anchor's sides to the end of the node's `Rect`, in the bottom right. Use it with one of the `anchor_*` member variables, like {@link anchor_left}. To change all 4 anchors at once, use {@link set_anchors_preset}.
   */
  static readonly ANCHOR_END: _GDNativeEnums.Control.Anchor;
  // enum LayoutDirection
  /** Automatic layout direction, determined from the parent control layout direction. */
  static readonly LAYOUT_DIRECTION_INHERITED: _GDNativeEnums.Control.LayoutDirection;
  /**
   * Automatic layout direction, determined from the current locale. Right-to-left layout direction is automatically used for languages that require it such as Arabic and Hebrew, but only if a valid translation file is loaded for the given language (unless said language is configured as a fallback in {@link ProjectSettings.internationalization/locale/fallback}). For all other languages (or if no valid translation file is found by Godot), left-to-right layout direction is used. If using {@link TextServerFallback} ({@link ProjectSettings.internationalization/rendering/text_driver}), left-to-right layout direction is always used regardless of the language. Right-to-left layout direction can also be forced using {@link ProjectSettings.internationalization/rendering/force_right_to_left_layout_direction}.
   */
  static readonly LAYOUT_DIRECTION_APPLICATION_LOCALE: _GDNativeEnums.Control.LayoutDirection;
  /** Left-to-right layout direction. */
  static readonly LAYOUT_DIRECTION_LTR: _GDNativeEnums.Control.LayoutDirection;
  /** Right-to-left layout direction. */
  static readonly LAYOUT_DIRECTION_RTL: _GDNativeEnums.Control.LayoutDirection;
  /**
   * Automatic layout direction, determined from the system locale. Right-to-left layout direction is automatically used for languages that require it such as Arabic and Hebrew, but only if a valid translation file is loaded for the given language. For all other languages (or if no valid translation file is found by Godot), left-to-right layout direction is used. If using {@link TextServerFallback} ({@link ProjectSettings.internationalization/rendering/text_driver}), left-to-right layout direction is always used regardless of the language.
   */
  static readonly LAYOUT_DIRECTION_SYSTEM_LOCALE: _GDNativeEnums.Control.LayoutDirection;
  /** Represents the size of the {@link LayoutDirection} enum. */
  static readonly LAYOUT_DIRECTION_MAX: _GDNativeEnums.Control.LayoutDirection;
  static readonly LAYOUT_DIRECTION_LOCALE: _GDNativeEnums.Control.LayoutDirection;
  // enum TextDirection
  /** Text writing direction is the same as layout direction. */
  static readonly TEXT_DIRECTION_INHERITED: _GDNativeEnums.Control.TextDirection;
  /** Automatic text writing direction, determined from the current locale and text content. */
  static readonly TEXT_DIRECTION_AUTO: _GDNativeEnums.Control.TextDirection;
  /** Left-to-right text writing direction. */
  static readonly TEXT_DIRECTION_LTR: _GDNativeEnums.Control.TextDirection;
  /** Right-to-left text writing direction. */
  static readonly TEXT_DIRECTION_RTL: _GDNativeEnums.Control.TextDirection;
  static readonly FocusMode: typeof _GDNativeEnums.Control.FocusMode;
  static readonly FocusBehaviorRecursive: typeof _GDNativeEnums.Control.FocusBehaviorRecursive;
  static readonly MouseBehaviorRecursive: typeof _GDNativeEnums.Control.MouseBehaviorRecursive;
  static readonly CursorShape: typeof _GDNativeEnums.Control.CursorShape;
  static readonly LayoutPreset: typeof _GDNativeEnums.Control.LayoutPreset;
  static readonly LayoutPresetMode: typeof _GDNativeEnums.Control.LayoutPresetMode;
  static readonly SizeFlags: typeof _GDNativeEnums.Control.SizeFlags;
  static readonly MouseFilter: typeof _GDNativeEnums.Control.MouseFilter;
  static readonly GrowDirection: typeof _GDNativeEnums.Control.GrowDirection;
  static readonly Anchor: typeof _GDNativeEnums.Control.Anchor;
  static readonly LayoutDirection: typeof _GDNativeEnums.Control.LayoutDirection;
  static readonly TextDirection: typeof _GDNativeEnums.Control.TextDirection;
  static readonly [__native_enum_qualifiers]: Record<"FocusMode" | "FocusBehaviorRecursive" | "MouseBehaviorRecursive" | "CursorShape" | "LayoutPreset" | "LayoutPresetMode" | "SizeFlags" | "MouseFilter" | "GrowDirection" | "Anchor" | "LayoutDirection" | "TextDirection" | "TextureFilter" | "TextureRepeat" | "ClipChildrenMode" | "OversamplingWithScale" | "ProcessMode" | "ProcessThreadGroup" | "ProcessThreadMessages" | "PhysicsInterpolationMode" | "DuplicateFlags" | "InternalMode" | "AutoTranslateMode" | "ConnectFlags", true>;

  /** Sent when the node changes size. Use {@link size} to get the new size. */
  static readonly NOTIFICATION_RESIZED: int;
  /**
   * Sent when the mouse cursor enters the control's (or any child control's) visible area, that is not occluded behind other Controls or Windows, provided its {@link mouse_filter} lets the event reach it and regardless if it's currently focused or not.
   * **Note:** {@link CanvasItem.z_index} doesn't affect which Control receives the notification.
   * See also {@link NOTIFICATION_MOUSE_ENTER_SELF}.
   */
  static readonly NOTIFICATION_MOUSE_ENTER: int;
  /**
   * Sent when the mouse cursor leaves the control's (and all child control's) visible area, that is not occluded behind other Controls or Windows, provided its {@link mouse_filter} lets the event reach it and regardless if it's currently focused or not.
   * **Note:** {@link CanvasItem.z_index} doesn't affect which Control receives the notification.
   * See also {@link NOTIFICATION_MOUSE_EXIT_SELF}.
   */
  static readonly NOTIFICATION_MOUSE_EXIT: int;
  /**
   * Sent when the mouse cursor enters the control's visible area, that is not occluded behind other Controls or Windows, provided its {@link mouse_filter} lets the event reach it and regardless if it's currently focused or not.
   * **Note:** {@link CanvasItem.z_index} doesn't affect which Control receives the notification.
   * See also {@link NOTIFICATION_MOUSE_ENTER}.
   */
  static readonly NOTIFICATION_MOUSE_ENTER_SELF: int;
  /**
   * Sent when the mouse cursor leaves the control's visible area, that is not occluded behind other Controls or Windows, provided its {@link mouse_filter} lets the event reach it and regardless if it's currently focused or not.
   * **Note:** {@link CanvasItem.z_index} doesn't affect which Control receives the notification.
   * See also {@link NOTIFICATION_MOUSE_EXIT}.
   */
  static readonly NOTIFICATION_MOUSE_EXIT_SELF: int;
  /** Sent when the node grabs focus. */
  static readonly NOTIFICATION_FOCUS_ENTER: int;
  /**
   * Sent when the node loses focus.
   * This notification is sent in reversed order.
   */
  static readonly NOTIFICATION_FOCUS_EXIT: int;
  /**
   * Sent when the node needs to refresh its theme items. This happens in one of the following cases:
   * - The {@link theme} property is changed on this node or any of its ancestors.
   * - The {@link theme_type_variation} property is changed on this node.
   * - One of the node's theme property overrides is changed.
   * - The node enters the scene tree.
   * **Note:** As an optimization, this notification won't be sent from changes that occur while this node is outside of the scene tree. Instead, all of the theme item updates can be applied at once when the node enters the scene tree.
   * **Note:** This notification is received alongside {@link Node.NOTIFICATION_ENTER_TREE}, so if you are instantiating a scene, the child nodes will not be initialized yet. You can use it to setup theming for this node, child nodes created from script, or if you want to access child nodes added in the editor, make sure the node is ready using {@link Node.is_node_ready}.
   */
  static readonly NOTIFICATION_THEME_CHANGED: int;
  /**
   * Sent when this node is inside a {@link ScrollContainer} which has begun being scrolled when dragging the scrollable area *with a touch event*. This notification is *not* sent when scrolling by dragging the scrollbar, scrolling with the mouse wheel or scrolling with keyboard/gamepad events.
   * **Note:** This signal is only emitted on Android or iOS, or on desktop/web platforms when {@link ProjectSettings.input_devices/pointing/emulate_touch_from_mouse} is enabled.
   */
  static readonly NOTIFICATION_SCROLL_BEGIN: int;
  /**
   * Sent when this node is inside a {@link ScrollContainer} which has stopped being scrolled when dragging the scrollable area *with a touch event*. This notification is *not* sent when scrolling by dragging the scrollbar, scrolling with the mouse wheel or scrolling with keyboard/gamepad events.
   * **Note:** This signal is only emitted on Android or iOS, or on desktop/web platforms when {@link ProjectSettings.input_devices/pointing/emulate_touch_from_mouse} is enabled.
   */
  static readonly NOTIFICATION_SCROLL_END: int;
  /**
   * Sent when the control layout direction is changed from LTR or RTL or vice versa. This notification is propagated to child Control nodes as result of a change to {@link layout_direction}.
   */
  static readonly NOTIFICATION_LAYOUT_DIRECTION_CHANGED: int;
}

declare interface Control extends _GDGetClassStaticProps<typeof Control> {}

declare namespace Control {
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

declare namespace _GDNativeEnums.Control {
  const enum FocusMode {
    FOCUS_NONE = 0,
    FOCUS_CLICK = 1,
    FOCUS_ALL = 2,
    FOCUS_ACCESSIBILITY = 3,
  }
  const enum FocusBehaviorRecursive {
    FOCUS_BEHAVIOR_INHERITED = 0,
    FOCUS_BEHAVIOR_DISABLED = 1,
    FOCUS_BEHAVIOR_ENABLED = 2,
  }
  const enum MouseBehaviorRecursive {
    MOUSE_BEHAVIOR_INHERITED = 0,
    MOUSE_BEHAVIOR_DISABLED = 1,
    MOUSE_BEHAVIOR_ENABLED = 2,
  }
  const enum CursorShape {
    CURSOR_ARROW = 0,
    CURSOR_IBEAM = 1,
    CURSOR_POINTING_HAND = 2,
    CURSOR_CROSS = 3,
    CURSOR_WAIT = 4,
    CURSOR_BUSY = 5,
    CURSOR_DRAG = 6,
    CURSOR_CAN_DROP = 7,
    CURSOR_FORBIDDEN = 8,
    CURSOR_VSIZE = 9,
    CURSOR_HSIZE = 10,
    CURSOR_BDIAGSIZE = 11,
    CURSOR_FDIAGSIZE = 12,
    CURSOR_MOVE = 13,
    CURSOR_VSPLIT = 14,
    CURSOR_HSPLIT = 15,
    CURSOR_HELP = 16,
  }
  const enum LayoutPreset {
    PRESET_TOP_LEFT = 0,
    PRESET_TOP_RIGHT = 1,
    PRESET_BOTTOM_LEFT = 2,
    PRESET_BOTTOM_RIGHT = 3,
    PRESET_CENTER_LEFT = 4,
    PRESET_CENTER_TOP = 5,
    PRESET_CENTER_RIGHT = 6,
    PRESET_CENTER_BOTTOM = 7,
    PRESET_CENTER = 8,
    PRESET_LEFT_WIDE = 9,
    PRESET_TOP_WIDE = 10,
    PRESET_RIGHT_WIDE = 11,
    PRESET_BOTTOM_WIDE = 12,
    PRESET_VCENTER_WIDE = 13,
    PRESET_HCENTER_WIDE = 14,
    PRESET_FULL_RECT = 15,
  }
  const enum LayoutPresetMode {
    PRESET_MODE_MINSIZE = 0,
    PRESET_MODE_KEEP_WIDTH = 1,
    PRESET_MODE_KEEP_HEIGHT = 2,
    PRESET_MODE_KEEP_SIZE = 3,
  }
  const enum SizeFlags {
    SIZE_SHRINK_BEGIN = 0,
    SIZE_FILL = 1,
    SIZE_EXPAND = 2,
    SIZE_EXPAND_FILL = 3,
    SIZE_SHRINK_CENTER = 4,
    SIZE_SHRINK_END = 8,
    SIZE_MAXIMIZE = 16,
  }
  const enum MouseFilter {
    MOUSE_FILTER_STOP = 0,
    MOUSE_FILTER_PASS = 1,
    MOUSE_FILTER_IGNORE = 2,
  }
  const enum GrowDirection {
    GROW_DIRECTION_BEGIN = 0,
    GROW_DIRECTION_END = 1,
    GROW_DIRECTION_BOTH = 2,
  }
  const enum Anchor {
    ANCHOR_BEGIN = 0,
    ANCHOR_END = 1,
  }
  const enum LayoutDirection {
    LAYOUT_DIRECTION_INHERITED = 0,
    LAYOUT_DIRECTION_APPLICATION_LOCALE = 1,
    LAYOUT_DIRECTION_LTR = 2,
    LAYOUT_DIRECTION_RTL = 3,
    LAYOUT_DIRECTION_SYSTEM_LOCALE = 4,
    LAYOUT_DIRECTION_MAX = 5,
    LAYOUT_DIRECTION_LOCALE = 1,
  }
  const enum TextDirection {
    TEXT_DIRECTION_INHERITED = 3,
    TEXT_DIRECTION_AUTO = 0,
    TEXT_DIRECTION_LTR = 1,
    TEXT_DIRECTION_RTL = 2,
  }
}
