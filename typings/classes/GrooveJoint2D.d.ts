// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** A physics joint that restricts the movement of two 2D physics bodies to a fixed axis. */
declare class GrooveJoint2D extends Joint2D {
  /**
   * The body B's initial anchor position defined by the joint's origin and a local offset {@link initial_offset} along the joint's Y axis (along the groove).
   */
  initial_offset: float;
  /**
   * The groove's length. The groove is from the joint's origin towards {@link length} along the joint's local Y axis.
   */
  length: float;
  set_initial_offset(value: float): void;
  get_initial_offset(): float;
  set_length(value: float): void;
  get_length(): float;
}

declare namespace GrooveJoint2D {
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
