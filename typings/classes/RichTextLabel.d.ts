// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** A control for displaying text that can contain different font styles, images, and basic formatting. */
declare class RichTextLabel extends Control {
  /**
   * If set to something other than {@link TextServer.AUTOWRAP_OFF}, the text gets wrapped inside the node's bounding rectangle.
   * **Note:** RichTextLabels with autowrapping and {@link fit_content} enabled must have a custom maximum width configured to work correctly, either through the RichTextLabel's own {@link Control.custom_maximum_size} or as a result of a propagated maximum size from a parent Control with {@link Control.propagate_maximum_size} enabled.
   */
  autowrap_mode: _GDNativeEnums.TextServer.AutowrapMode;
  /**
   * Autowrap space trimming flags. See {@link TextServer.BREAK_TRIM_START_EDGE_SPACES} and {@link TextServer.BREAK_TRIM_END_EDGE_SPACES} for more info.
   */
  autowrap_trim_flags: int;
  /**
   * If `true`, the label uses BBCode formatting.
   * **Note:** This only affects the contents of {@link text}, not the tag stack.
   */
  bbcode_enabled: boolean;
  clip_contents: boolean;
  /** If `true`, a right-click displays the context menu. */
  context_menu_enabled: boolean;
  /**
   * The currently installed custom effects. This is an array of {@link RichTextEffect}s.
   * To add a custom effect, it's more convenient to use {@link install_effect}.
   */
  custom_effects: Array<unknown>;
  /** If `true`, the selected text will be deselected when focus is lost. */
  deselect_on_focus_loss_enabled: boolean;
  /** If `true`, allow drag and drop of selected text. */
  drag_and_drop_selection_enabled: boolean;
  /**
   * If `true`, the label's minimum size will be automatically updated to fit its content, matching the behavior of {@link Label}.
   * **Note:** RichTextLabels with autowrapping and {@link fit_content} enabled must have a custom maximum width configured to work correctly, either through the RichTextLabel's own {@link Control.custom_maximum_size} or as a result of a propagated maximum size from a parent Control with {@link Control.propagate_maximum_size} enabled.
   */
  fit_content: boolean;
  focus_mode: _GDNativeEnums.Control.FocusMode;
  /** If `true`, the label underlines hint tags such as `[hint=description]{text}[/hint]`. */
  hint_underlined: boolean;
  /**
   * Controls the text's horizontal alignment. Supports left, center, right, and fill (also known as justify).
   */
  horizontal_alignment: HorizontalAlignment;
  /** Line fill alignment rules. */
  justification_flags: int;
  /**
   * Language code used for line-breaking and text shaping algorithms. If left empty, the current locale is used instead.
   */
  language: string;
  /**
   * The maximum font size used when {@link resize_font_to_fit} is enabled. If {@link minimum_font_size} is greater than {@link maximum_font_size}, the minimum font size takes precedence.
   */
  maximum_font_size: int;
  /**
   * If `true`, the label underlines meta tags such as `[url]{text}[/url]`. These tags can call a function when clicked if {@link meta_clicked} is connected to a function.
   */
  meta_underlined: boolean;
  /**
   * The minimum font size used when {@link resize_font_to_fit} is enabled. Also determines the minimum vertical size of this {@link RichTextLabel}, potentially used by a parent {@link Container}. If {@link minimum_font_size} is greater than {@link maximum_font_size}, the minimum font size takes precedence.
   */
  minimum_font_size: int;
  /**
   * The delay after which the loading progress bar is displayed, in milliseconds. Set to `-1` to disable the progress bar entirely.
   * **Note:** The progress bar is displayed only if {@link threaded} is enabled.
   */
  progress_bar_delay: int;
  /**
   * If `true`, the text size will automatically shrink or grow to fit within the node's bounding rectangle. It will pick the largest font size between {@link minimum_font_size} and {@link maximum_font_size} that doesn't cause the text to be truncated.
   * Font sizes that are overridden with the `[font_size]` tag are scaled relative to the theme font size. For example, if the theme font size is `16` and `[font_size=24]` is used with an automatic font size determined to be `32`, text in the overridden block will be in size `48`.
   */
  resize_font_to_fit: boolean;
  /** The set of locations BBCode is allowed to load resource files from. */
  resource_access_flags: int;
  /**
   * If `true`, the scrollbar is visible. Setting this to `false` does not block scrolling completely. See {@link scroll_to_line}.
   */
  scroll_active: boolean;
  /** If `true`, the window scrolls down to display new content automatically. */
  scroll_following: boolean;
  /**
   * If `true`, the window scrolls to display the last visible line when {@link visible_characters} or {@link visible_ratio} is changed.
   */
  scroll_following_visible_characters: boolean;
  /** If `true`, the label allows text selection. */
  selection_enabled: boolean;
  /** If `true`, shortcut keys for context menu items are enabled, even if the context menu is disabled. */
  shortcut_keys_enabled: boolean;
  /** Set BiDi algorithm override for the structured text. */
  structured_text_bidi_override: _GDNativeEnums.TextServer.StructuredTextParser;
  /** Set additional options for BiDi override. */
  structured_text_bidi_override_options: Array<unknown>;
  /**
   * The number of spaces associated with a single tab length. Does not affect `\t` in text tags, only indent tags.
   */
  tab_size: int;
  /** Aligns text to the given tab-stops. */
  tab_stops: PackedFloat32Array;
  /**
   * The label's text in BBCode format. Is not representative of manual modifications to the internal tag stack. Erases changes made by other methods when edited.
   * **Note:** If {@link bbcode_enabled} is `true`, it is recommended not to use the `+=` operator with {@link text} (e.g., `text += "some string"`) as it replaces the whole text and can cause slowdowns. It will also erase all BBCode that was added to the stack using the `push_*` methods. Use {@link append_text} for adding text instead, unless you absolutely need to close a tag that was opened in an earlier method call.
   */
  text: string;
  /** Base text writing direction. */
  text_direction: _GDNativeEnums.Control.TextDirection;
  /** If `true`, text processing is done in a background thread. */
  threaded: boolean;
  /** Controls the text's vertical alignment. Supports top, center, bottom, and fill. */
  vertical_alignment: VerticalAlignment;
  /**
   * The number of characters to display. If set to `-1`, all characters are displayed. This can be useful when animating the text appearing in a dialog box.
   * **Note:** Setting this property updates {@link visible_ratio} accordingly.
   * **Note:** Characters are counted as Unicode codepoints. A single visible grapheme may contain multiple codepoints (e.g. certain emoji use three codepoints). A single codepoint may contain two UTF-16 characters, which are used in C# strings.
   */
  visible_characters: int;
  /** The clipping behavior when {@link visible_characters} or {@link visible_ratio} is set. */
  visible_characters_behavior: _GDNativeEnums.TextServer.VisibleCharactersBehavior;
  /**
   * The fraction of characters to display, relative to the total number of characters (see {@link get_total_character_count}). If set to `1.0`, all characters are displayed. If set to `0.5`, only half of the characters are displayed. This can be useful when animating the text appearing in a dialog box.
   * **Note:** Setting this property updates {@link visible_characters} accordingly.
   */
  visible_ratio: float;
  set_autowrap_mode(value: _GDNativeEnums.TextServer.AutowrapMode): void;
  get_autowrap_mode(): _GDNativeEnums.TextServer.AutowrapMode;
  set_autowrap_trim_flags(value: int): void;
  get_autowrap_trim_flags(): int;
  set_use_bbcode(value: boolean): void;
  is_using_bbcode(): boolean;
  set_context_menu_enabled(value: boolean): void;
  is_context_menu_enabled(): boolean;
  set_effects(value: Array<unknown> | PackedByteArray | PackedColorArray | PackedFloat32Array | PackedFloat64Array | PackedInt32Array | PackedInt64Array | PackedStringArray | PackedVector2Array | PackedVector3Array | PackedVector4Array): void;
  get_effects(): Array<unknown>;
  set_deselect_on_focus_loss_enabled(value: boolean): void;
  is_deselect_on_focus_loss_enabled(): boolean;
  set_drag_and_drop_selection_enabled(value: boolean): void;
  is_drag_and_drop_selection_enabled(): boolean;
  set_fit_content(value: boolean): void;
  is_fit_content_enabled(): boolean;
  set_hint_underline(value: boolean): void;
  is_hint_underlined(): boolean;
  set_horizontal_alignment(value: HorizontalAlignment): void;
  get_horizontal_alignment(): HorizontalAlignment;
  set_justification_flags(value: int): void;
  get_justification_flags(): int;
  set_language(value: string | NodePath): void;
  get_language(): string;
  set_maximum_font_size(value: int): void;
  get_maximum_font_size(): int;
  set_meta_underline(value: boolean): void;
  is_meta_underlined(): boolean;
  set_minimum_font_size(value: int): void;
  get_minimum_font_size(): int;
  set_progress_bar_delay(value: int): void;
  get_progress_bar_delay(): int;
  set_resize_font_to_fit(value: boolean): void;
  is_resize_font_to_fit_enabled(): boolean;
  set_resource_access_flags(value: int): void;
  get_resource_access_flags(): int;
  set_scroll_active(value: boolean): void;
  is_scroll_active(): boolean;
  set_scroll_follow(value: boolean): void;
  is_scroll_following(): boolean;
  set_scroll_follow_visible_characters(value: boolean): void;
  is_scroll_following_visible_characters(): boolean;
  set_selection_enabled(value: boolean): void;
  is_selection_enabled(): boolean;
  set_shortcut_keys_enabled(value: boolean): void;
  is_shortcut_keys_enabled(): boolean;
  set_structured_text_bidi_override(value: _GDNativeEnums.TextServer.StructuredTextParser): void;
  get_structured_text_bidi_override(): _GDNativeEnums.TextServer.StructuredTextParser;
  set_structured_text_bidi_override_options(value: Array<unknown> | PackedByteArray | PackedColorArray | PackedFloat32Array | PackedFloat64Array | PackedInt32Array | PackedInt64Array | PackedStringArray | PackedVector2Array | PackedVector3Array | PackedVector4Array): void;
  get_structured_text_bidi_override_options(): Array<unknown>;
  set_tab_size(value: int): void;
  get_tab_size(): int;
  set_tab_stops(value: PackedFloat32Array | Array<unknown>): void;
  get_tab_stops(): PackedFloat32Array;
  set_text(value: string | NodePath): void;
  get_text(): string;
  set_text_direction(value: _GDNativeEnums.Control.TextDirection): void;
  get_text_direction(): _GDNativeEnums.Control.TextDirection;
  set_threaded(value: boolean): void;
  is_threaded(): boolean;
  set_vertical_alignment(value: VerticalAlignment): void;
  get_vertical_alignment(): VerticalAlignment;
  set_visible_characters(value: int): void;
  get_visible_characters(): int;
  set_visible_characters_behavior(value: _GDNativeEnums.TextServer.VisibleCharactersBehavior): void;
  get_visible_characters_behavior(): _GDNativeEnums.TextServer.VisibleCharactersBehavior;
  set_visible_ratio(value: float): void;
  get_visible_ratio(): float;

  /**
   * Adds a horizontal rule that can be used to separate content.
   * If `width_in_percent` is set, `width` values are percentages of the control width instead of pixels.
   * If `height_in_percent` is set, `height` values are percentages of the control width instead of pixels.
   */
  add_hr(width?: int, height?: int, color?: Color, alignment?: HorizontalAlignment, width_in_percent?: boolean, height_in_percent?: boolean): void;
  /**
   * Adds an image's opening and closing tags to the tag stack, optionally providing a `width` and `height` to resize the image, a `color` to tint the image and a `region` to only use parts of the image.
   * If `width` or `height` is set to 0, the image size will be adjusted in order to keep the original aspect ratio.
   * If `width` and `height` are not set, but `region` is, the region's rect will be used.
   * `key` is an optional identifier, that can be used to modify the image via {@link update_image}.
   * If `pad` is set, and the image is smaller than the size specified by `width` and `height`, the image padding is added to match the size instead of upscaling.
   * Parameters `width_unit` and `height_unit` determine the units used to calculate the image width and height, respectively.
   * `alt_text` is used as the image description for assistive apps.
   */
  add_image(image: Texture2D, width?: float, height?: float, color?: Color, inline_align?: InlineAlignment, region?: Rect2 | Rect2i, key?: unknown, pad?: boolean, tooltip?: string | NodePath, width_unit?: _GDNativeEnums.RichTextLabel.ImageUnit, height_unit?: _GDNativeEnums.RichTextLabel.ImageUnit, alt_text?: string | NodePath): void;
  /** Adds raw non-BBCode-parsed text to the tag stack. */
  add_text(text: string | NodePath): void;
  /**
   * Parses `bbcode` and adds tags to the tag stack as needed.
   * **Note:** Using this method, you can't close a tag that was opened in a previous {@link append_text} call. This is done to improve performance, especially when updating large RichTextLabels since rebuilding the whole BBCode every time would be slower. If you absolutely need to close a tag in a future method call, append the {@link text} instead of using {@link append_text}.
   */
  append_text(bbcode: string | NodePath): void;
  /**
   * Clears the tag stack, causing the label to display nothing.
   * **Note:** This method does not affect {@link text}, and its contents will show again if the label is redrawn. However, setting {@link text} to an empty {@link String} also clears the stack.
   */
  clear(): void;
  /** Clears the current selection. */
  deselect(): void;
  /**
   * Returns the line number of the character position provided. Line and character numbers are both zero-indexed.
   * **Note:** If {@link threaded} is enabled, this method returns a value for the loaded part of the document. Use {@link is_finished} or {@link finished} to determine whether the document is fully loaded.
   */
  get_character_line(character: int): int;
  /**
   * Returns the paragraph number of the character position provided. Paragraph and character numbers are both zero-indexed.
   * **Note:** If {@link threaded} is enabled, this method returns a value for the loaded part of the document. Use {@link is_finished} or {@link finished} to determine whether the document is fully loaded.
   */
  get_character_paragraph(character: int): int;
  /**
   * Returns the height of the content.
   * **Note:** This method always returns the full content size, and is not affected by {@link visible_ratio} and {@link visible_characters}. To get the visible content size, use {@link get_visible_content_rect}.
   * **Note:** If {@link threaded} is enabled, this method returns a value for the loaded part of the document. Use {@link is_finished} or {@link finished} to determine whether the document is fully loaded.
   */
  get_content_height(): int;
  /**
   * Returns the width of the content.
   * **Note:** This method always returns the full content size, and is not affected by {@link visible_ratio} and {@link visible_characters}. To get the visible content size, use {@link get_visible_content_rect}.
   * **Note:** If {@link threaded} is enabled, this method returns a value for the loaded part of the document. Use {@link is_finished} or {@link finished} to determine whether the document is fully loaded.
   */
  get_content_width(): int;
  /**
   * Returns the total number of lines in the text. Wrapped text is counted as multiple lines.
   * **Note:** If {@link threaded} is enabled, this method returns a value for the loaded part of the document. Use {@link is_finished} or {@link finished} to determine whether the document is fully loaded.
   */
  get_line_count(): int;
  /**
   * Returns the height of the line found at the provided index.
   * **Note:** If {@link threaded} is enabled, this method returns a value for the loaded part of the document. Use {@link is_finished} or {@link finished} to determine whether the document is fully loaded.
   */
  get_line_height(line: int): int;
  /**
   * Returns the vertical offset of the line found at the provided index.
   * **Note:** If {@link threaded} is enabled, this method returns a value for the loaded part of the document. Use {@link is_finished} or {@link finished} to determine whether the document is fully loaded.
   */
  get_line_offset(line: int): float;
  /**
   * Returns the indexes of the first and last visible characters for the given `line`, as a {@link Vector2i}.
   * **Note:** If {@link visible_characters_behavior} is set to {@link TextServer.VC_CHARS_BEFORE_SHAPING} only visible wrapped lines are counted.
   * **Note:** If {@link threaded} is enabled, this method returns a value for the loaded part of the document. Use {@link is_finished} or {@link finished} to determine whether the document is fully loaded.
   */
  get_line_range(line: int): Vector2i;
  /**
   * Returns the width of the line found at the provided index.
   * **Note:** If {@link threaded} is enabled, this method returns a value for the loaded part of the document. Use {@link is_finished} or {@link finished} to determine whether the document is fully loaded.
   */
  get_line_width(line: int): int;
  /**
   * Returns the {@link PopupMenu} of this {@link RichTextLabel}. By default, this menu is displayed when right-clicking on the {@link RichTextLabel}.
   * You can add custom menu items or remove standard ones. Make sure your IDs don't conflict with the standard ones (see {@link MenuItems}). For example:
   * **Warning:** This is a required internal node, removing and freeing it may cause a crash. If you wish to hide it or any of its children, use their {@link Window.visible} property.
   */
  get_menu(): PopupMenu;
  /**
   * Returns the total number of paragraphs (newlines or `p` tags in the tag stack's text tags). Considers wrapped text as one paragraph.
   */
  get_paragraph_count(): int;
  /**
   * Returns the vertical offset of the paragraph found at the provided index.
   * **Note:** If {@link threaded} is enabled, this method returns a value for the loaded part of the document. Use {@link is_finished} or {@link finished} to determine whether the document is fully loaded.
   */
  get_paragraph_offset(paragraph: int): float;
  /** Returns the text without BBCode mark-up. */
  get_parsed_text(): string;
  /**
   * Returns the font size that is currently used for rendering. When {@link resize_font_to_fit} is enabled, this returns the automatically calculated font size. Otherwise, it returns the theme font size.
   */
  get_rendered_font_size(): int;
  /** Returns the current selection text. Does not include BBCodes. */
  get_selected_text(): string;
  /**
   * Returns the current selection's first character index if a selection is active, `-1` otherwise. Does not include BBCodes.
   */
  get_selection_from(): int;
  /** Returns the current selection's vertical line offset if a selection is active, `-1.0` otherwise. */
  get_selection_line_offset(): float;
  /**
   * Returns the current selection's last character index if a selection is active, `-1` otherwise. Does not include BBCodes.
   */
  get_selection_to(): int;
  /** Returns the total number of characters from text tags. Does not include BBCodes. */
  get_total_character_count(): int;
  /**
   * Returns the vertical scrollbar.
   * **Warning:** This is a required internal node, removing and freeing it may cause a crash. If you wish to hide it or any of its children, use their {@link CanvasItem.visible} property.
   */
  get_v_scroll_bar(): VScrollBar;
  /**
   * Returns the bounding rectangle of the visible content.
   * **Note:** This method returns a correct value only after the label has been drawn.
   */
  get_visible_content_rect(): Rect2i;
  /**
   * Returns the number of visible lines.
   * **Note:** This method returns a correct value only after the label has been drawn.
   * **Note:** If {@link threaded} is enabled, this method returns a value for the loaded part of the document. Use {@link is_finished} or {@link finished} to determine whether the document is fully loaded.
   */
  get_visible_line_count(): int;
  /**
   * Returns the number of visible paragraphs. A paragraph is considered visible if at least one of its lines is visible.
   * **Note:** This method returns a correct value only after the label has been drawn.
   * **Note:** If {@link threaded} is enabled, this method returns a value for the loaded part of the document. Use {@link is_finished} or {@link finished} to determine whether the document is fully loaded.
   */
  get_visible_paragraph_count(): int;
  /**
   * Installs a custom effect. This can also be done in the Inspector through the {@link custom_effects} property. `effect` should be a valid {@link RichTextEffect}.
   * **Example:** With the following script extending from {@link RichTextEffect}:
   * The above effect can be installed in {@link RichTextLabel} from a script:
   */
  install_effect(effect: unknown): void;
  /** Invalidates `paragraph` and all subsequent paragraphs cache. */
  invalidate_paragraph(paragraph: int): boolean;
  /**
   * If {@link threaded} is enabled, returns `true` if the background thread has finished text processing, otherwise always returns `true`.
   */
  is_finished(): boolean;
  /**
   * Returns whether the menu is visible. Use this instead of `get_menu().visible` to improve performance (so the creation of the menu is avoided).
   */
  is_menu_visible(): boolean;
  /**
   * If {@link threaded} is enabled, returns `true` if the background thread has finished text processing, otherwise always returns `true`.
   */
  is_ready(): boolean;
  /** Executes a given action as defined in the {@link MenuItems} enum. */
  menu_option(option: int): void;
  /** Adds a newline tag to the tag stack. */
  newline(): void;
  /** The assignment version of {@link append_text}. Clears the tag stack and inserts the new content. */
  parse_bbcode(bbcode: string | NodePath): void;
  /** Parses BBCode parameter `expressions` into a dictionary. */
  parse_expressions_for_values(expressions: PackedStringArray | Array<unknown>): Dictionary;
  /**
   * Terminates the current tag. Use after `push_*` methods to close BBCodes manually. Does not need to follow `add_*` methods.
   */
  pop(): void;
  /** Terminates all tags opened by `push_*` methods. */
  pop_all(): void;
  /**
   * Terminates tags opened after the last {@link push_context} call (including context marker), or all tags if there's no context marker on the stack.
   */
  pop_context(): void;
  /**
   * Adds a `[bgcolor]` tag to the tag stack.
   * **Note:** The background color has padding applied by default, which is controlled using  and . This can lead to overlapping highlights if background colors are placed on neighboring lines/columns, so consider setting those theme items to `0` if you want to avoid this.
   */
  push_bgcolor(bgcolor: Color): void;
  /**
   * Adds a `[font]` tag with a bold font to the tag stack. This is the same as adding a `[b]` tag if not currently in a `[i]` tag.
   */
  push_bold(): void;
  /** Adds a `[font]` tag with a bold italics font to the tag stack. */
  push_bold_italics(): void;
  /**
   * Adds a `[cell]` tag to the tag stack. Must be inside a `[table]` tag. See {@link push_table} for details. Use {@link set_table_column_expand} to set column expansion ratio, {@link set_cell_border_color} to set cell border, {@link set_cell_row_background_color} to set cell background, {@link set_cell_size_override} to override cell size, and {@link set_cell_padding} to set padding.
   */
  push_cell(): void;
  /** Adds a `[color]` tag to the tag stack. */
  push_color(color: Color): void;
  /** Adds a context marker to the tag stack. See {@link pop_context}. */
  push_context(): void;
  /**
   * Adds a custom effect tag to the tag stack. The effect does not need to be in {@link custom_effects}. The environment is directly passed to the effect.
   */
  push_customfx(effect: RichTextEffect, env: Dictionary): void;
  /**
   * Adds a `[dropcap]` tag to the tag stack. Drop cap (dropped capital) is a decorative element at the beginning of a paragraph that is larger than the rest of the text.
   */
  push_dropcap(string: string | NodePath, font: Font, size: int, dropcap_margins?: Rect2 | Rect2i, color?: Color, outline_size?: int, outline_color?: Color): void;
  /**
   * Adds a `[fgcolor]` tag to the tag stack.
   * **Note:** The foreground color has padding applied by default, which is controlled using  and . This can lead to overlapping highlights if foreground colors are placed on neighboring lines/columns, so consider setting those theme items to `0` if you want to avoid this.
   */
  push_fgcolor(fgcolor: Color): void;
  /**
   * Adds a `[font]` tag to the tag stack. Overrides default fonts for its duration.
   * Passing `0` to `font_size` will use the existing default font size.
   */
  push_font(font: Font, font_size?: int): void;
  /** Adds a `[font_size]` tag to the tag stack. Overrides default font size for its duration. */
  push_font_size(font_size: int): void;
  /** Adds a `[hint]` tag to the tag stack. Same as BBCode `[hint=something]{text}[/hint]`. */
  push_hint(description: string | NodePath): void;
  /**
   * Adds an `[indent]` tag to the tag stack. Multiplies `level` by current {@link tab_size} to determine new margin length.
   */
  push_indent(level: int): void;
  /**
   * Adds a `[font]` tag with an italics font to the tag stack. This is the same as adding an `[i]` tag if not currently in a `[b]` tag.
   */
  push_italics(): void;
  /** Adds language code used for text shaping algorithm and Open-Type font features. */
  push_language(language: string | NodePath): void;
  /**
   * Adds `[ol]` or `[ul]` tag to the tag stack. Multiplies `level` by current {@link tab_size} to determine new margin length.
   */
  push_list(level: int, type_: _GDNativeEnums.RichTextLabel.ListType, capitalize: boolean, bullet?: string | NodePath): void;
  /**
   * Adds a meta tag to the tag stack. Similar to the BBCode `[url=something]{text}[/url]`, but supports non-{@link String} metadata types.
   * If {@link meta_underlined} is `true`, meta tags display an underline. This behavior can be customized with `underline_mode`.
   * **Note:** Meta tags do nothing by default when clicked. To assign behavior when clicked, connect {@link meta_clicked} to a function that is called when the meta tag is clicked.
   */
  push_meta(data: unknown, underline_mode?: _GDNativeEnums.RichTextLabel.MetaUnderline, tooltip?: string | NodePath): void;
  /** Adds a `[font]` tag with a monospace font to the tag stack. */
  push_mono(): void;
  /** Adds a `[font]` tag with a normal font to the tag stack. */
  push_normal(): void;
  /** Adds a `[outline_color]` tag to the tag stack. Adds text outline for its duration. */
  push_outline_color(color: Color): void;
  /** Adds a `[outline_size]` tag to the tag stack. Overrides default text outline size for its duration. */
  push_outline_size(outline_size: int): void;
  /** Adds a `[p]` tag to the tag stack. */
  push_paragraph(alignment: HorizontalAlignment, base_direction?: _GDNativeEnums.Control.TextDirection, language?: string | NodePath, st_parser?: _GDNativeEnums.TextServer.StructuredTextParser, justification_flags?: int, tab_stops?: PackedFloat32Array | Array<unknown>): void;
  /**
   * Adds a `[s]` tag to the tag stack. If `color`'s alpha value is `0.0`, the current font's color with its alpha multiplied by  is used.
   */
  push_strikethrough(color?: Color): void;
  /**
   * Adds a `[table=columns,inline_align]` tag to the tag stack. Use {@link set_table_column_expand} to set column expansion ratio. Use {@link push_cell} to add cells. `name` is used as the table name for assistive apps.
   */
  push_table(columns: int, inline_align?: InlineAlignment, align_to_row?: int, name?: string | NodePath): void;
  /**
   * Adds a `[u]` tag to the tag stack. If `color`'s alpha value is `0.0`, the current font's color with its alpha multiplied by  is used.
   */
  push_underline(color?: Color): void;
  /** Reloads custom effects. Useful when {@link custom_effects} is modified manually. */
  reload_effects(): void;
  /**
   * Removes a paragraph of content from the label. Returns `true` if the paragraph exists.
   * The `paragraph` argument is the index of the paragraph to remove, it can take values in the interval `[0, get_paragraph_count() - 1]`.
   * If `no_invalidate` is set to `true`, the cache for the subsequent paragraphs is not invalidated. Use it for faster updates if the deleted paragraph is fully self-contained (has no unclosed tags), or this call is part of a complex edit operation and {@link invalidate_paragraph} will be called at the end of the operation.
   */
  remove_paragraph(paragraph: int, no_invalidate?: boolean): boolean;
  /** Scrolls the window's top line to match `line`. */
  scroll_to_line(line: int): void;
  /** Scrolls the window's top line to match the first line of the `paragraph`. */
  scroll_to_paragraph(paragraph: int): void;
  /** Scrolls to the beginning of the current selection. */
  scroll_to_selection(): void;
  /**
   * Selects all the text.
   * If {@link selection_enabled} is `false`, no selection occurs.
   */
  select_all(): void;
  /** Sets the color of a table cell's border. */
  set_cell_border_color(color: Color): void;
  /** Sets inner padding of a table cell. */
  set_cell_padding(padding: Rect2 | Rect2i): void;
  /** Sets the color of a table cell. Separate colors for alternating rows can be specified. */
  set_cell_row_background_color(odd_row_bg: Color, even_row_bg: Color): void;
  /** Sets minimum and maximum size overrides for a table cell. */
  set_cell_size_override(min_size: Vector2 | Vector2i, max_size: Vector2 | Vector2i): void;
  /**
   * Edits the selected column's expansion options. If `expand` is `true`, the column expands in proportion to its expansion ratio versus the other columns' ratios.
   * For example, 2 columns with ratios 3 and 4 plus 70 pixels in available width would expand 30 and 40 pixels, respectively.
   * If `expand` is `false`, the column will not contribute to the total ratio.
   */
  set_table_column_expand(column: int, expand: boolean, ratio?: int, shrink?: boolean): void;
  /** Sets table column name for assistive apps. */
  set_table_column_name(column: int, name: string | NodePath): void;
  /**
   * Updates the existing images with the key `key`. Only properties specified by `mask` bits are updated. See {@link add_image}.
   */
  update_image(key: unknown, mask: int, image: Texture2D, width?: float, height?: float, color?: Color, inline_align?: InlineAlignment, region?: Rect2 | Rect2i, pad?: boolean, tooltip?: string | NodePath, width_unit?: _GDNativeEnums.RichTextLabel.ImageUnit, height_unit?: _GDNativeEnums.RichTextLabel.ImageUnit): void;

  /**
   * Triggered when the document is fully loaded.
   * **Note:** This can happen before the text is processed for drawing. Scrolling values may not be valid until the document is drawn for the first time after this signal.
   */
  finished: Signal<[]>;
  /**
   * Triggered when the user clicks on content between meta (URL) tags. If the meta is defined in BBCode, e.g. `[url={"key": "value"}]Text[/url]`, then the parameter for this signal will always be a {@link String} type. If a particular type or an object is desired, the {@link push_meta} method must be used to manually insert the data into the tag stack. Alternatively, you can convert the {@link String} input to the desired type based on its contents (such as calling {@link JSON.parse} on it).
   * For example, the following method can be connected to {@link meta_clicked} to open clicked URLs using the user's default web browser:
   */
  meta_clicked: Signal<[unknown]>;
  /** Triggers when the mouse exits a meta tag. */
  meta_hover_ended: Signal<[unknown]>;
  /** Triggers when the mouse enters a meta tag. */
  meta_hover_started: Signal<[unknown]>;

  // enum ListType
  /** Each list item has a number marker. */
  static readonly LIST_NUMBERS: _GDNativeEnums.RichTextLabel.ListType;
  /** Each list item has a letter marker. */
  static readonly LIST_LETTERS: _GDNativeEnums.RichTextLabel.ListType;
  /** Each list item has a Roman numeral marker. */
  static readonly LIST_ROMAN: _GDNativeEnums.RichTextLabel.ListType;
  /** Each list item has a filled circle marker. */
  static readonly LIST_DOTS: _GDNativeEnums.RichTextLabel.ListType;
  // enum MenuItems
  /** Copies the selected text. */
  static readonly MENU_COPY: _GDNativeEnums.RichTextLabel.MenuItems;
  /** Selects the whole {@link RichTextLabel} text. */
  static readonly MENU_SELECT_ALL: _GDNativeEnums.RichTextLabel.MenuItems;
  /** Represents the size of the {@link MenuItems} enum. */
  static readonly MENU_MAX: _GDNativeEnums.RichTextLabel.MenuItems;
  // enum MetaUnderline
  /** The meta tag does not display an underline, even if {@link meta_underlined} is `true`. */
  static readonly META_UNDERLINE_NEVER: _GDNativeEnums.RichTextLabel.MetaUnderline;
  /** If {@link meta_underlined} is `true`, the meta tag always displays an underline. */
  static readonly META_UNDERLINE_ALWAYS: _GDNativeEnums.RichTextLabel.MetaUnderline;
  /**
   * If {@link meta_underlined} is `true`, the meta tag displays an underline when hovered by the mouse cursor.
   */
  static readonly META_UNDERLINE_ON_HOVER: _GDNativeEnums.RichTextLabel.MetaUnderline;
  // enum ImageUpdateMask
  /** If this bit is set, {@link update_image} changes image texture. */
  static readonly UPDATE_TEXTURE: int;
  /** If this bit is set, {@link update_image} changes image size. */
  static readonly UPDATE_SIZE: int;
  /** If this bit is set, {@link update_image} changes image color. */
  static readonly UPDATE_COLOR: int;
  /** If this bit is set, {@link update_image} changes image inline alignment. */
  static readonly UPDATE_ALIGNMENT: int;
  /** If this bit is set, {@link update_image} changes image texture region. */
  static readonly UPDATE_REGION: int;
  /** If this bit is set, {@link update_image} changes image padding. */
  static readonly UPDATE_PAD: int;
  /** If this bit is set, {@link update_image} changes image tooltip. */
  static readonly UPDATE_TOOLTIP: int;
  /** If this bit is set, {@link update_image} changes the units used to calculate image size. */
  static readonly UPDATE_WIDTH_UNIT: int;
  // enum ResourceAccessFlag
  /** Allows accessing files under the {@link Resource} path (`res://`). */
  static readonly RESOURCE_ACCESS_RESOURCES: int;
  /** Allows accessing files under the user data path (`user://`). */
  static readonly RESOURCE_ACCESS_USERDATA: int;
  /** Allows accessing files on the whole local file system. */
  static readonly RESOURCE_ACCESS_FILESYSTEM: int;
  /** Allows accessing named pipes (`pipe://`). */
  static readonly RESOURCE_ACCESS_PIPE: int;
  /** Allows accessing files on network shares. */
  static readonly RESOURCE_ACCESS_NETWORK: int;
  // enum ImageUnit
  /** Image size is given in pixels. */
  static readonly IMAGE_UNIT_PIXEL: _GDNativeEnums.RichTextLabel.ImageUnit;
  /** Image size is given as a percentage of the {@link RichTextLabel}'s width. */
  static readonly IMAGE_UNIT_PERCENT: _GDNativeEnums.RichTextLabel.ImageUnit;
  /** Image size is given as a multiplier of the surrounding font size. */
  static readonly IMAGE_UNIT_EM: _GDNativeEnums.RichTextLabel.ImageUnit;
  static readonly ListType: typeof _GDNativeEnums.RichTextLabel.ListType;
  static readonly MenuItems: typeof _GDNativeEnums.RichTextLabel.MenuItems;
  static readonly MetaUnderline: typeof _GDNativeEnums.RichTextLabel.MetaUnderline;
  static readonly ImageUpdateMask: typeof _GDNativeEnums.RichTextLabel.ImageUpdateMask;
  static readonly ResourceAccessFlag: typeof _GDNativeEnums.RichTextLabel.ResourceAccessFlag;
  static readonly ImageUnit: typeof _GDNativeEnums.RichTextLabel.ImageUnit;
  static readonly [__native_enum_qualifiers]: Record<"ListType" | "MenuItems" | "MetaUnderline" | "ImageUpdateMask" | "ResourceAccessFlag" | "ImageUnit" | "FocusMode" | "FocusBehaviorRecursive" | "MouseBehaviorRecursive" | "CursorShape" | "LayoutPreset" | "LayoutPresetMode" | "SizeFlags" | "MouseFilter" | "GrowDirection" | "Anchor" | "LayoutDirection" | "TextDirection" | "TextureFilter" | "TextureRepeat" | "ClipChildrenMode" | "OversamplingWithScale" | "ProcessMode" | "ProcessThreadGroup" | "ProcessThreadMessages" | "PhysicsInterpolationMode" | "DuplicateFlags" | "InternalMode" | "AutoTranslateMode" | "ConnectFlags", true>;
}

declare interface RichTextLabel extends _GDGetClassStaticProps<typeof RichTextLabel> {}

declare namespace RichTextLabel {
  export type ListType = _GDNativeEnums.RichTextLabel.ListType;
  export type MenuItems = _GDNativeEnums.RichTextLabel.MenuItems;
  export type MetaUnderline = _GDNativeEnums.RichTextLabel.MetaUnderline;
  export type ImageUpdateMask = _GDNativeEnums.RichTextLabel.ImageUpdateMask;
  export type ResourceAccessFlag = _GDNativeEnums.RichTextLabel.ResourceAccessFlag;
  export type ImageUnit = _GDNativeEnums.RichTextLabel.ImageUnit;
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

declare namespace _GDNativeEnums.RichTextLabel {
  const enum ListType {
    LIST_NUMBERS = 0,
    LIST_LETTERS = 1,
    LIST_ROMAN = 2,
    LIST_DOTS = 3,
  }
  const enum MenuItems {
    MENU_COPY = 0,
    MENU_SELECT_ALL = 1,
    MENU_MAX = 2,
  }
  const enum MetaUnderline {
    META_UNDERLINE_NEVER = 0,
    META_UNDERLINE_ALWAYS = 1,
    META_UNDERLINE_ON_HOVER = 2,
  }
  const enum ImageUpdateMask {
    UPDATE_TEXTURE = 1,
    UPDATE_SIZE = 2,
    UPDATE_COLOR = 4,
    UPDATE_ALIGNMENT = 8,
    UPDATE_REGION = 16,
    UPDATE_PAD = 32,
    UPDATE_TOOLTIP = 64,
    UPDATE_WIDTH_UNIT = 128,
  }
  const enum ResourceAccessFlag {
    RESOURCE_ACCESS_RESOURCES = 1,
    RESOURCE_ACCESS_USERDATA = 2,
    RESOURCE_ACCESS_FILESYSTEM = 4,
    RESOURCE_ACCESS_PIPE = 8,
    RESOURCE_ACCESS_NETWORK = 16,
  }
  const enum ImageUnit {
    IMAGE_UNIT_PIXEL = 0,
    IMAGE_UNIT_PERCENT = 1,
    IMAGE_UNIT_EM = 2,
  }
}
