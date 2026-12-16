// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** Represents an object from the Java Native Interface. */
declare class JavaObject extends RefCounted {
  /** Returns the {@link JavaClass} that this object is an instance of. */
  get_java_class(): JavaClass | null;
  /** Returns `true` if the given `method` name exists in the object's Java methods. */
  has_java_method(method: string): boolean;
}

declare namespace JavaObject {
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}
