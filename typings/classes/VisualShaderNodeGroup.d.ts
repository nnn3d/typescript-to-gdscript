// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** A visual shader node that instances a {@link VisualShaderGroup}. */
declare class VisualShaderNodeGroup extends VisualShaderNode {
  /** The {@link VisualShaderGroup} resource instanced by this node. */
  group: VisualShaderGroup | null;
  set_group(value: VisualShaderGroup | null): void;
  get_group(): VisualShaderGroup | null;
}

declare namespace VisualShaderNodeGroup {
  export type PortType = _GDNativeEnums.VisualShaderNode.PortType;
  export type DeepDuplicateMode = _GDNativeEnums.Resource.DeepDuplicateMode;
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}
