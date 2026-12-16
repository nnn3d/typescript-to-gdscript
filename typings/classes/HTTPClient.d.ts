// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** Low-level hyper-text transfer protocol client. */
declare class HTTPClient extends RefCounted {
  /** If `true`, execution will block until all data is read from the response. */
  blocking_mode_enabled: boolean;
  /** The connection to use for this client. */
  connection: StreamPeer | null;
  /**
   * The size of the buffer used and maximum bytes to read per iteration. See {@link read_response_body_chunk}.
   */
  read_chunk_size: int;
  set_blocking_mode(value: boolean): void;
  is_blocking_mode_enabled(): boolean;
  set_connection(value: StreamPeer | null): void;
  get_connection(): StreamPeer | null;
  set_read_chunk_size(value: int): void;
  get_read_chunk_size(): int;

  /** Closes the current connection, allowing reuse of this {@link HTTPClient}. */
  close(): void;
  /**
   * Connects to a host. This needs to be done before any requests are sent.
   * If no `port` is specified (or `-1` is used), it is automatically set to 80 for HTTP and 443 for HTTPS. You can pass the optional `tls_options` parameter to customize the trusted certification authorities, or the common name verification when using HTTPS. See {@link TLSOptions.client} and {@link TLSOptions.client_unsafe}.
   */
  connect_to_host(host: string | NodePath, port?: int, tls_options?: TLSOptions): Error;
  /**
   * Returns the response's body length.
   * **Note:** Some Web servers may not send a body length. In this case, the value returned will be `-1`. If using chunked transfer encoding, the body length will also be `-1`.
   * **Note:** This function always returns `-1` on the Web platform due to browsers limitations.
   */
  get_response_body_length(): int;
  /** Returns the response's HTTP status code. */
  get_response_code(): int;
  /** Returns the response headers. */
  get_response_headers(): PackedStringArray;
  /**
   * Returns all response headers as a {@link Dictionary}. Each entry is composed by the header name, and a {@link String} containing the values separated by `"; "`. The casing is kept the same as the headers were received.
   */
  get_response_headers_as_dictionary(): Dictionary;
  /** Returns a {@link Status} constant. Need to call {@link poll} in order to get status updates. */
  get_status(): _GDNativeEnums.HTTPClient.Status;
  /** If `true`, this {@link HTTPClient} has a response available. */
  has_response(): boolean;
  /** If `true`, this {@link HTTPClient} has a response that is chunked. */
  is_response_chunked(): boolean;
  /**
   * This needs to be called in order to have any request processed. Check results with {@link get_status}.
   */
  poll(): Error;
  /**
   * Generates a GET/POST application/x-www-form-urlencoded style query string from a provided dictionary, e.g.:
   * Furthermore, if a key has a `null` value, only the key itself is added, without equal sign and value. If the value is an array, for each value in it a pair with the same key is added.
   */
  query_string_from_dict(fields: Dictionary): string;
  /** Reads one chunk from the response. */
  read_response_body_chunk(): PackedByteArray;
  /**
   * Sends an HTTP request to the connected host with the given `method`.
   * The URL parameter is usually just the part after the host, so for `https://example.com/index.php`, it is `/index.php`. When sending requests to an HTTP proxy server, it should be an absolute URL. For {@link HTTPClient.METHOD_OPTIONS} requests, `*` is also allowed. For {@link HTTPClient.METHOD_CONNECT} requests, it should be the authority component (`host:port`).
   * `headers` are HTTP request headers.
   * To create a POST request with query strings to push to the server, do:
   * **Note:** The `body` parameter is ignored if `method` is {@link HTTPClient.METHOD_GET}. This is because GET methods can't contain request data. As a workaround, you can pass request data as a query string in the URL. See {@link String.uri_encode} for an example.
   */
  request(method: _GDNativeEnums.HTTPClient.Method, url: string | NodePath, headers: PackedStringArray | Array<unknown>, body?: string | NodePath): Error;
  /**
   * Sends a raw HTTP request to the connected host with the given `method`.
   * The URL parameter is usually just the part after the host, so for `https://example.com/index.php`, it is `/index.php`. When sending requests to an HTTP proxy server, it should be an absolute URL. For {@link HTTPClient.METHOD_OPTIONS} requests, `*` is also allowed. For {@link HTTPClient.METHOD_CONNECT} requests, it should be the authority component (`host:port`).
   * `headers` are HTTP request headers.
   * Sends the body data raw, as a byte array and does not encode it in any way.
   */
  request_raw(method: _GDNativeEnums.HTTPClient.Method, url: string | NodePath, headers: PackedStringArray | Array<unknown>, body: PackedByteArray | Array<unknown>): Error;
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

  // enum Method
  /**
   * HTTP GET method. The GET method requests a representation of the specified resource. Requests using GET should only retrieve data.
   */
  static readonly METHOD_GET: _GDNativeEnums.HTTPClient.Method;
  /**
   * HTTP HEAD method. The HEAD method asks for a response identical to that of a GET request, but without the response body. This is useful to request metadata like HTTP headers or to check if a resource exists.
   */
  static readonly METHOD_HEAD: _GDNativeEnums.HTTPClient.Method;
  /**
   * HTTP POST method. The POST method is used to submit an entity to the specified resource, often causing a change in state or side effects on the server. This is often used for forms and submitting data or uploading files.
   */
  static readonly METHOD_POST: _GDNativeEnums.HTTPClient.Method;
  /**
   * HTTP PUT method. The PUT method asks to replace all current representations of the target resource with the request payload. (You can think of POST as "create or update" and PUT as "update", although many services tend to not make a clear distinction or change their meaning).
   */
  static readonly METHOD_PUT: _GDNativeEnums.HTTPClient.Method;
  /** HTTP DELETE method. The DELETE method requests to delete the specified resource. */
  static readonly METHOD_DELETE: _GDNativeEnums.HTTPClient.Method;
  /**
   * HTTP OPTIONS method. The OPTIONS method asks for a description of the communication options for the target resource. Rarely used.
   */
  static readonly METHOD_OPTIONS: _GDNativeEnums.HTTPClient.Method;
  /**
   * HTTP TRACE method. The TRACE method performs a message loop-back test along the path to the target resource. Returns the entire HTTP request received in the response body. Rarely used.
   */
  static readonly METHOD_TRACE: _GDNativeEnums.HTTPClient.Method;
  /**
   * HTTP CONNECT method. The CONNECT method establishes a tunnel to the server identified by the target resource. Rarely used.
   */
  static readonly METHOD_CONNECT: _GDNativeEnums.HTTPClient.Method;
  /** HTTP PATCH method. The PATCH method is used to apply partial modifications to a resource. */
  static readonly METHOD_PATCH: _GDNativeEnums.HTTPClient.Method;
  /** Represents the size of the {@link Method} enum. */
  static readonly METHOD_MAX: _GDNativeEnums.HTTPClient.Method;
  // enum Status
  /** Status: Disconnected from the server. */
  static readonly STATUS_DISCONNECTED: _GDNativeEnums.HTTPClient.Status;
  /** Status: Currently resolving the hostname for the given URL into an IP. */
  static readonly STATUS_RESOLVING: _GDNativeEnums.HTTPClient.Status;
  /** Status: DNS failure: Can't resolve the hostname for the given URL. */
  static readonly STATUS_CANT_RESOLVE: _GDNativeEnums.HTTPClient.Status;
  /** Status: Currently connecting to server. */
  static readonly STATUS_CONNECTING: _GDNativeEnums.HTTPClient.Status;
  /** Status: Can't connect to the server. */
  static readonly STATUS_CANT_CONNECT: _GDNativeEnums.HTTPClient.Status;
  /** Status: Connection established. */
  static readonly STATUS_CONNECTED: _GDNativeEnums.HTTPClient.Status;
  /** Status: Currently sending request. */
  static readonly STATUS_REQUESTING: _GDNativeEnums.HTTPClient.Status;
  /** Status: HTTP body received. */
  static readonly STATUS_BODY: _GDNativeEnums.HTTPClient.Status;
  /** Status: Error in HTTP connection. */
  static readonly STATUS_CONNECTION_ERROR: _GDNativeEnums.HTTPClient.Status;
  /** Status: Error in TLS handshake. */
  static readonly STATUS_TLS_HANDSHAKE_ERROR: _GDNativeEnums.HTTPClient.Status;
  // enum ResponseCode
  /**
   * HTTP status code `100 Continue`. Interim response that indicates everything so far is OK and that the client should continue with the request (or ignore this status if already finished).
   */
  static readonly RESPONSE_CONTINUE: _GDNativeEnums.HTTPClient.ResponseCode;
  /**
   * HTTP status code `101 Switching Protocol`. Sent in response to an `Upgrade` request header by the client. Indicates the protocol the server is switching to.
   */
  static readonly RESPONSE_SWITCHING_PROTOCOLS: _GDNativeEnums.HTTPClient.ResponseCode;
  /**
   * HTTP status code `102 Processing` (WebDAV). Indicates that the server has received and is processing the request, but no response is available yet.
   */
  static readonly RESPONSE_PROCESSING: _GDNativeEnums.HTTPClient.ResponseCode;
  /**
   * HTTP status code `200 OK`. The request has succeeded. Default response for successful requests. Meaning varies depending on the request:
   * - {@link METHOD_GET}: The resource has been fetched and is transmitted in the message body.
   * - {@link METHOD_HEAD}: The entity headers are in the message body.
   * - {@link METHOD_POST}: The resource describing the result of the action is transmitted in the message body.
   * - {@link METHOD_TRACE}: The message body contains the request message as received by the server.
   */
  static readonly RESPONSE_OK: _GDNativeEnums.HTTPClient.ResponseCode;
  /**
   * HTTP status code `201 Created`. The request has succeeded and a new resource has been created as a result of it. This is typically the response sent after a PUT request.
   */
  static readonly RESPONSE_CREATED: _GDNativeEnums.HTTPClient.ResponseCode;
  /**
   * HTTP status code `202 Accepted`. The request has been received but not yet acted upon. It is non-committal, meaning that there is no way in HTTP to later send an asynchronous response indicating the outcome of processing the request. It is intended for cases where another process or server handles the request, or for batch processing.
   */
  static readonly RESPONSE_ACCEPTED: _GDNativeEnums.HTTPClient.ResponseCode;
  /**
   * HTTP status code `203 Non-Authoritative Information`. This response code means returned meta-information set is not exact set as available from the origin server, but collected from a local or a third party copy. Except this condition, 200 OK response should be preferred instead of this response.
   */
  static readonly RESPONSE_NON_AUTHORITATIVE_INFORMATION: _GDNativeEnums.HTTPClient.ResponseCode;
  /**
   * HTTP status code `204 No Content`. There is no content to send for this request, but the headers may be useful. The user-agent may update its cached headers for this resource with the new ones.
   */
  static readonly RESPONSE_NO_CONTENT: _GDNativeEnums.HTTPClient.ResponseCode;
  /**
   * HTTP status code `205 Reset Content`. The server has fulfilled the request and desires that the client resets the "document view" that caused the request to be sent to its original state as received from the origin server.
   */
  static readonly RESPONSE_RESET_CONTENT: _GDNativeEnums.HTTPClient.ResponseCode;
  /**
   * HTTP status code `206 Partial Content`. This response code is used because of a range header sent by the client to separate download into multiple streams.
   */
  static readonly RESPONSE_PARTIAL_CONTENT: _GDNativeEnums.HTTPClient.ResponseCode;
  /**
   * HTTP status code `207 Multi-Status` (WebDAV). A Multi-Status response conveys information about multiple resources in situations where multiple status codes might be appropriate.
   */
  static readonly RESPONSE_MULTI_STATUS: _GDNativeEnums.HTTPClient.ResponseCode;
  /**
   * HTTP status code `208 Already Reported` (WebDAV). Used inside a DAV: propstat response element to avoid enumerating the internal members of multiple bindings to the same collection repeatedly.
   */
  static readonly RESPONSE_ALREADY_REPORTED: _GDNativeEnums.HTTPClient.ResponseCode;
  /**
   * HTTP status code `226 IM Used` (WebDAV). The server has fulfilled a GET request for the resource, and the response is a representation of the result of one or more instance-manipulations applied to the current instance.
   */
  static readonly RESPONSE_IM_USED: _GDNativeEnums.HTTPClient.ResponseCode;
  /**
   * HTTP status code `300 Multiple Choice`. The request has more than one possible responses and there is no standardized way to choose one of the responses. User-agent or user should choose one of them.
   */
  static readonly RESPONSE_MULTIPLE_CHOICES: _GDNativeEnums.HTTPClient.ResponseCode;
  /**
   * HTTP status code `301 Moved Permanently`. Redirection. This response code means the URI of requested resource has been changed. The new URI is usually included in the response.
   */
  static readonly RESPONSE_MOVED_PERMANENTLY: _GDNativeEnums.HTTPClient.ResponseCode;
  /**
   * HTTP status code `302 Found`. Temporary redirection. This response code means the URI of requested resource has been changed temporarily. New changes in the URI might be made in the future. Therefore, this same URI should be used by the client in future requests.
   */
  static readonly RESPONSE_FOUND: _GDNativeEnums.HTTPClient.ResponseCode;
  /**
   * HTTP status code `303 See Other`. The server is redirecting the user agent to a different resource, as indicated by a URI in the Location header field, which is intended to provide an indirect response to the original request.
   */
  static readonly RESPONSE_SEE_OTHER: _GDNativeEnums.HTTPClient.ResponseCode;
  /**
   * HTTP status code `304 Not Modified`. A conditional GET or HEAD request has been received and would have resulted in a 200 OK response if it were not for the fact that the condition evaluated to `false`.
   */
  static readonly RESPONSE_NOT_MODIFIED: _GDNativeEnums.HTTPClient.ResponseCode;
  /** HTTP status code `305 Use Proxy`. */
  static readonly RESPONSE_USE_PROXY: _GDNativeEnums.HTTPClient.ResponseCode;
  /** HTTP status code `306 Switch Proxy`. */
  static readonly RESPONSE_SWITCH_PROXY: _GDNativeEnums.HTTPClient.ResponseCode;
  /**
   * HTTP status code `307 Temporary Redirect`. The target resource resides temporarily under a different URI and the user agent MUST NOT change the request method if it performs an automatic redirection to that URI.
   */
  static readonly RESPONSE_TEMPORARY_REDIRECT: _GDNativeEnums.HTTPClient.ResponseCode;
  /**
   * HTTP status code `308 Permanent Redirect`. The target resource has been assigned a new permanent URI and any future references to this resource ought to use one of the enclosed URIs.
   */
  static readonly RESPONSE_PERMANENT_REDIRECT: _GDNativeEnums.HTTPClient.ResponseCode;
  /**
   * HTTP status code `400 Bad Request`. The request was invalid. The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, invalid request contents, or deceptive request routing).
   */
  static readonly RESPONSE_BAD_REQUEST: _GDNativeEnums.HTTPClient.ResponseCode;
  /**
   * HTTP status code `401 Unauthorized`. Credentials required. The request has not been applied because it lacks valid authentication credentials for the target resource.
   */
  static readonly RESPONSE_UNAUTHORIZED: _GDNativeEnums.HTTPClient.ResponseCode;
  /**
   * HTTP status code `402 Payment Required`. This response code is reserved for future use. Initial aim for creating this code was using it for digital payment systems, however this is not currently used.
   */
  static readonly RESPONSE_PAYMENT_REQUIRED: _GDNativeEnums.HTTPClient.ResponseCode;
  /**
   * HTTP status code `403 Forbidden`. The client does not have access rights to the content, i.e. they are unauthorized, so server is rejecting to give proper response. Unlike `401`, the client's identity is known to the server.
   */
  static readonly RESPONSE_FORBIDDEN: _GDNativeEnums.HTTPClient.ResponseCode;
  /**
   * HTTP status code `404 Not Found`. The server can not find requested resource. Either the URL is not recognized or the endpoint is valid but the resource itself does not exist. May also be sent instead of 403 to hide existence of a resource if the client is not authorized.
   */
  static readonly RESPONSE_NOT_FOUND: _GDNativeEnums.HTTPClient.ResponseCode;
  /**
   * HTTP status code `405 Method Not Allowed`. The request's HTTP method is known by the server but has been disabled and cannot be used. For example, an API may forbid DELETE-ing a resource. The two mandatory methods, GET and HEAD, must never be disabled and should not return this error code.
   */
  static readonly RESPONSE_METHOD_NOT_ALLOWED: _GDNativeEnums.HTTPClient.ResponseCode;
  /**
   * HTTP status code `406 Not Acceptable`. The target resource does not have a current representation that would be acceptable to the user agent, according to the proactive negotiation header fields received in the request. Used when negotiation content.
   */
  static readonly RESPONSE_NOT_ACCEPTABLE: _GDNativeEnums.HTTPClient.ResponseCode;
  /**
   * HTTP status code `407 Proxy Authentication Required`. Similar to 401 Unauthorized, but it indicates that the client needs to authenticate itself in order to use a proxy.
   */
  static readonly RESPONSE_PROXY_AUTHENTICATION_REQUIRED: _GDNativeEnums.HTTPClient.ResponseCode;
  /**
   * HTTP status code `408 Request Timeout`. The server did not receive a complete request message within the time that it was prepared to wait.
   */
  static readonly RESPONSE_REQUEST_TIMEOUT: _GDNativeEnums.HTTPClient.ResponseCode;
  /**
   * HTTP status code `409 Conflict`. The request could not be completed due to a conflict with the current state of the target resource. This code is used in situations where the user might be able to resolve the conflict and resubmit the request.
   */
  static readonly RESPONSE_CONFLICT: _GDNativeEnums.HTTPClient.ResponseCode;
  /**
   * HTTP status code `410 Gone`. The target resource is no longer available at the origin server and this condition is likely permanent.
   */
  static readonly RESPONSE_GONE: _GDNativeEnums.HTTPClient.ResponseCode;
  /**
   * HTTP status code `411 Length Required`. The server refuses to accept the request without a defined Content-Length header.
   */
  static readonly RESPONSE_LENGTH_REQUIRED: _GDNativeEnums.HTTPClient.ResponseCode;
  /**
   * HTTP status code `412 Precondition Failed`. One or more conditions given in the request header fields evaluated to `false` when tested on the server.
   */
  static readonly RESPONSE_PRECONDITION_FAILED: _GDNativeEnums.HTTPClient.ResponseCode;
  /**
   * HTTP status code `413 Entity Too Large`. The server is refusing to process a request because the request payload is larger than the server is willing or able to process.
   */
  static readonly RESPONSE_REQUEST_ENTITY_TOO_LARGE: _GDNativeEnums.HTTPClient.ResponseCode;
  /**
   * HTTP status code `414 Request-URI Too Long`. The server is refusing to service the request because the request-target is longer than the server is willing to interpret.
   */
  static readonly RESPONSE_REQUEST_URI_TOO_LONG: _GDNativeEnums.HTTPClient.ResponseCode;
  /**
   * HTTP status code `415 Unsupported Media Type`. The origin server is refusing to service the request because the payload is in a format not supported by this method on the target resource.
   */
  static readonly RESPONSE_UNSUPPORTED_MEDIA_TYPE: _GDNativeEnums.HTTPClient.ResponseCode;
  /**
   * HTTP status code `416 Requested Range Not Satisfiable`. None of the ranges in the request's Range header field overlap the current extent of the selected resource or the set of ranges requested has been rejected due to invalid ranges or an excessive request of small or overlapping ranges.
   */
  static readonly RESPONSE_REQUESTED_RANGE_NOT_SATISFIABLE: _GDNativeEnums.HTTPClient.ResponseCode;
  /**
   * HTTP status code `417 Expectation Failed`. The expectation given in the request's Expect header field could not be met by at least one of the inbound servers.
   */
  static readonly RESPONSE_EXPECTATION_FAILED: _GDNativeEnums.HTTPClient.ResponseCode;
  /**
   * HTTP status code `418 I'm A Teapot`. Any attempt to brew coffee with a teapot should result in the error code "418 I'm a teapot". The resulting entity body MAY be short and stout.
   */
  static readonly RESPONSE_IM_A_TEAPOT: _GDNativeEnums.HTTPClient.ResponseCode;
  /**
   * HTTP status code `421 Misdirected Request`. The request was directed at a server that is not able to produce a response. This can be sent by a server that is not configured to produce responses for the combination of scheme and authority that are included in the request URI.
   */
  static readonly RESPONSE_MISDIRECTED_REQUEST: _GDNativeEnums.HTTPClient.ResponseCode;
  /**
   * HTTP status code `422 Unprocessable Entity` (WebDAV). The server understands the content type of the request entity (hence a 415 Unsupported Media Type status code is inappropriate), and the syntax of the request entity is correct (thus a 400 Bad Request status code is inappropriate) but was unable to process the contained instructions.
   */
  static readonly RESPONSE_UNPROCESSABLE_ENTITY: _GDNativeEnums.HTTPClient.ResponseCode;
  /** HTTP status code `423 Locked` (WebDAV). The source or destination resource of a method is locked. */
  static readonly RESPONSE_LOCKED: _GDNativeEnums.HTTPClient.ResponseCode;
  /**
   * HTTP status code `424 Failed Dependency` (WebDAV). The method could not be performed on the resource because the requested action depended on another action and that action failed.
   */
  static readonly RESPONSE_FAILED_DEPENDENCY: _GDNativeEnums.HTTPClient.ResponseCode;
  /**
   * HTTP status code `426 Upgrade Required`. The server refuses to perform the request using the current protocol but might be willing to do so after the client upgrades to a different protocol.
   */
  static readonly RESPONSE_UPGRADE_REQUIRED: _GDNativeEnums.HTTPClient.ResponseCode;
  /**
   * HTTP status code `428 Precondition Required`. The origin server requires the request to be conditional.
   */
  static readonly RESPONSE_PRECONDITION_REQUIRED: _GDNativeEnums.HTTPClient.ResponseCode;
  /**
   * HTTP status code `429 Too Many Requests`. The user has sent too many requests in a given amount of time (see "rate limiting"). Back off and increase time between requests or try again later.
   */
  static readonly RESPONSE_TOO_MANY_REQUESTS: _GDNativeEnums.HTTPClient.ResponseCode;
  /**
   * HTTP status code `431 Request Header Fields Too Large`. The server is unwilling to process the request because its header fields are too large. The request MAY be resubmitted after reducing the size of the request header fields.
   */
  static readonly RESPONSE_REQUEST_HEADER_FIELDS_TOO_LARGE: _GDNativeEnums.HTTPClient.ResponseCode;
  /**
   * HTTP status code `451 Response Unavailable For Legal Reasons`. The server is denying access to the resource as a consequence of a legal demand.
   */
  static readonly RESPONSE_UNAVAILABLE_FOR_LEGAL_REASONS: _GDNativeEnums.HTTPClient.ResponseCode;
  /**
   * HTTP status code `500 Internal Server Error`. The server encountered an unexpected condition that prevented it from fulfilling the request.
   */
  static readonly RESPONSE_INTERNAL_SERVER_ERROR: _GDNativeEnums.HTTPClient.ResponseCode;
  /**
   * HTTP status code `501 Not Implemented`. The server does not support the functionality required to fulfill the request.
   */
  static readonly RESPONSE_NOT_IMPLEMENTED: _GDNativeEnums.HTTPClient.ResponseCode;
  /**
   * HTTP status code `502 Bad Gateway`. The server, while acting as a gateway or proxy, received an invalid response from an inbound server it accessed while attempting to fulfill the request. Usually returned by load balancers or proxies.
   */
  static readonly RESPONSE_BAD_GATEWAY: _GDNativeEnums.HTTPClient.ResponseCode;
  /**
   * HTTP status code `503 Service Unavailable`. The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay. Try again later.
   */
  static readonly RESPONSE_SERVICE_UNAVAILABLE: _GDNativeEnums.HTTPClient.ResponseCode;
  /**
   * HTTP status code `504 Gateway Timeout`. The server, while acting as a gateway or proxy, did not receive a timely response from an upstream server it needed to access in order to complete the request. Usually returned by load balancers or proxies.
   */
  static readonly RESPONSE_GATEWAY_TIMEOUT: _GDNativeEnums.HTTPClient.ResponseCode;
  /**
   * HTTP status code `505 HTTP Version Not Supported`. The server does not support, or refuses to support, the major version of HTTP that was used in the request message.
   */
  static readonly RESPONSE_HTTP_VERSION_NOT_SUPPORTED: _GDNativeEnums.HTTPClient.ResponseCode;
  /**
   * HTTP status code `506 Variant Also Negotiates`. The server has an internal configuration error: the chosen variant resource is configured to engage in transparent content negotiation itself, and is therefore not a proper end point in the negotiation process.
   */
  static readonly RESPONSE_VARIANT_ALSO_NEGOTIATES: _GDNativeEnums.HTTPClient.ResponseCode;
  /**
   * HTTP status code `507 Insufficient Storage`. The method could not be performed on the resource because the server is unable to store the representation needed to successfully complete the request.
   */
  static readonly RESPONSE_INSUFFICIENT_STORAGE: _GDNativeEnums.HTTPClient.ResponseCode;
  /**
   * HTTP status code `508 Loop Detected`. The server terminated an operation because it encountered an infinite loop while processing a request with "Depth: infinity". This status indicates that the entire operation failed.
   */
  static readonly RESPONSE_LOOP_DETECTED: _GDNativeEnums.HTTPClient.ResponseCode;
  /**
   * HTTP status code `510 Not Extended`. The policy for accessing the resource has not been met in the request. The server should send back all the information necessary for the client to issue an extended request.
   */
  static readonly RESPONSE_NOT_EXTENDED: _GDNativeEnums.HTTPClient.ResponseCode;
  /**
   * HTTP status code `511 Network Authentication Required`. The client needs to authenticate to gain network access.
   */
  static readonly RESPONSE_NETWORK_AUTH_REQUIRED: _GDNativeEnums.HTTPClient.ResponseCode;
  static readonly Method: typeof _GDNativeEnums.HTTPClient.Method;
  static readonly Status: typeof _GDNativeEnums.HTTPClient.Status;
  static readonly ResponseCode: typeof _GDNativeEnums.HTTPClient.ResponseCode;
  static readonly [__native_enum_qualifiers]: Record<"Method" | "Status" | "ResponseCode" | "ConnectFlags", true>;
}

declare interface HTTPClient extends _GDGetClassStaticProps<typeof HTTPClient> {}

declare namespace HTTPClient {
  export type Method = _GDNativeEnums.HTTPClient.Method;
  export type Status = _GDNativeEnums.HTTPClient.Status;
  export type ResponseCode = _GDNativeEnums.HTTPClient.ResponseCode;
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}

declare namespace _GDNativeEnums.HTTPClient {
  const enum Method {
    METHOD_GET = 0,
    METHOD_HEAD = 1,
    METHOD_POST = 2,
    METHOD_PUT = 3,
    METHOD_DELETE = 4,
    METHOD_OPTIONS = 5,
    METHOD_TRACE = 6,
    METHOD_CONNECT = 7,
    METHOD_PATCH = 8,
    METHOD_MAX = 9,
  }
  const enum Status {
    STATUS_DISCONNECTED = 0,
    STATUS_RESOLVING = 1,
    STATUS_CANT_RESOLVE = 2,
    STATUS_CONNECTING = 3,
    STATUS_CANT_CONNECT = 4,
    STATUS_CONNECTED = 5,
    STATUS_REQUESTING = 6,
    STATUS_BODY = 7,
    STATUS_CONNECTION_ERROR = 8,
    STATUS_TLS_HANDSHAKE_ERROR = 9,
  }
  const enum ResponseCode {
    RESPONSE_CONTINUE = 100,
    RESPONSE_SWITCHING_PROTOCOLS = 101,
    RESPONSE_PROCESSING = 102,
    RESPONSE_OK = 200,
    RESPONSE_CREATED = 201,
    RESPONSE_ACCEPTED = 202,
    RESPONSE_NON_AUTHORITATIVE_INFORMATION = 203,
    RESPONSE_NO_CONTENT = 204,
    RESPONSE_RESET_CONTENT = 205,
    RESPONSE_PARTIAL_CONTENT = 206,
    RESPONSE_MULTI_STATUS = 207,
    RESPONSE_ALREADY_REPORTED = 208,
    RESPONSE_IM_USED = 226,
    RESPONSE_MULTIPLE_CHOICES = 300,
    RESPONSE_MOVED_PERMANENTLY = 301,
    RESPONSE_FOUND = 302,
    RESPONSE_SEE_OTHER = 303,
    RESPONSE_NOT_MODIFIED = 304,
    RESPONSE_USE_PROXY = 305,
    RESPONSE_SWITCH_PROXY = 306,
    RESPONSE_TEMPORARY_REDIRECT = 307,
    RESPONSE_PERMANENT_REDIRECT = 308,
    RESPONSE_BAD_REQUEST = 400,
    RESPONSE_UNAUTHORIZED = 401,
    RESPONSE_PAYMENT_REQUIRED = 402,
    RESPONSE_FORBIDDEN = 403,
    RESPONSE_NOT_FOUND = 404,
    RESPONSE_METHOD_NOT_ALLOWED = 405,
    RESPONSE_NOT_ACCEPTABLE = 406,
    RESPONSE_PROXY_AUTHENTICATION_REQUIRED = 407,
    RESPONSE_REQUEST_TIMEOUT = 408,
    RESPONSE_CONFLICT = 409,
    RESPONSE_GONE = 410,
    RESPONSE_LENGTH_REQUIRED = 411,
    RESPONSE_PRECONDITION_FAILED = 412,
    RESPONSE_REQUEST_ENTITY_TOO_LARGE = 413,
    RESPONSE_REQUEST_URI_TOO_LONG = 414,
    RESPONSE_UNSUPPORTED_MEDIA_TYPE = 415,
    RESPONSE_REQUESTED_RANGE_NOT_SATISFIABLE = 416,
    RESPONSE_EXPECTATION_FAILED = 417,
    RESPONSE_IM_A_TEAPOT = 418,
    RESPONSE_MISDIRECTED_REQUEST = 421,
    RESPONSE_UNPROCESSABLE_ENTITY = 422,
    RESPONSE_LOCKED = 423,
    RESPONSE_FAILED_DEPENDENCY = 424,
    RESPONSE_UPGRADE_REQUIRED = 426,
    RESPONSE_PRECONDITION_REQUIRED = 428,
    RESPONSE_TOO_MANY_REQUESTS = 429,
    RESPONSE_REQUEST_HEADER_FIELDS_TOO_LARGE = 431,
    RESPONSE_UNAVAILABLE_FOR_LEGAL_REASONS = 451,
    RESPONSE_INTERNAL_SERVER_ERROR = 500,
    RESPONSE_NOT_IMPLEMENTED = 501,
    RESPONSE_BAD_GATEWAY = 502,
    RESPONSE_SERVICE_UNAVAILABLE = 503,
    RESPONSE_GATEWAY_TIMEOUT = 504,
    RESPONSE_HTTP_VERSION_NOT_SUPPORTED = 505,
    RESPONSE_VARIANT_ALSO_NEGOTIATES = 506,
    RESPONSE_INSUFFICIENT_STORAGE = 507,
    RESPONSE_LOOP_DETECTED = 508,
    RESPONSE_NOT_EXTENDED = 510,
    RESPONSE_NETWORK_AUTH_REQUIRED = 511,
  }
}
