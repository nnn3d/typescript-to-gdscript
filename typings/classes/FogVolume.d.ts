// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** A region that contributes to the default volumetric fog from the world environment. */
declare class FogVolume extends VisualInstance3D {
  /**
   * The {@link Material} used by the {@link FogVolume}. Can be either a built-in {@link FogMaterial} or a custom {@link ShaderMaterial}.
   */
  material: Material | null;
  /**
   * The shape of the {@link FogVolume}. This can be set to either {@link RenderingServer.FOG_VOLUME_SHAPE_ELLIPSOID}, {@link RenderingServer.FOG_VOLUME_SHAPE_CONE}, {@link RenderingServer.FOG_VOLUME_SHAPE_CYLINDER}, {@link RenderingServer.FOG_VOLUME_SHAPE_BOX} or {@link RenderingServer.FOG_VOLUME_SHAPE_WORLD}.
   */
  shape: _GDNativeEnums.RenderingServer.FogVolumeShape;
  /**
   * The size of the {@link FogVolume} when {@link shape} is {@link RenderingServer.FOG_VOLUME_SHAPE_ELLIPSOID}, {@link RenderingServer.FOG_VOLUME_SHAPE_CONE}, {@link RenderingServer.FOG_VOLUME_SHAPE_CYLINDER} or {@link RenderingServer.FOG_VOLUME_SHAPE_BOX}.
   * **Note:** Thin fog volumes may appear to flicker when the camera moves or rotates. This can be alleviated by increasing {@link ProjectSettings.rendering/environment/volumetric_fog/volume_depth} (at a performance cost) or by decreasing {@link Environment.volumetric_fog_length} (at no performance cost, but at the cost of lower fog range). Alternatively, the {@link FogVolume} can be made thicker and use a lower density in the {@link material}.
   * **Note:** If {@link shape} is {@link RenderingServer.FOG_VOLUME_SHAPE_CONE} or {@link RenderingServer.FOG_VOLUME_SHAPE_CYLINDER}, the cone/cylinder will be adjusted to fit within the size. Non-uniform scaling of cone/cylinder shapes via the {@link size} property is not supported, but you can scale the {@link FogVolume} node instead.
   */
  size: Vector3;
  set_material(value: Material | null): void;
  get_material(): Material | null;
  set_shape(value: _GDNativeEnums.RenderingServer.FogVolumeShape): void;
  get_shape(): _GDNativeEnums.RenderingServer.FogVolumeShape;
  set_size(value: Vector3 | Vector3i): void;
  get_size(): Vector3;
}

declare namespace FogVolume {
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
