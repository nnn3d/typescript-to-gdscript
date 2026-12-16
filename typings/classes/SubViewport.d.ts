// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** An interface to a game world that doesn't create a window or draw to the screen directly. */
declare class SubViewport extends Viewport {
  /**
   * The clear mode when the sub-viewport is used as a render target.
   * **Note:** This property is intended for 2D usage.
   */
  render_target_clear_mode: _GDNativeEnums.SubViewport.ClearMode;
  /** The update mode when the sub-viewport is used as a render target. */
  render_target_update_mode: _GDNativeEnums.SubViewport.UpdateMode;
  /**
   * The width and height of the sub-viewport. Must be set to a value greater than or equal to 2 pixels on both dimensions. Otherwise, nothing will be displayed.
   * **Note:** If the parent node is a {@link SubViewportContainer} and its {@link SubViewportContainer.stretch} is `true`, the viewport size cannot be changed manually.
   */
  size: Vector2i;
  /**
   * The 2D size override of the sub-viewport. If either the width or height is `0`, the override is disabled.
   */
  size_2d_override: Vector2i;
  /** If `true`, the 2D size override affects stretch as well. */
  size_2d_override_stretch: boolean;
  /** The number of view layers we are rendering to. Set this to `2` to enable stereo rendering. */
  view_count: int;
  set_clear_mode(value: _GDNativeEnums.SubViewport.ClearMode): void;
  get_clear_mode(): _GDNativeEnums.SubViewport.ClearMode;
  set_update_mode(value: _GDNativeEnums.SubViewport.UpdateMode): void;
  get_update_mode(): _GDNativeEnums.SubViewport.UpdateMode;
  set_size(value: Vector2i | Vector2): void;
  get_size(): Vector2i;
  set_size_2d_override(value: Vector2i | Vector2): void;
  get_size_2d_override(): Vector2i;
  set_size_2d_override_stretch(value: boolean): void;
  is_size_2d_override_stretch_enabled(): boolean;
  set_view_count(value: int): void;
  get_view_count(): int;

  // enum ClearMode
  /** Always clear the render target before drawing. */
  static readonly CLEAR_MODE_ALWAYS: _GDNativeEnums.SubViewport.ClearMode;
  /** Never clear the render target. */
  static readonly CLEAR_MODE_NEVER: _GDNativeEnums.SubViewport.ClearMode;
  /** Clear the render target on the next frame, then switch to {@link CLEAR_MODE_NEVER}. */
  static readonly CLEAR_MODE_ONCE: _GDNativeEnums.SubViewport.ClearMode;
  // enum UpdateMode
  /** Do not update the render target. */
  static readonly UPDATE_DISABLED: _GDNativeEnums.SubViewport.UpdateMode;
  /** Update the render target once, then switch to {@link UPDATE_DISABLED}. */
  static readonly UPDATE_ONCE: _GDNativeEnums.SubViewport.UpdateMode;
  /** Update the render target only when it is visible. This is the default value. */
  static readonly UPDATE_WHEN_VISIBLE: _GDNativeEnums.SubViewport.UpdateMode;
  /** Update the render target only when its parent is visible. */
  static readonly UPDATE_WHEN_PARENT_VISIBLE: _GDNativeEnums.SubViewport.UpdateMode;
  /** Always update the render target. */
  static readonly UPDATE_ALWAYS: _GDNativeEnums.SubViewport.UpdateMode;
  static readonly ClearMode: typeof _GDNativeEnums.SubViewport.ClearMode;
  static readonly UpdateMode: typeof _GDNativeEnums.SubViewport.UpdateMode;
  static readonly [__native_enum_qualifiers]: Record<"ClearMode" | "UpdateMode" | "PositionalShadowAtlasQuadrantSubdiv" | "Scaling3DMode" | "MSAA" | "AnisotropicFiltering" | "ScreenSpaceAA" | "RenderInfo" | "RenderInfoType" | "DebugDraw" | "DefaultCanvasItemTextureFilter" | "DefaultCanvasItemTextureRepeat" | "SDFOversize" | "SDFScale" | "VRSMode" | "VRSUpdateMode" | "ProcessMode" | "ProcessThreadGroup" | "ProcessThreadMessages" | "PhysicsInterpolationMode" | "DuplicateFlags" | "InternalMode" | "AutoTranslateMode" | "ConnectFlags", true>;
}

declare interface SubViewport extends _GDGetClassStaticProps<typeof SubViewport> {}

declare namespace SubViewport {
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

declare namespace _GDNativeEnums.SubViewport {
  const enum ClearMode {
    CLEAR_MODE_ALWAYS = 0,
    CLEAR_MODE_NEVER = 1,
    CLEAR_MODE_ONCE = 2,
  }
  const enum UpdateMode {
    UPDATE_DISABLED = 0,
    UPDATE_ONCE = 1,
    UPDATE_WHEN_VISIBLE = 2,
    UPDATE_WHEN_PARENT_VISIBLE = 3,
    UPDATE_ALWAYS = 4,
  }
}
