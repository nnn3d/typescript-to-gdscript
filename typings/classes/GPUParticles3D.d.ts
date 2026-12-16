// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** A 3D particle emitter. */
declare class GPUParticles3D extends GeometryInstance3D {
  /**
   * The number of particles to emit in one emission cycle. The effective emission rate is `(amount * amount_ratio) / lifetime` particles per second. Higher values will increase GPU requirements, even if not all particles are visible at a given time or if {@link amount_ratio} is decreased.
   * **Note:** Changing this value will cause the particle system to restart. To avoid this, change {@link amount_ratio} instead.
   */
  amount: int;
  /**
   * The ratio of particles that should actually be emitted. If set to a value lower than `1.0`, this will set the amount of emitted particles throughout the lifetime to `amount * amount_ratio`. Unlike changing {@link amount}, changing {@link amount_ratio} while emitting does not affect already-emitted particles and doesn't cause the particle system to restart. {@link amount_ratio} can be used to create effects that make the number of emitted particles vary over time.
   * **Note:** Reducing the {@link amount_ratio} has no performance benefit, since resources need to be allocated and processed for the total {@link amount} of particles regardless of the {@link amount_ratio}. If you don't intend to change the number of particles emitted while the particles are emitting, make sure {@link amount_ratio} is set to `1` and change {@link amount} to your liking instead.
   */
  amount_ratio: float;
  /**
   * The base diameter for particle collision in meters. If particles appear to sink into the ground when colliding, increase this value. If particles appear to float when colliding, decrease this value. Only effective if {@link ParticleProcessMaterial.collision_mode} is {@link ParticleProcessMaterial.COLLISION_RIGID} or {@link ParticleProcessMaterial.COLLISION_HIDE_ON_CONTACT}.
   * **Note:** Particles always have a spherical collision shape.
   */
  collision_base_size: float;
  /**
   * Particle draw order.
   * **Note:** {@link DRAW_ORDER_INDEX} is the only option that supports motion vectors for effects like TAA. It is suggested to use this draw order if the particles are opaque to fix ghosting artifacts.
   */
  draw_order: _GDNativeEnums.GPUParticles3D.DrawOrder;
  /** {@link Mesh} that is drawn for the first draw pass. */
  draw_pass_1: Mesh | null;
  /** {@link Mesh} that is drawn for the second draw pass. */
  draw_pass_2: Mesh | null;
  /** {@link Mesh} that is drawn for the third draw pass. */
  draw_pass_3: Mesh | null;
  /** {@link Mesh} that is drawn for the fourth draw pass. */
  draw_pass_4: Mesh | null;
  /** The number of draw passes when rendering particles. */
  draw_passes: int;
  /**
   * Defines a skin to use with particle trails when {@link trail_enabled} is enabled. It will apply this skin to a skinned mesh assigned as a draw pass. This should be left empty if using {@link RibbonTrailMesh} or {@link TubeTrailMesh}.
   * **Note:** Bones will be positioned in the trail in order based on the ID of the bone, no matter their position in the skeleton. Bone `0`, followed by Bone `1`, followed by Bone `2`, etc. When making a skinned mesh for this purpose, care should be taken that the bones are evenly spaced and facing away from the following bone, or the result will look incorrect. This means that if each parent bone points toward its child, that is 180 degrees off from what it should be, and could result in a trail that looks "inside-out."
   */
  draw_skin: Skin | null;
  /**
   * If `true`, particles are being emitted. {@link emitting} can be used to start and stop particles from emitting. However, if {@link one_shot} is `true` setting {@link emitting} to `true` will not restart the emission cycle unless all active particles have finished processing. Use the {@link finished} signal to be notified once all active particles finish processing.
   * **Note:** For {@link one_shot} emitters, due to the particles being computed on the GPU, there may be a short period after receiving the {@link finished} signal during which setting this to `true` will not restart the emission cycle.
   * **Tip:** If your {@link one_shot} emitter needs to immediately restart emitting particles once {@link finished} signal is received, consider calling {@link restart} instead of setting {@link emitting}.
   */
  emitting: boolean;
  /**
   * Time ratio between each emission. If `0`, particles are emitted continuously. If `1`, all particles are emitted simultaneously.
   */
  explosiveness: float;
  /**
   * The particle system's frame rate is fixed to a value. For example, changing the value to 2 will make the particles render at 2 frames per second. Note this does not slow down the simulation of the particle system itself.
   */
  fixed_fps: int;
  /** If `true`, results in fractional delta calculation which has a smoother particles display effect. */
  fract_delta: boolean;
  /**
   * Causes all the particles in this node to interpolate towards the end of their lifetime.
   * **Note:** This only works when used with a {@link ParticleProcessMaterial}. It needs to be manually implemented for custom process shaders.
   */
  interp_to_end: float;
  /**
   * Enables particle interpolation, which makes the particle movement smoother when their {@link fixed_fps} is lower than the screen refresh rate.
   */
  interpolate: boolean;
  /**
   * The amount of time each particle will exist (in seconds). The effective emission rate is `(amount * amount_ratio) / lifetime` particles per second.
   */
  lifetime: float;
  /**
   * If `true`, particles use the parent node's coordinate space (known as local coordinates). This will cause particles to move and rotate along the {@link GPUParticles3D} node (and its parents) when it is moved or rotated. If `false`, particles use global coordinates; they will not move or rotate along the {@link GPUParticles3D} node (and its parents) when it is moved or rotated.
   */
  local_coords: boolean;
  /** If `true`, only the number of particles equal to {@link amount} will be emitted. */
  one_shot: boolean;
  /**
   * Amount of time to preprocess the particles before animation starts. Lets you start the animation some time after particles have started emitting.
   * **Note:** This can be very expensive if set to a high number as it requires running the particle shader a number of times equal to the {@link fixed_fps} (or 30, if {@link fixed_fps} is 0) for every second. In extreme cases it can even lead to a GPU crash due to the volume of work done in a single frame.
   */
  preprocess: float;
  /**
   * {@link Material} for processing particles. Can be a {@link ParticleProcessMaterial} or a {@link ShaderMaterial}.
   */
  process_material: Material | null;
  /** Emission randomness ratio. */
  randomness: float;
  /**
   * Sets the random seed used by the particle system. Only effective if {@link use_fixed_seed} is `true`.
   */
  seed: int;
  /** Speed scaling ratio. A value of `0` can be used to pause the particles. */
  speed_scale: float;
  /**
   * Path to another {@link GPUParticles3D} node that will be used as a subemitter (see {@link ParticleProcessMaterial.sub_emitter_mode}). Subemitters can be used to achieve effects such as fireworks, sparks on collision, bubbles popping into water drops, and more.
   * **Note:** When {@link sub_emitter} is set, the target {@link GPUParticles3D} node will no longer emit particles on its own.
   */
  sub_emitter: NodePath;
  /**
   * If `true`, enables particle trails using a mesh skinning system. Designed to work with {@link RibbonTrailMesh} and {@link TubeTrailMesh} or with a custom skinned mesh if {@link draw_skin} is set.
   * **Note:** {@link BaseMaterial3D.use_particle_trails} must also be enabled on the particle mesh's material. Otherwise, setting {@link trail_enabled} to `true` will have no effect.
   * **Note:** Unlike {@link GPUParticles2D}, the number of trail sections and subdivisions is set in the {@link RibbonTrailMesh} or the {@link TubeTrailMesh}'s properties. If {@link draw_skin} is set, the number of trail sections will be based on the number of bones in the skin.
   */
  trail_enabled: boolean;
  /**
   * The amount of time the particle's trail should represent (in seconds). Only effective if {@link trail_enabled} is `true`.
   */
  trail_lifetime: float;
  /** The alignment of particles. Use this for billboarding and aligning to velocity. */
  transform_align: _GDNativeEnums.GPUParticles3D.TransformAlign;
  /**
   * When using transform align local billboard, which axis to use for the billboarding. Supports only X or Y.
   */
  transform_align_axis: _GDNativeEnums.RenderingServer.ParticlesTransformAlignAxis;
  /** In the case of billboarded particles, which custom channel to read from to calculate their angle. */
  transform_align_channel_filter: _GDNativeEnums.RenderingServer.ParticlesTransformAlignCustomSrc;
  /**
   * If `true`, particles will use the same seed for every simulation using the seed defined in {@link seed}. This is useful for situations where the visual outcome should be consistent across replays, for example when using Movie Maker mode.
   */
  use_fixed_seed: boolean;
  /**
   * The {@link AABB} that determines the node's region which needs to be visible on screen for the particle system to be active. {@link GeometryInstance3D.extra_cull_margin} is added on each of the AABB's axes. Particle collisions and attraction will only occur within this area.
   * Grow the box if particles suddenly appear/disappear when the node enters/exits the screen. The {@link AABB} can be grown via code or with the **Particles → Generate AABB** editor tool.
   * **Note:** {@link visibility_aabb} is overridden by {@link GeometryInstance3D.custom_aabb} if that property is set to a non-default value.
   */
  visibility_aabb: AABB;
  set_amount(value: int): void;
  get_amount(): int;
  set_amount_ratio(value: float): void;
  get_amount_ratio(): float;
  set_collision_base_size(value: float): void;
  get_collision_base_size(): float;
  set_draw_order(value: _GDNativeEnums.GPUParticles3D.DrawOrder): void;
  get_draw_order(): _GDNativeEnums.GPUParticles3D.DrawOrder;
  set_draw_passes(value: int): void;
  get_draw_passes(): int;
  set_skin(value: Skin | null): void;
  get_skin(): Skin | null;
  set_emitting(value: boolean): void;
  is_emitting(): boolean;
  set_explosiveness_ratio(value: float): void;
  get_explosiveness_ratio(): float;
  set_fixed_fps(value: int): void;
  get_fixed_fps(): int;
  set_fractional_delta(value: boolean): void;
  get_fractional_delta(): boolean;
  set_interp_to_end(value: float): void;
  get_interp_to_end(): float;
  set_interpolate(value: boolean): void;
  get_interpolate(): boolean;
  set_lifetime(value: float): void;
  get_lifetime(): float;
  set_use_local_coordinates(value: boolean): void;
  get_use_local_coordinates(): boolean;
  set_one_shot(value: boolean): void;
  get_one_shot(): boolean;
  set_pre_process_time(value: float): void;
  get_pre_process_time(): float;
  set_process_material(value: Material | null): void;
  get_process_material(): Material | null;
  set_randomness_ratio(value: float): void;
  get_randomness_ratio(): float;
  set_seed(value: int): void;
  get_seed(): int;
  set_speed_scale(value: float): void;
  get_speed_scale(): float;
  set_sub_emitter(value: NodePath | string): void;
  get_sub_emitter(): NodePath;
  set_trail_enabled(value: boolean): void;
  is_trail_enabled(): boolean;
  set_trail_lifetime(value: float): void;
  get_trail_lifetime(): float;
  set_transform_align(value: _GDNativeEnums.GPUParticles3D.TransformAlign): void;
  get_transform_align(): _GDNativeEnums.GPUParticles3D.TransformAlign;
  set_transform_align_axis(value: _GDNativeEnums.RenderingServer.ParticlesTransformAlignAxis): void;
  get_transform_align_axis(): _GDNativeEnums.RenderingServer.ParticlesTransformAlignAxis;
  set_transform_align_channel_filter(value: _GDNativeEnums.RenderingServer.ParticlesTransformAlignCustomSrc): void;
  get_transform_align_channel_filter(): _GDNativeEnums.RenderingServer.ParticlesTransformAlignCustomSrc;
  set_use_fixed_seed(value: boolean): void;
  get_use_fixed_seed(): boolean;
  set_visibility_aabb(value: AABB): void;
  get_visibility_aabb(): AABB;

  /**
   * Returns the axis-aligned bounding box that contains all the particles that are active in the current frame.
   */
  capture_aabb(): AABB;
  /** Sets this node's properties to match a given {@link CPUParticles3D} node. */
  convert_from_particles(particles: Node): void;
  /**
   * Emits a single particle. Whether `xform`, `velocity`, `color` and `custom` are applied depends on the value of `flags`. See {@link EmitFlags}.
   * The default ParticleProcessMaterial needs to have {@link ParticleProcessMaterial.particle_flag_preserve_color} set to `true` to correctly use the color given from this function.
   * Additionally, it will use the contents of `custom` as `(rotation, lifetime, animation, lifetime randomness)`.
   * **Note:** {@link emit_particle} is only supported on the Forward+ and Mobile rendering methods, not Compatibility.
   */
  emit_particle(xform: Transform3D | Projection, velocity: Vector3 | Vector3i, color: Color, custom: Color, flags: int): void;
  /** Returns the {@link Mesh} that is drawn at index `pass`. */
  get_draw_pass_mesh(pass: int): Mesh | null;
  /**
   * Requests the particles to process for extra process time during a single frame.
   * `process_time` defines the time that the particles will process while emitting is on. `process_time_residual` defines the time that particles will process with emitting turned off for the simulation. When combined with {@link speed_scale} set to `0.0`, this is useful to be able to seek a particle system timeline.
   */
  request_particles_process(process_time: float, process_time_residual?: float): void;
  /**
   * Restarts the particle emission cycle, clearing existing particles. To avoid particles vanishing from the viewport, wait for the {@link finished} signal before calling.
   * **Note:** The {@link finished} signal is only emitted by {@link one_shot} emitters.
   * If `keep_seed` is `true`, the current random seed will be preserved. Useful for seeking and playback.
   */
  restart(keep_seed?: boolean): void;
  /** Sets the {@link Mesh} that is drawn at index `pass`. */
  set_draw_pass_mesh(pass: int, mesh: Mesh): void;

  /**
   * Emitted when all active particles have finished processing. To immediately restart the emission cycle, call {@link restart}.
   * This signal is never emitted when {@link one_shot} is disabled, as particles will be emitted and processed continuously.
   * **Note:** For {@link one_shot} emitters, due to the particles being computed on the GPU, there may be a short period after receiving the signal during which setting {@link emitting} to `true` will not restart the emission cycle. This delay is avoided by instead calling {@link restart}.
   */
  finished: Signal<[]>;

  // enum DrawOrder
  /** Particles are drawn in the order emitted. */
  static readonly DRAW_ORDER_INDEX: _GDNativeEnums.GPUParticles3D.DrawOrder;
  /**
   * Particles are drawn in order of remaining lifetime. In other words, the particle with the highest lifetime is drawn at the front.
   */
  static readonly DRAW_ORDER_LIFETIME: _GDNativeEnums.GPUParticles3D.DrawOrder;
  /**
   * Particles are drawn in reverse order of remaining lifetime. In other words, the particle with the lowest lifetime is drawn at the front.
   */
  static readonly DRAW_ORDER_REVERSE_LIFETIME: _GDNativeEnums.GPUParticles3D.DrawOrder;
  /** Particles are drawn in order of depth. */
  static readonly DRAW_ORDER_VIEW_DEPTH: _GDNativeEnums.GPUParticles3D.DrawOrder;
  // enum EmitFlags
  /** Particle starts at the specified position. */
  static readonly EMIT_FLAG_POSITION: _GDNativeEnums.GPUParticles3D.EmitFlags;
  /** Particle starts with specified rotation and scale. */
  static readonly EMIT_FLAG_ROTATION_SCALE: _GDNativeEnums.GPUParticles3D.EmitFlags;
  /** Particle starts with the specified velocity vector, which defines the emission direction and speed. */
  static readonly EMIT_FLAG_VELOCITY: _GDNativeEnums.GPUParticles3D.EmitFlags;
  /** Particle starts with specified color. */
  static readonly EMIT_FLAG_COLOR: _GDNativeEnums.GPUParticles3D.EmitFlags;
  /** Particle starts with specified `CUSTOM` data. */
  static readonly EMIT_FLAG_CUSTOM: _GDNativeEnums.GPUParticles3D.EmitFlags;
  // enum TransformAlign
  /** Do not align particle transforms relative to the camera or velocity. */
  static readonly TRANSFORM_ALIGN_DISABLED: _GDNativeEnums.GPUParticles3D.TransformAlign;
  /** Align each particle's Z axis to face the camera. */
  static readonly TRANSFORM_ALIGN_Z_BILLBOARD: _GDNativeEnums.GPUParticles3D.TransformAlign;
  /** Align each particle's Y axis to the velocity vector. */
  static readonly TRANSFORM_ALIGN_Y_TO_VELOCITY: _GDNativeEnums.GPUParticles3D.TransformAlign;
  /** Align each particle's Z axis to face the camera and Y axis to the velocity vector. */
  static readonly TRANSFORM_ALIGN_Z_BILLBOARD_Y_TO_VELOCITY: _GDNativeEnums.GPUParticles3D.TransformAlign;
  /** Align each particle's Z axis to face the camera, while preserving a given axis (X or Y). */
  static readonly TRANSFORM_ALIGN_LOCAL_BILLBOARD: _GDNativeEnums.GPUParticles3D.TransformAlign;
  static readonly DrawOrder: typeof _GDNativeEnums.GPUParticles3D.DrawOrder;
  static readonly EmitFlags: typeof _GDNativeEnums.GPUParticles3D.EmitFlags;
  static readonly TransformAlign: typeof _GDNativeEnums.GPUParticles3D.TransformAlign;
  static readonly [__native_enum_qualifiers]: Record<"DrawOrder" | "EmitFlags" | "TransformAlign" | "ShadowCastingSetting" | "GIMode" | "LightmapScale" | "VisibilityRangeFadeMode" | "RotationEditMode" | "ProcessMode" | "ProcessThreadGroup" | "ProcessThreadMessages" | "PhysicsInterpolationMode" | "DuplicateFlags" | "InternalMode" | "AutoTranslateMode" | "ConnectFlags", true>;

  /** Maximum number of draw passes supported. */
  static readonly MAX_DRAW_PASSES: int;
}

declare interface GPUParticles3D extends _GDGetClassStaticProps<typeof GPUParticles3D> {}

declare namespace GPUParticles3D {
  export type DrawOrder = _GDNativeEnums.GPUParticles3D.DrawOrder;
  export type EmitFlags = _GDNativeEnums.GPUParticles3D.EmitFlags;
  export type TransformAlign = _GDNativeEnums.GPUParticles3D.TransformAlign;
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

declare namespace _GDNativeEnums.GPUParticles3D {
  const enum DrawOrder {
    DRAW_ORDER_INDEX = 0,
    DRAW_ORDER_LIFETIME = 1,
    DRAW_ORDER_REVERSE_LIFETIME = 2,
    DRAW_ORDER_VIEW_DEPTH = 3,
  }
  const enum EmitFlags {
    EMIT_FLAG_POSITION = 1,
    EMIT_FLAG_ROTATION_SCALE = 2,
    EMIT_FLAG_VELOCITY = 4,
    EMIT_FLAG_COLOR = 8,
    EMIT_FLAG_CUSTOM = 16,
  }
  const enum TransformAlign {
    TRANSFORM_ALIGN_DISABLED = 0,
    TRANSFORM_ALIGN_Z_BILLBOARD = 1,
    TRANSFORM_ALIGN_Y_TO_VELOCITY = 2,
    TRANSFORM_ALIGN_Z_BILLBOARD_Y_TO_VELOCITY = 3,
    TRANSFORM_ALIGN_LOCAL_BILLBOARD = 4,
  }
}
