// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** A CPU-based 2D particle emitter. */
declare class CPUParticles2D extends Node2D {
  /** Number of particles emitted in one emission cycle. */
  amount: int;
  /** Each particle's rotation will be animated along this {@link Curve}. Should be a unit {@link Curve}. */
  angle_curve: Curve | null;
  /** Maximum initial rotation applied to each particle, in degrees. */
  angle_max: float;
  /** Minimum equivalent of {@link angle_max}. */
  angle_min: float;
  /**
   * Each particle's angular velocity will vary along this {@link Curve}. Should be a unit {@link Curve}.
   */
  angular_velocity_curve: Curve | null;
  /** Maximum initial angular velocity (rotation speed) applied to each particle in *degrees* per second. */
  angular_velocity_max: float;
  /** Minimum equivalent of {@link angular_velocity_max}. */
  angular_velocity_min: float;
  /**
   * Each particle's animation offset will vary along this {@link Curve}. Should be a unit {@link Curve}.
   */
  anim_offset_curve: Curve | null;
  /**
   * Maximum animation offset that corresponds to frame index in the texture. `0` is the first frame, `1` is the last one. See {@link CanvasItemMaterial.particles_animation}.
   */
  anim_offset_max: float;
  /** Minimum equivalent of {@link anim_offset_max}. */
  anim_offset_min: float;
  /** Each particle's animation speed will vary along this {@link Curve}. Should be a unit {@link Curve}. */
  anim_speed_curve: Curve | null;
  /**
   * Maximum particle animation speed. Animation speed of `1` means that the particles will make full `0` to `1` offset cycle during lifetime, `2` means `2` cycles etc.
   * With animation speed greater than `1`, remember to enable {@link CanvasItemMaterial.particles_anim_loop} property if you want the animation to repeat.
   */
  anim_speed_max: float;
  /** Minimum equivalent of {@link anim_speed_max}. */
  anim_speed_min: float;
  /** Each particle's initial color. If {@link texture} is defined, it will be multiplied by this color. */
  color: Color;
  /**
   * Each particle's initial color will vary along this {@link Gradient} (multiplied with {@link color}).
   */
  color_initial_ramp: Gradient | null;
  /**
   * Each particle's color will vary along this {@link Gradient} over its lifetime (multiplied with {@link color}).
   */
  color_ramp: Gradient | null;
  /** Damping will vary along this {@link Curve}. Should be a unit {@link Curve}. */
  damping_curve: Curve | null;
  /**
   * The maximum rate at which particles lose velocity. For example value of `100` means that the particle will go from `100` velocity to `0` in `1` second.
   */
  damping_max: float;
  /** Minimum equivalent of {@link damping_max}. */
  damping_min: float;
  /** Unit vector specifying the particles' emission direction. */
  direction: Vector2;
  /** Particle draw order. */
  draw_order: _GDNativeEnums.CPUParticles2D.DrawOrder;
  /**
   * Sets the {@link Color}s to modulate particles by when using {@link EMISSION_SHAPE_POINTS} or {@link EMISSION_SHAPE_DIRECTED_POINTS}.
   */
  emission_colors: PackedColorArray;
  /**
   * Sets the direction the particles will be emitted in when using {@link EMISSION_SHAPE_DIRECTED_POINTS}.
   */
  emission_normals: PackedVector2Array;
  /**
   * Sets the initial positions to spawn particles when using {@link EMISSION_SHAPE_POINTS} or {@link EMISSION_SHAPE_DIRECTED_POINTS}.
   */
  emission_points: PackedVector2Array;
  /** The rectangle's extents if {@link emission_shape} is set to {@link EMISSION_SHAPE_RECTANGLE}. */
  emission_rect_extents: Vector2;
  /** The ring's inner radius if {@link emission_shape} is set to {@link EMISSION_SHAPE_RING}. */
  emission_ring_inner_radius: float;
  /** The ring's outer radius if {@link emission_shape} is set to {@link EMISSION_SHAPE_RING}. */
  emission_ring_radius: float;
  /** Particles will be emitted inside this region. */
  emission_shape: _GDNativeEnums.CPUParticles2D.EmissionShape;
  /** The sphere's radius if {@link emission_shape} is set to {@link EMISSION_SHAPE_SPHERE}. */
  emission_sphere_radius: float;
  /**
   * If `true`, particles are being emitted. {@link emitting} can be used to start and stop particles from emitting. However, if {@link one_shot} is `true` setting {@link emitting} to `true` will not restart the emission cycle until after all active particles finish processing. You can use the {@link finished} signal to be notified once all active particles finish processing.
   */
  emitting: boolean;
  /**
   * How rapidly particles in an emission cycle are emitted. If greater than `0`, there will be a gap in emissions before the next cycle begins.
   */
  explosiveness: float;
  /**
   * The particle system's frame rate is fixed to a value. For example, changing the value to 2 will make the particles render at 2 frames per second. Note this does not slow down the simulation of the particle system itself.
   */
  fixed_fps: int;
  /** If `true`, results in fractional delta calculation which has a smoother particles display effect. */
  fract_delta: boolean;
  /** Gravity applied to every particle. */
  gravity: Vector2;
  /** Each particle's hue will vary along this {@link Curve}. Should be a unit {@link Curve}. */
  hue_variation_curve: Curve | null;
  /** Maximum initial hue variation applied to each particle. It will shift the particle color's hue. */
  hue_variation_max: float;
  /** Minimum equivalent of {@link hue_variation_max}. */
  hue_variation_min: float;
  /**
   * Maximum initial velocity magnitude for each particle. Direction comes from {@link direction} and {@link spread}.
   */
  initial_velocity_max: float;
  /** Minimum equivalent of {@link initial_velocity_max}. */
  initial_velocity_min: float;
  /** Amount of time each particle will exist. */
  lifetime: float;
  /** Particle lifetime randomness ratio. */
  lifetime_randomness: float;
  /**
   * Each particle's linear acceleration will vary along this {@link Curve}. Should be a unit {@link Curve}.
   */
  linear_accel_curve: Curve | null;
  /** Maximum linear acceleration applied to each particle in the direction of motion. */
  linear_accel_max: float;
  /** Minimum equivalent of {@link linear_accel_max}. */
  linear_accel_min: float;
  /**
   * If `true`, particles use the parent node's coordinate space (known as local coordinates). This will cause particles to move and rotate along the {@link CPUParticles2D} node (and its parents) when it is moved or rotated. If `false`, particles use global coordinates; they will not move or rotate along the {@link CPUParticles2D} node (and its parents) when it is moved or rotated.
   */
  local_coords: boolean;
  /**
   * If `true`, only one emission cycle occurs. If set `true` during a cycle, emission will stop at the cycle's end.
   */
  one_shot: boolean;
  /**
   * Each particle's orbital velocity will vary along this {@link Curve}. Should be a unit {@link Curve}.
   */
  orbit_velocity_curve: Curve | null;
  /**
   * Maximum orbital velocity applied to each particle. Makes the particles circle around origin. Specified in number of full rotations around origin per second.
   */
  orbit_velocity_max: float;
  /** Minimum equivalent of {@link orbit_velocity_max}. */
  orbit_velocity_min: float;
  /** Align Y axis of particle with the direction of its velocity. */
  particle_flag_align_y: boolean;
  physics_interpolation_mode: _GDNativeEnums.Node.PhysicsInterpolationMode;
  /** Particle system starts as if it had already run for this many seconds. */
  preprocess: float;
  /**
   * Each particle's radial acceleration will vary along this {@link Curve}. Should be a unit {@link Curve}.
   */
  radial_accel_curve: Curve | null;
  /**
   * Maximum radial acceleration applied to each particle. Makes particle accelerate away from the origin or towards it if negative.
   */
  radial_accel_max: float;
  /** Minimum equivalent of {@link radial_accel_max}. */
  radial_accel_min: float;
  /** Emission lifetime randomness ratio. */
  randomness: float;
  /** Each particle's scale will vary along this {@link Curve}. Should be a unit {@link Curve}. */
  scale_amount_curve: Curve | null;
  /** Maximum initial scale applied to each particle. */
  scale_amount_max: float;
  /** Minimum equivalent of {@link scale_amount_max}. */
  scale_amount_min: float;
  /**
   * Each particle's horizontal scale will vary along this {@link Curve}. Should be a unit {@link Curve}.
   * {@link split_scale} must be enabled.
   */
  scale_curve_x: Curve | null;
  /**
   * Each particle's vertical scale will vary along this {@link Curve}. Should be a unit {@link Curve}.
   * {@link split_scale} must be enabled.
   */
  scale_curve_y: Curve | null;
  /**
   * Sets the random seed used by the particle system. Only effective if {@link use_fixed_seed} is `true`.
   */
  seed: int;
  /** Particle system's running speed scaling ratio. A value of `0` can be used to pause the particles. */
  speed_scale: float;
  /**
   * If `true`, the scale curve will be split into x and y components. See {@link scale_curve_x} and {@link scale_curve_y}.
   */
  split_scale: boolean;
  /** Each particle's initial direction range from `+spread` to `-spread` degrees. */
  spread: float;
  /**
   * Each particle's tangential acceleration will vary along this {@link Curve}. Should be a unit {@link Curve}.
   */
  tangential_accel_curve: Curve | null;
  /**
   * Maximum tangential acceleration applied to each particle. Tangential acceleration is perpendicular to the particle's velocity giving the particles a swirling motion.
   */
  tangential_accel_max: float;
  /** Minimum equivalent of {@link tangential_accel_max}. */
  tangential_accel_min: float;
  /** Particle texture. If `null`, particles will be squares. */
  texture: Texture2D | null;
  /**
   * If `true`, particles will use the same seed for every simulation using the seed defined in {@link seed}. This is useful for situations where the visual outcome should be consistent across replays, for example when using Movie Maker mode.
   */
  use_fixed_seed: boolean;
  set_amount(value: int): void;
  get_amount(): int;
  set_color(value: Color): void;
  get_color(): Color;
  set_color_initial_ramp(value: Gradient | null): void;
  get_color_initial_ramp(): Gradient | null;
  set_color_ramp(value: Gradient | null): void;
  get_color_ramp(): Gradient | null;
  set_direction(value: Vector2 | Vector2i): void;
  get_direction(): Vector2;
  set_draw_order(value: _GDNativeEnums.CPUParticles2D.DrawOrder): void;
  get_draw_order(): _GDNativeEnums.CPUParticles2D.DrawOrder;
  set_emission_colors(value: PackedColorArray | Array<unknown>): void;
  get_emission_colors(): PackedColorArray;
  set_emission_normals(value: PackedVector2Array | Array<unknown>): void;
  get_emission_normals(): PackedVector2Array;
  set_emission_points(value: PackedVector2Array | Array<unknown>): void;
  get_emission_points(): PackedVector2Array;
  set_emission_rect_extents(value: Vector2 | Vector2i): void;
  get_emission_rect_extents(): Vector2;
  set_emission_ring_inner_radius(value: float): void;
  get_emission_ring_inner_radius(): float;
  set_emission_ring_radius(value: float): void;
  get_emission_ring_radius(): float;
  set_emission_shape(value: _GDNativeEnums.CPUParticles2D.EmissionShape): void;
  get_emission_shape(): _GDNativeEnums.CPUParticles2D.EmissionShape;
  set_emission_sphere_radius(value: float): void;
  get_emission_sphere_radius(): float;
  set_emitting(value: boolean): void;
  is_emitting(): boolean;
  set_explosiveness_ratio(value: float): void;
  get_explosiveness_ratio(): float;
  set_fixed_fps(value: int): void;
  get_fixed_fps(): int;
  set_fractional_delta(value: boolean): void;
  get_fractional_delta(): boolean;
  set_gravity(value: Vector2 | Vector2i): void;
  get_gravity(): Vector2;
  set_lifetime(value: float): void;
  get_lifetime(): float;
  set_lifetime_randomness(value: float): void;
  get_lifetime_randomness(): float;
  set_use_local_coordinates(value: boolean): void;
  get_use_local_coordinates(): boolean;
  set_one_shot(value: boolean): void;
  get_one_shot(): boolean;
  set_pre_process_time(value: float): void;
  get_pre_process_time(): float;
  set_randomness_ratio(value: float): void;
  get_randomness_ratio(): float;
  set_scale_curve_x(value: Curve | null): void;
  get_scale_curve_x(): Curve | null;
  set_scale_curve_y(value: Curve | null): void;
  get_scale_curve_y(): Curve | null;
  set_seed(value: int): void;
  get_seed(): int;
  set_speed_scale(value: float): void;
  get_speed_scale(): float;
  set_split_scale(value: boolean): void;
  get_split_scale(): boolean;
  set_spread(value: float): void;
  get_spread(): float;
  set_texture(value: Texture2D | null): void;
  get_texture(): Texture2D | null;
  set_use_fixed_seed(value: boolean): void;
  get_use_fixed_seed(): boolean;

  /**
   * Sets this node's properties to match a given {@link GPUParticles2D} node with an assigned {@link ParticleProcessMaterial}.
   */
  convert_from_particles(particles: Node): void;
  /** Returns the {@link Curve} of the parameter specified by {@link Parameter}. */
  get_param_curve(param: _GDNativeEnums.CPUParticles2D.Parameter): Curve | null;
  /** Returns the maximum value range for the given parameter. */
  get_param_max(param: _GDNativeEnums.CPUParticles2D.Parameter): float;
  /** Returns the minimum value range for the given parameter. */
  get_param_min(param: _GDNativeEnums.CPUParticles2D.Parameter): float;
  /** Returns the enabled state of the given particle flag. */
  get_particle_flag(particle_flag: _GDNativeEnums.CPUParticles2D.ParticleFlags): boolean;
  /**
   * Requests the particles to process for extra process time during a single frame.
   * `process_time` defines the time that the particles will process while emitting is on. `process_time_residual` defines the time that particles will process with emitting turned off for the simulation. When combined with {@link speed_scale} set to `0.0`, this is useful to be able to seek a particle system timeline.
   */
  request_particles_process(process_time: float, process_time_residual?: float): void;
  /**
   * Restarts the particle emitter.
   * If `keep_seed` is `true`, the current random seed will be preserved. Useful for seeking and playback.
   */
  restart(keep_seed?: boolean): void;
  /**
   * Sets the {@link Curve} of the parameter specified by {@link Parameter}. Should be a unit {@link Curve}.
   */
  set_param_curve(param: _GDNativeEnums.CPUParticles2D.Parameter, curve: Curve): void;
  /** Sets the maximum value for the given parameter. */
  set_param_max(param: _GDNativeEnums.CPUParticles2D.Parameter, value: float): void;
  /** Sets the minimum value for the given parameter. */
  set_param_min(param: _GDNativeEnums.CPUParticles2D.Parameter, value: float): void;
  /** Enables or disables the given particle flag. */
  set_particle_flag(particle_flag: _GDNativeEnums.CPUParticles2D.ParticleFlags, enable: boolean): void;

  /**
   * Emitted when all active particles have finished processing. When {@link one_shot} is disabled, particles will process continuously, so this is never emitted.
   */
  finished: Signal<[]>;

  // enum DrawOrder
  /** Particles are drawn in the order emitted. */
  static readonly DRAW_ORDER_INDEX: _GDNativeEnums.CPUParticles2D.DrawOrder;
  /**
   * Particles are drawn in order of remaining lifetime. In other words, the particle with the highest lifetime is drawn at the front.
   */
  static readonly DRAW_ORDER_LIFETIME: _GDNativeEnums.CPUParticles2D.DrawOrder;
  // enum Parameter
  /**
   * Use with {@link set_param_min}, {@link set_param_max}, and {@link set_param_curve} to set initial velocity properties.
   */
  static readonly PARAM_INITIAL_LINEAR_VELOCITY: _GDNativeEnums.CPUParticles2D.Parameter;
  /**
   * Use with {@link set_param_min}, {@link set_param_max}, and {@link set_param_curve} to set angular velocity properties.
   */
  static readonly PARAM_ANGULAR_VELOCITY: _GDNativeEnums.CPUParticles2D.Parameter;
  /**
   * Use with {@link set_param_min}, {@link set_param_max}, and {@link set_param_curve} to set orbital velocity properties.
   */
  static readonly PARAM_ORBIT_VELOCITY: _GDNativeEnums.CPUParticles2D.Parameter;
  /**
   * Use with {@link set_param_min}, {@link set_param_max}, and {@link set_param_curve} to set linear acceleration properties.
   */
  static readonly PARAM_LINEAR_ACCEL: _GDNativeEnums.CPUParticles2D.Parameter;
  /**
   * Use with {@link set_param_min}, {@link set_param_max}, and {@link set_param_curve} to set radial acceleration properties.
   */
  static readonly PARAM_RADIAL_ACCEL: _GDNativeEnums.CPUParticles2D.Parameter;
  /**
   * Use with {@link set_param_min}, {@link set_param_max}, and {@link set_param_curve} to set tangential acceleration properties.
   */
  static readonly PARAM_TANGENTIAL_ACCEL: _GDNativeEnums.CPUParticles2D.Parameter;
  /**
   * Use with {@link set_param_min}, {@link set_param_max}, and {@link set_param_curve} to set damping properties.
   */
  static readonly PARAM_DAMPING: _GDNativeEnums.CPUParticles2D.Parameter;
  /**
   * Use with {@link set_param_min}, {@link set_param_max}, and {@link set_param_curve} to set angle properties.
   */
  static readonly PARAM_ANGLE: _GDNativeEnums.CPUParticles2D.Parameter;
  /**
   * Use with {@link set_param_min}, {@link set_param_max}, and {@link set_param_curve} to set scale properties.
   */
  static readonly PARAM_SCALE: _GDNativeEnums.CPUParticles2D.Parameter;
  /**
   * Use with {@link set_param_min}, {@link set_param_max}, and {@link set_param_curve} to set hue variation properties.
   */
  static readonly PARAM_HUE_VARIATION: _GDNativeEnums.CPUParticles2D.Parameter;
  /**
   * Use with {@link set_param_min}, {@link set_param_max}, and {@link set_param_curve} to set animation speed properties.
   */
  static readonly PARAM_ANIM_SPEED: _GDNativeEnums.CPUParticles2D.Parameter;
  /**
   * Use with {@link set_param_min}, {@link set_param_max}, and {@link set_param_curve} to set animation offset properties.
   */
  static readonly PARAM_ANIM_OFFSET: _GDNativeEnums.CPUParticles2D.Parameter;
  /** Represents the size of the {@link Parameter} enum. */
  static readonly PARAM_MAX: _GDNativeEnums.CPUParticles2D.Parameter;
  // enum ParticleFlags
  /** Use with {@link set_particle_flag} to set {@link particle_flag_align_y}. */
  static readonly PARTICLE_FLAG_ALIGN_Y_TO_VELOCITY: _GDNativeEnums.CPUParticles2D.ParticleFlags;
  /** Present for consistency with 3D particle nodes, not used in 2D. */
  static readonly PARTICLE_FLAG_ROTATE_Y: _GDNativeEnums.CPUParticles2D.ParticleFlags;
  /** Present for consistency with 3D particle nodes, not used in 2D. */
  static readonly PARTICLE_FLAG_DISABLE_Z: _GDNativeEnums.CPUParticles2D.ParticleFlags;
  /** Represents the size of the {@link ParticleFlags} enum. */
  static readonly PARTICLE_FLAG_MAX: _GDNativeEnums.CPUParticles2D.ParticleFlags;
  // enum EmissionShape
  /** All particles will be emitted from a single point. */
  static readonly EMISSION_SHAPE_POINT: _GDNativeEnums.CPUParticles2D.EmissionShape;
  /** Particles will be emitted in the volume of a sphere flattened to two dimensions. */
  static readonly EMISSION_SHAPE_SPHERE: _GDNativeEnums.CPUParticles2D.EmissionShape;
  /** Particles will be emitted on the surface of a sphere flattened to two dimensions. */
  static readonly EMISSION_SHAPE_SPHERE_SURFACE: _GDNativeEnums.CPUParticles2D.EmissionShape;
  /** Particles will be emitted in the area of a rectangle. */
  static readonly EMISSION_SHAPE_RECTANGLE: _GDNativeEnums.CPUParticles2D.EmissionShape;
  /**
   * Particles will be emitted at a position chosen randomly among {@link emission_points}. Particle color will be modulated by {@link emission_colors}.
   */
  static readonly EMISSION_SHAPE_POINTS: _GDNativeEnums.CPUParticles2D.EmissionShape;
  /**
   * Particles will be emitted at a position chosen randomly among {@link emission_points}. Particle velocity and rotation will be set based on {@link emission_normals}. Particle color will be modulated by {@link emission_colors}.
   */
  static readonly EMISSION_SHAPE_DIRECTED_POINTS: _GDNativeEnums.CPUParticles2D.EmissionShape;
  /** Particles will be emitted in the area of a ring parameterized by its outer and inner radius. */
  static readonly EMISSION_SHAPE_RING: _GDNativeEnums.CPUParticles2D.EmissionShape;
  /** Represents the size of the {@link EmissionShape} enum. */
  static readonly EMISSION_SHAPE_MAX: _GDNativeEnums.CPUParticles2D.EmissionShape;
  static readonly DrawOrder: typeof _GDNativeEnums.CPUParticles2D.DrawOrder;
  static readonly Parameter: typeof _GDNativeEnums.CPUParticles2D.Parameter;
  static readonly ParticleFlags: typeof _GDNativeEnums.CPUParticles2D.ParticleFlags;
  static readonly EmissionShape: typeof _GDNativeEnums.CPUParticles2D.EmissionShape;
  static readonly [__native_enum_qualifiers]: Record<"DrawOrder" | "Parameter" | "ParticleFlags" | "EmissionShape" | "TextureFilter" | "TextureRepeat" | "ClipChildrenMode" | "OversamplingWithScale" | "ProcessMode" | "ProcessThreadGroup" | "ProcessThreadMessages" | "PhysicsInterpolationMode" | "DuplicateFlags" | "InternalMode" | "AutoTranslateMode" | "ConnectFlags", true>;
}

declare interface CPUParticles2D extends _GDGetClassStaticProps<typeof CPUParticles2D> {}

declare namespace CPUParticles2D {
  export type DrawOrder = _GDNativeEnums.CPUParticles2D.DrawOrder;
  export type Parameter = _GDNativeEnums.CPUParticles2D.Parameter;
  export type ParticleFlags = _GDNativeEnums.CPUParticles2D.ParticleFlags;
  export type EmissionShape = _GDNativeEnums.CPUParticles2D.EmissionShape;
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

declare namespace _GDNativeEnums.CPUParticles2D {
  const enum DrawOrder {
    DRAW_ORDER_INDEX = 0,
    DRAW_ORDER_LIFETIME = 1,
  }
  const enum Parameter {
    PARAM_INITIAL_LINEAR_VELOCITY = 0,
    PARAM_ANGULAR_VELOCITY = 1,
    PARAM_ORBIT_VELOCITY = 2,
    PARAM_LINEAR_ACCEL = 3,
    PARAM_RADIAL_ACCEL = 4,
    PARAM_TANGENTIAL_ACCEL = 5,
    PARAM_DAMPING = 6,
    PARAM_ANGLE = 7,
    PARAM_SCALE = 8,
    PARAM_HUE_VARIATION = 9,
    PARAM_ANIM_SPEED = 10,
    PARAM_ANIM_OFFSET = 11,
    PARAM_MAX = 12,
  }
  const enum ParticleFlags {
    PARTICLE_FLAG_ALIGN_Y_TO_VELOCITY = 0,
    PARTICLE_FLAG_ROTATE_Y = 1,
    PARTICLE_FLAG_DISABLE_Z = 2,
    PARTICLE_FLAG_MAX = 3,
  }
  const enum EmissionShape {
    EMISSION_SHAPE_POINT = 0,
    EMISSION_SHAPE_SPHERE = 1,
    EMISSION_SHAPE_SPHERE_SURFACE = 2,
    EMISSION_SHAPE_RECTANGLE = 3,
    EMISSION_SHAPE_POINTS = 4,
    EMISSION_SHAPE_DIRECTED_POINTS = 5,
    EMISSION_SHAPE_RING = 6,
    EMISSION_SHAPE_MAX = 7,
  }
}
