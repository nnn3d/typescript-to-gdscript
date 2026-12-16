// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** Stores audio data loaded from WAV files. */
declare class AudioStreamWAV extends AudioStream {
  /**
   * Contains the audio data in bytes.
   * **Note:** If {@link format} is set to {@link FORMAT_8_BITS}, this property expects signed 8-bit PCM data. To convert from unsigned 8-bit PCM, subtract 128 from each byte.
   * **Note:** If {@link format} is set to {@link FORMAT_QOA}, this property expects data from a full QOA file.
   */
  data: PackedByteArray;
  /** Audio format. */
  format: _GDNativeEnums.AudioStreamWAV.Format;
  /** The loop start point (in number of samples, relative to the beginning of the stream). */
  loop_begin: int;
  /** The loop end point (in number of samples, relative to the beginning of the stream). */
  loop_end: int;
  /** The loop mode. */
  loop_mode: _GDNativeEnums.AudioStreamWAV.LoopMode;
  /**
   * The sample rate for mixing this audio. Higher values require more storage space, but result in better quality.
   * In games, common sample rates in use are `11025`, `16000`, `22050`, `32000`, `44100`, and `48000`.
   * According to the Nyquist-Shannon sampling theorem (https://en.wikipedia.org/wiki/Nyquist%E2%80%93Shannon_sampling_theorem), there is no quality difference to human hearing when going past 40,000 Hz (since most humans can only hear up to ~20,000 Hz, often less). If you are using lower-pitched sounds such as voices, lower sample rates such as `32000` or `22050` may be usable with no loss in quality.
   */
  mix_rate: int;
  /** If `true`, audio is stereo. */
  stereo: boolean;
  /**
   * Contains user-defined tags if found in the WAV data.
   * Commonly used tags include `title`, `artist`, `album`, `tracknumber`, and `date` (`date` does not have a standard date format).
   * **Note:** No tag is *guaranteed* to be present in every file, so make sure to account for the keys not always existing.
   * **Note:** Only WAV files using a `LIST` chunk with an identifier of `INFO` to encode the tags are currently supported.
   */
  tags: Dictionary;
  set_data(value: PackedByteArray | Array<unknown>): void;
  get_data(): PackedByteArray;
  set_format(value: _GDNativeEnums.AudioStreamWAV.Format): void;
  get_format(): _GDNativeEnums.AudioStreamWAV.Format;
  set_loop_begin(value: int): void;
  get_loop_begin(): int;
  set_loop_end(value: int): void;
  get_loop_end(): int;
  set_loop_mode(value: _GDNativeEnums.AudioStreamWAV.LoopMode): void;
  get_loop_mode(): _GDNativeEnums.AudioStreamWAV.LoopMode;
  set_mix_rate(value: int): void;
  get_mix_rate(): int;
  set_stereo(value: boolean): void;
  is_stereo(): boolean;
  set_tags(value: Dictionary): void;
  get_tags(): Dictionary;

  /**
   * Creates a new {@link AudioStreamWAV} instance from the given buffer. The buffer must contain WAV data.
   * The keys and values of `options` match the properties of {@link ResourceImporterWAV}. The usage of `options` is identical to {@link AudioStreamWAV.load_from_file}.
   */
  static load_from_buffer(stream_data: PackedByteArray | Array<unknown>, options?: Dictionary): AudioStreamWAV | null;
  /**
   * Creates a new {@link AudioStreamWAV} instance from the given file path. The file must be in WAV format.
   * The keys and values of `options` match the properties of {@link ResourceImporterWAV}.
   * **Example:** Load the first file dropped as a WAV and play it:
   */
  static load_from_file(path: string | NodePath, options?: Dictionary): AudioStreamWAV | null;
  /**
   * Saves the AudioStreamWAV as a WAV file to `path`. Samples with IMA ADPCM or Quite OK Audio formats can't be saved.
   * **Note:** A `.wav` extension is automatically appended to `path` if it is missing.
   */
  save_to_wav(path: string | NodePath): Error;

  // enum Format
  /** 8-bit PCM audio codec. */
  static readonly FORMAT_8_BITS: _GDNativeEnums.AudioStreamWAV.Format;
  /** 16-bit PCM audio codec. */
  static readonly FORMAT_16_BITS: _GDNativeEnums.AudioStreamWAV.Format;
  /** Audio is lossily compressed as IMA ADPCM. */
  static readonly FORMAT_IMA_ADPCM: _GDNativeEnums.AudioStreamWAV.Format;
  /** Audio is lossily compressed as Quite OK Audio (https://qoaformat.org/). */
  static readonly FORMAT_QOA: _GDNativeEnums.AudioStreamWAV.Format;
  // enum LoopMode
  /** Audio does not loop. */
  static readonly LOOP_DISABLED: _GDNativeEnums.AudioStreamWAV.LoopMode;
  /** Audio loops the data between {@link loop_begin} and {@link loop_end}, playing forward only. */
  static readonly LOOP_FORWARD: _GDNativeEnums.AudioStreamWAV.LoopMode;
  /** Audio loops the data between {@link loop_begin} and {@link loop_end}, playing back and forth. */
  static readonly LOOP_PINGPONG: _GDNativeEnums.AudioStreamWAV.LoopMode;
  /** Audio loops the data between {@link loop_begin} and {@link loop_end}, playing backward only. */
  static readonly LOOP_BACKWARD: _GDNativeEnums.AudioStreamWAV.LoopMode;
  static readonly Format: typeof _GDNativeEnums.AudioStreamWAV.Format;
  static readonly LoopMode: typeof _GDNativeEnums.AudioStreamWAV.LoopMode;
  static readonly [__native_enum_qualifiers]: Record<"Format" | "LoopMode" | "DeepDuplicateMode" | "ConnectFlags", true>;
}

declare interface AudioStreamWAV extends _GDGetClassStaticProps<typeof AudioStreamWAV> {}

declare namespace AudioStreamWAV {
  export type Format = _GDNativeEnums.AudioStreamWAV.Format;
  export type LoopMode = _GDNativeEnums.AudioStreamWAV.LoopMode;
  export type DeepDuplicateMode = _GDNativeEnums.Resource.DeepDuplicateMode;
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}

declare namespace _GDNativeEnums.AudioStreamWAV {
  const enum Format {
    FORMAT_8_BITS = 0,
    FORMAT_16_BITS = 1,
    FORMAT_IMA_ADPCM = 2,
    FORMAT_QOA = 3,
  }
  const enum LoopMode {
    LOOP_DISABLED = 0,
    LOOP_FORWARD = 1,
    LOOP_PINGPONG = 2,
    LOOP_BACKWARD = 3,
  }
}
