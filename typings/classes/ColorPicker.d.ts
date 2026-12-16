// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** A widget that provides an interface for selecting or modifying a color. */
declare class ColorPicker extends VBoxContainer {
  /**
   * If `true`, it's possible to add presets under Swatches. If `false`, the button to add presets is disabled.
   */
  can_add_swatches: boolean;
  /** The currently selected color. */
  color: Color;
  /** The currently selected color mode. */
  color_mode: _GDNativeEnums.ColorPicker.ColorModeType;
  /** If `true`, the color mode buttons are visible. */
  color_modes_visible: boolean;
  /**
   * If `true`, the color will apply only after the user releases the mouse button, otherwise it will apply immediately even in mouse motion event (which can cause performance issues).
   */
  deferred_mode: boolean;
  /** If `true`, shows an alpha channel slider (opacity). */
  edit_alpha: boolean;
  /**
   * If `true`, shows an intensity slider. The intensity is applied as follows: convert the color to linear encoding, multiply it by `2 ** intensity`, and then convert it back to nonlinear sRGB encoding.
   */
  edit_intensity: boolean;
  /** If `true`, the hex color code input field is visible. */
  hex_visible: boolean;
  /** The shape of the color space view. */
  picker_shape: _GDNativeEnums.ColorPicker.PickerShapeType;
  /** If `true`, the Swatches and Recent Colors presets are visible. */
  presets_visible: boolean;
  /** If `true`, the color sampler and color preview are visible. */
  sampler_visible: boolean;
  /** If `true`, the color sliders are visible. */
  sliders_visible: boolean;
  set_can_add_swatches(value: boolean): void;
  are_swatches_enabled(): boolean;
  set_pick_color(value: Color): void;
  get_pick_color(): Color;
  set_color_mode(value: _GDNativeEnums.ColorPicker.ColorModeType): void;
  get_color_mode(): _GDNativeEnums.ColorPicker.ColorModeType;
  set_modes_visible(value: boolean): void;
  are_modes_visible(): boolean;
  set_deferred_mode(value: boolean): void;
  is_deferred_mode(): boolean;
  set_edit_alpha(value: boolean): void;
  is_editing_alpha(): boolean;
  set_edit_intensity(value: boolean): void;
  is_editing_intensity(): boolean;
  set_hex_visible(value: boolean): void;
  is_hex_visible(): boolean;
  set_picker_shape(value: _GDNativeEnums.ColorPicker.PickerShapeType): void;
  get_picker_shape(): _GDNativeEnums.ColorPicker.PickerShapeType;
  set_presets_visible(value: boolean): void;
  are_presets_visible(): boolean;
  set_sampler_visible(value: boolean): void;
  is_sampler_visible(): boolean;
  set_sliders_visible(value: boolean): void;
  are_sliders_visible(): boolean;

  /**
   * Adds the given color to a list of color presets. The presets are displayed in the color picker and the user will be able to select them.
   * **Note:** The presets list is only for *this* color picker.
   */
  add_preset(color: Color): void;
  /**
   * Adds the given color to a list of color recent presets so that it can be picked later. Recent presets are the colors that were picked recently, a new preset is automatically created and added to recent presets when you pick a new color.
   * **Note:** The recent presets list is only for *this* color picker.
   */
  add_recent_preset(color: Color): void;
  /** Removes the given color from the list of color presets of this color picker. */
  erase_preset(color: Color): void;
  /** Removes the given color from the list of color recent presets of this color picker. */
  erase_recent_preset(color: Color): void;
  /** Returns the list of colors in the presets of the color picker. */
  get_presets(): PackedColorArray;
  /** Returns the list of colors in the recent presets of the color picker. */
  get_recent_presets(): PackedColorArray;

  /** Emitted when the color is changed. */
  color_changed: Signal<[Color]>;
  /** Emitted when a preset is added. */
  preset_added: Signal<[Color]>;
  /** Emitted when a preset is removed. */
  preset_removed: Signal<[Color]>;

  // enum ColorModeType
  /** Allows editing the color with Red/Green/Blue sliders in sRGB color space. */
  static readonly MODE_RGB: _GDNativeEnums.ColorPicker.ColorModeType;
  /** Allows editing the color with Hue/Saturation/Value sliders. */
  static readonly MODE_HSV: _GDNativeEnums.ColorPicker.ColorModeType;
  static readonly MODE_RAW: _GDNativeEnums.ColorPicker.ColorModeType;
  /** Allows editing the color with Red/Green/Blue sliders in linear color space. */
  static readonly MODE_LINEAR: _GDNativeEnums.ColorPicker.ColorModeType;
  /**
   * Allows editing the color with Hue/Saturation/Lightness sliders.
   * OKHSL is a new color space similar to HSL but that better match perception by leveraging the Oklab color space which is designed to be simple to use, while doing a good job at predicting perceived lightness, chroma and hue.
   * Okhsv and Okhsl color spaces (https://bottosson.github.io/posts/colorpicker/)
   */
  static readonly MODE_OKHSL: _GDNativeEnums.ColorPicker.ColorModeType;
  // enum PickerShapeType
  /** HSV Color Model rectangle color space. */
  static readonly SHAPE_HSV_RECTANGLE: _GDNativeEnums.ColorPicker.PickerShapeType;
  /** HSV Color Model rectangle color space with a wheel. */
  static readonly SHAPE_HSV_WHEEL: _GDNativeEnums.ColorPicker.PickerShapeType;
  /** HSV Color Model circle color space. Use Saturation as a radius. */
  static readonly SHAPE_VHS_CIRCLE: _GDNativeEnums.ColorPicker.PickerShapeType;
  /** HSL OK Color Model circle color space. */
  static readonly SHAPE_OKHSL_CIRCLE: _GDNativeEnums.ColorPicker.PickerShapeType;
  /**
   * The color space shape and the shape select button are hidden. Can't be selected from the shapes popup.
   */
  static readonly SHAPE_NONE: _GDNativeEnums.ColorPicker.PickerShapeType;
  /** OKHSL Color Model rectangle with constant lightness. */
  static readonly SHAPE_OK_HS_RECTANGLE: _GDNativeEnums.ColorPicker.PickerShapeType;
  /** OKHSL Color Model rectangle with constant saturation. */
  static readonly SHAPE_OK_HL_RECTANGLE: _GDNativeEnums.ColorPicker.PickerShapeType;
  static readonly ColorModeType: typeof _GDNativeEnums.ColorPicker.ColorModeType;
  static readonly PickerShapeType: typeof _GDNativeEnums.ColorPicker.PickerShapeType;
  static readonly [__native_enum_qualifiers]: Record<"ColorModeType" | "PickerShapeType" | "AlignmentMode" | "FocusMode" | "FocusBehaviorRecursive" | "MouseBehaviorRecursive" | "CursorShape" | "LayoutPreset" | "LayoutPresetMode" | "SizeFlags" | "MouseFilter" | "GrowDirection" | "Anchor" | "LayoutDirection" | "TextDirection" | "TextureFilter" | "TextureRepeat" | "ClipChildrenMode" | "OversamplingWithScale" | "ProcessMode" | "ProcessThreadGroup" | "ProcessThreadMessages" | "PhysicsInterpolationMode" | "DuplicateFlags" | "InternalMode" | "AutoTranslateMode" | "ConnectFlags", true>;
}

declare interface ColorPicker extends _GDGetClassStaticProps<typeof ColorPicker> {}

declare namespace ColorPicker {
  export type ColorModeType = _GDNativeEnums.ColorPicker.ColorModeType;
  export type PickerShapeType = _GDNativeEnums.ColorPicker.PickerShapeType;
  export type AlignmentMode = _GDNativeEnums.BoxContainer.AlignmentMode;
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

declare namespace _GDNativeEnums.ColorPicker {
  const enum ColorModeType {
    MODE_RGB = 0,
    MODE_HSV = 1,
    MODE_RAW = 2,
    MODE_LINEAR = 2,
    MODE_OKHSL = 3,
  }
  const enum PickerShapeType {
    SHAPE_HSV_RECTANGLE = 0,
    SHAPE_HSV_WHEEL = 1,
    SHAPE_VHS_CIRCLE = 2,
    SHAPE_OKHSL_CIRCLE = 3,
    SHAPE_NONE = 4,
    SHAPE_OK_HS_RECTANGLE = 5,
    SHAPE_OK_HL_RECTANGLE = 6,
  }
}
