// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** Uniform set cache manager for Rendering Device based renderers. */
declare class UniformSetCacheRD extends GodotObject {
  /** Creates/returns a cached uniform set based on the provided uniforms for a given shader. */
  static get_cache(shader: RID, set_: int, uniforms: Array<RDUniform>): RID;
}

declare interface UniformSetCacheRD extends _GDGetClassStaticProps<typeof UniformSetCacheRD> {}

declare namespace UniformSetCacheRD {
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}
