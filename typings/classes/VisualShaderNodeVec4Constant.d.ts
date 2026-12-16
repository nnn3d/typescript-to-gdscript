// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** A 4D vector constant to be used within the visual shader graph. */
declare class VisualShaderNodeVec4Constant extends VisualShaderNodeConstant {
  /** A 4D vector (represented as a {@link Quaternion}) constant which represents the state of this node. */
  constant: Quaternion;
  set_constant(value: Quaternion | Basis): void;
  get_constant(): Quaternion;
}

declare namespace VisualShaderNodeVec4Constant {
  export type PortType = _GDNativeEnums.VisualShaderNode.PortType;
  export type DeepDuplicateMode = _GDNativeEnums.Resource.DeepDuplicateMode;
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}
