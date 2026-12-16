// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** A node for driving standard face meshes from {@link XRFaceTracker} weights. */
declare class XRFaceModifier3D extends Node3D {
  /** The {@link XRFaceTracker} path. */
  face_tracker: string;
  /** The {@link NodePath} of the face {@link MeshInstance3D}. */
  target: NodePath;
  set_face_tracker(value: string): void;
  get_face_tracker(): string;
  set_target(value: NodePath | string): void;
  get_target(): NodePath;
}

declare namespace XRFaceModifier3D {
  export type RotationEditMode = _GDNativeEnums.Node3D.RotationEditMode;
  export type ProcessMode = _GDNativeEnums.Node.ProcessMode;
  export type ProcessThreadGroup = _GDNativeEnums.Node.ProcessThreadGroup;
  export type ProcessThreadMessages = _GDNativeEnums.Node.ProcessThreadMessages;
  export type PhysicsInterpolationMode = _GDNativeEnums.Node.PhysicsInterpolationMode;
  export type DuplicateFlags = _GDNativeEnums.Node.DuplicateFlags;
  export type InternalMode = _GDNativeEnums.Node.InternalMode;
  export type AutoTranslateMode = _GDNativeEnums.Node.AutoTranslateMode;
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}
