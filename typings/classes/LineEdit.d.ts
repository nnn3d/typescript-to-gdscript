// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** An input field for single-line text. */
declare class LineEdit extends Control {
  /** The text's horizontal alignment. */
  alignment: HorizontalAlignment;
  /**
   * If `true` and {@link caret_mid_grapheme} is `false`, backspace deletes an entire composite character such as ❤️‍🩹, instead of deleting part of the composite character.
   */
  backspace_deletes_composite_character_enabled: boolean;
  /** If `true`, makes the caret blink. */
  caret_blink: boolean;
  /** The interval at which the caret blinks (in seconds). */
  caret_blink_interval: float;
  /**
   * The caret's column position inside the {@link LineEdit}. When set, the text may scroll to accommodate it.
   */
  caret_column: int;
  /** If `true`, the {@link LineEdit} will always show the caret, even if not editing or focus is lost. */
  caret_force_displayed: boolean;
  /**
   * Allow moving caret, selecting and removing the individual composite character components.
   * **Note:** `Backspace` is always removing individual composite character components.
   */
  caret_mid_grapheme: boolean;
  /**
   * If `true`, the {@link LineEdit} will show a clear button if {@link text} is not empty, which can be used to clear the text quickly.
   */
  clear_button_enabled: boolean;
  /** If `true`, the context menu will appear when right-clicked. */
  context_menu_enabled: boolean;
  /** If `true`, the selected text will be deselected when focus is lost. */
  deselect_on_focus_loss_enabled: boolean;
  /** If `true`, allow drag and drop of selected text. */
  drag_and_drop_selection_enabled: boolean;
  /** If `true`, control characters are displayed. */
  draw_control_chars: boolean;
  /** If `false`, existing text cannot be modified and new text cannot be added. */
  editable: boolean;
  /** If `true`, "Emoji and Symbols" menu is enabled. */
  emoji_menu_enabled: boolean;
  /**
   * If `true`, the {@link LineEdit} width will increase to stay longer than the {@link text}. It will **not** compress if the {@link text} is shortened.
   */
  expand_to_text_length: boolean;
  /** If `true`, the {@link LineEdit} doesn't display decoration. */
  flat: boolean;
  focus_mode: _GDNativeEnums.Control.FocusMode;
  /** Define the scaling behavior of the {@link right_icon} and the  button. */
  icon_expand_mode: _GDNativeEnums.LineEdit.ExpandMode;
  /**
   * If `true`, the {@link LineEdit} will not exit edit mode when text is submitted by pressing `ui_text_submit` action (by default: `Enter` or `Kp Enter`).
   */
  keep_editing_on_text_submit: boolean;
  /**
   * Language code used for line-breaking and text shaping algorithms. If left empty, the current locale is used instead.
   */
  language: string;
  /**
   * Maximum number of characters that can be entered inside the {@link LineEdit}. If `0`, there is no limit.
   * When a limit is defined, characters that would exceed {@link max_length} are truncated. This happens both for existing {@link text} contents when setting the max length, or for new text inserted in the {@link LineEdit}, including pasting.
   * If any input text is truncated, the {@link text_change_rejected} signal is emitted with the truncated substring as a parameter:
   */
  max_length: int;
  /**
   * If `false`, using middle mouse button to paste clipboard will be disabled.
   * **Note:** This method is only implemented on Linux.
   */
  middle_mouse_paste_enabled: boolean;
  mouse_default_cursor_shape: _GDNativeEnums.Control.CursorShape;
  /**
   * Text shown when the {@link LineEdit} is empty. It is **not** the {@link LineEdit}'s default value (see {@link text}).
   */
  placeholder_text: string;
  /**
   * Sets the icon that will appear in the right end of the {@link LineEdit} if there's no {@link text}, or always, if {@link clear_button_enabled} is set to `false`.
   */
  right_icon: Texture2D | null;
  /**
   * Scale ratio of the icon when {@link icon_expand_mode} is set to {@link EXPAND_MODE_FIT_TO_LINE_EDIT}.
   */
  right_icon_scale: float;
  /** If `true`, every character is replaced with the secret character (see {@link secret_character}). */
  secret: boolean;
  /**
   * The character to use to mask secret input. Only a single character can be used as the secret character. If it is longer than one character, only the first one will be used. If it is empty, a space will be used instead.
   */
  secret_character: string;
  /** If `true`, the {@link LineEdit} will select the whole text when it gains focus. */
  select_all_on_focus: boolean;
  /** If `false`, it's impossible to select the text using mouse nor keyboard. */
  selecting_enabled: boolean;
  /** If `true`, shortcut keys for context menu items are enabled, even if the context menu is disabled. */
  shortcut_keys_enabled: boolean;
  /** Set BiDi algorithm override for the structured text. */
  structured_text_bidi_override: _GDNativeEnums.TextServer.StructuredTextParser;
  /** Set additional options for BiDi override. */
  structured_text_bidi_override_options: Array<unknown>;
  /**
   * String value of the {@link LineEdit}.
   * **Note:** Changing text using this property won't emit the {@link text_changed} signal.
   */
  text: string;
  /** Base text writing direction. */
  text_direction: _GDNativeEnums.Control.TextDirection;
  /** If `true`, the native virtual keyboard is enabled on platforms that support it. */
  virtual_keyboard_enabled: boolean;
  /** If `true`, the native virtual keyboard is shown on focus events on platforms that support it. */
  virtual_keyboard_show_on_focus: boolean;
  /** Specifies the type of virtual keyboard to show. */
  virtual_keyboard_type: _GDNativeEnums.LineEdit.VirtualKeyboardType;
  set_horizontal_alignment(value: HorizontalAlignment): void;
  get_horizontal_alignment(): HorizontalAlignment;
  set_backspace_deletes_composite_character_enabled(value: boolean): void;
  is_backspace_deletes_composite_character_enabled(): boolean;
  set_caret_blink_enabled(value: boolean): void;
  is_caret_blink_enabled(): boolean;
  set_caret_blink_interval(value: float): void;
  get_caret_blink_interval(): float;
  set_caret_column(value: int): void;
  get_caret_column(): int;
  set_caret_force_displayed(value: boolean): void;
  is_caret_force_displayed(): boolean;
  set_caret_mid_grapheme_enabled(value: boolean): void;
  is_caret_mid_grapheme_enabled(): boolean;
  set_clear_button_enabled(value: boolean): void;
  is_clear_button_enabled(): boolean;
  set_context_menu_enabled(value: boolean): void;
  is_context_menu_enabled(): boolean;
  set_deselect_on_focus_loss_enabled(value: boolean): void;
  is_deselect_on_focus_loss_enabled(): boolean;
  set_drag_and_drop_selection_enabled(value: boolean): void;
  is_drag_and_drop_selection_enabled(): boolean;
  set_draw_control_chars(value: boolean): void;
  get_draw_control_chars(): boolean;
  set_editable(value: boolean): void;
  is_editable(): boolean;
  set_emoji_menu_enabled(value: boolean): void;
  is_emoji_menu_enabled(): boolean;
  set_expand_to_text_length_enabled(value: boolean): void;
  is_expand_to_text_length_enabled(): boolean;
  set_flat(value: boolean): void;
  is_flat(): boolean;
  set_icon_expand_mode(value: _GDNativeEnums.LineEdit.ExpandMode): void;
  get_icon_expand_mode(): _GDNativeEnums.LineEdit.ExpandMode;
  set_keep_editing_on_text_submit(value: boolean): void;
  is_editing_kept_on_text_submit(): boolean;
  set_language(value: string | NodePath): void;
  get_language(): string;
  set_max_length(value: int): void;
  get_max_length(): int;
  set_middle_mouse_paste_enabled(value: boolean): void;
  is_middle_mouse_paste_enabled(): boolean;
  set_placeholder(value: string | NodePath): void;
  get_placeholder(): string;
  set_right_icon(value: Texture2D | null): void;
  get_right_icon(): Texture2D | null;
  set_right_icon_scale(value: float): void;
  get_right_icon_scale(): float;
  set_secret(value: boolean): void;
  is_secret(): boolean;
  set_secret_character(value: string | NodePath): void;
  get_secret_character(): string;
  set_select_all_on_focus(value: boolean): void;
  is_select_all_on_focus(): boolean;
  set_selecting_enabled(value: boolean): void;
  is_selecting_enabled(): boolean;
  set_shortcut_keys_enabled(value: boolean): void;
  is_shortcut_keys_enabled(): boolean;
  set_structured_text_bidi_override(value: _GDNativeEnums.TextServer.StructuredTextParser): void;
  get_structured_text_bidi_override(): _GDNativeEnums.TextServer.StructuredTextParser;
  set_structured_text_bidi_override_options(value: Array<unknown> | PackedByteArray | PackedColorArray | PackedFloat32Array | PackedFloat64Array | PackedInt32Array | PackedInt64Array | PackedStringArray | PackedVector2Array | PackedVector3Array | PackedVector4Array): void;
  get_structured_text_bidi_override_options(): Array<unknown>;
  set_text(value: string | NodePath): void;
  get_text(): string;
  set_text_direction(value: _GDNativeEnums.Control.TextDirection): void;
  get_text_direction(): _GDNativeEnums.Control.TextDirection;
  set_virtual_keyboard_enabled(value: boolean): void;
  is_virtual_keyboard_enabled(): boolean;
  set_virtual_keyboard_show_on_focus(value: boolean): void;
  get_virtual_keyboard_show_on_focus(): boolean;
  set_virtual_keyboard_type(value: _GDNativeEnums.LineEdit.VirtualKeyboardType): void;
  get_virtual_keyboard_type(): _GDNativeEnums.LineEdit.VirtualKeyboardType;

  /**
   * Applies text from the Input Method Editor (https://en.wikipedia.org/wiki/Input_method) (IME) and closes the IME if it is open.
   */
  apply_ime(): void;
  /**
   * Closes the Input Method Editor (https://en.wikipedia.org/wiki/Input_method) (IME) if it is open. Any text in the IME will be lost.
   */
  cancel_ime(): void;
  /** Erases the {@link LineEdit}'s {@link text}. */
  clear(): void;
  /** Deletes one character at the caret's current position (equivalent to pressing `Delete`). */
  delete_char_at_caret(): void;
  /**
   * Deletes a section of the {@link text} going from position `from_column` to `to_column`. Both parameters should be within the text's length.
   */
  delete_text(from_column: int, to_column: int): void;
  /** Clears the current selection. */
  deselect(): void;
  /**
   * Allows entering edit mode whether the {@link LineEdit} is focused or not. If `hide_focus` is `true`, the focused state will not be shown (see {@link Control.grab_focus}).
   * See also {@link keep_editing_on_text_submit}.
   */
  edit(hide_focus?: boolean): void;
  /**
   * Returns the {@link PopupMenu} of this {@link LineEdit}. By default, this menu is displayed when right-clicking on the {@link LineEdit}.
   * You can add custom menu items or remove standard ones. Make sure your IDs don't conflict with the standard ones (see {@link MenuItems}). For example:
   * **Warning:** This is a required internal node, removing and freeing it may cause a crash. If you wish to hide it or any of its children, use their {@link Window.visible} property.
   */
  get_menu(): PopupMenu;
  /**
   * Returns the correct column at the end of a composite character like ❤️‍🩹 (mending heart; Unicode: `U+2764 U+FE0F U+200D U+1FA79`) which is comprised of more than one Unicode code point, if the caret is at the start of the composite character. Also returns the correct column with the caret at mid grapheme and for non-composite characters.
   * **Note:** To check at caret location use `get_next_composite_character_column(get_caret_column())`
   */
  get_next_composite_character_column(column: int): int;
  /**
   * Returns the correct column at the start of a composite character like ❤️‍🩹 (mending heart; Unicode: `U+2764 U+FE0F U+200D U+1FA79`) which is comprised of more than one Unicode code point, if the caret is at the end of the composite character. Also returns the correct column with the caret at mid grapheme and for non-composite characters.
   * **Note:** To check at caret location use `get_previous_composite_character_column(get_caret_column())`
   */
  get_previous_composite_character_column(column: int): int;
  /** Returns the scroll offset due to {@link caret_column}, as a number of characters. */
  get_scroll_offset(): float;
  /** Returns the text inside the selection. */
  get_selected_text(): string;
  /** Returns the selection begin column. */
  get_selection_from_column(): int;
  /** Returns the selection end column. */
  get_selection_to_column(): int;
  /**
   * Returns `true` if the user has text in the Input Method Editor (https://en.wikipedia.org/wiki/Input_method) (IME).
   */
  has_ime_text(): boolean;
  /** Returns `true` if a "redo" action is available. */
  has_redo(): boolean;
  /** Returns `true` if the user has selected text. */
  has_selection(): boolean;
  /** Returns `true` if an "undo" action is available. */
  has_undo(): boolean;
  /**
   * Inserts `text` at the caret. If the resulting value is longer than {@link max_length}, nothing happens.
   */
  insert_text_at_caret(text: string | NodePath): void;
  /** Returns whether the {@link LineEdit} is being edited. */
  is_editing(): boolean;
  /**
   * Returns whether the menu is visible. Use this instead of `get_menu().visible` to improve performance (so the creation of the menu is avoided).
   */
  is_menu_visible(): boolean;
  /** Executes a given action as defined in the {@link MenuItems} enum. */
  menu_option(option: int): void;
  /**
   * Selects characters inside {@link LineEdit} between `from` and `to`. By default, `from` is at the beginning and `to` at the end.
   */
  select(from_?: int, to?: int): void;
  /** Selects the whole {@link String}. */
  select_all(): void;
  /** Allows exiting edit mode while preserving focus. */
  unedit(): void;

  /** Emitted when the {@link LineEdit} switches in or out of edit mode. */
  editing_toggled: Signal<[boolean]>;
  /**
   * Emitted when appending text that overflows the {@link max_length}. The appended text is truncated to fit {@link max_length}, and the part that couldn't fit is passed as the `rejected_substring` argument.
   */
  text_change_rejected: Signal<[string]>;
  /** Emitted when the text changes. */
  text_changed: Signal<[string]>;
  /**
   * Emitted when the user presses the `ui_text_submit` action (by default: `Enter` or `Kp Enter`) while the {@link LineEdit} has focus.
   */
  text_submitted: Signal<[string]>;

  // enum MenuItems
  /** Cuts (copies and clears) the selected text. */
  static readonly MENU_CUT: _GDNativeEnums.LineEdit.MenuItems;
  /** Copies the selected text. */
  static readonly MENU_COPY: _GDNativeEnums.LineEdit.MenuItems;
  /**
   * Pastes the clipboard text over the selected text (or at the caret's position).
   * Non-printable escape characters are automatically stripped from the OS clipboard via {@link String.strip_escapes}.
   */
  static readonly MENU_PASTE: _GDNativeEnums.LineEdit.MenuItems;
  /** Erases the whole {@link LineEdit} text. */
  static readonly MENU_CLEAR: _GDNativeEnums.LineEdit.MenuItems;
  /** Selects the whole {@link LineEdit} text. */
  static readonly MENU_SELECT_ALL: _GDNativeEnums.LineEdit.MenuItems;
  /** Undoes the previous action. */
  static readonly MENU_UNDO: _GDNativeEnums.LineEdit.MenuItems;
  /** Reverse the last undo action. */
  static readonly MENU_REDO: _GDNativeEnums.LineEdit.MenuItems;
  /** ID of "Text Writing Direction" submenu. */
  static readonly MENU_SUBMENU_TEXT_DIR: _GDNativeEnums.LineEdit.MenuItems;
  /** Sets text direction to inherited. */
  static readonly MENU_DIR_INHERITED: _GDNativeEnums.LineEdit.MenuItems;
  /** Sets text direction to automatic. */
  static readonly MENU_DIR_AUTO: _GDNativeEnums.LineEdit.MenuItems;
  /** Sets text direction to left-to-right. */
  static readonly MENU_DIR_LTR: _GDNativeEnums.LineEdit.MenuItems;
  /** Sets text direction to right-to-left. */
  static readonly MENU_DIR_RTL: _GDNativeEnums.LineEdit.MenuItems;
  /** Toggles control character display. */
  static readonly MENU_DISPLAY_UCC: _GDNativeEnums.LineEdit.MenuItems;
  /** ID of "Insert Control Character" submenu. */
  static readonly MENU_SUBMENU_INSERT_UCC: _GDNativeEnums.LineEdit.MenuItems;
  /** Inserts left-to-right mark (LRM) character. */
  static readonly MENU_INSERT_LRM: _GDNativeEnums.LineEdit.MenuItems;
  /** Inserts right-to-left mark (RLM) character. */
  static readonly MENU_INSERT_RLM: _GDNativeEnums.LineEdit.MenuItems;
  /** Inserts start of left-to-right embedding (LRE) character. */
  static readonly MENU_INSERT_LRE: _GDNativeEnums.LineEdit.MenuItems;
  /** Inserts start of right-to-left embedding (RLE) character. */
  static readonly MENU_INSERT_RLE: _GDNativeEnums.LineEdit.MenuItems;
  /** Inserts start of left-to-right override (LRO) character. */
  static readonly MENU_INSERT_LRO: _GDNativeEnums.LineEdit.MenuItems;
  /** Inserts start of right-to-left override (RLO) character. */
  static readonly MENU_INSERT_RLO: _GDNativeEnums.LineEdit.MenuItems;
  /** Inserts pop direction formatting (PDF) character. */
  static readonly MENU_INSERT_PDF: _GDNativeEnums.LineEdit.MenuItems;
  /** Inserts Arabic letter mark (ALM) character. */
  static readonly MENU_INSERT_ALM: _GDNativeEnums.LineEdit.MenuItems;
  /** Inserts left-to-right isolate (LRI) character. */
  static readonly MENU_INSERT_LRI: _GDNativeEnums.LineEdit.MenuItems;
  /** Inserts right-to-left isolate (RLI) character. */
  static readonly MENU_INSERT_RLI: _GDNativeEnums.LineEdit.MenuItems;
  /** Inserts first strong isolate (FSI) character. */
  static readonly MENU_INSERT_FSI: _GDNativeEnums.LineEdit.MenuItems;
  /** Inserts pop direction isolate (PDI) character. */
  static readonly MENU_INSERT_PDI: _GDNativeEnums.LineEdit.MenuItems;
  /** Inserts zero width joiner (ZWJ) character. */
  static readonly MENU_INSERT_ZWJ: _GDNativeEnums.LineEdit.MenuItems;
  /** Inserts zero width non-joiner (ZWNJ) character. */
  static readonly MENU_INSERT_ZWNJ: _GDNativeEnums.LineEdit.MenuItems;
  /** Inserts word joiner (WJ) character. */
  static readonly MENU_INSERT_WJ: _GDNativeEnums.LineEdit.MenuItems;
  /** Inserts soft hyphen (SHY) character. */
  static readonly MENU_INSERT_SHY: _GDNativeEnums.LineEdit.MenuItems;
  /** Opens system emoji and symbol picker. */
  static readonly MENU_EMOJI_AND_SYMBOL: _GDNativeEnums.LineEdit.MenuItems;
  /** Represents the size of the {@link MenuItems} enum. */
  static readonly MENU_MAX: _GDNativeEnums.LineEdit.MenuItems;
  // enum VirtualKeyboardType
  /** Default text virtual keyboard. */
  static readonly KEYBOARD_TYPE_DEFAULT: _GDNativeEnums.LineEdit.VirtualKeyboardType;
  /** Multiline virtual keyboard. */
  static readonly KEYBOARD_TYPE_MULTILINE: _GDNativeEnums.LineEdit.VirtualKeyboardType;
  /** Virtual number keypad, useful for PIN entry. */
  static readonly KEYBOARD_TYPE_NUMBER: _GDNativeEnums.LineEdit.VirtualKeyboardType;
  /** Virtual number keypad, useful for entering fractional numbers. */
  static readonly KEYBOARD_TYPE_NUMBER_DECIMAL: _GDNativeEnums.LineEdit.VirtualKeyboardType;
  /** Virtual phone number keypad. */
  static readonly KEYBOARD_TYPE_PHONE: _GDNativeEnums.LineEdit.VirtualKeyboardType;
  /** Virtual keyboard with additional keys to assist with typing email addresses. */
  static readonly KEYBOARD_TYPE_EMAIL_ADDRESS: _GDNativeEnums.LineEdit.VirtualKeyboardType;
  /**
   * Virtual keyboard for entering a password. On most platforms, this should disable autocomplete and autocapitalization.
   * **Note:** This is not supported on Web. Instead, this behaves identically to {@link KEYBOARD_TYPE_DEFAULT}.
   */
  static readonly KEYBOARD_TYPE_PASSWORD: _GDNativeEnums.LineEdit.VirtualKeyboardType;
  /** Virtual keyboard with additional keys to assist with typing URLs. */
  static readonly KEYBOARD_TYPE_URL: _GDNativeEnums.LineEdit.VirtualKeyboardType;
  // enum ExpandMode
  /** Use the original size for the right icon. */
  static readonly EXPAND_MODE_ORIGINAL_SIZE: _GDNativeEnums.LineEdit.ExpandMode;
  /** Scale the right icon's size to match the size of the text. */
  static readonly EXPAND_MODE_FIT_TO_TEXT: _GDNativeEnums.LineEdit.ExpandMode;
  /** Scale the right icon to fit the LineEdit. */
  static readonly EXPAND_MODE_FIT_TO_LINE_EDIT: _GDNativeEnums.LineEdit.ExpandMode;
  static readonly MenuItems: typeof _GDNativeEnums.LineEdit.MenuItems;
  static readonly VirtualKeyboardType: typeof _GDNativeEnums.LineEdit.VirtualKeyboardType;
  static readonly ExpandMode: typeof _GDNativeEnums.LineEdit.ExpandMode;
  static readonly [__native_enum_qualifiers]: Record<"MenuItems" | "VirtualKeyboardType" | "ExpandMode" | "FocusMode" | "FocusBehaviorRecursive" | "MouseBehaviorRecursive" | "CursorShape" | "LayoutPreset" | "LayoutPresetMode" | "SizeFlags" | "MouseFilter" | "GrowDirection" | "Anchor" | "LayoutDirection" | "TextDirection" | "TextureFilter" | "TextureRepeat" | "ClipChildrenMode" | "OversamplingWithScale" | "ProcessMode" | "ProcessThreadGroup" | "ProcessThreadMessages" | "PhysicsInterpolationMode" | "DuplicateFlags" | "InternalMode" | "AutoTranslateMode" | "ConnectFlags", true>;
}

declare interface LineEdit extends _GDGetClassStaticProps<typeof LineEdit> {}

declare namespace LineEdit {
  export type MenuItems = _GDNativeEnums.LineEdit.MenuItems;
  export type VirtualKeyboardType = _GDNativeEnums.LineEdit.VirtualKeyboardType;
  export type ExpandMode = _GDNativeEnums.LineEdit.ExpandMode;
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

declare namespace _GDNativeEnums.LineEdit {
  const enum MenuItems {
    MENU_CUT = 0,
    MENU_COPY = 1,
    MENU_PASTE = 2,
    MENU_CLEAR = 3,
    MENU_SELECT_ALL = 4,
    MENU_UNDO = 5,
    MENU_REDO = 6,
    MENU_SUBMENU_TEXT_DIR = 7,
    MENU_DIR_INHERITED = 8,
    MENU_DIR_AUTO = 9,
    MENU_DIR_LTR = 10,
    MENU_DIR_RTL = 11,
    MENU_DISPLAY_UCC = 12,
    MENU_SUBMENU_INSERT_UCC = 13,
    MENU_INSERT_LRM = 14,
    MENU_INSERT_RLM = 15,
    MENU_INSERT_LRE = 16,
    MENU_INSERT_RLE = 17,
    MENU_INSERT_LRO = 18,
    MENU_INSERT_RLO = 19,
    MENU_INSERT_PDF = 20,
    MENU_INSERT_ALM = 21,
    MENU_INSERT_LRI = 22,
    MENU_INSERT_RLI = 23,
    MENU_INSERT_FSI = 24,
    MENU_INSERT_PDI = 25,
    MENU_INSERT_ZWJ = 26,
    MENU_INSERT_ZWNJ = 27,
    MENU_INSERT_WJ = 28,
    MENU_INSERT_SHY = 29,
    MENU_EMOJI_AND_SYMBOL = 30,
    MENU_MAX = 31,
  }
  const enum VirtualKeyboardType {
    KEYBOARD_TYPE_DEFAULT = 0,
    KEYBOARD_TYPE_MULTILINE = 1,
    KEYBOARD_TYPE_NUMBER = 2,
    KEYBOARD_TYPE_NUMBER_DECIMAL = 3,
    KEYBOARD_TYPE_PHONE = 4,
    KEYBOARD_TYPE_EMAIL_ADDRESS = 5,
    KEYBOARD_TYPE_PASSWORD = 6,
    KEYBOARD_TYPE_URL = 7,
  }
  const enum ExpandMode {
    EXPAND_MODE_ORIGINAL_SIZE = 0,
    EXPAND_MODE_FIT_TO_TEXT = 1,
    EXPAND_MODE_FIT_TO_LINE_EDIT = 2,
  }
}
