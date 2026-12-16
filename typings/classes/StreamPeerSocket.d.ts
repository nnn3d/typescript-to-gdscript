// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** Abstract base class for interacting with socket streams. */
declare class StreamPeerSocket extends StreamPeer {
  /** Disconnects from host. */
  disconnect_from_host(): void;
  /** Returns the status of the connection. */
  get_status(): _GDNativeEnums.StreamPeerSocket.Status;
  /** Polls the socket, updating its state. See {@link get_status}. */
  poll(): Error;

  // enum Status
  /** The initial status of the {@link StreamPeerSocket}. This is also the status after disconnecting. */
  static readonly STATUS_NONE: _GDNativeEnums.StreamPeerSocket.Status;
  /** A status representing a {@link StreamPeerSocket} that is connecting to a host. */
  static readonly STATUS_CONNECTING: _GDNativeEnums.StreamPeerSocket.Status;
  /** A status representing a {@link StreamPeerSocket} that is connected to a host. */
  static readonly STATUS_CONNECTED: _GDNativeEnums.StreamPeerSocket.Status;
  /** A status representing a {@link StreamPeerSocket} in error state. */
  static readonly STATUS_ERROR: _GDNativeEnums.StreamPeerSocket.Status;
  static readonly Status: typeof _GDNativeEnums.StreamPeerSocket.Status;
  static readonly [__native_enum_qualifiers]: Record<"Status" | "ConnectFlags", true>;
}

declare interface StreamPeerSocket extends _GDGetClassStaticProps<typeof StreamPeerSocket> {}

declare namespace StreamPeerSocket {
  export type Status = _GDNativeEnums.StreamPeerSocket.Status;
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}

declare namespace _GDNativeEnums.StreamPeerSocket {
  const enum Status {
    STATUS_NONE = 0,
    STATUS_CONNECTING = 1,
    STATUS_CONNECTED = 2,
    STATUS_ERROR = 3,
  }
}
