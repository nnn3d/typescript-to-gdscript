// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** A visual shader node that accelerates particles. */
declare class VisualShaderNodeParticleAccelerator extends VisualShaderNode {
  /** Defines in what manner the particles will be accelerated. */
  mode: _GDNativeEnums.VisualShaderNodeParticleAccelerator.Mode;
  set_mode(value: _GDNativeEnums.VisualShaderNodeParticleAccelerator.Mode): void;
  get_mode(): _GDNativeEnums.VisualShaderNodeParticleAccelerator.Mode;

  // enum Mode
  /** The particles will be accelerated based on their velocity. */
  static readonly MODE_LINEAR: _GDNativeEnums.VisualShaderNodeParticleAccelerator.Mode;
  /** The particles will be accelerated towards or away from the center. */
  static readonly MODE_RADIAL: _GDNativeEnums.VisualShaderNodeParticleAccelerator.Mode;
  /** The particles will be accelerated tangentially to the radius vector from center to their position. */
  static readonly MODE_TANGENTIAL: _GDNativeEnums.VisualShaderNodeParticleAccelerator.Mode;
  /** Represents the size of the {@link Mode} enum. */
  static readonly MODE_MAX: _GDNativeEnums.VisualShaderNodeParticleAccelerator.Mode;
  static readonly Mode: typeof _GDNativeEnums.VisualShaderNodeParticleAccelerator.Mode;
  static readonly [__native_enum_qualifiers]: Record<"Mode" | "PortType" | "DeepDuplicateMode" | "ConnectFlags", true>;
}

declare interface VisualShaderNodeParticleAccelerator extends _GDGetClassStaticProps<typeof VisualShaderNodeParticleAccelerator> {}

declare namespace VisualShaderNodeParticleAccelerator {
  export type Mode = _GDNativeEnums.VisualShaderNodeParticleAccelerator.Mode;
  export type PortType = _GDNativeEnums.VisualShaderNode.PortType;
  export type DeepDuplicateMode = _GDNativeEnums.Resource.DeepDuplicateMode;
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}

declare namespace _GDNativeEnums.VisualShaderNodeParticleAccelerator {
  const enum Mode {
    MODE_LINEAR = 0,
    MODE_RADIAL = 1,
    MODE_TANGENTIAL = 2,
    MODE_MAX = 3,
  }
}
