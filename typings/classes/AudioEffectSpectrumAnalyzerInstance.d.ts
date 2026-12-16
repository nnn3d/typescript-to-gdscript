// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** Queryable instance of an {@link AudioEffectSpectrumAnalyzer}. */
declare class AudioEffectSpectrumAnalyzerInstance extends AudioEffectInstance {
  /**
   * Returns the magnitude of the frequencies from `from_hz` to `to_hz` in linear energy as a Vector2. The `x` component of the return value represents the left stereo channel, and `y` represents the right channel.
   * `mode` determines how the frequency range will be processed.
   */
  get_magnitude_for_frequency_range(from_hz: float, to_hz: float, mode?: _GDNativeEnums.AudioEffectSpectrumAnalyzerInstance.MagnitudeMode): Vector2;

  // enum MagnitudeMode
  /** Use the average value across the frequency range as magnitude. */
  static readonly MAGNITUDE_AVERAGE: _GDNativeEnums.AudioEffectSpectrumAnalyzerInstance.MagnitudeMode;
  /** Use the maximum value of the frequency range as magnitude. */
  static readonly MAGNITUDE_MAX: _GDNativeEnums.AudioEffectSpectrumAnalyzerInstance.MagnitudeMode;
  static readonly MagnitudeMode: typeof _GDNativeEnums.AudioEffectSpectrumAnalyzerInstance.MagnitudeMode;
  static readonly [__native_enum_qualifiers]: Record<"MagnitudeMode" | "ConnectFlags", true>;
}

declare interface AudioEffectSpectrumAnalyzerInstance extends _GDGetClassStaticProps<typeof AudioEffectSpectrumAnalyzerInstance> {}

declare namespace AudioEffectSpectrumAnalyzerInstance {
  export type MagnitudeMode = _GDNativeEnums.AudioEffectSpectrumAnalyzerInstance.MagnitudeMode;
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}

declare namespace _GDNativeEnums.AudioEffectSpectrumAnalyzerInstance {
  const enum MagnitudeMode {
    MAGNITUDE_AVERAGE = 0,
    MAGNITUDE_MAX = 1,
  }
}
