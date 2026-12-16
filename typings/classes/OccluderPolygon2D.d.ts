// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** Defines a 2D polygon for LightOccluder2D. */
declare class OccluderPolygon2D extends Resource {
  /**
   * If `true`, closes the polygon. A closed OccluderPolygon2D occludes the light coming from any direction. An opened OccluderPolygon2D occludes the light only at its outline's direction.
   */
  closed: boolean;
  /** The culling mode to use. */
  cull_mode: _GDNativeEnums.OccluderPolygon2D.CullMode;
  /** A {@link Vector2} array with the index for polygon's vertices positions. */
  polygon: PackedVector2Array;
  set_closed(value: boolean): void;
  is_closed(): boolean;
  set_cull_mode(value: _GDNativeEnums.OccluderPolygon2D.CullMode): void;
  get_cull_mode(): _GDNativeEnums.OccluderPolygon2D.CullMode;
  set_polygon(value: PackedVector2Array | Array<unknown>): void;
  get_polygon(): PackedVector2Array;

  // enum CullMode
  /** Culling is disabled. See {@link cull_mode}. */
  static readonly CULL_DISABLED: _GDNativeEnums.OccluderPolygon2D.CullMode;
  /** Culling is performed in the clockwise direction. See {@link cull_mode}. */
  static readonly CULL_CLOCKWISE: _GDNativeEnums.OccluderPolygon2D.CullMode;
  /** Culling is performed in the counterclockwise direction. See {@link cull_mode}. */
  static readonly CULL_COUNTER_CLOCKWISE: _GDNativeEnums.OccluderPolygon2D.CullMode;
  static readonly CullMode: typeof _GDNativeEnums.OccluderPolygon2D.CullMode;
  static readonly [__native_enum_qualifiers]: Record<"CullMode" | "DeepDuplicateMode" | "ConnectFlags", true>;
}

declare interface OccluderPolygon2D extends _GDGetClassStaticProps<typeof OccluderPolygon2D> {}

declare namespace OccluderPolygon2D {
  export type CullMode = _GDNativeEnums.OccluderPolygon2D.CullMode;
  export type DeepDuplicateMode = _GDNativeEnums.Resource.DeepDuplicateMode;
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}

declare namespace _GDNativeEnums.OccluderPolygon2D {
  const enum CullMode {
    CULL_DISABLED = 0,
    CULL_CLOCKWISE = 1,
    CULL_COUNTER_CLOCKWISE = 2,
  }
}
