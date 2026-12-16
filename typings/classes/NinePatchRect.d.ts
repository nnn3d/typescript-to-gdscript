// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** A control that displays a texture by keeping its corners intact, but tiling its edges and center. */
declare class NinePatchRect extends Control {
  /** The stretch mode to use for horizontal stretching/tiling. */
  axis_stretch_horizontal: _GDNativeEnums.NinePatchRect.AxisStretchMode;
  /** The stretch mode to use for vertical stretching/tiling. */
  axis_stretch_vertical: _GDNativeEnums.NinePatchRect.AxisStretchMode;
  /** If `true`, draw the panel's center. Else, only draw the 9-slice's borders. */
  draw_center: boolean;
  mouse_filter: _GDNativeEnums.Control.MouseFilter;
  /**
   * The height of the 9-slice's bottom row. A margin of 16 means the 9-slice's bottom corners and side will have a height of 16 pixels. You can set all 4 margin values individually to create panels with non-uniform borders.
   */
  patch_margin_bottom: int;
  /**
   * The width of the 9-slice's left column. A margin of 16 means the 9-slice's left corners and side will have a width of 16 pixels. You can set all 4 margin values individually to create panels with non-uniform borders.
   */
  patch_margin_left: int;
  /**
   * The width of the 9-slice's right column. A margin of 16 means the 9-slice's right corners and side will have a width of 16 pixels. You can set all 4 margin values individually to create panels with non-uniform borders.
   */
  patch_margin_right: int;
  /**
   * The height of the 9-slice's top row. A margin of 16 means the 9-slice's top corners and side will have a height of 16 pixels. You can set all 4 margin values individually to create panels with non-uniform borders.
   */
  patch_margin_top: int;
  /**
   * Rectangular region of the texture to sample from. If you're working with an atlas, use this property to define the area the 9-slice should use. All other properties are relative to this one. If the rect is empty, NinePatchRect will use the whole texture.
   */
  region_rect: Rect2;
  /** The node's texture resource. */
  texture: Texture2D | null;
  set_h_axis_stretch_mode(value: _GDNativeEnums.NinePatchRect.AxisStretchMode): void;
  get_h_axis_stretch_mode(): _GDNativeEnums.NinePatchRect.AxisStretchMode;
  set_v_axis_stretch_mode(value: _GDNativeEnums.NinePatchRect.AxisStretchMode): void;
  get_v_axis_stretch_mode(): _GDNativeEnums.NinePatchRect.AxisStretchMode;
  set_draw_center(value: boolean): void;
  is_draw_center_enabled(): boolean;
  set_region_rect(value: Rect2 | Rect2i): void;
  get_region_rect(): Rect2;
  set_texture(value: Texture2D | null): void;
  get_texture(): Texture2D | null;

  /** Returns the size of the margin on the specified {@link Side}. */
  get_patch_margin(margin: Side): int;
  /** Sets the size of the margin on the specified {@link Side} to `value` pixels. */
  set_patch_margin(margin: Side, value: int): void;

  /** Emitted when the node's texture changes. */
  texture_changed: Signal<[]>;

  // enum AxisStretchMode
  /** Stretches the center texture across the NinePatchRect. This may cause the texture to be distorted. */
  static readonly AXIS_STRETCH_MODE_STRETCH: _GDNativeEnums.NinePatchRect.AxisStretchMode;
  /**
   * Repeats the center texture across the NinePatchRect. This won't cause any visible distortion. The texture must be seamless for this to work without displaying artifacts between edges.
   */
  static readonly AXIS_STRETCH_MODE_TILE: _GDNativeEnums.NinePatchRect.AxisStretchMode;
  /**
   * Repeats the center texture across the NinePatchRect, but will also stretch the texture to make sure each tile is visible in full. This may cause the texture to be distorted, but less than {@link AXIS_STRETCH_MODE_STRETCH}. The texture must be seamless for this to work without displaying artifacts between edges.
   */
  static readonly AXIS_STRETCH_MODE_TILE_FIT: _GDNativeEnums.NinePatchRect.AxisStretchMode;
  static readonly AxisStretchMode: typeof _GDNativeEnums.NinePatchRect.AxisStretchMode;
  static readonly [__native_enum_qualifiers]: Record<"AxisStretchMode" | "FocusMode" | "FocusBehaviorRecursive" | "MouseBehaviorRecursive" | "CursorShape" | "LayoutPreset" | "LayoutPresetMode" | "SizeFlags" | "MouseFilter" | "GrowDirection" | "Anchor" | "LayoutDirection" | "TextDirection" | "TextureFilter" | "TextureRepeat" | "ClipChildrenMode" | "OversamplingWithScale" | "ProcessMode" | "ProcessThreadGroup" | "ProcessThreadMessages" | "PhysicsInterpolationMode" | "DuplicateFlags" | "InternalMode" | "AutoTranslateMode" | "ConnectFlags", true>;
}

declare interface NinePatchRect extends _GDGetClassStaticProps<typeof NinePatchRect> {}

declare namespace NinePatchRect {
  export type AxisStretchMode = _GDNativeEnums.NinePatchRect.AxisStretchMode;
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

declare namespace _GDNativeEnums.NinePatchRect {
  const enum AxisStretchMode {
    AXIS_STRETCH_MODE_STRETCH = 0,
    AXIS_STRETCH_MODE_TILE = 1,
    AXIS_STRETCH_MODE_TILE_FIT = 2,
  }
}
