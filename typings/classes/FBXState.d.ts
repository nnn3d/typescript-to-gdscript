// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

declare class FBXState extends GLTFState {
  /**
   * If `true`, the import process used auxiliary nodes called geometry helper nodes. These nodes help preserve the pivots and transformations of the original 3D model during import.
   */
  allow_geometry_helper_nodes: boolean;
  set_allow_geometry_helper_nodes(value: boolean): void;
  get_allow_geometry_helper_nodes(): boolean;
}

declare namespace FBXState {
  export type HandleBinaryImageMode = _GDNativeEnums.GLTFState.HandleBinaryImageMode;
  export type DeepDuplicateMode = _GDNativeEnums.Resource.DeepDuplicateMode;
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}
