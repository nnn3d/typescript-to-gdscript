// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** Provides access to AES encryption/decryption of raw data. */
declare class AESContext extends RefCounted {
  /** Close this AES context so it can be started again. See {@link start}. */
  finish(): void;
  /**
   * Returns an empty {@link PackedByteArray}.
   * **Note:** This method used to return the active IV state as modified by one or more {@link update} calls. This is no longer supported.
   */
  get_iv_state(): PackedByteArray;
  /**
   * Start the AES context in the given `mode`. A `key` of either 16 or 32 bytes must always be provided, while an `iv` (initialization vector) of exactly 16 bytes, is only needed when `mode` is either {@link MODE_CBC_ENCRYPT} or {@link MODE_CBC_DECRYPT}.
   */
  start(mode: _GDNativeEnums.AESContext.Mode, key: PackedByteArray | Array<unknown>, iv?: PackedByteArray | Array<unknown>): Error;
  /**
   * Run the desired operation for this AES context. Will return a {@link PackedByteArray} containing the result of encrypting (or decrypting) the given `src`. See {@link start} for mode of operation.
   * **Note:** The size of `src` must be a multiple of 16. Apply some padding if needed.
   */
  update(src: PackedByteArray | Array<unknown>): PackedByteArray;

  // enum Mode
  /** AES electronic codebook encryption mode. */
  static readonly MODE_ECB_ENCRYPT: _GDNativeEnums.AESContext.Mode;
  /** AES electronic codebook decryption mode. */
  static readonly MODE_ECB_DECRYPT: _GDNativeEnums.AESContext.Mode;
  /** AES cipher block chaining encryption mode. */
  static readonly MODE_CBC_ENCRYPT: _GDNativeEnums.AESContext.Mode;
  /** AES cipher block chaining decryption mode. */
  static readonly MODE_CBC_DECRYPT: _GDNativeEnums.AESContext.Mode;
  /** Maximum value for the mode enum. */
  static readonly MODE_MAX: _GDNativeEnums.AESContext.Mode;
  static readonly Mode: typeof _GDNativeEnums.AESContext.Mode;
  static readonly [__native_enum_qualifiers]: Record<"Mode" | "ConnectFlags", true>;
}

declare interface AESContext extends _GDGetClassStaticProps<typeof AESContext> {}

declare namespace AESContext {
  export type Mode = _GDNativeEnums.AESContext.Mode;
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}

declare namespace _GDNativeEnums.AESContext {
  const enum Mode {
    MODE_ECB_ENCRYPT = 0,
    MODE_ECB_DECRYPT = 1,
    MODE_CBC_ENCRYPT = 2,
    MODE_CBC_DECRYPT = 3,
    MODE_MAX = 4,
  }
}
