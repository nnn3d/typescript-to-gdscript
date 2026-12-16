// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** Base class for creating custom profilers. */
declare class EngineProfiler extends RefCounted {
  /** Called when data is added to profiler using {@link EngineDebugger.profiler_add_frame_data}. */
  _add_frame(data: Array<unknown> | PackedByteArray | PackedColorArray | PackedFloat32Array | PackedFloat64Array | PackedInt32Array | PackedInt64Array | PackedStringArray | PackedVector2Array | PackedVector3Array | PackedVector4Array): void;
  /**
   * Called once every engine iteration when the profiler is active with information about the current frame. All time values are in seconds. Lower values represent faster processing times and are therefore considered better.
   */
  _tick(frame_time: float, process_time: float, physics_time: float, physics_frame_time: float): void;
  /** Called when the profiler is enabled/disabled, along with a set of `options`. */
  _toggle(enable: boolean, options: Array<unknown> | PackedByteArray | PackedColorArray | PackedFloat32Array | PackedFloat64Array | PackedInt32Array | PackedInt64Array | PackedStringArray | PackedVector2Array | PackedVector3Array | PackedVector4Array): void;
}

declare namespace EngineProfiler {
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}
