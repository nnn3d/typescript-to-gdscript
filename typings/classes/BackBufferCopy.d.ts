// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** A node that copies a region of the screen to a buffer for access in shader code. */
declare class BackBufferCopy extends Node2D {
  /** Buffer mode. */
  copy_mode: _GDNativeEnums.BackBufferCopy.CopyMode;
  /**
   * The area covered by the {@link BackBufferCopy}. Only used if {@link copy_mode} is {@link COPY_MODE_RECT}.
   */
  rect: Rect2;
  set_copy_mode(value: _GDNativeEnums.BackBufferCopy.CopyMode): void;
  get_copy_mode(): _GDNativeEnums.BackBufferCopy.CopyMode;
  set_rect(value: Rect2 | Rect2i): void;
  get_rect(): Rect2;

  // enum CopyMode
  /**
   * Disables the buffering mode. This means the {@link BackBufferCopy} node will directly use the portion of screen it covers.
   */
  static readonly COPY_MODE_DISABLED: _GDNativeEnums.BackBufferCopy.CopyMode;
  /** {@link BackBufferCopy} buffers a rectangular region. */
  static readonly COPY_MODE_RECT: _GDNativeEnums.BackBufferCopy.CopyMode;
  /** {@link BackBufferCopy} buffers the entire screen. */
  static readonly COPY_MODE_VIEWPORT: _GDNativeEnums.BackBufferCopy.CopyMode;
  static readonly CopyMode: typeof _GDNativeEnums.BackBufferCopy.CopyMode;
  static readonly [__native_enum_qualifiers]: Record<"CopyMode" | "TextureFilter" | "TextureRepeat" | "ClipChildrenMode" | "OversamplingWithScale" | "ProcessMode" | "ProcessThreadGroup" | "ProcessThreadMessages" | "PhysicsInterpolationMode" | "DuplicateFlags" | "InternalMode" | "AutoTranslateMode" | "ConnectFlags", true>;
}

declare interface BackBufferCopy extends _GDGetClassStaticProps<typeof BackBufferCopy> {}

declare namespace BackBufferCopy {
  export type CopyMode = _GDNativeEnums.BackBufferCopy.CopyMode;
  export type TextureFilter = _GDNativeEnums.CanvasItem.TextureFilter;
  export type TextureRepeat = _GDNativeEnums.CanvasItem.TextureRepeat;
  export type ClipChildrenMode = _GDNativeEnums.CanvasItem.ClipChildrenMode;
  export type OversamplingWithScale = _GDNativeEnums.CanvasItem.OversamplingWithScale;
  export type ProcessMode = _GDNativeEnums.Node.ProcessMode;
  export type ProcessThreadGroup = _GDNativeEnums.Node.ProcessThreadGroup;
  export type ProcessThreadMessages = _GDNativeEnums.Node.ProcessThreadMessages;
  export type PhysicsInterpolationMode = _GDNativeEnums.Node.PhysicsInterpolationMode;
  export type DuplicateFlags = _GDNativeEnums.Node.DuplicateFlags;
  export type InternalMode = _GDNativeEnums.Node.InternalMode;
  export type AutoTranslateMode = _GDNativeEnums.Node.AutoTranslateMode;
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}

declare namespace _GDNativeEnums.BackBufferCopy {
  const enum CopyMode {
    COPY_MODE_DISABLED = 0,
    COPY_MODE_RECT = 1,
    COPY_MODE_VIEWPORT = 2,
  }
}
