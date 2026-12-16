// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

declare class PacketPeerExtension extends PacketPeer {
  _get_available_packet_count(): int;
  _get_max_packet_size(): int;
  _get_packet(r_buffer: int, r_buffer_size: int): Error;
  _put_packet(buffer: int, buffer_size: int): Error;
}

declare namespace PacketPeerExtension {
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}
