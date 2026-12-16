// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

declare class ImporterMeshInstance3D extends Node3D {
  cast_shadow: _GDNativeEnums.GeometryInstance3D.ShadowCastingSetting;
  layer_mask: int;
  mesh: ImporterMesh | null;
  skeleton_path: NodePath;
  skin: Skin | null;
  visibility_range_begin: float;
  visibility_range_begin_margin: float;
  visibility_range_end: float;
  visibility_range_end_margin: float;
  visibility_range_fade_mode: _GDNativeEnums.GeometryInstance3D.VisibilityRangeFadeMode;
  set_cast_shadows_setting(value: _GDNativeEnums.GeometryInstance3D.ShadowCastingSetting): void;
  get_cast_shadows_setting(): _GDNativeEnums.GeometryInstance3D.ShadowCastingSetting;
  set_layer_mask(value: int): void;
  get_layer_mask(): int;
  set_mesh(value: ImporterMesh | null): void;
  get_mesh(): ImporterMesh | null;
  set_skeleton_path(value: NodePath | string): void;
  get_skeleton_path(): NodePath;
  set_skin(value: Skin | null): void;
  get_skin(): Skin | null;
  set_visibility_range_begin(value: float): void;
  get_visibility_range_begin(): float;
  set_visibility_range_begin_margin(value: float): void;
  get_visibility_range_begin_margin(): float;
  set_visibility_range_end(value: float): void;
  get_visibility_range_end(): float;
  set_visibility_range_end_margin(value: float): void;
  get_visibility_range_end_margin(): float;
  set_visibility_range_fade_mode(value: _GDNativeEnums.GeometryInstance3D.VisibilityRangeFadeMode): void;
  get_visibility_range_fade_mode(): _GDNativeEnums.GeometryInstance3D.VisibilityRangeFadeMode;
}

declare namespace ImporterMeshInstance3D {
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
