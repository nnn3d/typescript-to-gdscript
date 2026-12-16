// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** A scalar integer constant to be used within the visual shader graph. */
declare class VisualShaderNodeIntConstant extends VisualShaderNodeConstant {
  /** An integer constant which represents a state of this node. */
  constant: int;
  set_constant(value: int): void;
  get_constant(): int;
}

declare namespace VisualShaderNodeIntConstant {
  export type PortType = _GDNativeEnums.VisualShaderNode.PortType;
  export type DeepDuplicateMode = _GDNativeEnums.Resource.DeepDuplicateMode;
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}
