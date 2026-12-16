// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** Exposes performance-related data. */
declare interface Performance extends GodotObject {
  /**
   * Adds a custom monitor with the name `id`. You can specify the category of the monitor using slash delimiters in `id` (for example: `"Game/NumberOfNPCs"`). If there is more than one slash delimiter, then the default category is used. The default category is `"Custom"`. Prints an error if given `id` is already present.
   * The debugger calls the callable to get the value of custom monitor. The callable must return a zero or positive integer or floating-point number.
   * Callables are called with arguments supplied in argument array.
   */
  add_custom_monitor(id: string, callable: Callable, arguments?: Array<unknown> | PackedByteArray | PackedColorArray | PackedFloat32Array | PackedFloat64Array | PackedInt32Array | PackedInt64Array | PackedStringArray | PackedVector2Array | PackedVector3Array | PackedVector4Array, type_?: _GDNativeEnums.Performance.MonitorType): void;
  /**
   * Returns the value of custom monitor with given `id`. The callable is called to get the value of custom monitor. See also {@link has_custom_monitor}. Prints an error if the given `id` is absent.
   */
  get_custom_monitor(id: string): unknown;
  /** Returns the names of active custom monitors in an {@link Array}. */
  get_custom_monitor_names(): Array<string>;
  /** Returns the {@link MonitorType} values of active custom monitors in an {@link Array}. */
  get_custom_monitor_types(): PackedInt32Array;
  /**
   * Returns the value of one of the available built-in monitors. You should provide one of the {@link Monitor} constants as the argument, like this:
   * See {@link get_custom_monitor} to query custom performance monitors' values.
   */
  get_monitor(monitor: _GDNativeEnums.Performance.Monitor): float;
  /**
   * Returns the last tick in which custom monitor was added/removed (in microseconds since the engine started). This is set to {@link Time.get_ticks_usec} when the monitor is updated.
   */
  get_monitor_modification_time(): int;
  /** Returns `true` if custom monitor with the given `id` is present, `false` otherwise. */
  has_custom_monitor(id: string): boolean;
  /** Removes the custom monitor with given `id`. Prints an error if the given `id` is already absent. */
  remove_custom_monitor(id: string): void;

  // enum Monitor
  /**
   * The number of frames rendered in the last second. This metric is only updated once per second, even if queried more often. *Higher is better.*
   */
  readonly TIME_FPS: _GDNativeEnums.Performance.Monitor;
  /** Time it took to complete one frame, in seconds. *Lower is better.* */
  readonly TIME_PROCESS: _GDNativeEnums.Performance.Monitor;
  /** Time it took to complete one physics frame, in seconds. *Lower is better.* */
  readonly TIME_PHYSICS_PROCESS: _GDNativeEnums.Performance.Monitor;
  /**
   * Time it took to complete one navigation step, in seconds. This includes navigation map updates as well as agent avoidance calculations. *Lower is better.*
   */
  readonly TIME_NAVIGATION_PROCESS: _GDNativeEnums.Performance.Monitor;
  /** Static memory currently used, in bytes. Not available in release builds. *Lower is better.* */
  readonly MEMORY_STATIC: _GDNativeEnums.Performance.Monitor;
  /** Available static memory. Not available in release builds. *Lower is better.* */
  readonly MEMORY_STATIC_MAX: _GDNativeEnums.Performance.Monitor;
  /**
   * Largest amount of memory the message queue buffer has used, in bytes. The message queue is used for deferred functions calls and notifications. *Lower is better.*
   */
  readonly MEMORY_MESSAGE_BUFFER_MAX: _GDNativeEnums.Performance.Monitor;
  /** Number of objects currently instantiated (including nodes). *Lower is better.* */
  readonly OBJECT_COUNT: _GDNativeEnums.Performance.Monitor;
  /** Number of resources currently used. *Lower is better.* */
  readonly OBJECT_RESOURCE_COUNT: _GDNativeEnums.Performance.Monitor;
  /**
   * Number of nodes currently instantiated in the scene tree. This also includes the root node. *Lower is better.*
   */
  readonly OBJECT_NODE_COUNT: _GDNativeEnums.Performance.Monitor;
  /**
   * Number of orphan nodes, i.e. nodes which are not parented to a node of the scene tree. *Lower is better.*
   * **Note:** This is only available in debug mode and will always return `0` when used in a project exported in release mode.
   */
  readonly OBJECT_ORPHAN_NODE_COUNT: _GDNativeEnums.Performance.Monitor;
  /**
   * The total number of objects in the last rendered frame. This metric doesn't include culled objects (either via hiding nodes, frustum culling or occlusion culling). *Lower is better.*
   */
  readonly RENDER_TOTAL_OBJECTS_IN_FRAME: _GDNativeEnums.Performance.Monitor;
  /**
   * The total number of vertices or indices rendered in the last rendered frame. This metric doesn't include primitives from culled objects (either via hiding nodes, frustum culling or occlusion culling). Due to the depth prepass and shadow passes, the number of primitives is always higher than the actual number of vertices in the scene (typically double or triple the original vertex count). *Lower is better.*
   */
  readonly RENDER_TOTAL_PRIMITIVES_IN_FRAME: _GDNativeEnums.Performance.Monitor;
  /**
   * The total number of draw calls performed in the last rendered frame. This metric doesn't include culled objects (either via hiding nodes, frustum culling or occlusion culling), since they do not result in draw calls. *Lower is better.*
   */
  readonly RENDER_TOTAL_DRAW_CALLS_IN_FRAME: _GDNativeEnums.Performance.Monitor;
  /**
   * The amount of video memory used (texture and vertex memory combined, in bytes). Since this metric also includes miscellaneous allocations, this value is always greater than the sum of {@link RENDER_TEXTURE_MEM_USED} and {@link RENDER_BUFFER_MEM_USED}. *Lower is better.*
   */
  readonly RENDER_VIDEO_MEM_USED: _GDNativeEnums.Performance.Monitor;
  /** The amount of texture memory used (in bytes). *Lower is better.* */
  readonly RENDER_TEXTURE_MEM_USED: _GDNativeEnums.Performance.Monitor;
  /** The amount of render buffer memory used (in bytes). *Lower is better.* */
  readonly RENDER_BUFFER_MEM_USED: _GDNativeEnums.Performance.Monitor;
  /** Number of active {@link RigidBody2D} nodes in the game. *Lower is better.* */
  readonly PHYSICS_2D_ACTIVE_OBJECTS: _GDNativeEnums.Performance.Monitor;
  /** Number of collision pairs in the 2D physics engine. *Lower is better.* */
  readonly PHYSICS_2D_COLLISION_PAIRS: _GDNativeEnums.Performance.Monitor;
  /** Number of islands in the 2D physics engine. *Lower is better.* */
  readonly PHYSICS_2D_ISLAND_COUNT: _GDNativeEnums.Performance.Monitor;
  /**
   * Number of active {@link RigidBody3D} and {@link VehicleBody3D} nodes in the game. *Lower is better.*
   */
  readonly PHYSICS_3D_ACTIVE_OBJECTS: _GDNativeEnums.Performance.Monitor;
  /** Number of collision pairs in the 3D physics engine. *Lower is better.* */
  readonly PHYSICS_3D_COLLISION_PAIRS: _GDNativeEnums.Performance.Monitor;
  /** Number of islands in the 3D physics engine. *Lower is better.* */
  readonly PHYSICS_3D_ISLAND_COUNT: _GDNativeEnums.Performance.Monitor;
  /**
   * Output latency of the {@link AudioServer}. Equivalent to calling {@link AudioServer.get_output_latency}, it is not recommended to call this every frame.
   */
  readonly AUDIO_OUTPUT_LATENCY: _GDNativeEnums.Performance.Monitor;
  /**
   * Number of active navigation maps in {@link NavigationServer2D} and {@link NavigationServer3D}. This also includes the empty default navigation maps created by {@link World2D} and {@link World3D} instances.
   */
  readonly NAVIGATION_ACTIVE_MAPS: _GDNativeEnums.Performance.Monitor;
  /** Number of active navigation regions in {@link NavigationServer2D} and {@link NavigationServer3D}. */
  readonly NAVIGATION_REGION_COUNT: _GDNativeEnums.Performance.Monitor;
  /**
   * Number of active navigation agents processing avoidance in {@link NavigationServer2D} and {@link NavigationServer3D}.
   */
  readonly NAVIGATION_AGENT_COUNT: _GDNativeEnums.Performance.Monitor;
  /** Number of active navigation links in {@link NavigationServer2D} and {@link NavigationServer3D}. */
  readonly NAVIGATION_LINK_COUNT: _GDNativeEnums.Performance.Monitor;
  /** Number of navigation mesh polygons in {@link NavigationServer2D} and {@link NavigationServer3D}. */
  readonly NAVIGATION_POLYGON_COUNT: _GDNativeEnums.Performance.Monitor;
  /**
   * Number of navigation mesh polygon edges in {@link NavigationServer2D} and {@link NavigationServer3D}.
   */
  readonly NAVIGATION_EDGE_COUNT: _GDNativeEnums.Performance.Monitor;
  /**
   * Number of navigation mesh polygon edges that were merged due to edge key overlap in {@link NavigationServer2D} and {@link NavigationServer3D}.
   */
  readonly NAVIGATION_EDGE_MERGE_COUNT: _GDNativeEnums.Performance.Monitor;
  /**
   * Number of polygon edges that are considered connected by edge proximity {@link NavigationServer2D} and {@link NavigationServer3D}.
   */
  readonly NAVIGATION_EDGE_CONNECTION_COUNT: _GDNativeEnums.Performance.Monitor;
  /**
   * Number of navigation mesh polygon edges that could not be merged in {@link NavigationServer2D} and {@link NavigationServer3D}. The edges still may be connected by edge proximity or with links.
   */
  readonly NAVIGATION_EDGE_FREE_COUNT: _GDNativeEnums.Performance.Monitor;
  /**
   * Number of active navigation obstacles in the {@link NavigationServer2D} and {@link NavigationServer3D}.
   */
  readonly NAVIGATION_OBSTACLE_COUNT: _GDNativeEnums.Performance.Monitor;
  /** Number of pipeline compilations that were triggered by the 2D canvas renderer. */
  readonly PIPELINE_COMPILATIONS_CANVAS: _GDNativeEnums.Performance.Monitor;
  /**
   * Number of pipeline compilations that were triggered by loading meshes. These compilations will show up as longer loading times the first time a user runs the game and the pipeline is required.
   */
  readonly PIPELINE_COMPILATIONS_MESH: _GDNativeEnums.Performance.Monitor;
  /**
   * Number of pipeline compilations that were triggered by building the surface cache before rendering the scene. These compilations will show up as a stutter when loading a scene the first time a user runs the game and the pipeline is required.
   */
  readonly PIPELINE_COMPILATIONS_SURFACE: _GDNativeEnums.Performance.Monitor;
  /**
   * Number of pipeline compilations that were triggered while drawing the scene. These compilations will show up as stutters during gameplay the first time a user runs the game and the pipeline is required.
   */
  readonly PIPELINE_COMPILATIONS_DRAW: _GDNativeEnums.Performance.Monitor;
  /**
   * Number of pipeline compilations that were triggered to optimize the current scene. These compilations are done in the background and should not cause any stutters whatsoever.
   */
  readonly PIPELINE_COMPILATIONS_SPECIALIZATION: _GDNativeEnums.Performance.Monitor;
  /**
   * Number of active navigation maps in the {@link NavigationServer2D}. This also includes the empty default navigation maps created by {@link World2D} instances.
   */
  readonly NAVIGATION_2D_ACTIVE_MAPS: _GDNativeEnums.Performance.Monitor;
  /** Number of active navigation regions in the {@link NavigationServer2D}. */
  readonly NAVIGATION_2D_REGION_COUNT: _GDNativeEnums.Performance.Monitor;
  /** Number of active navigation agents processing avoidance in the {@link NavigationServer2D}. */
  readonly NAVIGATION_2D_AGENT_COUNT: _GDNativeEnums.Performance.Monitor;
  /** Number of active navigation links in the {@link NavigationServer2D}. */
  readonly NAVIGATION_2D_LINK_COUNT: _GDNativeEnums.Performance.Monitor;
  /** Number of navigation mesh polygons in the {@link NavigationServer2D}. */
  readonly NAVIGATION_2D_POLYGON_COUNT: _GDNativeEnums.Performance.Monitor;
  /** Number of navigation mesh polygon edges in the {@link NavigationServer2D}. */
  readonly NAVIGATION_2D_EDGE_COUNT: _GDNativeEnums.Performance.Monitor;
  /**
   * Number of navigation mesh polygon edges that were merged due to edge key overlap in the {@link NavigationServer2D}.
   */
  readonly NAVIGATION_2D_EDGE_MERGE_COUNT: _GDNativeEnums.Performance.Monitor;
  /** Number of polygon edges that are considered connected by edge proximity {@link NavigationServer2D}. */
  readonly NAVIGATION_2D_EDGE_CONNECTION_COUNT: _GDNativeEnums.Performance.Monitor;
  /**
   * Number of navigation mesh polygon edges that could not be merged in the {@link NavigationServer2D}. The edges still may be connected by edge proximity or with links.
   */
  readonly NAVIGATION_2D_EDGE_FREE_COUNT: _GDNativeEnums.Performance.Monitor;
  /** Number of active navigation obstacles in the {@link NavigationServer2D}. */
  readonly NAVIGATION_2D_OBSTACLE_COUNT: _GDNativeEnums.Performance.Monitor;
  /**
   * Number of active navigation maps in the {@link NavigationServer3D}. This also includes the empty default navigation maps created by {@link World3D} instances.
   */
  readonly NAVIGATION_3D_ACTIVE_MAPS: _GDNativeEnums.Performance.Monitor;
  /** Number of active navigation regions in the {@link NavigationServer3D}. */
  readonly NAVIGATION_3D_REGION_COUNT: _GDNativeEnums.Performance.Monitor;
  /** Number of active navigation agents processing avoidance in the {@link NavigationServer3D}. */
  readonly NAVIGATION_3D_AGENT_COUNT: _GDNativeEnums.Performance.Monitor;
  /** Number of active navigation links in the {@link NavigationServer3D}. */
  readonly NAVIGATION_3D_LINK_COUNT: _GDNativeEnums.Performance.Monitor;
  /** Number of navigation mesh polygons in the {@link NavigationServer3D}. */
  readonly NAVIGATION_3D_POLYGON_COUNT: _GDNativeEnums.Performance.Monitor;
  /** Number of navigation mesh polygon edges in the {@link NavigationServer3D}. */
  readonly NAVIGATION_3D_EDGE_COUNT: _GDNativeEnums.Performance.Monitor;
  /**
   * Number of navigation mesh polygon edges that were merged due to edge key overlap in the {@link NavigationServer3D}.
   */
  readonly NAVIGATION_3D_EDGE_MERGE_COUNT: _GDNativeEnums.Performance.Monitor;
  /** Number of polygon edges that are considered connected by edge proximity {@link NavigationServer3D}. */
  readonly NAVIGATION_3D_EDGE_CONNECTION_COUNT: _GDNativeEnums.Performance.Monitor;
  /**
   * Number of navigation mesh polygon edges that could not be merged in the {@link NavigationServer3D}. The edges still may be connected by edge proximity or with links.
   */
  readonly NAVIGATION_3D_EDGE_FREE_COUNT: _GDNativeEnums.Performance.Monitor;
  /** Number of active navigation obstacles in the {@link NavigationServer3D}. */
  readonly NAVIGATION_3D_OBSTACLE_COUNT: _GDNativeEnums.Performance.Monitor;
  /**
   * The amount of memory used by texture streaming (in bytes). This represents the current VRAM usage of streamed textures at their currently loaded mipmap levels.
   */
  readonly RENDER_STREAMING_TEXTURE_MEM_USED: _GDNativeEnums.Performance.Monitor;
  /** Represents the size of the {@link Monitor} enum. */
  readonly MONITOR_MAX: _GDNativeEnums.Performance.Monitor;
  // enum MonitorType
  /** Monitor output is formatted as an integer value. */
  readonly MONITOR_TYPE_QUANTITY: _GDNativeEnums.Performance.MonitorType;
  /**
   * Monitor output is formatted as computer memory. Submitted values should represent a number of bytes.
   */
  readonly MONITOR_TYPE_MEMORY: _GDNativeEnums.Performance.MonitorType;
  /**
   * Monitor output is formatted as time in milliseconds. Submitted values should represent a time in seconds (not milliseconds).
   */
  readonly MONITOR_TYPE_TIME: _GDNativeEnums.Performance.MonitorType;
  /**
   * Monitor output is formatted as a percentage. Submitted values should represent a fractional value rather than the percentage directly, e.g. `0.5` for `50.00%`.
   */
  readonly MONITOR_TYPE_PERCENTAGE: _GDNativeEnums.Performance.MonitorType;
}
declare const Performance: Performance & {
  readonly Monitor: typeof _GDNativeEnums.Performance.Monitor;
  readonly MonitorType: typeof _GDNativeEnums.Performance.MonitorType;
  readonly [__native_enum_qualifiers]: Record<"Monitor" | "MonitorType" | "ConnectFlags", true>;
} & Pick<typeof GodotObject, "ConnectFlags">;

declare namespace Performance {
  export type Monitor = _GDNativeEnums.Performance.Monitor;
  export type MonitorType = _GDNativeEnums.Performance.MonitorType;
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}

declare namespace _GDNativeEnums.Performance {
  const enum Monitor {
    TIME_FPS = 0,
    TIME_PROCESS = 1,
    TIME_PHYSICS_PROCESS = 2,
    TIME_NAVIGATION_PROCESS = 3,
    MEMORY_STATIC = 4,
    MEMORY_STATIC_MAX = 5,
    MEMORY_MESSAGE_BUFFER_MAX = 6,
    OBJECT_COUNT = 7,
    OBJECT_RESOURCE_COUNT = 8,
    OBJECT_NODE_COUNT = 9,
    OBJECT_ORPHAN_NODE_COUNT = 10,
    RENDER_TOTAL_OBJECTS_IN_FRAME = 11,
    RENDER_TOTAL_PRIMITIVES_IN_FRAME = 12,
    RENDER_TOTAL_DRAW_CALLS_IN_FRAME = 13,
    RENDER_VIDEO_MEM_USED = 14,
    RENDER_TEXTURE_MEM_USED = 15,
    RENDER_BUFFER_MEM_USED = 16,
    PHYSICS_2D_ACTIVE_OBJECTS = 17,
    PHYSICS_2D_COLLISION_PAIRS = 18,
    PHYSICS_2D_ISLAND_COUNT = 19,
    PHYSICS_3D_ACTIVE_OBJECTS = 20,
    PHYSICS_3D_COLLISION_PAIRS = 21,
    PHYSICS_3D_ISLAND_COUNT = 22,
    AUDIO_OUTPUT_LATENCY = 23,
    NAVIGATION_ACTIVE_MAPS = 24,
    NAVIGATION_REGION_COUNT = 25,
    NAVIGATION_AGENT_COUNT = 26,
    NAVIGATION_LINK_COUNT = 27,
    NAVIGATION_POLYGON_COUNT = 28,
    NAVIGATION_EDGE_COUNT = 29,
    NAVIGATION_EDGE_MERGE_COUNT = 30,
    NAVIGATION_EDGE_CONNECTION_COUNT = 31,
    NAVIGATION_EDGE_FREE_COUNT = 32,
    NAVIGATION_OBSTACLE_COUNT = 33,
    PIPELINE_COMPILATIONS_CANVAS = 34,
    PIPELINE_COMPILATIONS_MESH = 35,
    PIPELINE_COMPILATIONS_SURFACE = 36,
    PIPELINE_COMPILATIONS_DRAW = 37,
    PIPELINE_COMPILATIONS_SPECIALIZATION = 38,
    NAVIGATION_2D_ACTIVE_MAPS = 39,
    NAVIGATION_2D_REGION_COUNT = 40,
    NAVIGATION_2D_AGENT_COUNT = 41,
    NAVIGATION_2D_LINK_COUNT = 42,
    NAVIGATION_2D_POLYGON_COUNT = 43,
    NAVIGATION_2D_EDGE_COUNT = 44,
    NAVIGATION_2D_EDGE_MERGE_COUNT = 45,
    NAVIGATION_2D_EDGE_CONNECTION_COUNT = 46,
    NAVIGATION_2D_EDGE_FREE_COUNT = 47,
    NAVIGATION_2D_OBSTACLE_COUNT = 48,
    NAVIGATION_3D_ACTIVE_MAPS = 49,
    NAVIGATION_3D_REGION_COUNT = 50,
    NAVIGATION_3D_AGENT_COUNT = 51,
    NAVIGATION_3D_LINK_COUNT = 52,
    NAVIGATION_3D_POLYGON_COUNT = 53,
    NAVIGATION_3D_EDGE_COUNT = 54,
    NAVIGATION_3D_EDGE_MERGE_COUNT = 55,
    NAVIGATION_3D_EDGE_CONNECTION_COUNT = 56,
    NAVIGATION_3D_EDGE_FREE_COUNT = 57,
    NAVIGATION_3D_OBSTACLE_COUNT = 58,
    RENDER_STREAMING_TEXTURE_MEM_USED = 59,
    MONITOR_MAX = 60,
  }
  const enum MonitorType {
    MONITOR_TYPE_QUANTITY = 0,
    MONITOR_TYPE_MEMORY = 1,
    MONITOR_TYPE_TIME = 2,
    MONITOR_TYPE_PERCENTAGE = 3,
  }
}
