// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** A visual shader node that forces to emit a particle from a sub-emitter. */
declare class VisualShaderNodeParticleEmit extends VisualShaderNode {
  /** Flags used to override the properties defined in the sub-emitter's process material. */
  flags: VisualShaderNodeParticleEmit.EmitFlags;
  set_flags(value: VisualShaderNodeParticleEmit.EmitFlags): void;
  get_flags(): VisualShaderNodeParticleEmit.EmitFlags;

  // enum EmitFlags
  /** If enabled, the particle starts with the position defined by this node. */
  static readonly EMIT_FLAG_POSITION: VisualShaderNodeParticleEmit.EmitFlags;
  /** If enabled, the particle starts with the rotation and scale defined by this node. */
  static readonly EMIT_FLAG_ROT_SCALE: VisualShaderNodeParticleEmit.EmitFlags;
  /** If enabled,the particle starts with the velocity defined by this node. */
  static readonly EMIT_FLAG_VELOCITY: VisualShaderNodeParticleEmit.EmitFlags;
  /** If enabled, the particle starts with the color defined by this node. */
  static readonly EMIT_FLAG_COLOR: VisualShaderNodeParticleEmit.EmitFlags;
  /** If enabled, the particle starts with the `CUSTOM` data defined by this node. */
  static readonly EMIT_FLAG_CUSTOM: VisualShaderNodeParticleEmit.EmitFlags;
  static readonly EmitFlags: typeof _GDNativeEnums.VisualShaderNodeParticleEmit.EmitFlags;
  static readonly [__native_enum_qualifiers]: Record<"EmitFlags" | "PortType" | "DeepDuplicateMode" | "ConnectFlags", true>;
}

declare interface VisualShaderNodeParticleEmit extends _GDGetClassStaticProps<typeof VisualShaderNodeParticleEmit> {}

declare namespace VisualShaderNodeParticleEmit {
  export type EmitFlags = _GDNativeEnums.VisualShaderNodeParticleEmit.EmitFlags;
  export type PortType = _GDNativeEnums.VisualShaderNode.PortType;
  export type DeepDuplicateMode = _GDNativeEnums.Resource.DeepDuplicateMode;
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}

declare namespace _GDNativeEnums.VisualShaderNodeParticleEmit {
  const enum EmitFlags {
    EMIT_FLAG_POSITION = 1,
    EMIT_FLAG_ROT_SCALE = 2,
    EMIT_FLAG_VELOCITY = 4,
    EMIT_FLAG_COLOR = 8,
    EMIT_FLAG_CUSTOM = 16,
  }
}
