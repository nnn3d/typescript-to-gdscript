// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/**
 * A resource class for managing a palette of colors, which can be loaded and saved using {@link ColorPicker}.
 */
declare class ColorPalette extends Resource {
  /** A {@link PackedColorArray} containing the colors in the palette. */
  colors: PackedColorArray;
  set_colors(value: PackedColorArray | Array<unknown>): void;
  get_colors(): PackedColorArray;
}

declare namespace ColorPalette {
  export type DeepDuplicateMode = _GDNativeEnums.Resource.DeepDuplicateMode;
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}
