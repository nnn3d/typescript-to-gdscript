// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** A node with the ability to send HTTP(S) requests. */
declare class HTTPRequest extends Node {
  /**
   * If `true`, this header will be added to each request: `Accept-Encoding: gzip, deflate` telling servers that it's okay to compress response bodies.
   * Any Response body declaring a `Content-Encoding` of either `gzip` or `deflate` will then be automatically decompressed, and the uncompressed bytes will be delivered via {@link request_completed}.
   * If the user has specified their own `Accept-Encoding` header, then no header will be added regardless of {@link accept_gzip}.
   * If `false` no header will be added, and no decompression will be performed on response bodies. The raw bytes of the response body will be returned via {@link request_completed}.
   */
  accept_gzip: boolean;
  /**
   * If `true` and the server responds with HTTP status code `206 Partial Content`, the response body will be appended to the existing {@link download_file} instead of overwriting it. If the server responds with `200 OK` (e.g. if it does not support range requests), the file will be overwritten as usual.
   * This is useful for resuming interrupted downloads when used together with an HTTP `Range` header in the request. See also {@link keep_partial_download}.
   */
  append_to_download_file: boolean;
  /**
   * Maximum allowed size for response bodies. If the response body is compressed, this will be used as the maximum allowed size for the decompressed body.
   */
  body_size_limit: int;
  /**
   * The size of the buffer used and maximum bytes to read per iteration. See {@link HTTPClient.read_chunk_size}.
   * Set this to a lower value (e.g. 4096 for 4 KiB) when downloading small files to decrease memory usage at the cost of download speeds.
   */
  download_chunk_size: int;
  /** The file to download into. Will output any received file into it. */
  download_file: string;
  /**
   * If `true`, the partially downloaded file set via {@link download_file} will not be deleted when the request fails or is canceled. This allows resuming an interrupted download later by sending a new request with an HTTP `Range` header and {@link append_to_download_file} set to `true`.
   * If `false` (the default), incomplete download files are automatically deleted on failure or cancellation.
   */
  keep_partial_download: boolean;
  /** Maximum number of allowed redirects. */
  max_redirects: int;
  /**
   * The duration to wait before a request times out, in seconds (independent of {@link Engine.time_scale}). If {@link timeout} is set to `0.0`, the request will never time out.
   * For simple requests, such as communication with a REST API, it is recommended to set {@link timeout} to a value suitable for the server response time (commonly between `1.0` and `10.0`). This will help prevent unwanted timeouts caused by variation in response times while still allowing the application to detect when a request has timed out. For larger requests such as file downloads, it is recommended to set {@link timeout} to `0.0`, disabling the timeout functionality. This will help prevent large transfers from failing due to exceeding the timeout value.
   */
  timeout: float;
  /** If `true`, multithreading is used to improve performance. */
  use_threads: boolean;
  set_accept_gzip(value: boolean): void;
  is_accepting_gzip(): boolean;
  set_append_to_download_file(value: boolean): void;
  is_appending_to_download_file(): boolean;
  set_body_size_limit(value: int): void;
  get_body_size_limit(): int;
  set_download_chunk_size(value: int): void;
  get_download_chunk_size(): int;
  set_download_file(value: string | NodePath): void;
  get_download_file(): string;
  set_keep_partial_download(value: boolean): void;
  is_keeping_partial_download(): boolean;
  set_max_redirects(value: int): void;
  get_max_redirects(): int;
  set_timeout(value: float): void;
  get_timeout(): float;
  set_use_threads(value: boolean): void;
  is_using_threads(): boolean;

  /** Cancels the current request. */
  cancel_request(): void;
  /**
   * Returns the response body length.
   * **Note:** Some Web servers may not send a body length. In this case, the value returned will be `-1`. If using chunked transfer encoding, the body length will also be `-1`.
   */
  get_body_size(): int;
  /** Returns the number of bytes this HTTPRequest downloaded. */
  get_downloaded_bytes(): int;
  /** Returns the current status of the underlying {@link HTTPClient}. */
  get_http_client_status(): _GDNativeEnums.HTTPClient.Status;
  /**
   * Creates request on the underlying {@link HTTPClient}. If there is no configuration errors, it tries to connect using {@link HTTPClient.connect_to_host} and passes parameters onto {@link HTTPClient.request}.
   * Returns {@link OK} if request is successfully created. (Does not imply that the server has responded), {@link ERR_UNCONFIGURED} if not in the tree, {@link ERR_BUSY} if still processing previous request, {@link ERR_INVALID_PARAMETER} if given string is not a valid URL format, or {@link ERR_CANT_CONNECT} if not using thread and the {@link HTTPClient} cannot connect to host.
   * **Note:** When `method` is {@link HTTPClient.METHOD_GET}, the payload sent via `request_data` might be ignored by the server or even cause the server to reject the request (check RFC 7231 section 4.3.1 (https://datatracker.ietf.org/doc/html/rfc7231#section-4.3.1) for more details). As a workaround, you can send data as a query string in the URL (see {@link String.uri_encode} for an example).
   * **Note:** It's recommended to use transport encryption (TLS) and to avoid sending sensitive information (such as login credentials) in HTTP GET URL parameters. Consider using HTTP POST requests or HTTP headers for such information instead.
   */
  request(url: string | NodePath, custom_headers?: PackedStringArray | Array<unknown>, method?: _GDNativeEnums.HTTPClient.Method, request_data?: string | NodePath): Error;
  /**
   * Creates request on the underlying {@link HTTPClient} using a raw array of bytes for the request body. If there is no configuration errors, it tries to connect using {@link HTTPClient.connect_to_host} and passes parameters onto {@link HTTPClient.request}.
   * Returns {@link OK} if request is successfully created. (Does not imply that the server has responded), {@link ERR_UNCONFIGURED} if not in the tree, {@link ERR_BUSY} if still processing previous request, {@link ERR_INVALID_PARAMETER} if given string is not a valid URL format, or {@link ERR_CANT_CONNECT} if not using thread and the {@link HTTPClient} cannot connect to host.
   */
  request_raw(url: string | NodePath, custom_headers?: PackedStringArray | Array<unknown>, method?: _GDNativeEnums.HTTPClient.Method, request_data_raw?: PackedByteArray | Array<unknown>): Error;
  /**
   * Sets the proxy server for HTTP requests.
   * The proxy server is unset if `host` is empty or `port` is -1.
   */
  set_http_proxy(host: string | NodePath, port: int): void;
  /**
   * Sets the proxy server for HTTPS requests.
   * The proxy server is unset if `host` is empty or `port` is -1.
   */
  set_https_proxy(host: string | NodePath, port: int): void;
  /**
   * Sets the {@link TLSOptions} to be used when connecting to an HTTPS server. See {@link TLSOptions.client}.
   */
  set_tls_options(client_options: TLSOptions): void;

  /** Emitted when a request is completed. */
  request_completed: Signal<[int, int, PackedStringArray, PackedByteArray]>;

  // enum Result
  /** Request successful. */
  static readonly RESULT_SUCCESS: _GDNativeEnums.HTTPRequest.Result;
  /**
   * Request failed due to a mismatch between the expected and actual chunked body size during transfer. Possible causes include network errors, server misconfiguration, or issues with chunked encoding.
   */
  static readonly RESULT_CHUNKED_BODY_SIZE_MISMATCH: _GDNativeEnums.HTTPRequest.Result;
  /** Request failed while connecting. */
  static readonly RESULT_CANT_CONNECT: _GDNativeEnums.HTTPRequest.Result;
  /** Request failed while resolving. */
  static readonly RESULT_CANT_RESOLVE: _GDNativeEnums.HTTPRequest.Result;
  /** Request failed due to connection (read/write) error. */
  static readonly RESULT_CONNECTION_ERROR: _GDNativeEnums.HTTPRequest.Result;
  /** Request failed on TLS handshake. */
  static readonly RESULT_TLS_HANDSHAKE_ERROR: _GDNativeEnums.HTTPRequest.Result;
  /** Request does not have a response (yet). */
  static readonly RESULT_NO_RESPONSE: _GDNativeEnums.HTTPRequest.Result;
  /** Request exceeded its maximum size limit, see {@link body_size_limit}. */
  static readonly RESULT_BODY_SIZE_LIMIT_EXCEEDED: _GDNativeEnums.HTTPRequest.Result;
  /**
   * Request failed due to an error while decompressing the response body. Possible causes include unsupported or incorrect compression format, corrupted data, or incomplete transfer.
   */
  static readonly RESULT_BODY_DECOMPRESS_FAILED: _GDNativeEnums.HTTPRequest.Result;
  /** Request failed (currently unused). */
  static readonly RESULT_REQUEST_FAILED: _GDNativeEnums.HTTPRequest.Result;
  /** HTTPRequest couldn't open the download file. */
  static readonly RESULT_DOWNLOAD_FILE_CANT_OPEN: _GDNativeEnums.HTTPRequest.Result;
  /** HTTPRequest couldn't write to the download file. */
  static readonly RESULT_DOWNLOAD_FILE_WRITE_ERROR: _GDNativeEnums.HTTPRequest.Result;
  /** Request reached its maximum redirect limit, see {@link max_redirects}. */
  static readonly RESULT_REDIRECT_LIMIT_REACHED: _GDNativeEnums.HTTPRequest.Result;
  /**
   * Request failed due to a timeout. If you expect requests to take a long time, try increasing the value of {@link timeout} or setting it to `0.0` to remove the timeout completely.
   */
  static readonly RESULT_TIMEOUT: _GDNativeEnums.HTTPRequest.Result;
  static readonly Result: typeof _GDNativeEnums.HTTPRequest.Result;
  static readonly [__native_enum_qualifiers]: Record<"Result" | "ProcessMode" | "ProcessThreadGroup" | "ProcessThreadMessages" | "PhysicsInterpolationMode" | "DuplicateFlags" | "InternalMode" | "AutoTranslateMode" | "ConnectFlags", true>;
}

declare interface HTTPRequest extends _GDGetClassStaticProps<typeof HTTPRequest> {}

declare namespace HTTPRequest {
  export type Result = _GDNativeEnums.HTTPRequest.Result;
  export type ProcessMode = _GDNativeEnums.Node.ProcessMode;
  export type ProcessThreadGroup = _GDNativeEnums.Node.ProcessThreadGroup;
  export type ProcessThreadMessages = _GDNativeEnums.Node.ProcessThreadMessages;
  export type PhysicsInterpolationMode = _GDNativeEnums.Node.PhysicsInterpolationMode;
  export type DuplicateFlags = _GDNativeEnums.Node.DuplicateFlags;
  export type InternalMode = _GDNativeEnums.Node.InternalMode;
  export type AutoTranslateMode = _GDNativeEnums.Node.AutoTranslateMode;
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}

declare namespace _GDNativeEnums.HTTPRequest {
  const enum Result {
    RESULT_SUCCESS = 0,
    RESULT_CHUNKED_BODY_SIZE_MISMATCH = 1,
    RESULT_CANT_CONNECT = 2,
    RESULT_CANT_RESOLVE = 3,
    RESULT_CONNECTION_ERROR = 4,
    RESULT_TLS_HANDSHAKE_ERROR = 5,
    RESULT_NO_RESPONSE = 6,
    RESULT_BODY_SIZE_LIMIT_EXCEEDED = 7,
    RESULT_BODY_DECOMPRESS_FAILED = 8,
    RESULT_REQUEST_FAILED = 9,
    RESULT_DOWNLOAD_FILE_CANT_OPEN = 10,
    RESULT_DOWNLOAD_FILE_WRITE_ERROR = 11,
    RESULT_REDIRECT_LIMIT_REACHED = 12,
    RESULT_TIMEOUT = 13,
  }
}
