// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** A {@link Transform3D} constant for use within the visual shader graph. */
declare class VisualShaderNodeTransformConstant extends VisualShaderNodeConstant {
  /** A {@link Transform3D} constant which represents the state of this node. */
  constant: Transform3D;
  set_constant(value: Transform3D | Projection): void;
  get_constant(): Transform3D;
}

declare namespace VisualShaderNodeTransformConstant {
  export type PortType = _GDNativeEnums.VisualShaderNode.PortType;
  export type DeepDuplicateMode = _GDNativeEnums.Resource.DeepDuplicateMode;
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}
