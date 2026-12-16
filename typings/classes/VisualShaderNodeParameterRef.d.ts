// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** A reference to an existing {@link VisualShaderNodeParameter}. */
declare class VisualShaderNodeParameterRef extends VisualShaderNode {
  /** The name of the parameter which this reference points to. */
  parameter_name: string;
  set_parameter_name(value: string | NodePath): void;
  get_parameter_name(): string;
}

declare namespace VisualShaderNodeParameterRef {
  export type PortType = _GDNativeEnums.VisualShaderNode.PortType;
  export type DeepDuplicateMode = _GDNativeEnums.Resource.DeepDuplicateMode;
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}
