// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** A base class to draw a 3D line in space. */
declare class LineBase3D extends GeometryInstance3D {

  // enum MeshAlignment
  /** Align the line normal to the local Y axis of the line node. */
  static readonly MESH_ALIGNMENT_LOCAL: _GDNativeEnums.LineBase3D.MeshAlignment;
  /**
   * Align the normal of each section of the LineBase3D to face the camera.
   * See also {@link SpriteBase3D.billboard} and {@link BaseMaterial3D.BillboardMode}
   */
  static readonly MESH_ALIGNMENT_BILLBOARD: _GDNativeEnums.LineBase3D.MeshAlignment;
  /** Represents the size of the {@link MeshAlignment} enum. */
  static readonly MESH_ALIGNMENT_MAX: _GDNativeEnums.LineBase3D.MeshAlignment;
  // enum TilingMode
  /** Assign UVs from `0` to `1` across the length of the line. */
  static readonly TILING_MODE_STRETCH: _GDNativeEnums.LineBase3D.TilingMode;
  /** Assign UVs from `0` to current length, across the length of the line. */
  static readonly TILING_MODE_TILE: _GDNativeEnums.LineBase3D.TilingMode;
  /** Represents the size of the {@link TilingMode} enum. */
  static readonly TILING_MAX: _GDNativeEnums.LineBase3D.TilingMode;
  // enum MaterialMode
  /** Assign a built-in mix material to the line. */
  static readonly MATERIAL_MODE_MIX: _GDNativeEnums.LineBase3D.MaterialMode;
  /** Assign a built-in additive material to the line. */
  static readonly MATERIAL_MODE_ADD: _GDNativeEnums.LineBase3D.MaterialMode;
  /** Assign a custom material to the line. */
  static readonly MATERIAL_MODE_CUSTOM: _GDNativeEnums.LineBase3D.MaterialMode;
  /** Represents the size of the {@link MaterialMode} enum. */
  static readonly MATERIAL_MODE_MAX: _GDNativeEnums.LineBase3D.MaterialMode;
  static readonly MeshAlignment: typeof _GDNativeEnums.LineBase3D.MeshAlignment;
  static readonly TilingMode: typeof _GDNativeEnums.LineBase3D.TilingMode;
  static readonly MaterialMode: typeof _GDNativeEnums.LineBase3D.MaterialMode;
  static readonly [__native_enum_qualifiers]: Record<"MeshAlignment" | "TilingMode" | "MaterialMode" | "ShadowCastingSetting" | "GIMode" | "LightmapScale" | "VisibilityRangeFadeMode" | "RotationEditMode" | "ProcessMode" | "ProcessThreadGroup" | "ProcessThreadMessages" | "PhysicsInterpolationMode" | "DuplicateFlags" | "InternalMode" | "AutoTranslateMode" | "ConnectFlags", true>;
}

declare interface LineBase3D extends _GDGetClassStaticProps<typeof LineBase3D> {}

declare namespace LineBase3D {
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

declare namespace _GDNativeEnums.LineBase3D {
  const enum MeshAlignment {
    MESH_ALIGNMENT_LOCAL = 0,
    MESH_ALIGNMENT_BILLBOARD = 1,
    MESH_ALIGNMENT_MAX = 2,
  }
  const enum TilingMode {
    TILING_MODE_STRETCH = 0,
    TILING_MODE_TILE = 1,
    TILING_MAX = 2,
  }
  const enum MaterialMode {
    MATERIAL_MODE_MIX = 0,
    MATERIAL_MODE_ADD = 1,
    MATERIAL_MODE_CUSTOM = 2,
    MATERIAL_MODE_MAX = 3,
  }
}
