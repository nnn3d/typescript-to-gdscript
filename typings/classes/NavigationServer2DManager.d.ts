// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** A singleton for managing {@link NavigationServer2D} implementations. */
declare interface NavigationServer2DManager extends GodotObject {
  /**
   * Registers a {@link NavigationServer2D} implementation by passing a `name` and a {@link Callable} that returns a {@link NavigationServer2D} object.
   */
  register_server(name: string | NodePath, create_callback: Callable): void;
  /**
   * Sets the default {@link NavigationServer2D} implementation to the one identified by `name`, if `priority` is greater than the priority of the current default implementation.
   */
  set_default_server(name: string | NodePath, priority: int): void;
}
declare const NavigationServer2DManager: NavigationServer2DManager & {
  readonly [__native_enum_qualifiers]: Record<"ConnectFlags", true>;
} & Pick<typeof GodotObject, "ConnectFlags">;

declare namespace NavigationServer2DManager {
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}
