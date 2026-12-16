// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** A node used to preload sub-resources inside a scene. */
declare class ResourcePreloader extends Node {
  /**
   * Adds a resource to the preloader with the given `name`. If a resource with the given `name` already exists, the new resource will be renamed to "`name` N" where N is an incrementing number starting from 2.
   */
  add_resource(name: string, resource: Resource): void;
  /** Returns the resource associated to `name`. */
  get_resource(name: string): Resource | null;
  /** Returns the list of resources inside the preloader. */
  get_resource_list(): PackedStringArray;
  /** Returns `true` if the preloader contains a resource associated to `name`. */
  has_resource(name: string): boolean;
  /** Removes the resource associated to `name` from the preloader. */
  remove_resource(name: string): void;
  /** Renames a resource inside the preloader from `name` to `newname`. */
  rename_resource(name: string, newname: string): void;
}

declare namespace ResourcePreloader {
  export type ProcessMode = _GDNativeEnums.Node.ProcessMode;
  export type ProcessThreadGroup = _GDNativeEnums.Node.ProcessThreadGroup;
  export type ProcessThreadMessages = _GDNativeEnums.Node.ProcessThreadMessages;
  export type PhysicsInterpolationMode = _GDNativeEnums.Node.PhysicsInterpolationMode;
  export type DuplicateFlags = _GDNativeEnums.Node.DuplicateFlags;
  export type InternalMode = _GDNativeEnums.Node.InternalMode;
  export type AutoTranslateMode = _GDNativeEnums.Node.AutoTranslateMode;
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}
