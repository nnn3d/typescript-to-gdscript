// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** A control used for video playback. */
declare class VideoStreamPlayer extends Control {
  /** The embedded audio track to play. */
  audio_track: int;
  /** If `true`, playback starts when the scene loads. */
  autoplay: boolean;
  /** Amount of time in milliseconds to store in buffer while playing. */
  buffering_msec: int;
  /** Audio bus to use for sound playback. */
  bus: string;
  /**
   * If `true`, the video scales to the control size. Otherwise, the control minimum size will be automatically adjusted to match the video stream's dimensions.
   */
  expand: boolean;
  /** If `true`, the video restarts when it reaches its end. */
  loop: boolean;
  /** If `true`, the video is paused. */
  paused: boolean;
  /**
   * The stream's current speed scale. `1.0` is the normal speed, while `2.0` is double speed and `0.5` is half speed. A speed scale of `0.0` pauses the video, similar to setting {@link paused} to `true`.
   */
  speed_scale: float;
  /** The assigned video stream. See description for supported formats. */
  stream: VideoStream | null;
  /** The current position of the stream, in seconds. */
  stream_position: float;
  /** Audio volume as a linear value. */
  volume: float;
  /** Audio volume in dB. */
  volume_db: float;
  set_audio_track(value: int): void;
  get_audio_track(): int;
  set_autoplay(value: boolean): void;
  has_autoplay(): boolean;
  set_buffering_msec(value: int): void;
  get_buffering_msec(): int;
  set_bus(value: string): void;
  get_bus(): string;
  set_expand(value: boolean): void;
  has_expand(): boolean;
  set_loop(value: boolean): void;
  has_loop(): boolean;
  set_paused(value: boolean): void;
  is_paused(): boolean;
  set_speed_scale(value: float): void;
  get_speed_scale(): float;
  set_stream(value: VideoStream | null): void;
  get_stream(): VideoStream | null;
  set_stream_position(value: float): void;
  get_stream_position(): float;
  set_volume(value: float): void;
  get_volume(): float;
  set_volume_db(value: float): void;
  get_volume_db(): float;

  /** The length of the current stream, in seconds. */
  get_stream_length(): float;
  /** Returns the video stream's name, or `"<No Stream>"` if no video stream is assigned. */
  get_stream_name(): string;
  /**
   * Returns the video playback texture.
   * The texture will be continually updated as the video plays, so call {@link Texture2D.get_image} to get a still frame.
   */
  get_video_texture(): Texture2D | null;
  /**
   * Returns `true` if the video is playing.
   * **Note:** The video is still considered playing if paused during playback.
   */
  is_playing(): boolean;
  /**
   * Starts the video playback from the beginning, unless the video is already playing.
   * **Note:** If the video is paused, this will not unpause the video.
   */
  play(): void;
  /**
   * Stops the video playback and sets the stream position to 0.
   * **Note:** Although the stream position will be set to 0, the first frame of the video stream won't become the current frame.
   */
  stop(): void;

  /** Emitted when playback is finished. */
  finished: Signal<[]>;
}

declare namespace VideoStreamPlayer {
  export type FocusMode = _GDNativeEnums.Control.FocusMode;
  export type FocusBehaviorRecursive = _GDNativeEnums.Control.FocusBehaviorRecursive;
  export type MouseBehaviorRecursive = _GDNativeEnums.Control.MouseBehaviorRecursive;
  export type CursorShape = _GDNativeEnums.Control.CursorShape;
  export type LayoutPreset = _GDNativeEnums.Control.LayoutPreset;
  export type LayoutPresetMode = _GDNativeEnums.Control.LayoutPresetMode;
  export type SizeFlags = _GDNativeEnums.Control.SizeFlags;
  export type MouseFilter = _GDNativeEnums.Control.MouseFilter;
  export type GrowDirection = _GDNativeEnums.Control.GrowDirection;
  export type Anchor = _GDNativeEnums.Control.Anchor;
  export type LayoutDirection = _GDNativeEnums.Control.LayoutDirection;
  export type TextDirection = _GDNativeEnums.Control.TextDirection;
  export type TextureFilter = _GDNativeEnums.CanvasItem.TextureFilter;
  export type TextureRepeat = _GDNativeEnums.CanvasItem.TextureRepeat;
  export type ClipChildrenMode = _GDNativeEnums.CanvasItem.ClipChildrenMode;
  export type OversamplingWithScale = _GDNativeEnums.CanvasItem.OversamplingWithScale;
  export type ProcessMode = _GDNativeEnums.Node.ProcessMode;
  export type ProcessThreadGroup = _GDNativeEnums.Node.ProcessThreadGroup;
  export type ProcessThreadMessages = _GDNativeEnums.Node.ProcessThreadMessages;
  export type PhysicsInterpolationMode = _GDNativeEnums.Node.PhysicsInterpolationMode;
  export type DuplicateFlags = _GDNativeEnums.Node.DuplicateFlags;
  export type InternalMode = _GDNativeEnums.Node.InternalMode;
  export type AutoTranslateMode = _GDNativeEnums.Node.AutoTranslateMode;
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}
