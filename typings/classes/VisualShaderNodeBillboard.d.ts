// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** A node that controls how the object faces the camera to be used within the visual shader graph. */
declare class VisualShaderNodeBillboard extends VisualShaderNode {
  /** Controls how the object faces the camera. */
  billboard_type: _GDNativeEnums.VisualShaderNodeBillboard.BillboardType;
  /**
   * If `true`, the shader will keep the scale set for the mesh. Otherwise, the scale is lost when billboarding.
   */
  keep_scale: boolean;
  set_billboard_type(value: _GDNativeEnums.VisualShaderNodeBillboard.BillboardType): void;
  get_billboard_type(): _GDNativeEnums.VisualShaderNodeBillboard.BillboardType;
  set_keep_scale_enabled(value: boolean): void;
  is_keep_scale_enabled(): boolean;

  // enum BillboardType
  /** Billboarding is disabled and the node does nothing. */
  static readonly BILLBOARD_TYPE_DISABLED: _GDNativeEnums.VisualShaderNodeBillboard.BillboardType;
  /** A standard billboarding algorithm is enabled. */
  static readonly BILLBOARD_TYPE_ENABLED: _GDNativeEnums.VisualShaderNodeBillboard.BillboardType;
  /** A billboarding algorithm to rotate around Y-axis is enabled. */
  static readonly BILLBOARD_TYPE_FIXED_Y: _GDNativeEnums.VisualShaderNodeBillboard.BillboardType;
  /** A billboarding algorithm designed to use on particles is enabled. */
  static readonly BILLBOARD_TYPE_PARTICLES: _GDNativeEnums.VisualShaderNodeBillboard.BillboardType;
  /** Represents the size of the {@link BillboardType} enum. */
  static readonly BILLBOARD_TYPE_MAX: _GDNativeEnums.VisualShaderNodeBillboard.BillboardType;
  static readonly BillboardType: typeof _GDNativeEnums.VisualShaderNodeBillboard.BillboardType;
  static readonly [__native_enum_qualifiers]: Record<"BillboardType" | "PortType" | "DeepDuplicateMode" | "ConnectFlags", true>;
}

declare interface VisualShaderNodeBillboard extends _GDGetClassStaticProps<typeof VisualShaderNodeBillboard> {}

declare namespace VisualShaderNodeBillboard {
  export type BillboardType = _GDNativeEnums.VisualShaderNodeBillboard.BillboardType;
  export type PortType = _GDNativeEnums.VisualShaderNode.PortType;
  export type DeepDuplicateMode = _GDNativeEnums.Resource.DeepDuplicateMode;
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}

declare namespace _GDNativeEnums.VisualShaderNodeBillboard {
  const enum BillboardType {
    BILLBOARD_TYPE_DISABLED = 0,
    BILLBOARD_TYPE_ENABLED = 1,
    BILLBOARD_TYPE_FIXED_Y = 2,
    BILLBOARD_TYPE_PARTICLES = 3,
    BILLBOARD_TYPE_MAX = 4,
  }
}
