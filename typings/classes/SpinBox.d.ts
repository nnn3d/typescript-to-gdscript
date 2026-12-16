// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** An input field for numbers. */
declare class SpinBox extends Range {
  /** Changes the alignment of the underlying {@link LineEdit}. */
  alignment: HorizontalAlignment;
  /**
   * If `true`, the value will be rounded to a multiple of {@link custom_arrow_step} when interacting with the arrow buttons. Otherwise, increments the value by {@link custom_arrow_step} and then rounds it according to {@link Range.step}.
   */
  custom_arrow_round: boolean;
  /**
   * If not `0`, sets the step when interacting with the arrow buttons of the {@link SpinBox}.
   * **Note:** {@link Range.value} will still be rounded to a multiple of {@link Range.step}.
   */
  custom_arrow_step: float;
  /** If `true`, the {@link SpinBox} will be editable. Otherwise, it will be read only. */
  editable: boolean;
  /**
   * The formatting of the displayed numeric value, using the same rules as {@link String}'s `%` operator (see GDScript format strings ($DOCS_URL/tutorials/scripting/gdscript/gdscript_format_string.html)). If empty, the value is displayed with no special formatting. If the format string is invalid, the {@link SpinBox} will display `"<Invalid>"`, with the error message available as a configuration warning.
   * The following format strings can be used as examples:
   * - `"(%s)"` displays as a number in parentheses (e.g. `(6.9)`).
   * - `"%d ms"` displays as an integer with milliseconds unit (e.g. `420 ms`).
   * - `"%0.2f%%"` displays as a percentage, with 2 decimal places of precision (e.g. `21.37%`).
   */
  format: string;
  /**
   * Auto-translation mode for the {@link format}. Useful when the format has a word that can be translated.
   */
  format_auto_translate_mode: _GDNativeEnums.Node.AutoTranslateMode;
  /**
   * Plural version of {@link format}. Used only if {@link format} is not empty and {@link format_auto_translate_mode} is not disabled. If either {@link format} or this contain `%s` the other must also use it. See also {@link Object.tr_n}.
   */
  plural_format: string;
  /**
   * Adds the specified prefix string before the numerical value of the {@link SpinBox}. This is used only if {@link format} is empty.
   */
  prefix: string;
  /**
   * If `true`, the {@link SpinBox} will select the whole text when the {@link LineEdit} gains focus. Clicking the up and down arrows won't trigger this behavior.
   */
  select_all_on_focus: boolean;
  size_flags_vertical: int;
  step: float;
  /**
   * Adds the specified suffix string after the numerical value of the {@link SpinBox}. This is used only if {@link format} is empty.
   */
  suffix: string;
  /**
   * Sets the value of the {@link Range} for this {@link SpinBox} when the {@link LineEdit} text is *changed* instead of *submitted*. See {@link LineEdit.text_changed} and {@link LineEdit.text_submitted}.
   * **Note:** If set to `true`, this will interfere with entering mathematical expressions in the {@link SpinBox}. The {@link SpinBox} will try to evaluate the expression as you type, which means symbols like a trailing `+` are removed immediately by the expression being evaluated.
   */
  update_on_text_changed: boolean;
  set_horizontal_alignment(value: HorizontalAlignment): void;
  get_horizontal_alignment(): HorizontalAlignment;
  set_custom_arrow_round(value: boolean): void;
  is_custom_arrow_rounding(): boolean;
  set_custom_arrow_step(value: float): void;
  get_custom_arrow_step(): float;
  set_editable(value: boolean): void;
  is_editable(): boolean;
  set_format(value: string | NodePath): void;
  get_format(): string;
  set_format_auto_translate_mode(value: _GDNativeEnums.Node.AutoTranslateMode): void;
  get_format_auto_translate_mode(): _GDNativeEnums.Node.AutoTranslateMode;
  set_plural_format(value: string | NodePath): void;
  get_plural_format(): string;
  set_prefix(value: string | NodePath): void;
  get_prefix(): string;
  set_select_all_on_focus(value: boolean): void;
  is_select_all_on_focus(): boolean;
  set_suffix(value: string | NodePath): void;
  get_suffix(): string;
  set_update_on_text_changed(value: boolean): void;
  get_update_on_text_changed(): boolean;

  /**
   * Applies the current value of this {@link SpinBox}. This is equivalent to pressing `Enter` while editing the {@link LineEdit} used by the {@link SpinBox}. This will cause {@link LineEdit.text_submitted} to be emitted and its currently contained expression to be evaluated.
   */
  apply(): void;
  /**
   * Returns the {@link LineEdit} instance from this {@link SpinBox}. You can use it to access properties and methods of {@link LineEdit}.
   * **Warning:** This is a required internal node, removing and freeing it may cause a crash. If you wish to hide it or any of its children, use their {@link CanvasItem.visible} property.
   */
  get_line_edit(): LineEdit;
}

declare namespace SpinBox {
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
