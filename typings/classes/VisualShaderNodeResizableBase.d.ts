// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** Base class for resizable nodes in a visual shader graph. */
declare class VisualShaderNodeResizableBase extends VisualShaderNode {
  /** The size of the node in the visual shader graph. */
  size: Vector2;
  set_size(value: Vector2 | Vector2i): void;
  get_size(): Vector2;
}

declare namespace VisualShaderNodeResizableBase {
  export type PortType = _GDNativeEnums.VisualShaderNode.PortType;
  export type DeepDuplicateMode = _GDNativeEnums.Resource.DeepDuplicateMode;
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}
