// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** Base class to add support for specific image formats. */
declare class ImageFormatLoader extends RefCounted {

  // enum LoaderFlags
  /** Default loading behavior. No processing is applied to the image. */
  static readonly FLAG_NONE: int;
  /** If set, the image is converted from sRGB to linear encoding. */
  static readonly FLAG_FORCE_LINEAR: int;
  /**
   * If set, a predefined color map is applied to the image. Used when {@link ResourceImporterTexture.editor/convert_colors_with_editor_theme} is `true`.
   */
  static readonly FLAG_CONVERT_COLORS: int;
  static readonly LoaderFlags: typeof _GDNativeEnums.ImageFormatLoader.LoaderFlags;
  static readonly [__native_enum_qualifiers]: Record<"LoaderFlags" | "ConnectFlags", true>;
}

declare interface ImageFormatLoader extends _GDGetClassStaticProps<typeof ImageFormatLoader> {}

declare namespace ImageFormatLoader {
  export type LoaderFlags = _GDNativeEnums.ImageFormatLoader.LoaderFlags;
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}

declare namespace _GDNativeEnums.ImageFormatLoader {
  const enum LoaderFlags {
    FLAG_NONE = 0,
    FLAG_FORCE_LINEAR = 1,
    FLAG_CONVERT_COLORS = 2,
  }
}
