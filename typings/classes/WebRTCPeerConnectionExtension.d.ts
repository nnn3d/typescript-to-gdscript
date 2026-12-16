// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

declare class WebRTCPeerConnectionExtension extends WebRTCPeerConnection {
  _add_ice_candidate(sdp_mid_name: string | NodePath, sdp_mline_index: int, sdp_name: string | NodePath): Error;
  _close(): void;
  _create_data_channel(label: string | NodePath, config: Dictionary): WebRTCDataChannel | null;
  _create_offer(): Error;
  _get_connection_state(): _GDNativeEnums.WebRTCPeerConnection.ConnectionState;
  _get_gathering_state(): _GDNativeEnums.WebRTCPeerConnection.GatheringState;
  _get_signaling_state(): _GDNativeEnums.WebRTCPeerConnection.SignalingState;
  _initialize(config: Dictionary): Error;
  _poll(): Error;
  _set_local_description(type_: string | NodePath, sdp: string | NodePath): Error;
  _set_remote_description(type_: string | NodePath, sdp: string | NodePath): Error;
}

declare namespace WebRTCPeerConnectionExtension {
  export type ConnectionState = _GDNativeEnums.WebRTCPeerConnection.ConnectionState;
  export type GatheringState = _GDNativeEnums.WebRTCPeerConnection.GatheringState;
  export type SignalingState = _GDNativeEnums.WebRTCPeerConnection.SignalingState;
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}
