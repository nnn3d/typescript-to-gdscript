/**
 * Holds an {@link Object}. If the object is {@link RefCounted}, it doesn't update the reference count.
 *
 * Override: WeakRef — generic type parameter for the referenced object.
 * @typeParam T - The type of the object this weakref points to. Inferred by `weakref()`.
 */
declare class WeakRef<T extends GodotObject = GodotObject> extends RefCounted {
  get_ref(): T | null;
}
