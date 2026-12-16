// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** Result object tracking the asynchronous result of an OpenXR Future object. */
declare class OpenXRFutureResult extends RefCounted {
  /** Cancel this future, this will interrupt and stop the asynchronous function. */
  cancel_future(): void;
  /** Return the `XrFutureEXT` value this result relates to. */
  get_future(): int;
  /**
   * Returns the result value of our asynchronous function (if set by the extension). The type of this result value depends on the function being called. Consult the documentation of the relevant function.
   */
  get_result_value(): unknown;
  /** Returns the status of this result. */
  get_status(): _GDNativeEnums.OpenXRFutureResult.ResultStatus;
  /**
   * Stores the result value we expose to the user.
   * **Note:** This method should only be called by an OpenXR extension that implements an asynchronous function.
   */
  set_result_value(result_value: unknown): void;

  /** Emitted when the asynchronous function is finished or has been cancelled. */
  completed: Signal<[OpenXRFutureResult]>;

  // enum ResultStatus
  /** The asynchronous function is running. */
  static readonly RESULT_RUNNING: _GDNativeEnums.OpenXRFutureResult.ResultStatus;
  /** The asynchronous function has finished. */
  static readonly RESULT_FINISHED: _GDNativeEnums.OpenXRFutureResult.ResultStatus;
  /** The asynchronous function has been cancelled. */
  static readonly RESULT_CANCELLED: _GDNativeEnums.OpenXRFutureResult.ResultStatus;
  static readonly ResultStatus: typeof _GDNativeEnums.OpenXRFutureResult.ResultStatus;
  static readonly [__native_enum_qualifiers]: Record<"ResultStatus" | "ConnectFlags", true>;
}

declare interface OpenXRFutureResult extends _GDGetClassStaticProps<typeof OpenXRFutureResult> {}

declare namespace OpenXRFutureResult {
  export type ResultStatus = _GDNativeEnums.OpenXRFutureResult.ResultStatus;
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}

declare namespace _GDNativeEnums.OpenXRFutureResult {
  const enum ResultStatus {
    RESULT_RUNNING = 0,
    RESULT_FINISHED = 1,
    RESULT_CANCELLED = 2,
  }
}
