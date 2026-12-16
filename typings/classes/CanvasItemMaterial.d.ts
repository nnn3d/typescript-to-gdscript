// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** A material for {@link CanvasItem}s. */
declare class CanvasItemMaterial extends Material {
  /** The manner in which a material's rendering is applied to underlying textures. */
  blend_mode: _GDNativeEnums.CanvasItemMaterial.BlendMode;
  /** The manner in which material reacts to lighting. */
  light_mode: _GDNativeEnums.CanvasItemMaterial.LightMode;
  /**
   * The number of columns in the spritesheet assigned as {@link Texture2D} for a {@link GPUParticles2D} or {@link CPUParticles2D}.
   * **Note:** This property is only used and visible in the editor if {@link particles_animation} is `true`.
   */
  particles_anim_h_frames: int;
  /**
   * If `true`, the particles animation will loop.
   * **Note:** This property is only used and visible in the editor if {@link particles_animation} is `true`.
   */
  particles_anim_loop: boolean;
  /**
   * The number of rows in the spritesheet assigned as {@link Texture2D} for a {@link GPUParticles2D} or {@link CPUParticles2D}.
   * **Note:** This property is only used and visible in the editor if {@link particles_animation} is `true`.
   */
  particles_anim_v_frames: int;
  /**
   * If `true`, enable spritesheet-based animation features when assigned to {@link GPUParticles2D} and {@link CPUParticles2D} nodes. The {@link ParticleProcessMaterial.anim_speed_max} or {@link CPUParticles2D.anim_speed_max} should also be set to a positive value for the animation to play.
   * This property (and other `particles_anim_*` properties that depend on it) has no effect on other types of nodes.
   */
  particles_animation: boolean;
  set_blend_mode(value: _GDNativeEnums.CanvasItemMaterial.BlendMode): void;
  get_blend_mode(): _GDNativeEnums.CanvasItemMaterial.BlendMode;
  set_light_mode(value: _GDNativeEnums.CanvasItemMaterial.LightMode): void;
  get_light_mode(): _GDNativeEnums.CanvasItemMaterial.LightMode;
  set_particles_anim_h_frames(value: int): void;
  get_particles_anim_h_frames(): int;
  set_particles_anim_loop(value: boolean): void;
  get_particles_anim_loop(): boolean;
  set_particles_anim_v_frames(value: int): void;
  get_particles_anim_v_frames(): int;
  set_particles_animation(value: boolean): void;
  get_particles_animation(): boolean;

  // enum BlendMode
  /** Mix blending mode. Colors are assumed to be independent of the alpha (opacity) value. */
  static readonly BLEND_MODE_MIX: _GDNativeEnums.CanvasItemMaterial.BlendMode;
  /** Additive blending mode. */
  static readonly BLEND_MODE_ADD: _GDNativeEnums.CanvasItemMaterial.BlendMode;
  /** Subtractive blending mode. */
  static readonly BLEND_MODE_SUB: _GDNativeEnums.CanvasItemMaterial.BlendMode;
  /** Multiplicative blending mode. */
  static readonly BLEND_MODE_MUL: _GDNativeEnums.CanvasItemMaterial.BlendMode;
  /** Mix blending mode. Colors are assumed to be premultiplied by the alpha (opacity) value. */
  static readonly BLEND_MODE_PREMULT_ALPHA: _GDNativeEnums.CanvasItemMaterial.BlendMode;
  // enum LightMode
  /** Render the material using both light and non-light sensitive material properties. */
  static readonly LIGHT_MODE_NORMAL: _GDNativeEnums.CanvasItemMaterial.LightMode;
  /** Render the material as if there were no light. */
  static readonly LIGHT_MODE_UNSHADED: _GDNativeEnums.CanvasItemMaterial.LightMode;
  /** Render the material as if there were only light. */
  static readonly LIGHT_MODE_LIGHT_ONLY: _GDNativeEnums.CanvasItemMaterial.LightMode;
  static readonly BlendMode: typeof _GDNativeEnums.CanvasItemMaterial.BlendMode;
  static readonly LightMode: typeof _GDNativeEnums.CanvasItemMaterial.LightMode;
  static readonly [__native_enum_qualifiers]: Record<"BlendMode" | "LightMode" | "DeepDuplicateMode" | "ConnectFlags", true>;
}

declare interface CanvasItemMaterial extends _GDGetClassStaticProps<typeof CanvasItemMaterial> {}

declare namespace CanvasItemMaterial {
  export type BlendMode = _GDNativeEnums.CanvasItemMaterial.BlendMode;
  export type LightMode = _GDNativeEnums.CanvasItemMaterial.LightMode;
  export type DeepDuplicateMode = _GDNativeEnums.Resource.DeepDuplicateMode;
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}

declare namespace _GDNativeEnums.CanvasItemMaterial {
  const enum BlendMode {
    BLEND_MODE_MIX = 0,
    BLEND_MODE_ADD = 1,
    BLEND_MODE_SUB = 2,
    BLEND_MODE_MUL = 3,
    BLEND_MODE_PREMULT_ALPHA = 4,
  }
  const enum LightMode {
    LIGHT_MODE_NORMAL = 0,
    LIGHT_MODE_UNSHADED = 1,
    LIGHT_MODE_LIGHT_ONLY = 2,
  }
}
