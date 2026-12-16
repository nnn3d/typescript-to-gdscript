// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/**
 * Adds a pitch-shifting audio effect to an audio bus.
 * Raises or lowers the pitch of the input audio.
 */
declare class AudioEffectPitchShift extends AudioEffect {
  /**
   * The size of the Fast Fourier transform (https://en.wikipedia.org/wiki/Fast_Fourier_transform) buffer. Higher values smooth out the effect over time, but have greater latency. The effects of this higher latency are especially noticeable on audio signals that have sudden amplitude changes.
   */
  fft_size: _GDNativeEnums.AudioEffectPitchShift.FFTSize;
  /**
   * The oversampling factor to use. Higher values result in better quality, but are more demanding on the CPU and may cause audio cracking if the CPU can't keep up.
   */
  oversampling: int;
  /**
   * The pitch scale to use. `1.0` is the default pitch and plays sounds unaffected. {@link pitch_scale} can range from 0 (infinitely low pitch, inaudible) to 16 (16 times higher than the initial pitch).
   */
  pitch_scale: float;
  set_fft_size(value: _GDNativeEnums.AudioEffectPitchShift.FFTSize): void;
  get_fft_size(): _GDNativeEnums.AudioEffectPitchShift.FFTSize;
  set_oversampling(value: int): void;
  get_oversampling(): int;
  set_pitch_scale(value: float): void;
  get_pitch_scale(): float;

  // enum FFTSize
  /**
   * Use a buffer of 256 samples for the Fast Fourier transform. Lowest latency, but least stable over time.
   */
  static readonly FFT_SIZE_256: _GDNativeEnums.AudioEffectPitchShift.FFTSize;
  /** Use a buffer of 512 samples for the Fast Fourier transform. Low latency, but less stable over time. */
  static readonly FFT_SIZE_512: _GDNativeEnums.AudioEffectPitchShift.FFTSize;
  /**
   * Use a buffer of 1024 samples for the Fast Fourier transform. This is a compromise between latency and stability over time.
   */
  static readonly FFT_SIZE_1024: _GDNativeEnums.AudioEffectPitchShift.FFTSize;
  /** Use a buffer of 2048 samples for the Fast Fourier transform. High latency, but stable over time. */
  static readonly FFT_SIZE_2048: _GDNativeEnums.AudioEffectPitchShift.FFTSize;
  /**
   * Use a buffer of 4096 samples for the Fast Fourier transform. Highest latency, but most stable over time.
   */
  static readonly FFT_SIZE_4096: _GDNativeEnums.AudioEffectPitchShift.FFTSize;
  /** Represents the size of the {@link FFTSize} enum. */
  static readonly FFT_SIZE_MAX: _GDNativeEnums.AudioEffectPitchShift.FFTSize;
  static readonly FFTSize: typeof _GDNativeEnums.AudioEffectPitchShift.FFTSize;
  static readonly [__native_enum_qualifiers]: Record<"FFTSize" | "DeepDuplicateMode" | "ConnectFlags", true>;
}

declare interface AudioEffectPitchShift extends _GDGetClassStaticProps<typeof AudioEffectPitchShift> {}

declare namespace AudioEffectPitchShift {
  export type FFTSize = _GDNativeEnums.AudioEffectPitchShift.FFTSize;
  export type DeepDuplicateMode = _GDNativeEnums.Resource.DeepDuplicateMode;
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}

declare namespace _GDNativeEnums.AudioEffectPitchShift {
  const enum FFTSize {
    FFT_SIZE_256 = 0,
    FFT_SIZE_512 = 1,
    FFT_SIZE_1024 = 2,
    FFT_SIZE_2048 = 3,
    FFT_SIZE_4096 = 4,
    FFT_SIZE_MAX = 5,
  }
}
