// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** A {@link Vector2} parameter to be used within the visual shader graph. */
declare class VisualShaderNodeVec2Parameter extends VisualShaderNodeParameter {
  /** A default value to be assigned within the shader. */
  default_value: Vector2;
  /** Enables usage of the {@link default_value}. */
  default_value_enabled: boolean;
  set_default_value(value: Vector2 | Vector2i): void;
  get_default_value(): Vector2;
  set_default_value_enabled(value: boolean): void;
  is_default_value_enabled(): boolean;
}

declare namespace VisualShaderNodeVec2Parameter {
  export type Qualifier = _GDNativeEnums.VisualShaderNodeParameter.Qualifier;
  export type PortType = _GDNativeEnums.VisualShaderNode.PortType;
  export type DeepDuplicateMode = _GDNativeEnums.Resource.DeepDuplicateMode;
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}
