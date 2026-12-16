// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** Provides functionality for computing cryptographic hashes chunk by chunk. */
declare class HashingContext extends RefCounted {
  /** Closes the current context, and return the computed hash. */
  finish(): PackedByteArray;
  /**
   * Starts a new hash computation of the given `type` (e.g. {@link HASH_SHA256} to start computation of an SHA-256).
   */
  start(type_: _GDNativeEnums.HashingContext.HashType): Error;
  /** Updates the computation with the given `chunk` of data. */
  update(chunk: PackedByteArray | Array<unknown>): Error;

  // enum HashType
  /** Hashing algorithm: MD5. */
  static readonly HASH_MD5: _GDNativeEnums.HashingContext.HashType;
  /** Hashing algorithm: SHA-1. */
  static readonly HASH_SHA1: _GDNativeEnums.HashingContext.HashType;
  /** Hashing algorithm: SHA-256. */
  static readonly HASH_SHA256: _GDNativeEnums.HashingContext.HashType;
  static readonly HashType: typeof _GDNativeEnums.HashingContext.HashType;
  static readonly [__native_enum_qualifiers]: Record<"HashType" | "ConnectFlags", true>;
}

declare interface HashingContext extends _GDGetClassStaticProps<typeof HashingContext> {}

declare namespace HashingContext {
  export type HashType = _GDNativeEnums.HashingContext.HashType;
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}

declare namespace _GDNativeEnums.HashingContext {
  const enum HashType {
    HASH_MD5 = 0,
    HASH_SHA1 = 1,
    HASH_SHA256 = 2,
  }
}
