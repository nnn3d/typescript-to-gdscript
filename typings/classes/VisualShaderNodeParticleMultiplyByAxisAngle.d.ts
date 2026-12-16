// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** A visual shader helper node for multiplying position and rotation of particles. */
declare class VisualShaderNodeParticleMultiplyByAxisAngle extends VisualShaderNode {
  /** If `true`, the angle will be interpreted in degrees instead of radians. */
  degrees_mode: boolean;
  set_degrees_mode(value: boolean): void;
  is_degrees_mode(): boolean;
}

declare namespace VisualShaderNodeParticleMultiplyByAxisAngle {
  export type PortType = _GDNativeEnums.VisualShaderNode.PortType;
  export type DeepDuplicateMode = _GDNativeEnums.Resource.DeepDuplicateMode;
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}
