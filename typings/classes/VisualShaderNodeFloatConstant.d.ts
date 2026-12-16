// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** A scalar floating-point constant to be used within the visual shader graph. */
declare class VisualShaderNodeFloatConstant extends VisualShaderNodeConstant {
  /** A floating-point constant which represents a state of this node. */
  constant: float;
  set_constant(value: float): void;
  get_constant(): float;
}

declare namespace VisualShaderNodeFloatConstant {
  export type PortType = _GDNativeEnums.VisualShaderNode.PortType;
  export type DeepDuplicateMode = _GDNativeEnums.Resource.DeepDuplicateMode;
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}
