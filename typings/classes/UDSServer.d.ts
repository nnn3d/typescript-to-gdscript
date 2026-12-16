// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** A Unix Domain Socket (UDS) server. */
declare class UDSServer extends SocketServer {
  /**
   * Listens on the socket at `path`. The socket file will be created at the specified path.
   * **Note:** The socket file must not already exist at the specified path. You may need to remove any existing socket file before calling this method.
   */
  listen(path: string | NodePath): Error;
  /** If a connection is available, returns a StreamPeerUDS with the connection. */
  take_connection(): StreamPeerUDS | null;
}

declare namespace UDSServer {
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}
