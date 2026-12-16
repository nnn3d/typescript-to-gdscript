// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** This viewport is used for rendering our foveated inset. */
declare class OpenXRFoveatedInsetViewport extends SubViewport {
  process_priority: int;
  render_target_update_mode: _GDNativeEnums.SubViewport.UpdateMode;

  /** Returns the {@link XRCamera3D} node used for rendering the foveated inset. */
  get_xr_camera3d(): XRCamera3D | null;
  /**
   * Returns the {@link XROrigin3D} node used for tracking the foveated inset. Our built-in logic handles positioning this node. It will copy the position and orientation of the {@link XROrigin3D} node marked as current.
   */
  get_xr_origin3d(): XROrigin3D | null;
}

declare namespace OpenXRFoveatedInsetViewport {
  export type ClearMode = _GDNativeEnums.SubViewport.ClearMode;
  export type UpdateMode = _GDNativeEnums.SubViewport.UpdateMode;
  export type PositionalShadowAtlasQuadrantSubdiv = _GDNativeEnums.Viewport.PositionalShadowAtlasQuadrantSubdiv;
  export type Scaling3DMode = _GDNativeEnums.Viewport.Scaling3DMode;
  export type MSAA = _GDNativeEnums.Viewport.MSAA;
  export type AnisotropicFiltering = _GDNativeEnums.Viewport.AnisotropicFiltering;
  export type ScreenSpaceAA = _GDNativeEnums.Viewport.ScreenSpaceAA;
  export type RenderInfo = _GDNativeEnums.Viewport.RenderInfo;
  export type RenderInfoType = _GDNativeEnums.Viewport.RenderInfoType;
  export type DebugDraw = _GDNativeEnums.Viewport.DebugDraw;
  export type DefaultCanvasItemTextureFilter = _GDNativeEnums.Viewport.DefaultCanvasItemTextureFilter;
  export type DefaultCanvasItemTextureRepeat = _GDNativeEnums.Viewport.DefaultCanvasItemTextureRepeat;
  export type SDFOversize = _GDNativeEnums.Viewport.SDFOversize;
  export type SDFScale = _GDNativeEnums.Viewport.SDFScale;
  export type VRSMode = _GDNativeEnums.Viewport.VRSMode;
  export type VRSUpdateMode = _GDNativeEnums.Viewport.VRSUpdateMode;
  export type ProcessMode = _GDNativeEnums.Node.ProcessMode;
  export type ProcessThreadGroup = _GDNativeEnums.Node.ProcessThreadGroup;
  export type ProcessThreadMessages = _GDNativeEnums.Node.ProcessThreadMessages;
  export type PhysicsInterpolationMode = _GDNativeEnums.Node.PhysicsInterpolationMode;
  export type DuplicateFlags = _GDNativeEnums.Node.DuplicateFlags;
  export type InternalMode = _GDNativeEnums.Node.InternalMode;
  export type AutoTranslateMode = _GDNativeEnums.Node.AutoTranslateMode;
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}
