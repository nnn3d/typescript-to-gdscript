// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** Provides access to engine properties. */
declare interface Engine extends GodotObject {
  /**
   * The maximum number of frames that can be rendered every second (FPS). A value of `0` means the framerate is uncapped.
   * Limiting the FPS can be useful to reduce the host machine's power consumption, which reduces heat, noise emissions, and improves battery life.
   * If {@link ProjectSettings.display/window/vsync/vsync_mode} is **Enabled** or **Adaptive**, the setting takes precedence and the max FPS number cannot exceed the monitor's refresh rate. See also {@link DisplayServer.screen_get_refresh_rate}.
   * If {@link ProjectSettings.display/window/vsync/vsync_mode} is **Enabled**, on monitors with variable refresh rate enabled (G-Sync/FreeSync), using an FPS limit a few frames lower than the monitor's refresh rate will reduce input lag while avoiding tearing (https://blurbusters.com/howto-low-lag-vsync-on/). At higher refresh rates, the difference between the FPS limit and the monitor refresh rate should be increased to ensure frames to account for timing inaccuracies. The optimal formula for the FPS limit value in this scenario is `r - (r * r) / 3600.0`, where `r` is the monitor's refresh rate.
   * **Note:** The actual number of frames per second may still be below this value if the CPU or GPU cannot keep up with the project's logic and rendering.
   * **Note:** If {@link ProjectSettings.display/window/vsync/vsync_mode} is **Disabled**, limiting the FPS to a high value that can be consistently reached on the system can reduce input lag compared to an uncapped framerate. Since this works by ensuring the GPU load is lower than 100%, this latency reduction is only effective in GPU-bottlenecked scenarios, not CPU-bottlenecked scenarios.
   */
  max_fps: int;
  /**
   * The maximum number of physics steps that can be simulated each rendered frame.
   * **Note:** The default value is tuned to prevent expensive physics simulations from triggering even more expensive simulations indefinitely. However, the game will appear to slow down if the rendering FPS is less than `1 / max_physics_steps_per_frame` of {@link physics_ticks_per_second}. This occurs even if `delta` is consistently used in physics calculations. To avoid this, increase {@link max_physics_steps_per_frame} if you have increased {@link physics_ticks_per_second} significantly above its default value.
   */
  max_physics_steps_per_frame: int;
  /**
   * How much physics ticks are synchronized with real time. If `0` or less, the ticks are fully synchronized. Higher values cause the in-game clock to deviate more from the real clock, but they smooth out framerate jitters.
   * **Note:** The default value of `0.5` should be good enough for most cases; values above `2` could cause the game to react to dropped frames with a noticeable delay and are not recommended.
   * **Note:** When using a custom physics interpolation solution, or within a network game, it's recommended to disable the physics jitter fix by setting this property to `0`.
   */
  physics_jitter_fix: float;
  /**
   * The number of fixed iterations per second. This controls how often physics simulation and the {@link Node._physics_process} method are run.
   * CPU usage scales approximately with the physics tick rate. However, at very low tick rates (usually below 30), physics behavior can break down. Input can also become less responsive at low tick rates as there can be a gap between input being registered, and the response on the next physics tick. High tick rates give more accurate physics simulation, particularly for fast moving objects. For example, racing games may benefit from increasing the tick rate above the default 60.
   * See also {@link max_fps} and {@link ProjectSettings.physics/common/physics_ticks_per_second}.
   * **Note:** Only {@link max_physics_steps_per_frame} physics ticks may be simulated per rendered frame at most. If more physics ticks have to be simulated per rendered frame to keep up with rendering, the project will appear to slow down (even if `delta` is used consistently in physics calculations). Therefore, it is recommended to also increase {@link max_physics_steps_per_frame} if increasing {@link physics_ticks_per_second} significantly above its default value.
   * **Note:** Consider enabling physics interpolation ($DOCS_URL/tutorials/physics/interpolation/index.html) if you change {@link physics_ticks_per_second} to a value that is not a multiple of `60`. Using physics interpolation will avoid jittering when the monitor refresh rate and physics update rate don't exactly match.
   */
  physics_ticks_per_second: int;
  /**
   * If `false`, stops printing error and warning messages to the console and editor Output log. This can be used to hide error and warning messages during unit test suite runs. This property is equivalent to the {@link ProjectSettings.application/run/disable_stderr} project setting.
   * **Note:** This property does not impact the editor's Errors tab when running a project from the editor.
   * **Warning:** If set to `false` anywhere in the project, important error messages may be hidden even if they are emitted from other scripts. In a `@tool` script, this will also impact the editor itself. Do *not* report bugs before ensuring error messages are enabled (as they are by default).
   */
  print_error_messages: boolean;
  /**
   * If `false`, stops printing messages (for example using {@link @GlobalScope.print}) to the console, log files, and editor Output log. This property is equivalent to the {@link ProjectSettings.application/run/disable_stdout} project setting.
   * **Note:** This does not stop printing errors or warnings produced by scripts to the console or log files, for more details see {@link print_error_messages}.
   */
  print_to_stdout: boolean;
  /**
   * The speed multiplier at which the in-game clock updates, compared to real time. For example, if set to `2.0` the game runs twice as fast, and if set to `0.5` the game runs half as fast.
   * This value affects {@link Timer}, {@link SceneTreeTimer}, and all other simulations that make use of `delta` time (such as {@link Node._process} and {@link Node._physics_process}).
   * **Note:** It's recommended to keep this property above `0.0`, as the game may behave unexpectedly otherwise.
   * **Note:** This does not affect audio playback speed. Use {@link AudioServer.playback_speed_scale} to adjust audio playback speed independently of {@link Engine.time_scale}.
   * **Note:** This does not automatically adjust {@link physics_ticks_per_second}. With values above `1.0` physics simulation may become less precise, as each physics tick will stretch over a larger period of engine time. If you're modifying {@link Engine.time_scale} to speed up simulation by a large factor, consider also increasing {@link physics_ticks_per_second} to make the simulation more reliable.
   */
  time_scale: float;
  set_max_fps(value: int): void;
  get_max_fps(): int;
  set_max_physics_steps_per_frame(value: int): void;
  get_max_physics_steps_per_frame(): int;
  set_physics_jitter_fix(value: float): void;
  get_physics_jitter_fix(): float;
  set_physics_ticks_per_second(value: int): void;
  get_physics_ticks_per_second(): int;
  set_print_error_messages(value: boolean): void;
  is_printing_error_messages(): boolean;
  set_print_to_stdout(value: boolean): void;
  is_printing_to_stdout(): boolean;
  set_time_scale(value: float): void;
  get_time_scale(): float;

  /**
   * Captures and returns backtraces from all registered script languages.
   * By default, the returned {@link ScriptBacktrace} will only contain stack frames in editor builds and debug builds. To enable them for release builds as well, you need to enable {@link ProjectSettings.debug/settings/gdscript/always_track_call_stacks}.
   * If `include_variables` is `true`, the backtrace will also include the names and values of any global variables (e.g. autoload singletons) at the point of the capture, as well as local variables and class member variables at each stack frame. This will however will only be respected when running the game with a debugger attached, like when running the game from the editor. To enable it for export builds as well, you need to enable {@link ProjectSettings.debug/settings/gdscript/always_track_local_variables}.
   * **Warning:** When `include_variables` is `true`, any captured variables can potentially (e.g. with GDScript backtraces) be their actual values, including any object references. This means that storing such a {@link ScriptBacktrace} will prevent those objects from being deallocated, so it's generally recommended not to do so.
   */
  capture_script_backtraces(include_variables?: boolean): Array<ScriptBacktrace>;
  /**
   * Returns the name of the CPU architecture the Godot binary was built for. Possible return values include `"x86_64"`, `"x86_32"`, `"arm64"`, `"arm32"`, `"rv64"`, `"ppc64"`, `"loongarch64"`, `"wasm64"`, and `"wasm32"`.
   * To detect whether the current build is 64-bit, or the type of architecture, don't use the architecture name. Instead, use {@link OS.has_feature} to check for the `"64"` feature tag, or tags such as `"x86"` or `"arm"`. See the Feature Tags ($DOCS_URL/tutorials/export/feature_tags.html) documentation for more details.
   * **Note:** This method does *not* return the name of the system's CPU architecture (like {@link OS.get_processor_name}). For example, when running an `x86_32` Godot binary on an `x86_64` system, the returned value will still be `"x86_32"`.
   */
  get_architecture_name(): string;
  /**
   * Returns the engine author information as a {@link Dictionary}, where each entry is an {@link Array} of strings with the names of notable contributors to the Godot Engine: `lead_developers`, `founders`, `project_managers`, and `developers`.
   */
  get_author_info(): Dictionary;
  /**
   * Returns an {@link Array} of dictionaries with copyright information for every component of Godot's source code.
   * Every {@link Dictionary} contains a `name` identifier, and a `parts` array of dictionaries. It describes the component in detail with the following entries:
   * - `files` - {@link Array} of file paths from the source code affected by this component;
   * - `copyright` - {@link Array} of owners of this component;
   * - `license` - The license applied to this component (such as "Expat (https://en.wikipedia.org/wiki/MIT_License#Ambiguity_and_variants)" or "CC-BY-4.0 (https://creativecommons.org/licenses/by/4.0/)").
   */
  get_copyright_info(): Array<Dictionary>;
  /**
   * Returns a {@link Dictionary} of categorized donor names. Each entry is an {@link Array} of strings:
   * {`platinum_sponsors`, `gold_sponsors`, `silver_sponsors`, `bronze_sponsors`, `mini_sponsors`, `gold_donors`, `silver_donors`, `bronze_donors`}
   */
  get_donor_info(): Dictionary;
  /**
   * Returns the total number of frames drawn since the engine started.
   * **Note:** On headless platforms, or if rendering is disabled with `--disable-render-loop` via command line, this method always returns `0`. See also {@link get_process_frames}.
   */
  get_frames_drawn(): int;
  /** Returns the average frames rendered every second (FPS), also known as the framerate. */
  get_frames_per_second(): float;
  /**
   * Returns a {@link Dictionary} of licenses used by Godot and included third party components. Each entry is a license name (such as "Expat (https://en.wikipedia.org/wiki/MIT_License#Ambiguity_and_variants)") and its associated text.
   */
  get_license_info(): Dictionary;
  /** Returns the full Godot license text. */
  get_license_text(): string;
  /**
   * Returns the instance of the {@link MainLoop}. This is usually the main {@link SceneTree} and is the same as {@link Node.get_tree}.
   * **Note:** The type instantiated as the main loop can changed with {@link ProjectSettings.application/run/main_loop_type}.
   */
  get_main_loop(): MainLoop | null;
  /**
   * Returns the total number of frames passed since the engine started. This number is increased every **physics frame**. See also {@link get_process_frames}.
   * This method can be used to run expensive logic less often without relying on a {@link Timer}:
   */
  get_physics_frames(): int;
  /**
   * Returns the fraction through the current physics tick we are at the time of rendering the frame. This can be used to implement fixed timestep interpolation.
   */
  get_physics_interpolation_fraction(): float;
  /**
   * Returns the total number of frames passed since the engine started. This number is increased every **process frame**, regardless of whether the render loop is enabled. See also {@link get_frames_drawn} and {@link get_physics_frames}.
   * This method can be used to run expensive logic less often without relying on a {@link Timer}:
   */
  get_process_frames(): int;
  /** Returns an instance of a {@link ScriptLanguage} with the given `index`. */
  get_script_language(index: int): ScriptLanguage | null;
  /** Returns the number of available script languages. Use with {@link get_script_language}. */
  get_script_language_count(): int;
  /**
   * Returns the global singleton with the given `name`, or `null` if it does not exist. Often used for plugins. See also {@link has_singleton} and {@link get_singleton_list}.
   * **Note:** Global singletons are not the same as autoloaded nodes, which are configurable in the project settings.
   */
  get_singleton(name: string): GodotObject | null;
  /** Returns a list of names of all available global singletons. See also {@link get_singleton}. */
  get_singleton_list(): PackedStringArray;
  /**
   * Returns the current engine version information as a {@link Dictionary} containing the following entries:
   * - `major` - Major version number as an int;
   * - `minor` - Minor version number as an int;
   * - `patch` - Patch version number as an int;
   * - `hex` - Full version encoded as a hexadecimal int with one byte (2 hex digits) per number (see example below);
   * - `status` - Status (such as "beta", "rc1", "rc2", "stable", etc.) as a String;
   * - `build` - Build name (e.g. "custom_build") as a String;
   * - `hash` - Full Git commit hash as a String;
   * - `timestamp` - Holds the Git commit date UNIX timestamp in seconds as an int, or `0` if unavailable;
   * - `string` - `major`, `minor`, `patch`, `status`, and `build` in a single String.
   * The `hex` value is encoded as follows, from left to right: one byte for the major, one byte for the minor, one byte for the patch version. For example, "3.1.12" would be `0x03010C`.
   * **Note:** The `hex` value is still an [int] internally, and printing it will give you its decimal representation, which is not particularly meaningful. Use hexadecimal literals for quick version comparisons from code:
   */
  get_version_info(): Dictionary;
  /**
   * Returns the path to the {@link MovieWriter}'s output file, or an empty string if the engine wasn't started in Movie Maker mode. The default path can be changed in {@link ProjectSettings.editor/movie_writer/movie_file}.
   */
  get_write_movie_path(): string;
  /**
   * Returns `true` if a singleton with the given `name` exists in the global scope. See also {@link get_singleton}.
   * **Note:** Global singletons are not the same as autoloaded nodes, which are configurable in the project settings.
   */
  has_singleton(name: string): boolean;
  /**
   * Returns `true` if the script is currently running inside the editor, otherwise returns `false`. This is useful for `@tool` scripts to conditionally draw editor helpers, or prevent accidentally running "game" code that would affect the scene state while in the editor:
   * See Running code in the editor ($DOCS_URL/tutorials/plugins/running_code_in_the_editor.html) in the documentation for more information.
   * **Note:** To detect whether the script is running on an editor *build* (such as when pressing `F5`), use {@link OS.has_feature} with the `"editor"` argument instead. `OS.has_feature("editor")` evaluate to `true` both when the script is running in the editor and when running the project from the editor, but returns `false` when run from an exported project.
   */
  is_editor_hint(): boolean;
  /**
   * Returns `true` if the engine is running embedded in the editor. This is useful to prevent attempting to update window mode or window flags that are not supported when running the project embedded in the editor.
   */
  is_embedded_in_editor(): boolean;
  /** Returns `true` if the engine is inside the fixed physics process step of the main loop. */
  is_in_physics_frame(): boolean;
  /**
   * Registers a {@link ScriptLanguage} instance to be available with `ScriptServer`.
   * Returns:
   * - {@link OK} on success;
   * - {@link ERR_UNAVAILABLE} if `ScriptServer` has reached the limit and cannot register any new language;
   * - {@link ERR_ALREADY_EXISTS} if `ScriptServer` already contains a language with similar extension/name/type.
   */
  register_script_language(language: ScriptLanguage): Error;
  /**
   * Registers the given {@link Object} `instance` as a singleton, available globally under `name`. Useful for plugins.
   */
  register_singleton(name: string, instance: GodotObject): void;
  /**
   * Unregisters the {@link ScriptLanguage} instance from `ScriptServer`.
   * Returns:
   * - {@link OK} on success;
   * - {@link ERR_DOES_NOT_EXIST} if the language is not registered in `ScriptServer`.
   */
  unregister_script_language(language: ScriptLanguage): Error;
  /**
   * Removes the singleton registered under `name`. The singleton object is *not* freed. Only works with user-defined singletons registered with {@link register_singleton}.
   */
  unregister_singleton(name: string): void;
}
declare const Engine: Engine & {
  readonly [__native_enum_qualifiers]: Record<"ConnectFlags", true>;
} & Pick<typeof GodotObject, "ConnectFlags">;

declare namespace Engine {
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}
