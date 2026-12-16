// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** Godot editor's command palette. */
declare class EditorCommandPalette extends ConfirmationDialog {
  /**
   * Adds a custom command to EditorCommandPalette.
   * - `command_name`: {@link String} (Name of the **Command**. This is displayed to the user.)
   * - `key_name`: {@link String} (Name of the key for a particular **Command**. This is used to uniquely identify the **Command**.)
   * - `binded_callable`: {@link Callable} (Callable of the **Command**. This will be executed when the **Command** is selected.)
   * - `shortcut_text`: {@link String} (Shortcut text of the **Command** if available.)
   */
  add_command(command_name: string | NodePath, key_name: string | NodePath, binded_callable: Callable, shortcut_text?: string | NodePath): void;
  /**
   * Removes the custom command from EditorCommandPalette.
   * - `key_name`: {@link String} (Name of the key for a particular **Command**.)
   */
  remove_command(key_name: string | NodePath): void;
}

declare namespace EditorCommandPalette {
  export type Mode = _GDNativeEnums.Window.Mode;
  export type Flags = _GDNativeEnums.Window.Flags;
  export type ContentScaleMode = _GDNativeEnums.Window.ContentScaleMode;
  export type ContentScaleAspect = _GDNativeEnums.Window.ContentScaleAspect;
  export type ContentScaleStretch = _GDNativeEnums.Window.ContentScaleStretch;
  export type LayoutDirection = _GDNativeEnums.Window.LayoutDirection;
  export type WindowInitialPosition = _GDNativeEnums.Window.WindowInitialPosition;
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
