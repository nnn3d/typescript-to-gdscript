// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** Wraps a pool of audio streams with pitch and volume shifting. */
declare class AudioStreamRandomizer extends AudioStream {
  /** Controls how this AudioStreamRandomizer picks which AudioStream to play next. */
  playback_mode: _GDNativeEnums.AudioStreamRandomizer.PlaybackMode;
  /**
   * The largest possible frequency multiplier of the random pitch variation. Pitch will be randomly chosen within a range of `1.0 / random_pitch` and `random_pitch`. A value of `1.0` means no variation. A value of `2.0` means pitch will be randomized between double and half.
   * **Note:** Setting this property also sets {@link random_pitch_semitones}.
   */
  random_pitch: float;
  /**
   * The largest possible distance, in semitones, of the random pitch variation. A value of `0.0` means no variation.
   * **Note:** Setting this property also sets {@link random_pitch}.
   */
  random_pitch_semitones: float;
  /**
   * The intensity of random volume variation. Volume will be increased or decreased by a random value up to `random_volume_offset_db`. A value of `0.0` means no variation. A value of `3.0` means volume will be randomized between `-3.0 dB` and `+3.0 dB`.
   */
  random_volume_offset_db: float;
  /**
   * The {@link AudioStream} at `index`.
   * **Note:** `index` is a value in the `0 .. streams_count - 1` range.
   */
  'stream_{index}/stream': AudioStream | null;
  /**
   * The probability weight of the {@link AudioStream} at `index`.
   * **Note:** `index` is a value in the `0 .. streams_count - 1` range.
   */
  'stream_{index}/weight': float;
  /** The number of streams in the stream pool. */
  streams_count: int;
  set_playback_mode(value: _GDNativeEnums.AudioStreamRandomizer.PlaybackMode): void;
  get_playback_mode(): _GDNativeEnums.AudioStreamRandomizer.PlaybackMode;
  set_random_pitch(value: float): void;
  get_random_pitch(): float;
  set_random_pitch_semitones(value: float): void;
  get_random_pitch_semitones(): float;
  set_random_volume_offset_db(value: float): void;
  get_random_volume_offset_db(): float;
  set_streams_count(value: int): void;
  get_streams_count(): int;

  /**
   * Insert a stream at the specified index. If the index is less than zero, the insertion occurs at the end of the underlying pool.
   */
  add_stream(index: int, stream: AudioStream, weight?: float): void;
  /** Returns the stream at the specified index. */
  get_stream(index: int): AudioStream | null;
  /** Returns the probability weight associated with the stream at the given index. */
  get_stream_probability_weight(index: int): float;
  /** Move a stream from one index to another. */
  move_stream(index_from: int, index_to: int): void;
  /** Remove the stream at the specified index. */
  remove_stream(index: int): void;
  /** Set the AudioStream at the specified index. */
  set_stream(index: int, stream: AudioStream): void;
  /**
   * Set the probability weight of the stream at the specified index. The higher this value, the more likely that the randomizer will choose this stream during random playback modes.
   */
  set_stream_probability_weight(index: int, weight: float): void;

  // enum PlaybackMode
  /**
   * Pick a stream at random according to the probability weights chosen for each stream, but avoid playing the same stream twice in a row whenever possible. If only 1 sound is present in the pool, the same sound will always play, effectively allowing repeats to occur.
   */
  static readonly PLAYBACK_RANDOM_NO_REPEATS: _GDNativeEnums.AudioStreamRandomizer.PlaybackMode;
  /**
   * Pick a stream at random according to the probability weights chosen for each stream. If only 1 sound is present in the pool, the same sound will always play.
   */
  static readonly PLAYBACK_RANDOM: _GDNativeEnums.AudioStreamRandomizer.PlaybackMode;
  /**
   * Play streams in the order they appear in the stream pool. If only 1 sound is present in the pool, the same sound will always play.
   */
  static readonly PLAYBACK_SEQUENTIAL: _GDNativeEnums.AudioStreamRandomizer.PlaybackMode;
  static readonly PlaybackMode: typeof _GDNativeEnums.AudioStreamRandomizer.PlaybackMode;
  static readonly [__native_enum_qualifiers]: Record<"PlaybackMode" | "DeepDuplicateMode" | "ConnectFlags", true>;
}

declare interface AudioStreamRandomizer extends _GDGetClassStaticProps<typeof AudioStreamRandomizer> {}

declare namespace AudioStreamRandomizer {
  export type PlaybackMode = _GDNativeEnums.AudioStreamRandomizer.PlaybackMode;
  export type DeepDuplicateMode = _GDNativeEnums.Resource.DeepDuplicateMode;
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}

declare namespace _GDNativeEnums.AudioStreamRandomizer {
  const enum PlaybackMode {
    PLAYBACK_RANDOM_NO_REPEATS = 0,
    PLAYBACK_RANDOM = 1,
    PLAYBACK_SEQUENTIAL = 2,
  }
}
