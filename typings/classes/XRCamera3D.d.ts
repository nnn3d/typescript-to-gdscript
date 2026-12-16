// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** A camera node which automatically positions itself based on XR tracking data. */
declare class XRCamera3D extends Camera3D {
  physics_interpolation_mode: _GDNativeEnums.Node.PhysicsInterpolationMode;
  process_mode: _GDNativeEnums.Node.ProcessMode;
  /**
   * The name of the camera tracker we're bound to. Which trackers are available is not known during design time.
   * The default tracker refers to the HMD position of the main player. Consult the documentation of the {@link XRInterface} for any additional trackers. There may be additional tracked headsets for multiplayer systems or a tracker may be available for a physical camera in a mixed reality scenario.
   */
  tracker: string;
  set_tracker(value: string): void;
  get_tracker(): string;
}

declare namespace XRCamera3D {
  export type ProjectionType = _GDNativeEnums.Camera3D.ProjectionType;
  export type KeepAspect = _GDNativeEnums.Camera3D.KeepAspect;
  export type DopplerTracking = _GDNativeEnums.Camera3D.DopplerTracking;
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
