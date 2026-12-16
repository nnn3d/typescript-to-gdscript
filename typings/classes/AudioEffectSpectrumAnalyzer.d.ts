// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/**
 * Creates an {@link AudioEffectInstance} which performs frequency analysis and exposes results to be accessed in real-time.
 */
declare class AudioEffectSpectrumAnalyzer extends AudioEffect {
  /**
   * The length of the buffer to keep, in seconds. Higher values keep data around for longer, but require more memory. Value can range from 0.1 to 4.
   */
  buffer_length: float;
  /**
   * The size of the Fast Fourier transform (https://en.wikipedia.org/wiki/Fast_Fourier_transform) buffer. Higher values smooth out the spectrum analysis over time, but have greater latency. The effects of this higher latency are especially noticeable with sudden amplitude changes.
   */
  fft_size: _GDNativeEnums.AudioEffectSpectrumAnalyzer.FFTSize;
  set_buffer_length(value: float): void;
  get_buffer_length(): float;
  set_fft_size(value: _GDNativeEnums.AudioEffectSpectrumAnalyzer.FFTSize): void;
  get_fft_size(): _GDNativeEnums.AudioEffectSpectrumAnalyzer.FFTSize;

  // enum FFTSize
  /**
   * Use a buffer of 256 samples for the Fast Fourier transform. Lowest latency, but least stable over time.
   */
  static readonly FFT_SIZE_256: _GDNativeEnums.AudioEffectSpectrumAnalyzer.FFTSize;
  /** Use a buffer of 512 samples for the Fast Fourier transform. Low latency, but less stable over time. */
  static readonly FFT_SIZE_512: _GDNativeEnums.AudioEffectSpectrumAnalyzer.FFTSize;
  /**
   * Use a buffer of 1024 samples for the Fast Fourier transform. This is a compromise between latency and stability over time.
   */
  static readonly FFT_SIZE_1024: _GDNativeEnums.AudioEffectSpectrumAnalyzer.FFTSize;
  /** Use a buffer of 2048 samples for the Fast Fourier transform. High latency, but stable over time. */
  static readonly FFT_SIZE_2048: _GDNativeEnums.AudioEffectSpectrumAnalyzer.FFTSize;
  /**
   * Use a buffer of 4096 samples for the Fast Fourier transform. Highest latency, but most stable over time.
   */
  static readonly FFT_SIZE_4096: _GDNativeEnums.AudioEffectSpectrumAnalyzer.FFTSize;
  /** Represents the size of the {@link FFTSize} enum. */
  static readonly FFT_SIZE_MAX: _GDNativeEnums.AudioEffectSpectrumAnalyzer.FFTSize;
  static readonly FFTSize: typeof _GDNativeEnums.AudioEffectSpectrumAnalyzer.FFTSize;
  static readonly [__native_enum_qualifiers]: Record<"FFTSize" | "DeepDuplicateMode" | "ConnectFlags", true>;
}

declare interface AudioEffectSpectrumAnalyzer extends _GDGetClassStaticProps<typeof AudioEffectSpectrumAnalyzer> {}

declare namespace AudioEffectSpectrumAnalyzer {
  export type FFTSize = _GDNativeEnums.AudioEffectSpectrumAnalyzer.FFTSize;
  export type DeepDuplicateMode = _GDNativeEnums.Resource.DeepDuplicateMode;
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}

declare namespace _GDNativeEnums.AudioEffectSpectrumAnalyzer {
  const enum FFTSize {
    FFT_SIZE_256 = 0,
    FFT_SIZE_512 = 1,
    FFT_SIZE_1024 = 2,
    FFT_SIZE_2048 = 3,
    FFT_SIZE_4096 = 4,
    FFT_SIZE_MAX = 5,
  }
}
