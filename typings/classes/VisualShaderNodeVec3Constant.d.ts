// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** A {@link Vector3} constant to be used within the visual shader graph. */
declare class VisualShaderNodeVec3Constant extends VisualShaderNodeConstant {
  /** A {@link Vector3} constant which represents the state of this node. */
  constant: Vector3;
  set_constant(value: Vector3 | Vector3i): void;
  get_constant(): Vector3;
}

declare namespace VisualShaderNodeVec3Constant {
  export type PortType = _GDNativeEnums.VisualShaderNode.PortType;
  export type DeepDuplicateMode = _GDNativeEnums.Resource.DeepDuplicateMode;
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}
