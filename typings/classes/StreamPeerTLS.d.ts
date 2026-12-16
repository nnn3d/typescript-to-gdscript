// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** A stream peer that handles TLS connections. */
declare class StreamPeerTLS extends StreamPeer {
  /**
   * Accepts a peer connection as a server using the given `server_options`. See {@link TLSOptions.server}.
   */
  accept_stream(stream: StreamPeer, server_options: TLSOptions): Error;
  /**
   * Connects to a peer using an underlying {@link StreamPeer} `stream` and verifying the remote certificate is correctly signed for the given `common_name`. You can pass the optional `client_options` parameter to customize the trusted certification authorities, or disable the common name verification. See {@link TLSOptions.client} and {@link TLSOptions.client_unsafe}.
   */
  connect_to_stream(stream: StreamPeer, common_name: string | NodePath, client_options?: TLSOptions): Error;
  /** Disconnects from host. */
  disconnect_from_stream(): void;
  /** Returns the status of the connection. */
  get_status(): _GDNativeEnums.StreamPeerTLS.Status;
  /**
   * Returns the underlying {@link StreamPeer} connection, used in {@link accept_stream} or {@link connect_to_stream}.
   */
  get_stream(): StreamPeer | null;
  /**
   * Poll the connection to check for incoming bytes. Call this right before {@link StreamPeer.get_available_bytes} for it to work properly.
   */
  poll(): void;

  // enum Status
  /** A status representing a {@link StreamPeerTLS} that is disconnected. */
  static readonly STATUS_DISCONNECTED: _GDNativeEnums.StreamPeerTLS.Status;
  /** A status representing a {@link StreamPeerTLS} during handshaking. */
  static readonly STATUS_HANDSHAKING: _GDNativeEnums.StreamPeerTLS.Status;
  /** A status representing a {@link StreamPeerTLS} that is connected to a host. */
  static readonly STATUS_CONNECTED: _GDNativeEnums.StreamPeerTLS.Status;
  /** A status representing a {@link StreamPeerTLS} in error state. */
  static readonly STATUS_ERROR: _GDNativeEnums.StreamPeerTLS.Status;
  /**
   * An error status that shows a mismatch in the TLS certificate domain presented by the host and the domain requested for validation.
   */
  static readonly STATUS_ERROR_HOSTNAME_MISMATCH: _GDNativeEnums.StreamPeerTLS.Status;
  static readonly Status: typeof _GDNativeEnums.StreamPeerTLS.Status;
  static readonly [__native_enum_qualifiers]: Record<"Status" | "ConnectFlags", true>;
}

declare interface StreamPeerTLS extends _GDGetClassStaticProps<typeof StreamPeerTLS> {}

declare namespace StreamPeerTLS {
  export type Status = _GDNativeEnums.StreamPeerTLS.Status;
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}

declare namespace _GDNativeEnums.StreamPeerTLS {
  const enum Status {
    STATUS_DISCONNECTED = 0,
    STATUS_HANDSHAKING = 1,
    STATUS_CONNECTED = 2,
    STATUS_ERROR = 3,
    STATUS_ERROR_HOSTNAME_MISMATCH = 4,
  }
}
