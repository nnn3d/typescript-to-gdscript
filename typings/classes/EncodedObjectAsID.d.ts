// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** Holds a reference to an {@link Object}'s instance ID. */
declare class EncodedObjectAsID extends RefCounted {
  /**
   * The {@link Object} identifier stored in this {@link EncodedObjectAsID} instance. The object instance can be retrieved with {@link @GlobalScope.instance_from_id}.
   */
  object_id: int;
  set_object_id(value: int): void;
  get_object_id(): int;
}

declare namespace EncodedObjectAsID {
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}
