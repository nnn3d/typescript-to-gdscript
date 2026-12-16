// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

declare class WebRTCDataChannelExtension extends WebRTCDataChannel {
  _close(): void;
  _get_available_packet_count(): int;
  _get_buffered_amount(): int;
  _get_id(): int;
  _get_label(): string;
  _get_max_packet_life_time(): int;
  _get_max_packet_size(): int;
  _get_max_retransmits(): int;
  _get_packet(r_buffer: int, r_buffer_size: int): Error;
  _get_protocol(): string;
  _get_ready_state(): _GDNativeEnums.WebRTCDataChannel.ChannelState;
  _get_write_mode(): _GDNativeEnums.WebRTCDataChannel.WriteMode;
  _is_negotiated(): boolean;
  _is_ordered(): boolean;
  _poll(): Error;
  _put_packet(buffer: int, buffer_size: int): Error;
  _set_write_mode(write_mode: _GDNativeEnums.WebRTCDataChannel.WriteMode): void;
  _was_string_packet(): boolean;
}

declare namespace WebRTCDataChannelExtension {
  export type WriteMode = _GDNativeEnums.WebRTCDataChannel.WriteMode;
  export type ChannelState = _GDNativeEnums.WebRTCDataChannel.ChannelState;
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}
