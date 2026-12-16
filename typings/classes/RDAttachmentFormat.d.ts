// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** Attachment format (used by {@link RenderingDevice}). */
declare class RDAttachmentFormat extends RefCounted {
  /** The attachment's data format. */
  format: _GDNativeEnums.RenderingDevice.DataFormat;
  /** The number of samples used when sampling the attachment. */
  samples: _GDNativeEnums.RenderingDevice.TextureSamples;
  /** The attachment's usage flags, which determine what can be done with it. */
  usage_flags: int;
  set_format(value: _GDNativeEnums.RenderingDevice.DataFormat): void;
  get_format(): _GDNativeEnums.RenderingDevice.DataFormat;
  set_samples(value: _GDNativeEnums.RenderingDevice.TextureSamples): void;
  get_samples(): _GDNativeEnums.RenderingDevice.TextureSamples;
  set_usage_flags(value: int): void;
  get_usage_flags(): int;
}

declare namespace RDAttachmentFormat {
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}
