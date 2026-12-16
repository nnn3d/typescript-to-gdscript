// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** An internal editor class intended for keeping the data of unrecognized nodes. */
declare class MissingNode extends Node {
  /** The name of the class this node was supposed to be (see {@link Object.get_class}). */
  original_class: string;
  /** Returns the path of the scene this node was instance of originally. */
  original_scene: string;
  /**
   * If `true`, allows new properties to be set along with existing ones. If `false`, only existing properties' values can be set, and new properties cannot be added.
   */
  recording_properties: boolean;
  /**
   * If `true`, allows new signals to be connected to along with existing ones. If `false`, only existing signals can be connected to, and new signals cannot be added.
   */
  recording_signals: boolean;
  set_original_class(value: string | NodePath): void;
  get_original_class(): string;
  set_original_scene(value: string | NodePath): void;
  get_original_scene(): string;
  set_recording_properties(value: boolean): void;
  is_recording_properties(): boolean;
  set_recording_signals(value: boolean): void;
  is_recording_signals(): boolean;
}

declare namespace MissingNode {
  export type ProcessMode = _GDNativeEnums.Node.ProcessMode;
  export type ProcessThreadGroup = _GDNativeEnums.Node.ProcessThreadGroup;
  export type ProcessThreadMessages = _GDNativeEnums.Node.ProcessThreadMessages;
  export type PhysicsInterpolationMode = _GDNativeEnums.Node.PhysicsInterpolationMode;
  export type DuplicateFlags = _GDNativeEnums.Node.DuplicateFlags;
  export type InternalMode = _GDNativeEnums.Node.InternalMode;
  export type AutoTranslateMode = _GDNativeEnums.Node.AutoTranslateMode;
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}
