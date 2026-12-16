// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** A baked signed distance field 3D particle collision shape affecting {@link GPUParticles3D} nodes. */
declare class GPUParticlesCollisionSDF3D extends GPUParticlesCollision3D {
  /**
   * The visual layers to account for when baking the particle collision SDF. Only {@link MeshInstance3D}s whose {@link VisualInstance3D.layers} match with this {@link bake_mask} will be included in the generated particle collision SDF. By default, all objects are taken into account for the particle collision SDF baking.
   */
  bake_mask: int;
  /**
   * The bake resolution to use for the signed distance field {@link texture}. The texture must be baked again for changes to the {@link resolution} property to be effective. Higher resolutions have a greater performance cost and take more time to bake. Higher resolutions also result in larger baked textures, leading to increased VRAM and storage space requirements. To improve performance and reduce bake times, use the lowest resolution possible for the object you're representing the collision of.
   */
  resolution: _GDNativeEnums.GPUParticlesCollisionSDF3D.Resolution;
  /**
   * The collision SDF's size in 3D units. To improve SDF quality, the {@link size} should be set as small as possible while covering the parts of the scene you need.
   */
  size: Vector3;
  /** The 3D texture representing the signed distance field. */
  texture: Texture3D | null;
  /**
   * The collision shape's thickness. Unlike other particle colliders, {@link GPUParticlesCollisionSDF3D} is actually hollow on the inside. {@link thickness} can be increased to prevent particles from tunneling through the collision shape at high speeds, or when the {@link GPUParticlesCollisionSDF3D} is moved.
   */
  thickness: float;
  set_bake_mask(value: int): void;
  get_bake_mask(): int;
  set_resolution(value: _GDNativeEnums.GPUParticlesCollisionSDF3D.Resolution): void;
  get_resolution(): _GDNativeEnums.GPUParticlesCollisionSDF3D.Resolution;
  set_size(value: Vector3 | Vector3i): void;
  get_size(): Vector3;
  set_texture(value: Texture3D | null): void;
  get_texture(): Texture3D | null;
  set_thickness(value: float): void;
  get_thickness(): float;

  /**
   * Returns whether or not the specified layer of the {@link bake_mask} is enabled, given a `layer_number` between 1 and 32.
   */
  get_bake_mask_value(layer_number: int): boolean;
  /**
   * Based on `value`, enables or disables the specified layer in the {@link bake_mask}, given a `layer_number` between 1 and 32.
   */
  set_bake_mask_value(layer_number: int, value: boolean): void;

  // enum Resolution
  /** Bake a 16×16×16 signed distance field. This is the fastest option, but also the least precise. */
  static readonly RESOLUTION_16: _GDNativeEnums.GPUParticlesCollisionSDF3D.Resolution;
  /** Bake a 32×32×32 signed distance field. */
  static readonly RESOLUTION_32: _GDNativeEnums.GPUParticlesCollisionSDF3D.Resolution;
  /** Bake a 64×64×64 signed distance field. */
  static readonly RESOLUTION_64: _GDNativeEnums.GPUParticlesCollisionSDF3D.Resolution;
  /** Bake a 128×128×128 signed distance field. */
  static readonly RESOLUTION_128: _GDNativeEnums.GPUParticlesCollisionSDF3D.Resolution;
  /** Bake a 256×256×256 signed distance field. */
  static readonly RESOLUTION_256: _GDNativeEnums.GPUParticlesCollisionSDF3D.Resolution;
  /** Bake a 512×512×512 signed distance field. This is the slowest option, but also the most precise. */
  static readonly RESOLUTION_512: _GDNativeEnums.GPUParticlesCollisionSDF3D.Resolution;
  /** Represents the size of the {@link Resolution} enum. */
  static readonly RESOLUTION_MAX: _GDNativeEnums.GPUParticlesCollisionSDF3D.Resolution;
  static readonly Resolution: typeof _GDNativeEnums.GPUParticlesCollisionSDF3D.Resolution;
  static readonly [__native_enum_qualifiers]: Record<"Resolution" | "RotationEditMode" | "ProcessMode" | "ProcessThreadGroup" | "ProcessThreadMessages" | "PhysicsInterpolationMode" | "DuplicateFlags" | "InternalMode" | "AutoTranslateMode" | "ConnectFlags", true>;
}

declare interface GPUParticlesCollisionSDF3D extends _GDGetClassStaticProps<typeof GPUParticlesCollisionSDF3D> {}

declare namespace GPUParticlesCollisionSDF3D {
  export type Resolution = _GDNativeEnums.GPUParticlesCollisionSDF3D.Resolution;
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

declare namespace _GDNativeEnums.GPUParticlesCollisionSDF3D {
  const enum Resolution {
    RESOLUTION_16 = 0,
    RESOLUTION_32 = 1,
    RESOLUTION_64 = 2,
    RESOLUTION_128 = 3,
    RESOLUTION_256 = 4,
    RESOLUTION_512 = 5,
    RESOLUTION_MAX = 6,
  }
}
