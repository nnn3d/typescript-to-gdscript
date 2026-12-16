// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** A boolean parameter to be used within the visual shader graph. */
declare class VisualShaderNodeBooleanParameter extends VisualShaderNodeParameter {
  /** A default value to be assigned within the shader. */
  default_value: boolean;
  /** Enables usage of the {@link default_value}. */
  default_value_enabled: boolean;
  set_default_value(value: boolean): void;
  get_default_value(): boolean;
  set_default_value_enabled(value: boolean): void;
  is_default_value_enabled(): boolean;
}

declare namespace VisualShaderNodeBooleanParameter {
  export type Qualifier = _GDNativeEnums.VisualShaderNodeParameter.Qualifier;
  export type PortType = _GDNativeEnums.VisualShaderNode.PortType;
  export type DeepDuplicateMode = _GDNativeEnums.Resource.DeepDuplicateMode;
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}
