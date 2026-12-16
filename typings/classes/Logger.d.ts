// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** Custom logger to receive messages from the internal error/warning stream. */
declare class Logger extends RefCounted {
  /**
   * Called when an error is logged. The error provides the `function`, `file`, and `line` that it originated from, as well as either the `code` that generated the error or a `rationale`.
   * The type of error provided by `error_type` is described in the {@link ErrorType} enumeration.
   * Additionally, `script_backtraces` provides backtraces for each of the script languages. These will only contain stack frames in editor builds and debug builds by default. To enable them for release builds as well, you need to enable {@link ProjectSettings.debug/settings/gdscript/always_track_call_stacks}.
   * **Warning:** This method will be called from threads other than the main thread, possibly at the same time, so you will need to have some kind of thread-safety in your implementation of it, like a {@link Mutex}.
   * **Note:** `script_backtraces` will not contain any captured variables, due to its prohibitively high cost. To get those, you will need to capture the backtraces yourself, from within the {@link Logger} virtual methods, using {@link Engine.capture_script_backtraces}.
   * **Note:** Logging errors from this method using functions like {@link @GlobalScope.push_error} or {@link @GlobalScope.push_warning} is not supported, as it could cause infinite recursion. These errors will only show up in the console output.
   */
  _log_error(function_: string | NodePath, file: string | NodePath, line: int, code: string | NodePath, rationale: string | NodePath, editor_notify: boolean, error_type: int, script_backtraces: Array<ScriptBacktrace>): void;
  /**
   * Called when a message is logged. If `error` is `true`, then this message was meant to be sent to `stderr`.
   * **Warning:** This method will be called from threads other than the main thread, possibly at the same time, so you will need to have some kind of thread-safety in your implementation of it, like a {@link Mutex}.
   * **Note:** Logging another message from this method using functions like {@link @GlobalScope.print} is not supported, as it could cause infinite recursion. These messages will only show up in the console output.
   */
  _log_message(message: string | NodePath, error: boolean): void;

  // enum ErrorType
  /** The message received is an error. */
  static readonly ERROR_TYPE_ERROR: _GDNativeEnums.Logger.ErrorType;
  /** The message received is a warning. */
  static readonly ERROR_TYPE_WARNING: _GDNativeEnums.Logger.ErrorType;
  /** The message received is a script error. */
  static readonly ERROR_TYPE_SCRIPT: _GDNativeEnums.Logger.ErrorType;
  /** The message received is a shader error. */
  static readonly ERROR_TYPE_SHADER: _GDNativeEnums.Logger.ErrorType;
  static readonly ErrorType: typeof _GDNativeEnums.Logger.ErrorType;
  static readonly [__native_enum_qualifiers]: Record<"ErrorType" | "ConnectFlags", true>;
}

declare interface Logger extends _GDGetClassStaticProps<typeof Logger> {}

declare namespace Logger {
  export type ErrorType = _GDNativeEnums.Logger.ErrorType;
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}

declare namespace _GDNativeEnums.Logger {
  const enum ErrorType {
    ERROR_TYPE_ERROR = 0,
    ERROR_TYPE_WARNING = 1,
    ERROR_TYPE_SCRIPT = 2,
    ERROR_TYPE_SHADER = 3,
  }
}
