// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** A node to draw lines behind moving objects. */
declare class Trail3D extends LineBase3D {
  /**
   * The color of the trail.
   * **Note:** Colors with values above `1.0` (overbright) are not supported.
   * **Note:** To have a visible effect on a {@link BaseMaterial3D}, {@link BaseMaterial3D.vertex_color_use_as_albedo} *must* be `true`. For a {@link ShaderMaterial}, `ALBEDO *= COLOR.rgb;` must be inserted in the shader's `fragment()` function. Otherwise, {@link color} will have no visible effect.
   */
  color: Color;
  /**
   * The color gradient over the trail length.
   * **Note:** Colors with values above `1.0` (overbright) are not supported.
   * **Note:** To have a visible effect on a {@link BaseMaterial3D}, {@link BaseMaterial3D.vertex_color_use_as_albedo} *must* be `true`. For a {@link ShaderMaterial}, `ALBEDO *= COLOR.rgb;` must be inserted in the shader's `fragment()` function. Otherwise, {@link color} will have no visible effect.
   */
  color_gradient: Gradient | null;
  /**
   * If `true`, the trail will generate new points from its head.
   * **Note:** Only one active trail is supported. Setting this property to `true` will cause the existing trail mesh to be cleared.
   */
  emitting: boolean;
  /** The lifetime of the trail when {@link limit_mode} is {@link LIMIT_MODE_LIFETIME}. */
  lifetime: float;
  /** Whether to limit the trail by lifetime or length. */
  limit_mode: _GDNativeEnums.Trail3D.LimitMode;
  /**
   * The material to assign to the trail mesh when {@link material_mode} is {@link LineBase3D.MATERIAL_MODE_CUSTOM}.
   * **Tip:** To preserve billboarding, use the following shader as a base:
   */
  material: ShaderMaterial | null;
  /** The material mode for the trail. */
  material_mode: _GDNativeEnums.LineBase3D.MaterialMode;
  /** The maximum length of the trail when {@link limit_mode} is {@link LIMIT_MODE_MAX_LENGTH}. */
  max_length: float;
  /**
   * Alignment of the trail. Possible options are {@link LineBase3D.MESH_ALIGNMENT_LOCAL} for a 3D line, and {@link LineBase3D.MESH_ALIGNMENT_BILLBOARD} for a billboarded line.
   */
  mesh_alignment: _GDNativeEnums.LineBase3D.MeshAlignment;
  /** Minimum required distance before adding a new section. */
  min_section_length: float;
  /** If `true`, pins the UVs to their positions in space. */
  pin_uv: boolean;
  /** How to tile the UVs across the length of the trail. */
  tiling_mode: _GDNativeEnums.LineBase3D.TilingMode;
  /** UV multiplier across the length of the trail. */
  tiling_multiplier: float;
  /** Width of the trail. */
  width: float;
  /** Width across the length of the trail. */
  width_curve: Curve | null;
  set_color(value: Color): void;
  get_color(): Color;
  set_color_gradient(value: Gradient | null): void;
  get_color_gradient(): Gradient | null;
  set_emitting(value: boolean): void;
  is_emitting(): boolean;
  set_lifetime(value: float): void;
  get_lifetime(): float;
  set_limit_mode(value: _GDNativeEnums.Trail3D.LimitMode): void;
  get_limit_mode(): _GDNativeEnums.Trail3D.LimitMode;
  set_material(value: ShaderMaterial | null): void;
  get_material(): ShaderMaterial | null;
  set_material_mode(value: _GDNativeEnums.LineBase3D.MaterialMode): void;
  get_material_mode(): _GDNativeEnums.LineBase3D.MaterialMode;
  set_max_length(value: float): void;
  get_max_length(): float;
  set_mesh_alignment(value: _GDNativeEnums.LineBase3D.MeshAlignment): void;
  get_mesh_alignment(): _GDNativeEnums.LineBase3D.MeshAlignment;
  set_min_section_length(value: float): void;
  get_min_section_length(): float;
  set_pin_uv(value: boolean): void;
  get_pin_uv(): boolean;
  set_tiling_mode(value: _GDNativeEnums.LineBase3D.TilingMode): void;
  get_tiling_mode(): _GDNativeEnums.LineBase3D.TilingMode;
  set_tiling_multiplier(value: float): void;
  get_tiling_multiplier(): float;
  set_width(value: float): void;
  get_width(): float;
  set_width_curve(value: Curve | null): void;
  get_width_curve(): Curve | null;

  /** Clears the trail. */
  clear(): void;
  /** Returns the current length of the trail. */
  get_current_length(): float;

  // enum LimitMode
  /** Limit the trail length in time. */
  static readonly LIMIT_MODE_LIFETIME: _GDNativeEnums.Trail3D.LimitMode;
  /** Limit the trail length in size. */
  static readonly LIMIT_MODE_MAX_LENGTH: _GDNativeEnums.Trail3D.LimitMode;
  /** Represents the size of the {@link LimitMode} enum. */
  static readonly LIMIT_MODE_MAX: _GDNativeEnums.Trail3D.LimitMode;
  static readonly LimitMode: typeof _GDNativeEnums.Trail3D.LimitMode;
  static readonly [__native_enum_qualifiers]: Record<"LimitMode" | "MeshAlignment" | "TilingMode" | "MaterialMode" | "ShadowCastingSetting" | "GIMode" | "LightmapScale" | "VisibilityRangeFadeMode" | "RotationEditMode" | "ProcessMode" | "ProcessThreadGroup" | "ProcessThreadMessages" | "PhysicsInterpolationMode" | "DuplicateFlags" | "InternalMode" | "AutoTranslateMode" | "ConnectFlags", true>;
}

declare interface Trail3D extends _GDGetClassStaticProps<typeof Trail3D> {}

declare namespace Trail3D {
  export type LimitMode = _GDNativeEnums.Trail3D.LimitMode;
  export type MeshAlignment = _GDNativeEnums.LineBase3D.MeshAlignment;
  export type TilingMode = _GDNativeEnums.LineBase3D.TilingMode;
  export type MaterialMode = _GDNativeEnums.LineBase3D.MaterialMode;
  export type ShadowCastingSetting = _GDNativeEnums.GeometryInstance3D.ShadowCastingSetting;
  export type GIMode = _GDNativeEnums.GeometryInstance3D.GIMode;
  export type LightmapScale = _GDNativeEnums.GeometryInstance3D.LightmapScale;
  export type VisibilityRangeFadeMode = _GDNativeEnums.GeometryInstance3D.VisibilityRangeFadeMode;
  export type RotationEditMode = _GDNativeEnums.Node3D.RotationEditMode;
  export type ProcessMode = _GDNativeEnums.Node.ProcessMode;
  export type ProcessThreadGroup = _GDNativeEnums.Node.ProcessThreadGroup;
  export type ProcessThreadMessages = _GDNativeEnums.Node.ProcessThreadMessages;
  export type PhysicsInterpolationMode = _GDNativeEnums.Node.PhysicsInterpolationMode;
  export type DuplicateFlags = _GDNativeEnums.Node.DuplicateFlags;
  export type InternalMode = _GDNativeEnums.Node.InternalMode;
  export type AutoTranslateMode = _GDNativeEnums.Node.AutoTranslateMode;
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}

declare namespace _GDNativeEnums.Trail3D {
  const enum LimitMode {
    LIMIT_MODE_LIFETIME = 0,
    LIMIT_MODE_MAX_LENGTH = 1,
    LIMIT_MODE_MAX = 2,
  }
}
