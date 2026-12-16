// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

declare class StreamPeerExtension extends StreamPeer {
  _get_available_bytes(): int;
  _get_data(r_buffer: int, r_bytes: int, r_received: int): Error;
  _get_partial_data(r_buffer: int, r_bytes: int, r_received: int): Error;
  _put_data(data: int, bytes: int, r_sent: int): Error;
  _put_partial_data(data: int, bytes: int, r_sent: int): Error;
}

declare namespace StreamPeerExtension {
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}
