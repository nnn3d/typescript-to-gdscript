// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/**
 * Holds an {@link Object}. If the object is {@link RefCounted}, it doesn't update the reference count.
 *
 * Override: WeakRef — generic type parameter for the referenced object.
 * @typeParam T - The type of the object this weakref points to. Inferred by `weakref()`.
 */
declare class WeakRef<T extends GodotObject = GodotObject> extends RefCounted {
  /**
   * Returns the {@link Object} this weakref is referring to. Returns `null` if that object no longer exists.
   */
  get_ref(): T | null;
}

declare namespace WeakRef {
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}
