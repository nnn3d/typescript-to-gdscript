// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** Abstraction for working with modern low-level graphics APIs. */
declare class RenderingDevice extends GodotObject {
  /** This method does nothing. */
  barrier(from_?: int, to?: int): void;
  /** Builds the `blas`. */
  blas_build(blas: RID): Error;
  /**
   * Creates a new Bottom-Level Acceleration Structure (BLAS). It can be accessed with the RID that is returned.
   * Once finished with your RID, you will want to free the RID using the RenderingDevice's {@link free_rid} method.
   */
  blas_create(geometries: Array<RDAccelerationStructureGeometry>, flags: int): RID;
  /**
   * Clears the contents of the `buffer`, clearing `size_bytes` bytes, starting at `offset`.
   * Prints an error if:
   * - the size isn't a multiple of four
   * - the region specified by `offset` + `size_bytes` exceeds the buffer
   * - a draw list is currently active (created by {@link draw_list_begin})
   * - a compute list is currently active (created by {@link compute_list_begin})
   */
  buffer_clear(buffer: RID, offset: int, size_bytes: int): Error;
  /**
   * Copies `size` bytes from the `src_buffer` at `src_offset` into `dst_buffer` at `dst_offset`.
   * Prints an error if:
   * - `size` exceeds the size of either `src_buffer` or `dst_buffer` at their corresponding offsets
   * - a draw list is currently active (created by {@link draw_list_begin})
   * - a compute list is currently active (created by {@link compute_list_begin})
   */
  buffer_copy(src_buffer: RID, dst_buffer: RID, src_offset: int, dst_offset: int, size: int): Error;
  /**
   * Returns a copy of the data of the specified `buffer`, optionally `offset_bytes` and `size_bytes` can be set to copy only a portion of the buffer.
   * **Note:** This method will block the GPU from working until the data is retrieved. Refer to {@link buffer_get_data_async} for an alternative that returns the data in more performant way.
   */
  buffer_get_data(buffer: RID, offset_bytes?: int, size_bytes?: int): PackedByteArray;
  /**
   * Asynchronous version of {@link buffer_get_data}. RenderingDevice will call `callback` in a certain amount of frames with the data the buffer had at the time of the request.
   * **Note:** At the moment, the delay corresponds to the amount of frames specified by {@link ProjectSettings.rendering/rendering_device/vsync/frame_queue_size}.
   * **Note:** Downloading large buffers can have a prohibitive cost for real-time even when using the asynchronous method due to hardware bandwidth limitations. When dealing with large resources, you can adjust settings such as {@link ProjectSettings.rendering/rendering_device/staging_buffer/block_size_kb} to improve the transfer speed at the cost of extra memory.
   */
  buffer_get_data_async(buffer: RID, callback: Callable, offset_bytes?: int, size_bytes?: int): Error;
  /**
   * Returns the address of the given `buffer` which can be passed to shaders in any way to access underlying data. Buffer must have been created with this feature enabled.
   * **Note:** You must check that the GPU supports this functionality by calling {@link has_feature} with {@link SUPPORTS_BUFFER_DEVICE_ADDRESS} as a parameter.
   */
  buffer_get_device_address(buffer: RID): int;
  /**
   * Updates a region of `size_bytes` bytes, starting at `offset`, in the buffer, with the specified `data`.
   * Prints an error if:
   * - the region specified by `offset` + `size_bytes` exceeds the buffer
   * - a draw list is currently active (created by {@link draw_list_begin})
   * - a compute list is currently active (created by {@link compute_list_begin})
   */
  buffer_update(buffer: RID, offset: int, size_bytes: int, data: PackedByteArray | Array<unknown>): Error;
  /**
   * Creates a timestamp marker with the specified `name`. This is used for performance reporting with the {@link get_captured_timestamp_cpu_time}, {@link get_captured_timestamp_gpu_time} and {@link get_captured_timestamp_name} methods.
   */
  capture_timestamp(name: string | NodePath): void;
  /** Raises a Vulkan compute barrier in the specified `compute_list`. */
  compute_list_add_barrier(compute_list: int): void;
  /**
   * Starts a list of compute commands created with the `compute_*` methods. The returned value should be passed to other `compute_list_*` functions.
   * Multiple compute lists cannot be created at the same time; you must finish the previous compute list first using {@link compute_list_end}.
   * A simple compute operation might look like this (code is not a complete example):
   */
  compute_list_begin(): int;
  /**
   * Tells the GPU what compute pipeline to use when processing the compute list. If the shader has changed since the last time this function was called, Godot will unbind all descriptor sets and will re-bind them inside {@link compute_list_dispatch}.
   */
  compute_list_bind_compute_pipeline(compute_list: int, compute_pipeline: RID): void;
  /**
   * Binds the `uniform_set` to this `compute_list`. Godot ensures that all textures in the uniform set have the correct Vulkan access masks. If Godot had to change access masks of textures, it will raise a Vulkan image memory barrier.
   */
  compute_list_bind_uniform_set(compute_list: int, uniform_set: RID, set_index: int): void;
  /**
   * Submits the compute list for processing on the GPU. This is the compute equivalent to {@link draw_list_draw}.
   */
  compute_list_dispatch(compute_list: int, x_groups: int, y_groups: int, z_groups: int): void;
  /**
   * Submits the compute list for processing on the GPU with the given group counts stored in the `buffer` at `offset`. Buffer must have been created with {@link STORAGE_BUFFER_USAGE_DISPATCH_INDIRECT} flag.
   */
  compute_list_dispatch_indirect(compute_list: int, buffer: RID, offset: int): void;
  /** Finishes a list of compute commands created with the `compute_*` methods. */
  compute_list_end(): void;
  /**
   * Sets the push constant data to `buffer` for the specified `compute_list`. The shader determines how this binary data is used. The buffer's size in bytes must also be specified in `size_bytes` (this can be obtained by calling the {@link PackedByteArray.size} method on the passed `buffer`).
   */
  compute_list_set_push_constant(compute_list: int, buffer: PackedByteArray | Array<unknown>, size_bytes: int): void;
  /**
   * Creates a new compute pipeline. It can be accessed with the RID that is returned.
   * Once finished with your RID, you will want to free the RID using the RenderingDevice's {@link free_rid} method.
   * This will be freed automatically when the `shader` is freed.
   */
  compute_pipeline_create(shader: RID, specialization_constants?: Array<RDPipelineSpecializationConstant>): RID;
  /**
   * Returns `true` if the compute pipeline specified by the `compute_pipeline` RID is valid, `false` otherwise.
   */
  compute_pipeline_is_valid(compute_pipeline: RID): boolean;
  /**
   * Create a new local {@link RenderingDevice}. This is most useful for performing compute operations on the GPU independently from the rest of the engine.
   */
  create_local_device(): RenderingDevice | null;
  /**
   * Create a command buffer debug label region that can be displayed in third-party tools such as RenderDoc (https://renderdoc.org/). All regions must be ended with a {@link draw_command_end_label} call. When viewed from the linear series of submissions to a single queue, calls to {@link draw_command_begin_label} and {@link draw_command_end_label} must be matched and balanced.
   * The `VK_EXT_DEBUG_UTILS_EXTENSION_NAME` Vulkan extension must be available and enabled for command buffer debug label region to work. See also {@link draw_command_end_label}.
   */
  draw_command_begin_label(name: string | NodePath, color: Color): void;
  /** Ends the command buffer debug label region started by a {@link draw_command_begin_label} call. */
  draw_command_end_label(): void;
  /** This method does nothing. */
  draw_command_insert_label(name: string | NodePath, color: Color): void;
  /**
   * Starts a list of raster drawing commands created with the `draw_*` methods. The returned value should be passed to other `draw_list_*` functions.
   * Multiple draw lists cannot be created at the same time; you must finish the previous draw list first using {@link draw_list_end}.
   * A simple drawing operation might look like this (code is not a complete example):
   * The `draw_flags` indicates if the texture attachments of the framebuffer should be cleared or ignored. Only one of the two flags can be used for each individual attachment. Ignoring an attachment means that any contents that existed before the draw list will be completely discarded, reducing the memory bandwidth used by the render pass but producing garbage results if the pixels aren't replaced. The default behavior allows the engine to figure out the right operation to use if the texture is discardable, which can result in increased performance. See {@link RDTextureFormat} or {@link texture_set_discardable}.
   * The `breadcrumb` parameter can be an arbitrary 32-bit integer that is useful to diagnose GPU crashes. If Godot is built in dev or debug mode; when the GPU crashes Godot will dump all shaders that were being executed at the time of the crash and the breadcrumb is useful to diagnose what passes did those shaders belong to.
   * It does not affect rendering behavior and can be set to 0. It is recommended to use {@link BreadcrumbMarker} enumerations for consistency but it's not required. It is also possible to use bitwise operations to add extra data. e.g.
   */
  draw_list_begin(framebuffer: RID, draw_flags?: int, clear_color_values?: PackedColorArray | Array<unknown>, clear_depth_value?: float, clear_stencil_value?: int, region?: Rect2 | Rect2i, breadcrumb?: int): int;
  /**
   * High-level variant of {@link draw_list_begin}, with the parameters automatically being adjusted for drawing onto the window specified by the `screen` ID.
   * **Note:** Cannot be used with local RenderingDevices, as these don't have a screen. If called on a local RenderingDevice, {@link draw_list_begin_for_screen} returns {@link INVALID_ID}.
   */
  draw_list_begin_for_screen(screen?: int, clear_color?: Color): int;
  /** This method does nothing and always returns an empty {@link PackedInt64Array}. */
  draw_list_begin_split(framebuffer: RID, splits: int, initial_color_action: _GDNativeEnums.RenderingDevice.InitialAction, final_color_action: _GDNativeEnums.RenderingDevice.FinalAction, initial_depth_action: _GDNativeEnums.RenderingDevice.InitialAction, final_depth_action: _GDNativeEnums.RenderingDevice.FinalAction, clear_color_values?: PackedColorArray | Array<unknown>, clear_depth?: float, clear_stencil?: int, region?: Rect2 | Rect2i, storage_textures?: Array<RID>): PackedInt64Array;
  /** Binds `index_array` to the specified `draw_list`. */
  draw_list_bind_index_array(draw_list: int, index_array: RID): void;
  /** Binds `render_pipeline` to the specified `draw_list`. */
  draw_list_bind_render_pipeline(draw_list: int, render_pipeline: RID): void;
  /**
   * Binds `uniform_set` to the specified `draw_list`. A `set_index` must also be specified, which is an identifier starting from `0` that must match the one expected by the draw list.
   */
  draw_list_bind_uniform_set(draw_list: int, uniform_set: RID, set_index: int): void;
  /** Binds `vertex_array` to the specified `draw_list`. */
  draw_list_bind_vertex_array(draw_list: int, vertex_array: RID): void;
  /**
   * Binds a set of `vertex_buffers` directly to the specified `draw_list` using `vertex_format` without creating a vertex array RID. Provide the number of vertices in `vertex_count`; optional per-buffer byte `offsets` may also be supplied.
   */
  draw_list_bind_vertex_buffers_format(draw_list: int, vertex_format: int, vertex_count: int, vertex_buffers: Array<RID>, offsets?: PackedInt64Array | Array<unknown>): void;
  /**
   * Removes and disables the scissor rectangle for the specified `draw_list`. See also {@link draw_list_enable_scissor}.
   */
  draw_list_disable_scissor(draw_list: int): void;
  /**
   * Submits `draw_list` for rendering on the GPU. This is the raster equivalent to {@link compute_list_dispatch}.
   */
  draw_list_draw(draw_list: int, use_indices: boolean, instances: int, procedural_vertex_count?: int): void;
  /**
   * Submits `draw_list` for rendering on the GPU with the given parameters stored in the `buffer` at `offset`. Parameters being integers: vertex count, instance count, first vertex, first instance. And when using indices: index count, instance count, first index, vertex offset, first instance. Buffer must have been created with {@link STORAGE_BUFFER_USAGE_DISPATCH_INDIRECT} flag.
   */
  draw_list_draw_indirect(draw_list: int, use_indices: boolean, buffer: RID, offset?: int, draw_count?: int, stride?: int): void;
  /**
   * Creates a scissor rectangle and enables it for the specified `draw_list`. Scissor rectangles are used for clipping by discarding fragments that fall outside a specified rectangular portion of the screen. See also {@link draw_list_disable_scissor}.
   * **Note:** The specified `rect` is automatically intersected with the screen's dimensions, which means it cannot exceed the screen's dimensions.
   */
  draw_list_enable_scissor(draw_list: int, rect?: Rect2 | Rect2i): void;
  /** Finishes a list of raster drawing commands created with the `draw_*` methods. */
  draw_list_end(): void;
  /**
   * Sets blend constants for the specified `draw_list` to `color`. Blend constants are used only if the graphics pipeline is created with {@link DYNAMIC_STATE_BLEND_CONSTANTS} flag set.
   */
  draw_list_set_blend_constants(draw_list: int, color: Color): void;
  /**
   * Sets the push constant data to `buffer` for the specified `draw_list`. The shader determines how this binary data is used. The buffer's size in bytes must also be specified in `size_bytes` (this can be obtained by calling the {@link PackedByteArray.size} method on the passed `buffer`).
   */
  draw_list_set_push_constant(draw_list: int, buffer: PackedByteArray | Array<unknown>, size_bytes: int): void;
  /** Switches to the next draw pass. */
  draw_list_switch_to_next_pass(): int;
  /** This method does nothing and always returns an empty {@link PackedInt64Array}. */
  draw_list_switch_to_next_pass_split(splits: int): PackedInt64Array;
  /**
   * Creates a new framebuffer. It can be accessed with the RID that is returned.
   * Once finished with your RID, you will want to free the RID using the RenderingDevice's {@link free_rid} method.
   * This will be freed automatically when any of the `textures` is freed.
   */
  framebuffer_create(textures: Array<RID>, validate_with_format?: int, view_count?: int): RID;
  /**
   * Creates a new empty framebuffer. It can be accessed with the RID that is returned.
   * Once finished with your RID, you will want to free the RID using the RenderingDevice's {@link free_rid} method.
   */
  framebuffer_create_empty(size: Vector2i | Vector2, samples?: _GDNativeEnums.RenderingDevice.TextureSamples, validate_with_format?: int): RID;
  /**
   * Creates a new multipass framebuffer. It can be accessed with the RID that is returned.
   * Once finished with your RID, you will want to free the RID using the RenderingDevice's {@link free_rid} method.
   * This will be freed automatically when any of the `textures` is freed.
   */
  framebuffer_create_multipass(textures: Array<RID>, passes: Array<RDFramebufferPass>, validate_with_format?: int, view_count?: int): RID;
  /**
   * Creates a new framebuffer format with the specified `attachments` and `view_count`. Returns the new framebuffer's unique framebuffer format ID.
   * If `view_count` is greater than or equal to `2`, enables multiview which is used for VR rendering. This requires support for the Vulkan multiview extension.
   */
  framebuffer_format_create(attachments: Array<RDAttachmentFormat>, view_count?: int): int;
  /** Creates a new empty framebuffer format with the specified number of `samples` and returns its ID. */
  framebuffer_format_create_empty(samples?: _GDNativeEnums.RenderingDevice.TextureSamples): int;
  /**
   * Creates a multipass framebuffer format with the specified `attachments`, `passes` and `view_count` and returns its ID. If `view_count` is greater than or equal to `2`, enables multiview which is used for VR rendering. This requires support for the Vulkan multiview extension.
   */
  framebuffer_format_create_multipass(attachments: Array<RDAttachmentFormat>, passes: Array<RDFramebufferPass>, view_count?: int): int;
  /**
   * Returns the number of texture samples used for the given framebuffer `format` ID (returned by {@link framebuffer_get_format}).
   */
  framebuffer_format_get_texture_samples(format: int, render_pass?: int): _GDNativeEnums.RenderingDevice.TextureSamples;
  /**
   * Returns the format ID of the framebuffer specified by the `framebuffer` RID. This ID is guaranteed to be unique for the same formats and does not need to be freed.
   */
  framebuffer_get_format(framebuffer: RID): int;
  /** Returns `true` if the framebuffer specified by the `framebuffer` RID is valid, `false` otherwise. */
  framebuffer_is_valid(framebuffer: RID): boolean;
  /**
   * Tries to free an object in the RenderingDevice. To avoid memory leaks, this should be called after using an object as memory management does not occur automatically when using RenderingDevice directly.
   */
  free_rid(rid: RID): void;
  /** This method does nothing. */
  full_barrier(): void;
  /**
   * Returns the timestamp in CPU time for the rendering step specified by `index` (in microseconds since the engine started). See also {@link get_captured_timestamp_gpu_time} and {@link capture_timestamp}.
   */
  get_captured_timestamp_cpu_time(index: int): int;
  /**
   * Returns the timestamp in GPU time for the rendering step specified by `index` (in nanoseconds since the engine started). See also {@link get_captured_timestamp_cpu_time} and {@link capture_timestamp}.
   */
  get_captured_timestamp_gpu_time(index: int): int;
  /**
   * Returns the timestamp's name for the rendering step specified by `index`. See also {@link capture_timestamp}.
   */
  get_captured_timestamp_name(index: int): string;
  /** Returns the total number of timestamps (rendering steps) available for profiling. */
  get_captured_timestamps_count(): int;
  /** Returns the index of the last frame rendered that has rendering timestamps available for querying. */
  get_captured_timestamps_frame(): int;
  /**
   * Returns how many allocations the GPU has performed for internal driver structures.
   * This is only used by Vulkan in debug builds and can return 0 when this information is not tracked or unknown.
   */
  get_device_allocation_count(): int;
  /**
   * Same as {@link get_device_allocation_count} but filtered for a given object type.
   * The type argument must be in range `[0; get_tracked_object_type_count - 1]`. If {@link get_tracked_object_type_count} is 0, then type argument is ignored and always returns 0.
   * This is only used by Vulkan in debug builds and can return 0 when this information is not tracked or unknown.
   */
  get_device_allocs_by_object_type(type_: int): int;
  /**
   * Same as {@link get_device_total_memory} but filtered for a given object type.
   * The type argument must be in range `[0; get_tracked_object_type_count - 1]`. If {@link get_tracked_object_type_count} is 0, then type argument is ignored and always returns 0.
   * This is only used by Vulkan in debug builds and can return 0 when this information is not tracked or unknown.
   */
  get_device_memory_by_object_type(type_: int): int;
  /**
   * Returns the name of the video adapter (e.g. "GeForce GTX 1080/PCIe/SSE2"). Equivalent to {@link RenderingServer.get_video_adapter_name}. See also {@link get_device_vendor_name}.
   */
  get_device_name(): string;
  /**
   * Returns the universally unique identifier for the pipeline cache. This is used to cache shader files on disk, which avoids shader recompilations on subsequent engine runs. This UUID varies depending on the graphics card model, but also the driver version. Therefore, updating graphics drivers will invalidate the shader cache.
   */
  get_device_pipeline_cache_uuid(): string;
  /**
   * Returns how much bytes the GPU is using.
   * This is only used by Vulkan in debug builds and can return 0 when this information is not tracked or unknown.
   */
  get_device_total_memory(): int;
  /**
   * Returns the vendor of the video adapter (e.g. "NVIDIA Corporation"). Equivalent to {@link RenderingServer.get_video_adapter_vendor}. See also {@link get_device_name}.
   */
  get_device_vendor_name(): string;
  /**
   * Returns how many allocations the GPU driver has performed for internal driver structures.
   * This is only used by Vulkan in debug builds and can return 0 when this information is not tracked or unknown.
   */
  get_driver_allocation_count(): int;
  /**
   * Same as {@link get_driver_allocation_count} but filtered for a given object type.
   * The type argument must be in range `[0; get_tracked_object_type_count - 1]`. If {@link get_tracked_object_type_count} is 0, then type argument is ignored and always returns 0.
   * This is only used by Vulkan in debug builds and can return 0 when this information is not tracked or unknown.
   */
  get_driver_allocs_by_object_type(type_: int): int;
  /**
   * Returns string report in CSV format using the following methods:
   * - {@link get_tracked_object_name}
   * - {@link get_tracked_object_type_count}
   * - {@link get_driver_total_memory}
   * - {@link get_driver_allocation_count}
   * - {@link get_driver_memory_by_object_type}
   * - {@link get_driver_allocs_by_object_type}
   * - {@link get_device_total_memory}
   * - {@link get_device_allocation_count}
   * - {@link get_device_memory_by_object_type}
   * - {@link get_device_allocs_by_object_type}
   * This is only used by Vulkan in debug builds. Godot must also be started with the `--extra-gpu-memory-tracking` command line argument ($DOCS_URL/tutorials/editor/command_line_tutorial.html).
   */
  get_driver_and_device_memory_report(): string;
  /**
   * Same as {@link get_driver_total_memory} but filtered for a given object type.
   * The type argument must be in range `[0; get_tracked_object_type_count - 1]`. If {@link get_tracked_object_type_count} is 0, then type argument is ignored and always returns 0.
   * This is only used by Vulkan in debug builds and can return 0 when this information is not tracked or unknown.
   */
  get_driver_memory_by_object_type(type_: int): int;
  /**
   * Returns the unique identifier of the driver `resource` for the specified `rid`. Some driver resource types ignore the specified `rid`. `index` is always ignored but must be specified anyway.
   */
  get_driver_resource(resource: _GDNativeEnums.RenderingDevice.DriverResource, rid: RID, index: int): int;
  /**
   * Returns how much bytes the GPU driver is using for internal driver structures.
   * This is only used by Vulkan in debug builds and can return 0 when this information is not tracked or unknown.
   */
  get_driver_total_memory(): int;
  /**
   * Returns the frame count kept by the graphics API. Higher values result in higher input lag, but with more consistent throughput. For the main {@link RenderingDevice}, frames are cycled (usually 3 with triple-buffered V-Sync enabled). However, local {@link RenderingDevice}s only have 1 frame.
   */
  get_frame_delay(): int;
  /**
   * Returns the memory usage in bytes corresponding to the given `type`. When using Vulkan, these statistics are calculated by Vulkan Memory Allocator (https://github.com/GPUOpen-LibrariesAndSDKs/VulkanMemoryAllocator).
   */
  get_memory_usage(type_: _GDNativeEnums.RenderingDevice.MemoryType): int;
  /** Returns a string with a performance report from the past frame. Updates every frame. */
  get_perf_report(): string;
  /**
   * Returns the name of the type of object for the given `type_index`. This value must be in range `[0; get_tracked_object_type_count - 1]`. If {@link get_tracked_object_type_count} is 0, then type argument is ignored and always returns the same string.
   * The return value is important because it gives meaning to the types passed to {@link get_driver_memory_by_object_type}, {@link get_driver_allocs_by_object_type}, {@link get_device_memory_by_object_type}, and {@link get_device_allocs_by_object_type}. Examples of strings it can return (not exhaustive):
   * - DEVICE_MEMORY
   * - PIPELINE_CACHE
   * - SWAPCHAIN_KHR
   * - COMMAND_POOL
   * Thus if e.g. `get_tracked_object_name(5)` returns "COMMAND_POOL", then `get_device_memory_by_object_type(5)` returns the bytes used by the GPU for command pools.
   * This is only used by Vulkan in debug builds. Godot must also be started with the `--extra-gpu-memory-tracking` command line argument ($DOCS_URL/tutorials/editor/command_line_tutorial.html).
   */
  get_tracked_object_name(type_index: int): string;
  /**
   * Returns how many types of trackable objects there are.
   * This is only used by Vulkan in debug builds. Godot must also be started with the `--extra-gpu-memory-tracking` command line argument ($DOCS_URL/tutorials/editor/command_line_tutorial.html).
   */
  get_tracked_object_type_count(): int;
  /** Returns `true` if the `feature` is supported by the GPU. */
  has_feature(feature: _GDNativeEnums.RenderingDevice.Features): boolean;
  /**
   * Creates a new hit shader binding table (SBT). It can be accessed with the RID that is returned.
   * Once finished with your RID, you will want to free the RID using the RenderingDevice's {@link free_rid} method.
   * This will be freed automatically when the `raytracing_pipeline` is freed.
   * The hit SBT resizes itself as needed. `initial_hit_group_capacity` is used to allocate the initial backing memory.
   */
  hit_sbt_create(raytracing_pipeline: RID, initial_hit_group_capacity: int): RID;
  /**
   * Allocates a contiguous range of SBT entries from `hit_sbt`.
   * The returned value should be assigned to {@link RDAccelerationStructureInstance.hit_sbt_range}.
   * During ray traversal, hit group index is computed as:
   * (geometry index in {@link RDAccelerationStructureInstance.blas})
   * × (SBT stride used in `traceRayEXT`)
   * + (SBT offset used in `traceRayEXT`)
   * + (range offset)
   * `hit_group_count` must be large enough to cover all SBT entries that may be indexed by this equation. This typically corresponds to:
   * (geometry count in {@link RDAccelerationStructureInstance.blas})
   * × (SBT stride used in `traceRayEXT`)
   * The allocated range is uninitialized and must be filled using {@link hit_sbt_range_update}.
   */
  hit_sbt_range_alloc(hit_sbt: RID, hit_group_count: int): int;
  /**
   * Frees a hit SBT range previously allocated with {@link hit_sbt_range_alloc}.
   * The range must not be in use by any acceleration structure after being freed.
   */
  hit_sbt_range_free(hit_sbt: RID, range: int): Error;
  /**
   * Updates the contents of a hit SBT range.
   * `hit_group_indices` specifies indices into the hit group array provided in {@link raytracing_pipeline_create}.
   * The `offset` parameter specifies where within the allocated range the writing begins. This allows partial updates of a range. However, the complete range must be fully initialized before it is used in a raytracing dispatch.
   */
  hit_sbt_range_update(hit_sbt: RID, range: int, offset: int, hit_group_indices: PackedInt32Array | Array<unknown>): Error;
  /**
   * Sets a new `raytracing_pipeline` for `hit_sbt`.
   * The new pipeline must be a superset of the previous one. Existing hit groups must keep the same order and new hit groups should be appended to the end. This preserves existing SBT entries.
   * The previous pipeline must remain valid during the call.
   */
  hit_sbt_set_pipeline(hit_sbt: RID, raytracing_pipeline: RID): Error;
  /**
   * Creates a new index array. It can be accessed with the RID that is returned.
   * Once finished with your RID, you will want to free the RID using the RenderingDevice's {@link free_rid} method.
   * This will be freed automatically when the `index_buffer` is freed.
   */
  index_array_create(index_buffer: RID, index_offset: int, index_count: int): RID;
  /**
   * Creates a new index buffer. It can be accessed with the RID that is returned.
   * Once finished with your RID, you will want to free the RID using the RenderingDevice's {@link free_rid} method.
   */
  index_buffer_create(size_indices: int, format: _GDNativeEnums.RenderingDevice.IndexBufferFormat, data?: PackedByteArray | Array<unknown>, use_restart_indices?: boolean, creation_bits?: int): RID;
  /**
   * Returns the value of the specified `limit`. This limit varies depending on the current graphics hardware (and sometimes the driver version). If the given limit is exceeded, rendering errors will occur.
   * Limits for various graphics hardware can be found in the Vulkan Hardware Database (https://vulkan.gpuinfo.org/).
   */
  limit_get(limit: _GDNativeEnums.RenderingDevice.Limit): int;
  /**
   * Starts a list of raytracing commands. The returned value should be passed to other `raytracing_list_*` functions.
   * Multiple raytracing lists cannot be created at the same time; you must finish the previous raytracing list first using {@link raytracing_list_end}.
   * A simple raytracing operation might look like this (code is not a complete example):
   */
  raytracing_list_begin(): int;
  /** Binds `raytracing_pipeline` to the specified `raytracing_list`. */
  raytracing_list_bind_raytracing_pipeline(raytracing_list: int, raytracing_pipeline: RID): void;
  /** Binds the `uniform_set` to this `raytracing_list`. */
  raytracing_list_bind_uniform_set(raytracing_list: int, uniform_set: RID, set_index: int): void;
  /** Finishes a list of raytracing commands created with the `raytracing_*` methods. */
  raytracing_list_end(): void;
  /**
   * Sets the push constant data to `buffer` for the specified `raytracing_list`. The shader determines how this binary data is used. The buffer's size in bytes must also be specified in `size_bytes` (this can be obtained by calling the {@link PackedByteArray.size} method on the passed `buffer`).
   */
  raytracing_list_set_push_constant(raytracing_list: int, buffer: PackedByteArray | Array<unknown>, size_bytes: int): void;
  /**
   * Initializes a raytracing dispatch for `raytracing_list`, launching `width` × `height` × `depth` rays.
   * `raygen_shader_index` selects the ray generation shader from the pipeline bound with {@link raytracing_list_bind_raytracing_pipeline}.
   * `hit_sbt` must use the same pipeline bound to `raytracing_list`.
   */
  raytracing_list_trace_rays(raytracing_list: int, raygen_shader_index: int, hit_sbt: RID, width: int, height: int, depth: int): void;
  /**
   * Creates a new raytracing pipeline. It can be accessed with the RID that is returned.
   * Once finished with your RID, you will want to free the RID using the RenderingDevice's {@link free_rid} method.
   * Each shader must provide the required stage. All stages must use compatible pipeline layouts. The pipeline selects the required stage from each shader.
   * Input order defines stable indices used by the API:
   * - `raygen_shaders` is indexed in {@link raytracing_list_trace_rays}.
   * - `miss_shaders` is indexed in `traceRayEXT`.
   * - `hit_groups` is indexed in {@link hit_sbt_range_update}.
   */
  raytracing_pipeline_create(raygen_shaders: Array<RDPipelineShader>, miss_shaders: Array<RDPipelineShader>, hit_groups: Array<RDHitGroup>, max_trace_recursion_depth: int): RID;
  /**
   * Returns `true` if the raytracing pipeline specified by the `raytracing_pipeline` RID is valid, `false` otherwise.
   */
  raytracing_pipeline_is_valid(raytracing_pipeline: RID): boolean;
  /**
   * Creates a new render pipeline. It can be accessed with the RID that is returned.
   * Once finished with your RID, you will want to free the RID using the RenderingDevice's {@link free_rid} method.
   * This will be freed automatically when the `shader` is freed.
   */
  render_pipeline_create(shader: RID, framebuffer_format: int, vertex_format: int, primitive: _GDNativeEnums.RenderingDevice.RenderPrimitive, rasterization_state: RDPipelineRasterizationState, multisample_state: RDPipelineMultisampleState, stencil_state: RDPipelineDepthStencilState, color_blend_state: RDPipelineColorBlendState, dynamic_state_flags?: int, for_render_pass?: int, specialization_constants?: Array<RDPipelineSpecializationConstant>): RID;
  /**
   * Returns `true` if the render pipeline specified by the `render_pipeline` RID is valid, `false` otherwise.
   */
  render_pipeline_is_valid(render_pipeline: RID): boolean;
  /**
   * Creates a new sampler. It can be accessed with the RID that is returned.
   * Once finished with your RID, you will want to free the RID using the RenderingDevice's {@link free_rid} method.
   */
  sampler_create(state: RDSamplerState): RID;
  /**
   * Returns `true` if implementation supports using a texture of `format` with the given `sampler_filter`.
   */
  sampler_is_format_supported_for_filter(format: _GDNativeEnums.RenderingDevice.DataFormat, sampler_filter: _GDNativeEnums.RenderingDevice.SamplerFilter): boolean;
  /**
   * Returns the framebuffer format of the given screen.
   * **Note:** Only the main {@link RenderingDevice} returned by {@link RenderingServer.get_rendering_device} has a format. If called on a local {@link RenderingDevice}, this method prints an error and returns {@link INVALID_ID}.
   */
  screen_get_framebuffer_format(screen?: int): int;
  /**
   * Returns the window height matching the graphics API context for the given window ID (in pixels). Despite the parameter being named `screen`, this returns the *window* size. See also {@link screen_get_width}.
   * **Note:** Only the main {@link RenderingDevice} returned by {@link RenderingServer.get_rendering_device} has a height. If called on a local {@link RenderingDevice}, this method prints an error and returns {@link INVALID_ID}.
   */
  screen_get_height(screen?: int): int;
  /**
   * Returns the window width matching the graphics API context for the given window ID (in pixels). Despite the parameter being named `screen`, this returns the *window* size. See also {@link screen_get_height}.
   * **Note:** Only the main {@link RenderingDevice} returned by {@link RenderingServer.get_rendering_device} has a width. If called on a local {@link RenderingDevice}, this method prints an error and returns {@link INVALID_ID}.
   */
  screen_get_width(screen?: int): int;
  /**
   * Sets the resource name for `id` to `name`. This is used for debugging with third-party tools such as RenderDoc (https://renderdoc.org/).
   * The following types of resources can be named: texture, sampler, vertex buffer, index buffer, uniform buffer, texture buffer, storage buffer, uniform set buffer, shader, render pipeline and compute pipeline. Framebuffers cannot be named. Attempting to name an incompatible resource type will print an error.
   * **Note:** Resource names are only set when the engine runs in verbose mode ({@link OS.is_stdout_verbose} = `true`), or when using an engine build compiled with the `dev_mode=yes` SCons option. The graphics driver must also support the `VK_EXT_DEBUG_UTILS_EXTENSION_NAME` Vulkan extension for named resources to work.
   */
  set_resource_name(id: RID, name: string | NodePath): void;
  /**
   * Compiles a binary shader from `spirv_data` and returns the compiled binary data as a {@link PackedByteArray}. This compiled shader is specific to the GPU model and driver version used; it will not work on different GPU models or even different driver versions. See also {@link shader_compile_spirv_from_source}.
   * `name` is an optional human-readable name that can be given to the compiled shader for organizational purposes.
   */
  shader_compile_binary_from_spirv(spirv_data: RDShaderSPIRV, name?: string | NodePath): PackedByteArray;
  /**
   * Compiles a SPIR-V from the shader source code in `shader_source` and returns the SPIR-V as an {@link RDShaderSPIRV}. This intermediate language shader is portable across different GPU models and driver versions, but cannot be run directly by GPUs until compiled into a binary shader using {@link shader_compile_binary_from_spirv}.
   * If `allow_cache` is `true`, make use of the shader cache generated by Godot. This avoids a potentially lengthy shader compilation step if the shader is already in cache. If `allow_cache` is `false`, Godot's shader cache is ignored and the shader will always be recompiled.
   */
  shader_compile_spirv_from_source(shader_source: RDShaderSource, allow_cache?: boolean): RDShaderSPIRV | null;
  /**
   * Creates a new shader instance from a binary compiled shader. It can be accessed with the RID that is returned.
   * Once finished with your RID, you will want to free the RID using the RenderingDevice's {@link free_rid} method. See also {@link shader_compile_binary_from_spirv} and {@link shader_create_from_spirv}.
   */
  shader_create_from_bytecode(binary_data: PackedByteArray | Array<unknown>, placeholder_rid?: RID): RID;
  /**
   * Creates a new shader instance from SPIR-V intermediate code. It can be accessed with the RID that is returned.
   * Once finished with your RID, you will want to free the RID using the RenderingDevice's {@link free_rid} method. See also {@link shader_compile_spirv_from_source} and {@link shader_create_from_bytecode}.
   */
  shader_create_from_spirv(spirv_data: RDShaderSPIRV, name?: string | NodePath): RID;
  /**
   * Create a placeholder RID by allocating an RID without initializing it for use in {@link shader_create_from_bytecode}. This allows you to create an RID for a shader and pass it around, but defer compiling the shader to a later time.
   */
  shader_create_placeholder(): RID;
  /**
   * Returns the internal vertex input mask. Internally, the vertex input mask is an unsigned integer consisting of the locations (specified in GLSL via. `layout(location = ...)`) of the input variables (specified in GLSL by the `in` keyword).
   */
  shader_get_vertex_input_attribute_mask(shader: RID): int;
  /**
   * Creates a storage buffer (https://vkguide.dev/docs/chapter-4/storage_buffers/) with the specified `data` and `usage`. It can be accessed with the RID that is returned.
   * Once finished with your RID, you will want to free the RID using the RenderingDevice's {@link free_rid} method.
   */
  storage_buffer_create(size_bytes: int, data?: PackedByteArray | Array<unknown>, usage?: int, creation_bits?: int): RID;
  /**
   * Pushes the frame setup and draw command buffers then marks the local device as currently processing (which allows calling {@link sync}).
   * **Note:** Only available in local RenderingDevices.
   */
  submit(): void;
  /**
   * Forces a synchronization between the CPU and GPU, which may be required in certain cases. Only call this when needed, as CPU-GPU synchronization has a performance cost.
   * **Note:** Only available in local RenderingDevices.
   * **Note:** {@link sync} can only be called after a {@link submit}.
   */
  sync(): void;
  /**
   * Creates a new texture buffer. It can be accessed with the RID that is returned.
   * Once finished with your RID, you will want to free the RID using the RenderingDevice's {@link free_rid} method.
   */
  texture_buffer_create(size_bytes: int, format: _GDNativeEnums.RenderingDevice.DataFormat, data?: PackedByteArray | Array<unknown>): RID;
  /**
   * Clears the specified `texture` by replacing all of its pixels with the specified `color`. `base_mipmap` and `mipmap_count` determine which mipmaps of the texture are affected by this clear operation, while `base_layer` and `layer_count` determine which layers of a 3D texture (or texture array) are affected by this clear operation. For 2D textures (which only have one layer by design), `base_layer` must be `0` and `layer_count` must be `1`.
   * **Note:** `texture` can't be cleared while a draw list that uses it as part of a framebuffer is being created. Ensure the draw list is finalized (and that the color/depth texture using it is not set to {@link FINAL_ACTION_CONTINUE}) to clear this texture.
   */
  texture_clear(texture: RID, color: Color, base_mipmap: int, mipmap_count: int, base_layer: int, layer_count: int): Error;
  /**
   * Copies the `from_texture` to `to_texture` with the specified `from_pos`, `to_pos` and `size` coordinates. For 2-dimensional textures, `from_pos` and `to_pos` must have a Z axis of `0`, and `size` must have a Z axis of `1`. Source and destination mipmaps/layers must also be specified, with these parameters being `0` for textures without mipmaps or single-layer textures. Returns {@link @GlobalScope.OK} if the texture copy was successful or {@link @GlobalScope.ERR_INVALID_PARAMETER} otherwise.
   * **Note:** `from_texture` texture can't be copied while a draw list that uses it as part of a framebuffer is being created. Ensure the draw list is finalized (and that the color/depth texture using it is not set to {@link FINAL_ACTION_CONTINUE}) to copy this texture.
   * **Note:** `from_texture` texture requires the {@link TEXTURE_USAGE_CAN_COPY_FROM_BIT} to be retrieved.
   * **Note:** `to_texture` can't be copied while a draw list that uses it as part of a framebuffer is being created. Ensure the draw list is finalized (and that the color/depth texture using it is not set to {@link FINAL_ACTION_CONTINUE}) to copy this texture.
   * **Note:** `to_texture` requires the {@link TEXTURE_USAGE_CAN_COPY_TO_BIT} to be retrieved.
   * **Note:** `from_texture` and `to_texture` must be of the same type (color or depth).
   */
  texture_copy(from_texture: RID, to_texture: RID, from_pos: Vector3 | Vector3i, to_pos: Vector3 | Vector3i, size: Vector3 | Vector3i, src_mipmap: int, dst_mipmap: int, src_layer: int, dst_layer: int): Error;
  /**
   * Creates a new texture. It can be accessed with the RID that is returned.
   * Once finished with your RID, you will want to free the RID using the RenderingDevice's {@link free_rid} method.
   * **Note:** `data` takes an {@link Array} of {@link PackedByteArray}s. For {@link TEXTURE_TYPE_1D}, {@link TEXTURE_TYPE_2D}, and {@link TEXTURE_TYPE_3D} types, this array should only have one element, a {@link PackedByteArray} containing all the data for the texture. For `_ARRAY` and `_CUBE` types, the length should be the same as the number of {@link RDTextureFormat.array_layers} in `format`.
   * **Note:** Not to be confused with {@link RenderingServer.texture_2d_create}, which creates the Godot-specific {@link Texture2D} resource as opposed to the graphics API's own texture type.
   */
  texture_create(format: RDTextureFormat, view: RDTextureView, data?: Array<PackedByteArray>): RID;
  /**
   * Returns an RID for an existing `image` (`VkImage`) with the given `type`, `format`, `samples`, `usage_flags`, `width`, `height`, `depth`, `layers`, and `mipmaps`. This can be used to allow Godot to render onto foreign images.
   */
  texture_create_from_extension(type_: _GDNativeEnums.RenderingDevice.TextureType, format: _GDNativeEnums.RenderingDevice.DataFormat, samples: _GDNativeEnums.RenderingDevice.TextureSamples, usage_flags: int, image: int, width: int, height: int, depth: int, layers: int, mipmaps?: int): RID;
  /**
   * Creates a shared texture using the specified `view` and the texture information from `with_texture`.
   * This will be freed automatically when the `with_texture` is freed.
   */
  texture_create_shared(view: RDTextureView, with_texture: RID): RID;
  /**
   * Creates a shared texture using the specified `view` and the texture information from `with_texture`'s `layer` and `mipmap`. The number of included mipmaps from the original texture can be controlled using the `mipmaps` parameter. The `layers` parameter controls the number of included layers from the original texture for 2D texture arrays, and must be `0` for all other texture types. If `layers` is `0` for a 2D texture array, `layer` must also be `0`, and all available layers will be included. Only relevant for textures with multiple layers, such as 3D textures, texture arrays and cubemaps. For single-layer textures, use {@link texture_create_shared}.
   * For 2D textures (which only have one layer), `layer` must be `0`.
   * This will be freed automatically when the `with_texture` is freed.
   */
  texture_create_shared_from_slice(view: RDTextureView, with_texture: RID, layer: int, mipmap: int, mipmaps?: int, slice_type?: _GDNativeEnums.RenderingDevice.TextureSliceType, layers?: int): RID;
  /**
   * Returns the `texture` data for the specified `layer` as raw binary data. For 2D textures (which only have one layer), `layer` must be `0`.
   * **Note:** `texture` can't be retrieved while a draw list that uses it as part of a framebuffer is being created. Ensure the draw list is finalized (and that the color/depth texture using it is not set to {@link FINAL_ACTION_CONTINUE}) to retrieve this texture. Otherwise, an error is printed and an empty {@link PackedByteArray} is returned.
   * **Note:** `texture` requires the {@link TEXTURE_USAGE_CAN_COPY_FROM_BIT} to be retrieved. Otherwise, an error is printed and an empty {@link PackedByteArray} is returned.
   * **Note:** This method will block the GPU from working until the data is retrieved. Refer to {@link texture_get_data_async} for an alternative that returns the data in more performant way.
   */
  texture_get_data(texture: RID, layer: int): PackedByteArray;
  /**
   * Asynchronous version of {@link texture_get_data}. RenderingDevice will call `callback` in a certain amount of frames with the data the texture had at the time of the request.
   * **Note:** At the moment, the delay corresponds to the amount of frames specified by {@link ProjectSettings.rendering/rendering_device/vsync/frame_queue_size}.
   * **Note:** Downloading large textures can have a prohibitive cost for real-time even when using the asynchronous method due to hardware bandwidth limitations. When dealing with large resources, you can adjust settings such as {@link ProjectSettings.rendering/rendering_device/staging_buffer/texture_download_region_size_px} and {@link ProjectSettings.rendering/rendering_device/staging_buffer/block_size_kb} to improve the transfer speed at the cost of extra memory.
   */
  texture_get_data_async(texture: RID, layer: int, callback: Callable): Error;
  /** Returns the data format used to create this texture. */
  texture_get_format(texture: RID): RDTextureFormat | null;
  /**
   * Returns the internal graphics handle for this texture object. For use when communicating with third-party APIs mostly with GDExtension.
   * **Note:** This function returns a `uint64_t` which internally maps to a `GLuint` (OpenGL) or `VkImage` (Vulkan).
   */
  texture_get_native_handle(texture: RID): int;
  /**
   * Returns the sample count that {@link texture_create} will use for `format`. This is {@link RDTextureFormat.samples} if the driver supports that sample count for the format and usage, otherwise the nearest lower supported sample count. Use this to know the actual sample count in advance, for example when choosing a matching sample count for shaders or pipelines.
   */
  texture_get_nearest_supported_samples(format: RDTextureFormat): _GDNativeEnums.RenderingDevice.TextureSamples;
  /**
   * Returns `true` if the `texture` is discardable, `false` otherwise. See {@link RDTextureFormat} or {@link texture_set_discardable}.
   */
  texture_is_discardable(texture: RID): boolean;
  /**
   * Returns `true` if the specified `format` is supported for the given `usage_flags`, `false` otherwise.
   */
  texture_is_format_supported_for_usage(format: _GDNativeEnums.RenderingDevice.DataFormat, usage_flags: int): boolean;
  /** Returns `true` if the `texture` is shared, `false` otherwise. See {@link RDTextureView}. */
  texture_is_shared(texture: RID): boolean;
  /** Returns `true` if the `texture` is valid, `false` otherwise. */
  texture_is_valid(texture: RID): boolean;
  /**
   * Resolves the `from_texture` texture onto `to_texture` with multisample antialiasing enabled. This must be used when rendering a framebuffer for MSAA to work. Returns {@link @GlobalScope.OK} if successful, {@link @GlobalScope.ERR_INVALID_PARAMETER} otherwise.
   * **Note:** `from_texture` and `to_texture` textures must have the same dimension, format and type (color or depth).
   * **Note:** `from_texture` can't be copied while a draw list that uses it as part of a framebuffer is being created. Ensure the draw list is finalized (and that the color/depth texture using it is not set to {@link FINAL_ACTION_CONTINUE}) to resolve this texture.
   * **Note:** `from_texture` requires the {@link TEXTURE_USAGE_CAN_COPY_FROM_BIT} to be retrieved.
   * **Note:** `from_texture` must be multisampled and must also be 2D (or a slice of a 3D/cubemap texture).
   * **Note:** `to_texture` can't be copied while a draw list that uses it as part of a framebuffer is being created. Ensure the draw list is finalized (and that the color/depth texture using it is not set to {@link FINAL_ACTION_CONTINUE}) to resolve this texture.
   * **Note:** `to_texture` texture requires the {@link TEXTURE_USAGE_CAN_COPY_TO_BIT} to be retrieved.
   * **Note:** `to_texture` texture must **not** be multisampled and must also be 2D (or a slice of a 3D/cubemap texture).
   */
  texture_resolve_multisample(from_texture: RID, to_texture: RID): Error;
  /**
   * Updates the discardable property of `texture`.
   * If a texture is discardable, its contents do not need to be preserved between frames. This flag is only relevant when the texture is used as target in a draw list.
   * This information is used by {@link RenderingDevice} to figure out if a texture's contents can be discarded, eliminating unnecessary writes to memory and boosting performance.
   */
  texture_set_discardable(texture: RID, discardable: boolean): void;
  /**
   * Updates texture data with new data, replacing the previous data in place. The updated texture data must have the same dimensions and format. For 2D textures (which only have one layer), `layer` must be `0`. Returns {@link @GlobalScope.OK} if the update was successful, {@link @GlobalScope.ERR_INVALID_PARAMETER} otherwise.
   * **Note:** Updating textures is forbidden during creation of a draw or compute list.
   * **Note:** The existing `texture` can't be updated while a draw list that uses it as part of a framebuffer is being created. Ensure the draw list is finalized (and that the color/depth texture using it is not set to {@link FINAL_ACTION_CONTINUE}) to update this texture.
   * **Note:** The existing `texture` requires the {@link TEXTURE_USAGE_CAN_UPDATE_BIT} to be updatable.
   */
  texture_update(texture: RID, layer: int, data: PackedByteArray | Array<unknown>): Error;
  /**
   * Builds the `tlas`. The contents of previous builds are discarded.
   * Any BLAS provided through the {@link RDAccelerationStructureInstance.blas} member must already have been built using the {@link blas_build} method.
   * The number of instances can be equal to or smaller than the maximum instance count provided in the {@link tlas_create} method.
   * **Note:** Freeing or rebuilding any of the provided BLASes after this method invalidates the TLAS and requires it to be rebuilt.
   */
  tlas_build(tlas: RID, instances: Array<RDAccelerationStructureInstance>): Error;
  /**
   * Creates a new Top-Level Acceleration Structure (TLAS). It can be accessed with the RID that is returned.
   * Once finished with your RID, you will want to free the RID using the RenderingDevice's {@link free_rid} method.
   */
  tlas_create(max_instance_count: int, flags: int): RID;
  /**
   * Creates a new uniform buffer. It can be accessed with the RID that is returned.
   * Once finished with your RID, you will want to free the RID using the RenderingDevice's {@link free_rid} method.
   */
  uniform_buffer_create(size_bytes: int, data?: PackedByteArray | Array<unknown>, creation_bits?: int): RID;
  /**
   * Creates a new uniform set. It can be accessed with the RID that is returned.
   * Once finished with your RID, you will want to free the RID using the RenderingDevice's {@link free_rid} method.
   * This will be freed automatically when the `shader` or any of the RIDs in the `uniforms` is freed.
   */
  uniform_set_create(uniforms: Array<RDUniform>, shader: RID, shader_set: int): RID;
  /** Checks if the `uniform_set` is valid, i.e. is owned. */
  uniform_set_is_valid(uniform_set: RID): boolean;
  /**
   * Creates a vertex array based on the specified buffers. Optionally, `offsets` (in bytes) may be defined for each buffer.
   * Once finished with your RID, you will want to free the RID using the RenderingDevice's {@link free_rid} method.
   * This will be freed automatically when any of the `src_buffers` is freed.
   */
  vertex_array_create(vertex_count: int, vertex_format: int, src_buffers: Array<RID>, offsets?: PackedInt64Array | Array<unknown>): RID;
  /**
   * Creates a new vertex buffer. It can be accessed with the RID that is returned.
   * Once finished with your RID, you will want to free the RID using the RenderingDevice's {@link free_rid} method.
   */
  vertex_buffer_create(size_bytes: int, data?: PackedByteArray | Array<unknown>, creation_bits?: int): RID;
  /**
   * Creates a new vertex format with the specified `vertex_descriptions`. Returns a unique vertex format ID corresponding to the newly created vertex format.
   */
  vertex_format_create(vertex_descriptions: Array<RDVertexAttribute>): int;

  // enum DeviceType
  /** Rendering device type does not match any of the other enum values or is unknown. */
  static readonly DEVICE_TYPE_OTHER: _GDNativeEnums.RenderingDevice.DeviceType;
  /**
   * Rendering device is an integrated GPU, which is typically *(but not always)* slower than dedicated GPUs ({@link DEVICE_TYPE_DISCRETE_GPU}). On Android and iOS, the rendering device type is always considered to be {@link DEVICE_TYPE_INTEGRATED_GPU}.
   */
  static readonly DEVICE_TYPE_INTEGRATED_GPU: _GDNativeEnums.RenderingDevice.DeviceType;
  /**
   * Rendering device is a dedicated GPU, which is typically *(but not always)* faster than integrated GPUs ({@link DEVICE_TYPE_INTEGRATED_GPU}).
   */
  static readonly DEVICE_TYPE_DISCRETE_GPU: _GDNativeEnums.RenderingDevice.DeviceType;
  /**
   * Rendering device is an emulated GPU in a virtual environment. This is typically much slower than the host GPU, which means the expected performance level on a dedicated GPU will be roughly equivalent to {@link DEVICE_TYPE_INTEGRATED_GPU}. Virtual machine GPU passthrough (such as VFIO) will not report the device type as {@link DEVICE_TYPE_VIRTUAL_GPU}. Instead, the host GPU's device type will be reported as if the GPU was not emulated.
   */
  static readonly DEVICE_TYPE_VIRTUAL_GPU: _GDNativeEnums.RenderingDevice.DeviceType;
  /**
   * Rendering device is provided by software emulation (such as Lavapipe or SwiftShader (https://github.com/google/swiftshader)). This is the slowest kind of rendering device available; it's typically much slower than {@link DEVICE_TYPE_INTEGRATED_GPU}.
   */
  static readonly DEVICE_TYPE_CPU: _GDNativeEnums.RenderingDevice.DeviceType;
  /** Represents the size of the {@link DeviceType} enum. */
  static readonly DEVICE_TYPE_MAX: _GDNativeEnums.RenderingDevice.DeviceType;
  // enum DriverResource
  /**
   * Specific device object based on a physical device (`rid` parameter is ignored).
   * - Vulkan: Vulkan device driver resource (`VkDevice`).
   * - D3D12: D3D12 device driver resource (`ID3D12Device`).
   * - Metal: Metal device driver resource (`MTLDevice`).
   */
  static readonly DRIVER_RESOURCE_LOGICAL_DEVICE: _GDNativeEnums.RenderingDevice.DriverResource;
  /**
   * Physical device the specific logical device is based on (`rid` parameter is ignored).
   * - Vulkan: `VkPhysicalDevice`.
   * - D3D12: `IDXGIAdapter`.
   */
  static readonly DRIVER_RESOURCE_PHYSICAL_DEVICE: _GDNativeEnums.RenderingDevice.DriverResource;
  /**
   * Top-most graphics API entry object (`rid` parameter is ignored).
   * - Vulkan: `VkInstance`.
   */
  static readonly DRIVER_RESOURCE_TOPMOST_OBJECT: _GDNativeEnums.RenderingDevice.DriverResource;
  /**
   * The main graphics-compute command queue (`rid` parameter is ignored).
   * - Vulkan: `VkQueue`.
   * - D3D12: `ID3D12CommandQueue`.
   * - Metal: `MTLCommandQueue`.
   */
  static readonly DRIVER_RESOURCE_COMMAND_QUEUE: _GDNativeEnums.RenderingDevice.DriverResource;
  /**
   * The specific family the main queue belongs to (`rid` parameter is ignored).
   * - Vulkan: The queue family index, a `uint32_t`.
   */
  static readonly DRIVER_RESOURCE_QUEUE_FAMILY: _GDNativeEnums.RenderingDevice.DriverResource;
  /**
   * - Vulkan: `VkImage`.
   * - D3D12: `ID3D12Resource`.
   */
  static readonly DRIVER_RESOURCE_TEXTURE: _GDNativeEnums.RenderingDevice.DriverResource;
  /**
   * The view of an owned or shared texture.
   * - Vulkan: `VkImageView`.
   * - D3D12: `ID3D12Resource`.
   */
  static readonly DRIVER_RESOURCE_TEXTURE_VIEW: _GDNativeEnums.RenderingDevice.DriverResource;
  /**
   * The native id of the data format of the texture.
   * - Vulkan: `VkFormat`.
   * - D3D12: `DXGI_FORMAT`.
   */
  static readonly DRIVER_RESOURCE_TEXTURE_DATA_FORMAT: _GDNativeEnums.RenderingDevice.DriverResource;
  /** - Vulkan: `VkSampler`. */
  static readonly DRIVER_RESOURCE_SAMPLER: _GDNativeEnums.RenderingDevice.DriverResource;
  /** - Vulkan: `VkDescriptorSet`. */
  static readonly DRIVER_RESOURCE_UNIFORM_SET: _GDNativeEnums.RenderingDevice.DriverResource;
  /**
   * Buffer of any kind of (storage, vertex, etc.).
   * - Vulkan: `VkBuffer`.
   * - D3D12: `ID3D12Resource`.
   */
  static readonly DRIVER_RESOURCE_BUFFER: _GDNativeEnums.RenderingDevice.DriverResource;
  /**
   * - Vulkan: `VkPipeline`.
   * - Metal: `MTLComputePipelineState`.
   */
  static readonly DRIVER_RESOURCE_COMPUTE_PIPELINE: _GDNativeEnums.RenderingDevice.DriverResource;
  /**
   * - Vulkan: `VkPipeline`.
   * - Metal: `MTLRenderPipelineState`.
   */
  static readonly DRIVER_RESOURCE_RENDER_PIPELINE: _GDNativeEnums.RenderingDevice.DriverResource;
  static readonly DRIVER_RESOURCE_VULKAN_DEVICE: _GDNativeEnums.RenderingDevice.DriverResource;
  static readonly DRIVER_RESOURCE_VULKAN_PHYSICAL_DEVICE: _GDNativeEnums.RenderingDevice.DriverResource;
  static readonly DRIVER_RESOURCE_VULKAN_INSTANCE: _GDNativeEnums.RenderingDevice.DriverResource;
  static readonly DRIVER_RESOURCE_VULKAN_QUEUE: _GDNativeEnums.RenderingDevice.DriverResource;
  static readonly DRIVER_RESOURCE_VULKAN_QUEUE_FAMILY_INDEX: _GDNativeEnums.RenderingDevice.DriverResource;
  static readonly DRIVER_RESOURCE_VULKAN_IMAGE: _GDNativeEnums.RenderingDevice.DriverResource;
  static readonly DRIVER_RESOURCE_VULKAN_IMAGE_VIEW: _GDNativeEnums.RenderingDevice.DriverResource;
  static readonly DRIVER_RESOURCE_VULKAN_IMAGE_NATIVE_TEXTURE_FORMAT: _GDNativeEnums.RenderingDevice.DriverResource;
  static readonly DRIVER_RESOURCE_VULKAN_SAMPLER: _GDNativeEnums.RenderingDevice.DriverResource;
  static readonly DRIVER_RESOURCE_VULKAN_DESCRIPTOR_SET: _GDNativeEnums.RenderingDevice.DriverResource;
  static readonly DRIVER_RESOURCE_VULKAN_BUFFER: _GDNativeEnums.RenderingDevice.DriverResource;
  static readonly DRIVER_RESOURCE_VULKAN_COMPUTE_PIPELINE: _GDNativeEnums.RenderingDevice.DriverResource;
  static readonly DRIVER_RESOURCE_VULKAN_RENDER_PIPELINE: _GDNativeEnums.RenderingDevice.DriverResource;
  // enum DataFormat
  /**
   * 4-bit-per-channel red/green channel data format, packed into 8 bits. Values are in the `[0.0, 1.0]` range.
   * **Note:** More information on all data formats can be found on the Identification of formats (https://registry.khronos.org/vulkan/specs/1.1/html/vkspec.html#_identification_of_formats) section of the Vulkan specification, as well as the VkFormat (https://registry.khronos.org/vulkan/specs/1.3-extensions/man/html/VkFormat.html) enum.
   */
  static readonly DATA_FORMAT_R4G4_UNORM_PACK8: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * 4-bit-per-channel red/green/blue/alpha channel data format, packed into 16 bits. Values are in the `[0.0, 1.0]` range.
   */
  static readonly DATA_FORMAT_R4G4B4A4_UNORM_PACK16: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * 4-bit-per-channel blue/green/red/alpha channel data format, packed into 16 bits. Values are in the `[0.0, 1.0]` range.
   */
  static readonly DATA_FORMAT_B4G4R4A4_UNORM_PACK16: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * Red/green/blue channel data format with 5 bits of red, 6 bits of green and 5 bits of blue, packed into 16 bits. Values are in the `[0.0, 1.0]` range.
   */
  static readonly DATA_FORMAT_R5G6B5_UNORM_PACK16: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * Blue/green/red channel data format with 5 bits of blue, 6 bits of green and 5 bits of red, packed into 16 bits. Values are in the `[0.0, 1.0]` range.
   */
  static readonly DATA_FORMAT_B5G6R5_UNORM_PACK16: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * Red/green/blue/alpha channel data format with 5 bits of red, 6 bits of green, 5 bits of blue and 1 bit of alpha, packed into 16 bits. Values are in the `[0.0, 1.0]` range.
   */
  static readonly DATA_FORMAT_R5G5B5A1_UNORM_PACK16: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * Blue/green/red/alpha channel data format with 5 bits of blue, 6 bits of green, 5 bits of red and 1 bit of alpha, packed into 16 bits. Values are in the `[0.0, 1.0]` range.
   */
  static readonly DATA_FORMAT_B5G5R5A1_UNORM_PACK16: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * Alpha/red/green/blue channel data format with 1 bit of alpha, 5 bits of red, 6 bits of green and 5 bits of blue, packed into 16 bits. Values are in the `[0.0, 1.0]` range.
   */
  static readonly DATA_FORMAT_A1R5G5B5_UNORM_PACK16: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * 8-bit-per-channel unsigned floating-point red channel data format with normalized value. Values are in the `[0.0, 1.0]` range.
   */
  static readonly DATA_FORMAT_R8_UNORM: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * 8-bit-per-channel signed floating-point red channel data format with normalized value. Values are in the `[-1.0, 1.0]` range.
   */
  static readonly DATA_FORMAT_R8_SNORM: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * 8-bit-per-channel unsigned floating-point red channel data format with scaled value (value is converted from integer to float). Values are in the `[0.0, 255.0]` range.
   */
  static readonly DATA_FORMAT_R8_USCALED: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * 8-bit-per-channel signed floating-point red channel data format with scaled value (value is converted from integer to float). Values are in the `[-127.0, 127.0]` range.
   */
  static readonly DATA_FORMAT_R8_SSCALED: _GDNativeEnums.RenderingDevice.DataFormat;
  /** 8-bit-per-channel unsigned integer red channel data format. Values are in the `[0, 255]` range. */
  static readonly DATA_FORMAT_R8_UINT: _GDNativeEnums.RenderingDevice.DataFormat;
  /** 8-bit-per-channel signed integer red channel data format. Values are in the `[-127, 127]` range. */
  static readonly DATA_FORMAT_R8_SINT: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * 8-bit-per-channel unsigned floating-point red channel data format with normalized value and nonlinear sRGB encoding. Values are in the `[0.0, 1.0]` range.
   */
  static readonly DATA_FORMAT_R8_SRGB: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * 8-bit-per-channel unsigned floating-point red/green channel data format with normalized value. Values are in the `[0.0, 1.0]` range.
   */
  static readonly DATA_FORMAT_R8G8_UNORM: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * 8-bit-per-channel signed floating-point red/green channel data format with normalized value. Values are in the `[-1.0, 1.0]` range.
   */
  static readonly DATA_FORMAT_R8G8_SNORM: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * 8-bit-per-channel unsigned floating-point red/green channel data format with scaled value (value is converted from integer to float). Values are in the `[0.0, 255.0]` range.
   */
  static readonly DATA_FORMAT_R8G8_USCALED: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * 8-bit-per-channel signed floating-point red/green channel data format with scaled value (value is converted from integer to float). Values are in the `[-127.0, 127.0]` range.
   */
  static readonly DATA_FORMAT_R8G8_SSCALED: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * 8-bit-per-channel unsigned integer red/green channel data format. Values are in the `[0, 255]` range.
   */
  static readonly DATA_FORMAT_R8G8_UINT: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * 8-bit-per-channel signed integer red/green channel data format. Values are in the `[-127, 127]` range.
   */
  static readonly DATA_FORMAT_R8G8_SINT: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * 8-bit-per-channel unsigned floating-point red/green channel data format with normalized value and nonlinear sRGB encoding. Values are in the `[0.0, 1.0]` range.
   */
  static readonly DATA_FORMAT_R8G8_SRGB: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * 8-bit-per-channel unsigned floating-point red/green/blue channel data format with normalized value. Values are in the `[0.0, 1.0]` range.
   */
  static readonly DATA_FORMAT_R8G8B8_UNORM: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * 8-bit-per-channel signed floating-point red/green/blue channel data format with normalized value. Values are in the `[-1.0, 1.0]` range.
   */
  static readonly DATA_FORMAT_R8G8B8_SNORM: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * 8-bit-per-channel unsigned floating-point red/green/blue channel data format with scaled value (value is converted from integer to float). Values are in the `[0.0, 255.0]` range.
   */
  static readonly DATA_FORMAT_R8G8B8_USCALED: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * 8-bit-per-channel signed floating-point red/green/blue channel data format with scaled value (value is converted from integer to float). Values are in the `[-127.0, 127.0]` range.
   */
  static readonly DATA_FORMAT_R8G8B8_SSCALED: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * 8-bit-per-channel unsigned integer red/green/blue channel data format. Values are in the `[0, 255]` range.
   */
  static readonly DATA_FORMAT_R8G8B8_UINT: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * 8-bit-per-channel signed integer red/green/blue channel data format. Values are in the `[-127, 127]` range.
   */
  static readonly DATA_FORMAT_R8G8B8_SINT: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * 8-bit-per-channel unsigned floating-point red/green/blue channel data format with normalized value and nonlinear sRGB encoding. Values are in the `[0.0, 1.0]` range.
   */
  static readonly DATA_FORMAT_R8G8B8_SRGB: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * 8-bit-per-channel unsigned floating-point blue/green/red channel data format with normalized value. Values are in the `[0.0, 1.0]` range.
   */
  static readonly DATA_FORMAT_B8G8R8_UNORM: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * 8-bit-per-channel signed floating-point blue/green/red channel data format with normalized value. Values are in the `[-1.0, 1.0]` range.
   */
  static readonly DATA_FORMAT_B8G8R8_SNORM: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * 8-bit-per-channel unsigned floating-point blue/green/red channel data format with scaled value (value is converted from integer to float). Values are in the `[0.0, 255.0]` range.
   */
  static readonly DATA_FORMAT_B8G8R8_USCALED: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * 8-bit-per-channel signed floating-point blue/green/red channel data format with scaled value (value is converted from integer to float). Values are in the `[-127.0, 127.0]` range.
   */
  static readonly DATA_FORMAT_B8G8R8_SSCALED: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * 8-bit-per-channel unsigned integer blue/green/red channel data format. Values are in the `[0, 255]` range.
   */
  static readonly DATA_FORMAT_B8G8R8_UINT: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * 8-bit-per-channel signed integer blue/green/red channel data format. Values are in the `[-127, 127]` range.
   */
  static readonly DATA_FORMAT_B8G8R8_SINT: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * 8-bit-per-channel unsigned floating-point blue/green/red data format with normalized value and nonlinear sRGB encoding. Values are in the `[0.0, 1.0]` range.
   */
  static readonly DATA_FORMAT_B8G8R8_SRGB: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * 8-bit-per-channel unsigned floating-point red/green/blue/alpha channel data format with normalized value. Values are in the `[0.0, 1.0]` range.
   */
  static readonly DATA_FORMAT_R8G8B8A8_UNORM: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * 8-bit-per-channel signed floating-point red/green/blue/alpha channel data format with normalized value. Values are in the `[-1.0, 1.0]` range.
   */
  static readonly DATA_FORMAT_R8G8B8A8_SNORM: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * 8-bit-per-channel unsigned floating-point red/green/blue/alpha channel data format with scaled value (value is converted from integer to float). Values are in the `[0.0, 255.0]` range.
   */
  static readonly DATA_FORMAT_R8G8B8A8_USCALED: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * 8-bit-per-channel signed floating-point red/green/blue/alpha channel data format with scaled value (value is converted from integer to float). Values are in the `[-127.0, 127.0]` range.
   */
  static readonly DATA_FORMAT_R8G8B8A8_SSCALED: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * 8-bit-per-channel unsigned integer red/green/blue/alpha channel data format. Values are in the `[0, 255]` range.
   */
  static readonly DATA_FORMAT_R8G8B8A8_UINT: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * 8-bit-per-channel signed integer red/green/blue/alpha channel data format. Values are in the `[-127, 127]` range.
   */
  static readonly DATA_FORMAT_R8G8B8A8_SINT: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * 8-bit-per-channel unsigned floating-point red/green/blue/alpha channel data format with normalized value and nonlinear sRGB encoding. Values are in the `[0.0, 1.0]` range.
   */
  static readonly DATA_FORMAT_R8G8B8A8_SRGB: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * 8-bit-per-channel unsigned floating-point blue/green/red/alpha channel data format with normalized value. Values are in the `[0.0, 1.0]` range.
   */
  static readonly DATA_FORMAT_B8G8R8A8_UNORM: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * 8-bit-per-channel signed floating-point blue/green/red/alpha channel data format with normalized value. Values are in the `[-1.0, 1.0]` range.
   */
  static readonly DATA_FORMAT_B8G8R8A8_SNORM: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * 8-bit-per-channel unsigned floating-point blue/green/red/alpha channel data format with scaled value (value is converted from integer to float). Values are in the `[0.0, 255.0]` range.
   */
  static readonly DATA_FORMAT_B8G8R8A8_USCALED: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * 8-bit-per-channel signed floating-point blue/green/red/alpha channel data format with scaled value (value is converted from integer to float). Values are in the `[-127.0, 127.0]` range.
   */
  static readonly DATA_FORMAT_B8G8R8A8_SSCALED: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * 8-bit-per-channel unsigned integer blue/green/red/alpha channel data format. Values are in the `[0, 255]` range.
   */
  static readonly DATA_FORMAT_B8G8R8A8_UINT: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * 8-bit-per-channel signed integer blue/green/red/alpha channel data format. Values are in the `[-127, 127]` range.
   */
  static readonly DATA_FORMAT_B8G8R8A8_SINT: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * 8-bit-per-channel unsigned floating-point blue/green/red/alpha channel data format with normalized value and nonlinear sRGB encoding. Values are in the `[0.0, 1.0]` range.
   */
  static readonly DATA_FORMAT_B8G8R8A8_SRGB: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * 8-bit-per-channel unsigned floating-point alpha/red/green/blue channel data format with normalized value, packed in 32 bits. Values are in the `[0.0, 1.0]` range.
   */
  static readonly DATA_FORMAT_A8B8G8R8_UNORM_PACK32: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * 8-bit-per-channel signed floating-point alpha/red/green/blue channel data format with normalized value, packed in 32 bits. Values are in the `[-1.0, 1.0]` range.
   */
  static readonly DATA_FORMAT_A8B8G8R8_SNORM_PACK32: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * 8-bit-per-channel unsigned floating-point alpha/red/green/blue channel data format with scaled value (value is converted from integer to float), packed in 32 bits. Values are in the `[0.0, 255.0]` range.
   */
  static readonly DATA_FORMAT_A8B8G8R8_USCALED_PACK32: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * 8-bit-per-channel signed floating-point alpha/red/green/blue channel data format with scaled value (value is converted from integer to float), packed in 32 bits. Values are in the `[-127.0, 127.0]` range.
   */
  static readonly DATA_FORMAT_A8B8G8R8_SSCALED_PACK32: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * 8-bit-per-channel unsigned integer alpha/red/green/blue channel data format, packed in 32 bits. Values are in the `[0, 255]` range.
   */
  static readonly DATA_FORMAT_A8B8G8R8_UINT_PACK32: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * 8-bit-per-channel signed integer alpha/red/green/blue channel data format, packed in 32 bits. Values are in the `[-127, 127]` range.
   */
  static readonly DATA_FORMAT_A8B8G8R8_SINT_PACK32: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * 8-bit-per-channel unsigned floating-point alpha/red/green/blue channel data format with normalized value and nonlinear sRGB encoding, packed in 32 bits. Values are in the `[0.0, 1.0]` range.
   */
  static readonly DATA_FORMAT_A8B8G8R8_SRGB_PACK32: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * Unsigned floating-point alpha/red/green/blue channel data format with normalized value, packed in 32 bits. Format contains 2 bits of alpha, 10 bits of red, 10 bits of green and 10 bits of blue. Values are in the `[0.0, 1.0]` range.
   */
  static readonly DATA_FORMAT_A2R10G10B10_UNORM_PACK32: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * Signed floating-point alpha/red/green/blue channel data format with normalized value, packed in 32 bits. Format contains 2 bits of alpha, 10 bits of red, 10 bits of green and 10 bits of blue. Values are in the `[-1.0, 1.0]` range.
   */
  static readonly DATA_FORMAT_A2R10G10B10_SNORM_PACK32: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * Unsigned floating-point alpha/red/green/blue channel data format with normalized value, packed in 32 bits. Format contains 2 bits of alpha, 10 bits of red, 10 bits of green and 10 bits of blue. Values are in the `[0.0, 1023.0]` range for red/green/blue and `[0.0, 3.0]` for alpha.
   */
  static readonly DATA_FORMAT_A2R10G10B10_USCALED_PACK32: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * Signed floating-point alpha/red/green/blue channel data format with normalized value, packed in 32 bits. Format contains 2 bits of alpha, 10 bits of red, 10 bits of green and 10 bits of blue. Values are in the `[-511.0, 511.0]` range for red/green/blue and `[-1.0, 1.0]` for alpha.
   */
  static readonly DATA_FORMAT_A2R10G10B10_SSCALED_PACK32: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * Unsigned integer alpha/red/green/blue channel data format with normalized value, packed in 32 bits. Format contains 2 bits of alpha, 10 bits of red, 10 bits of green and 10 bits of blue. Values are in the `[0, 1023]` range for red/green/blue and `[0, 3]` for alpha.
   */
  static readonly DATA_FORMAT_A2R10G10B10_UINT_PACK32: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * Signed integer alpha/red/green/blue channel data format with normalized value, packed in 32 bits. Format contains 2 bits of alpha, 10 bits of red, 10 bits of green and 10 bits of blue. Values are in the `[-511, 511]` range for red/green/blue and `[-1, 1]` for alpha.
   */
  static readonly DATA_FORMAT_A2R10G10B10_SINT_PACK32: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * Unsigned floating-point alpha/blue/green/red channel data format with normalized value, packed in 32 bits. Format contains 2 bits of alpha, 10 bits of blue, 10 bits of green and 10 bits of red. Values are in the `[0.0, 1.0]` range.
   */
  static readonly DATA_FORMAT_A2B10G10R10_UNORM_PACK32: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * Signed floating-point alpha/blue/green/red channel data format with normalized value, packed in 32 bits. Format contains 2 bits of alpha, 10 bits of blue, 10 bits of green and 10 bits of red. Values are in the `[-1.0, 1.0]` range.
   */
  static readonly DATA_FORMAT_A2B10G10R10_SNORM_PACK32: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * Unsigned floating-point alpha/blue/green/red channel data format with normalized value, packed in 32 bits. Format contains 2 bits of alpha, 10 bits of blue, 10 bits of green and 10 bits of red. Values are in the `[0.0, 1023.0]` range for blue/green/red and `[0.0, 3.0]` for alpha.
   */
  static readonly DATA_FORMAT_A2B10G10R10_USCALED_PACK32: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * Signed floating-point alpha/blue/green/red channel data format with normalized value, packed in 32 bits. Format contains 2 bits of alpha, 10 bits of blue, 10 bits of green and 10 bits of red. Values are in the `[-511.0, 511.0]` range for blue/green/red and `[-1.0, 1.0]` for alpha.
   */
  static readonly DATA_FORMAT_A2B10G10R10_SSCALED_PACK32: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * Unsigned integer alpha/blue/green/red channel data format with normalized value, packed in 32 bits. Format contains 2 bits of alpha, 10 bits of blue, 10 bits of green and 10 bits of red. Values are in the `[0, 1023]` range for blue/green/red and `[0, 3]` for alpha.
   */
  static readonly DATA_FORMAT_A2B10G10R10_UINT_PACK32: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * Signed integer alpha/blue/green/red channel data format with normalized value, packed in 32 bits. Format contains 2 bits of alpha, 10 bits of blue, 10 bits of green and 10 bits of red. Values are in the `[-511, 511]` range for blue/green/red and `[-1, 1]` for alpha.
   */
  static readonly DATA_FORMAT_A2B10G10R10_SINT_PACK32: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * 16-bit-per-channel unsigned floating-point red channel data format with normalized value. Values are in the `[0.0, 1.0]` range.
   */
  static readonly DATA_FORMAT_R16_UNORM: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * 16-bit-per-channel signed floating-point red channel data format with normalized value. Values are in the `[-1.0, 1.0]` range.
   */
  static readonly DATA_FORMAT_R16_SNORM: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * 16-bit-per-channel unsigned floating-point red channel data format with scaled value (value is converted from integer to float). Values are in the `[0.0, 65535.0]` range.
   */
  static readonly DATA_FORMAT_R16_USCALED: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * 16-bit-per-channel signed floating-point red channel data format with scaled value (value is converted from integer to float). Values are in the `[-32767.0, 32767.0]` range.
   */
  static readonly DATA_FORMAT_R16_SSCALED: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * 16-bit-per-channel unsigned integer red channel data format. Values are in the `[0.0, 65535]` range.
   */
  static readonly DATA_FORMAT_R16_UINT: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * 16-bit-per-channel signed integer red channel data format. Values are in the `[-32767, 32767]` range.
   */
  static readonly DATA_FORMAT_R16_SINT: _GDNativeEnums.RenderingDevice.DataFormat;
  /** 16-bit-per-channel signed floating-point red channel data format with the value stored as-is. */
  static readonly DATA_FORMAT_R16_SFLOAT: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * 16-bit-per-channel unsigned floating-point red/green channel data format with normalized value. Values are in the `[0.0, 1.0]` range.
   */
  static readonly DATA_FORMAT_R16G16_UNORM: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * 16-bit-per-channel signed floating-point red/green channel data format with normalized value. Values are in the `[-1.0, 1.0]` range.
   */
  static readonly DATA_FORMAT_R16G16_SNORM: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * 16-bit-per-channel unsigned floating-point red/green channel data format with scaled value (value is converted from integer to float). Values are in the `[0.0, 65535.0]` range.
   */
  static readonly DATA_FORMAT_R16G16_USCALED: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * 16-bit-per-channel signed floating-point red/green channel data format with scaled value (value is converted from integer to float). Values are in the `[-32767.0, 32767.0]` range.
   */
  static readonly DATA_FORMAT_R16G16_SSCALED: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * 16-bit-per-channel unsigned integer red/green channel data format. Values are in the `[0.0, 65535]` range.
   */
  static readonly DATA_FORMAT_R16G16_UINT: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * 16-bit-per-channel signed integer red/green channel data format. Values are in the `[-32767, 32767]` range.
   */
  static readonly DATA_FORMAT_R16G16_SINT: _GDNativeEnums.RenderingDevice.DataFormat;
  /** 16-bit-per-channel signed floating-point red/green channel data format with the value stored as-is. */
  static readonly DATA_FORMAT_R16G16_SFLOAT: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * 16-bit-per-channel unsigned floating-point red/green/blue channel data format with normalized value. Values are in the `[0.0, 1.0]` range.
   */
  static readonly DATA_FORMAT_R16G16B16_UNORM: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * 16-bit-per-channel signed floating-point red/green/blue channel data format with normalized value. Values are in the `[-1.0, 1.0]` range.
   */
  static readonly DATA_FORMAT_R16G16B16_SNORM: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * 16-bit-per-channel unsigned floating-point red/green/blue channel data format with scaled value (value is converted from integer to float). Values are in the `[0.0, 65535.0]` range.
   */
  static readonly DATA_FORMAT_R16G16B16_USCALED: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * 16-bit-per-channel signed floating-point red/green/blue channel data format with scaled value (value is converted from integer to float). Values are in the `[-32767.0, 32767.0]` range.
   */
  static readonly DATA_FORMAT_R16G16B16_SSCALED: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * 16-bit-per-channel unsigned integer red/green/blue channel data format. Values are in the `[0.0, 65535]` range.
   */
  static readonly DATA_FORMAT_R16G16B16_UINT: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * 16-bit-per-channel signed integer red/green/blue channel data format. Values are in the `[-32767, 32767]` range.
   */
  static readonly DATA_FORMAT_R16G16B16_SINT: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * 16-bit-per-channel signed floating-point red/green/blue channel data format with the value stored as-is.
   */
  static readonly DATA_FORMAT_R16G16B16_SFLOAT: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * 16-bit-per-channel unsigned floating-point red/green/blue/alpha channel data format with normalized value. Values are in the `[0.0, 1.0]` range.
   */
  static readonly DATA_FORMAT_R16G16B16A16_UNORM: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * 16-bit-per-channel signed floating-point red/green/blue/alpha channel data format with normalized value. Values are in the `[-1.0, 1.0]` range.
   */
  static readonly DATA_FORMAT_R16G16B16A16_SNORM: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * 16-bit-per-channel unsigned floating-point red/green/blue/alpha channel data format with scaled value (value is converted from integer to float). Values are in the `[0.0, 65535.0]` range.
   */
  static readonly DATA_FORMAT_R16G16B16A16_USCALED: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * 16-bit-per-channel signed floating-point red/green/blue/alpha channel data format with scaled value (value is converted from integer to float). Values are in the `[-32767.0, 32767.0]` range.
   */
  static readonly DATA_FORMAT_R16G16B16A16_SSCALED: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * 16-bit-per-channel unsigned integer red/green/blue/alpha channel data format. Values are in the `[0.0, 65535]` range.
   */
  static readonly DATA_FORMAT_R16G16B16A16_UINT: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * 16-bit-per-channel signed integer red/green/blue/alpha channel data format. Values are in the `[-32767, 32767]` range.
   */
  static readonly DATA_FORMAT_R16G16B16A16_SINT: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * 16-bit-per-channel signed floating-point red/green/blue/alpha channel data format with the value stored as-is.
   */
  static readonly DATA_FORMAT_R16G16B16A16_SFLOAT: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * 32-bit-per-channel unsigned integer red channel data format. Values are in the `[0, 2^32 - 1]` range.
   */
  static readonly DATA_FORMAT_R32_UINT: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * 32-bit-per-channel signed integer red channel data format. Values are in the `[2^31 + 1, 2^31 - 1]` range.
   */
  static readonly DATA_FORMAT_R32_SINT: _GDNativeEnums.RenderingDevice.DataFormat;
  /** 32-bit-per-channel signed floating-point red channel data format with the value stored as-is. */
  static readonly DATA_FORMAT_R32_SFLOAT: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * 32-bit-per-channel unsigned integer red/green channel data format. Values are in the `[0, 2^32 - 1]` range.
   */
  static readonly DATA_FORMAT_R32G32_UINT: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * 32-bit-per-channel signed integer red/green channel data format. Values are in the `[2^31 + 1, 2^31 - 1]` range.
   */
  static readonly DATA_FORMAT_R32G32_SINT: _GDNativeEnums.RenderingDevice.DataFormat;
  /** 32-bit-per-channel signed floating-point red/green channel data format with the value stored as-is. */
  static readonly DATA_FORMAT_R32G32_SFLOAT: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * 32-bit-per-channel unsigned integer red/green/blue channel data format. Values are in the `[0, 2^32 - 1]` range.
   */
  static readonly DATA_FORMAT_R32G32B32_UINT: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * 32-bit-per-channel signed integer red/green/blue channel data format. Values are in the `[2^31 + 1, 2^31 - 1]` range.
   */
  static readonly DATA_FORMAT_R32G32B32_SINT: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * 32-bit-per-channel signed floating-point red/green/blue channel data format with the value stored as-is.
   */
  static readonly DATA_FORMAT_R32G32B32_SFLOAT: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * 32-bit-per-channel unsigned integer red/green/blue/alpha channel data format. Values are in the `[0, 2^32 - 1]` range.
   */
  static readonly DATA_FORMAT_R32G32B32A32_UINT: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * 32-bit-per-channel signed integer red/green/blue/alpha channel data format. Values are in the `[2^31 + 1, 2^31 - 1]` range.
   */
  static readonly DATA_FORMAT_R32G32B32A32_SINT: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * 32-bit-per-channel signed floating-point red/green/blue/alpha channel data format with the value stored as-is.
   */
  static readonly DATA_FORMAT_R32G32B32A32_SFLOAT: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * 64-bit-per-channel unsigned integer red channel data format. Values are in the `[0, 2^64 - 1]` range.
   */
  static readonly DATA_FORMAT_R64_UINT: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * 64-bit-per-channel signed integer red channel data format. Values are in the `[2^63 + 1, 2^63 - 1]` range.
   */
  static readonly DATA_FORMAT_R64_SINT: _GDNativeEnums.RenderingDevice.DataFormat;
  /** 64-bit-per-channel signed floating-point red channel data format with the value stored as-is. */
  static readonly DATA_FORMAT_R64_SFLOAT: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * 64-bit-per-channel unsigned integer red/green channel data format. Values are in the `[0, 2^64 - 1]` range.
   */
  static readonly DATA_FORMAT_R64G64_UINT: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * 64-bit-per-channel signed integer red/green channel data format. Values are in the `[2^63 + 1, 2^63 - 1]` range.
   */
  static readonly DATA_FORMAT_R64G64_SINT: _GDNativeEnums.RenderingDevice.DataFormat;
  /** 64-bit-per-channel signed floating-point red/green channel data format with the value stored as-is. */
  static readonly DATA_FORMAT_R64G64_SFLOAT: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * 64-bit-per-channel unsigned integer red/green/blue channel data format. Values are in the `[0, 2^64 - 1]` range.
   */
  static readonly DATA_FORMAT_R64G64B64_UINT: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * 64-bit-per-channel signed integer red/green/blue channel data format. Values are in the `[2^63 + 1, 2^63 - 1]` range.
   */
  static readonly DATA_FORMAT_R64G64B64_SINT: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * 64-bit-per-channel signed floating-point red/green/blue channel data format with the value stored as-is.
   */
  static readonly DATA_FORMAT_R64G64B64_SFLOAT: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * 64-bit-per-channel unsigned integer red/green/blue/alpha channel data format. Values are in the `[0, 2^64 - 1]` range.
   */
  static readonly DATA_FORMAT_R64G64B64A64_UINT: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * 64-bit-per-channel signed integer red/green/blue/alpha channel data format. Values are in the `[2^63 + 1, 2^63 - 1]` range.
   */
  static readonly DATA_FORMAT_R64G64B64A64_SINT: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * 64-bit-per-channel signed floating-point red/green/blue/alpha channel data format with the value stored as-is.
   */
  static readonly DATA_FORMAT_R64G64B64A64_SFLOAT: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * Unsigned floating-point blue/green/red data format with the value stored as-is, packed in 32 bits. The format's precision is 10 bits of blue channel, 11 bits of green channel and 11 bits of red channel.
   */
  static readonly DATA_FORMAT_B10G11R11_UFLOAT_PACK32: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * Unsigned floating-point exposure/blue/green/red data format with the value stored as-is, packed in 32 bits. The format's precision is 5 bits of exposure, 9 bits of blue channel, 9 bits of green channel and 9 bits of red channel.
   */
  static readonly DATA_FORMAT_E5B9G9R9_UFLOAT_PACK32: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * 16-bit unsigned floating-point depth data format with normalized value. Values are in the `[0.0, 1.0]` range.
   */
  static readonly DATA_FORMAT_D16_UNORM: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * 24-bit unsigned floating-point depth data format with normalized value, plus 8 unused bits, packed in 32 bits. Values for depth are in the `[0.0, 1.0]` range.
   */
  static readonly DATA_FORMAT_X8_D24_UNORM_PACK32: _GDNativeEnums.RenderingDevice.DataFormat;
  /** 32-bit signed floating-point depth data format with the value stored as-is. */
  static readonly DATA_FORMAT_D32_SFLOAT: _GDNativeEnums.RenderingDevice.DataFormat;
  /** 8-bit unsigned integer stencil data format. */
  static readonly DATA_FORMAT_S8_UINT: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * 16-bit unsigned floating-point depth data format with normalized value, plus 8 bits of stencil in unsigned integer format. Values for depth are in the `[0.0, 1.0]` range. Values for stencil are in the `[0, 255]` range.
   */
  static readonly DATA_FORMAT_D16_UNORM_S8_UINT: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * 24-bit unsigned floating-point depth data format with normalized value, plus 8 bits of stencil in unsigned integer format. Values for depth are in the `[0.0, 1.0]` range. Values for stencil are in the `[0, 255]` range.
   */
  static readonly DATA_FORMAT_D24_UNORM_S8_UINT: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * 32-bit signed floating-point depth data format with the value stored as-is, plus 8 bits of stencil in unsigned integer format. Values for stencil are in the `[0, 255]` range.
   */
  static readonly DATA_FORMAT_D32_SFLOAT_S8_UINT: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * VRAM-compressed unsigned red/green/blue channel data format with normalized value. Values are in the `[0.0, 1.0]` range. The format's precision is 5 bits of red channel, 6 bits of green channel and 5 bits of blue channel. Using BC1 texture compression (also known as S3TC DXT1).
   */
  static readonly DATA_FORMAT_BC1_RGB_UNORM_BLOCK: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * VRAM-compressed unsigned red/green/blue channel data format with normalized value and nonlinear sRGB encoding. Values are in the `[0.0, 1.0]` range. The format's precision is 5 bits of red channel, 6 bits of green channel, and 5 bits of blue channel. Using BC1 texture compression (also known as S3TC DXT1).
   */
  static readonly DATA_FORMAT_BC1_RGB_SRGB_BLOCK: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * VRAM-compressed unsigned red/green/blue/alpha channel data format with normalized value. Values are in the `[0.0, 1.0]` range. The format's precision is 5 bits of red channel, 6 bits of green channel, 5 bits of blue channel and 1 bit of alpha channel. Using BC1 texture compression (also known as S3TC DXT1).
   */
  static readonly DATA_FORMAT_BC1_RGBA_UNORM_BLOCK: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * VRAM-compressed unsigned red/green/blue/alpha channel data format with normalized value and nonlinear sRGB encoding. Values are in the `[0.0, 1.0]` range. The format's precision is 5 bits of red channel, 6 bits of green channel, 5 bits of blue channel, and 1 bit of alpha channel. Using BC1 texture compression (also known as S3TC DXT1).
   */
  static readonly DATA_FORMAT_BC1_RGBA_SRGB_BLOCK: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * VRAM-compressed unsigned red/green/blue/alpha channel data format with normalized value. Values are in the `[0.0, 1.0]` range. The format's precision is 5 bits of red channel, 6 bits of green channel, 5 bits of blue channel and 4 bits of alpha channel. Using BC2 texture compression (also known as S3TC DXT3).
   */
  static readonly DATA_FORMAT_BC2_UNORM_BLOCK: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * VRAM-compressed unsigned red/green/blue/alpha channel data format with normalized value and nonlinear sRGB encoding. Values are in the `[0.0, 1.0]` range. The format's precision is 5 bits of red channel, 6 bits of green channel, 5 bits of blue channel, and 4 bits of alpha channel. Using BC2 texture compression (also known as S3TC DXT3).
   */
  static readonly DATA_FORMAT_BC2_SRGB_BLOCK: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * VRAM-compressed unsigned red/green/blue/alpha channel data format with normalized value. Values are in the `[0.0, 1.0]` range. The format's precision is 5 bits of red channel, 6 bits of green channel, 5 bits of blue channel and 8 bits of alpha channel. Using BC3 texture compression (also known as S3TC DXT5).
   */
  static readonly DATA_FORMAT_BC3_UNORM_BLOCK: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * VRAM-compressed unsigned red/green/blue/alpha channel data format with normalized value and nonlinear sRGB encoding. Values are in the `[0.0, 1.0]` range. The format's precision is 5 bits of red channel, 6 bits of green channel, 5 bits of blue channel, and 8 bits of alpha channel. Using BC3 texture compression (also known as S3TC DXT5).
   */
  static readonly DATA_FORMAT_BC3_SRGB_BLOCK: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * VRAM-compressed unsigned red channel data format with normalized value. Values are in the `[0.0, 1.0]` range. The format's precision is 8 bits of red channel. Using BC4 texture compression.
   */
  static readonly DATA_FORMAT_BC4_UNORM_BLOCK: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * VRAM-compressed signed red channel data format with normalized value. Values are in the `[-1.0, 1.0]` range. The format's precision is 8 bits of red channel. Using BC4 texture compression.
   */
  static readonly DATA_FORMAT_BC4_SNORM_BLOCK: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * VRAM-compressed unsigned red/green channel data format with normalized value. Values are in the `[0.0, 1.0]` range. The format's precision is 8 bits of red channel and 8 bits of green channel. Using BC5 texture compression (also known as S3TC RGTC).
   */
  static readonly DATA_FORMAT_BC5_UNORM_BLOCK: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * VRAM-compressed signed red/green channel data format with normalized value. Values are in the `[-1.0, 1.0]` range. The format's precision is 8 bits of red channel and 8 bits of green channel. Using BC5 texture compression (also known as S3TC RGTC).
   */
  static readonly DATA_FORMAT_BC5_SNORM_BLOCK: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * VRAM-compressed unsigned red/green/blue channel data format with the floating-point value stored as-is. The format's precision is between 10 and 13 bits for the red/green/blue channels. Using BC6H texture compression (also known as BPTC HDR).
   */
  static readonly DATA_FORMAT_BC6H_UFLOAT_BLOCK: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * VRAM-compressed signed red/green/blue channel data format with the floating-point value stored as-is. The format's precision is between 10 and 13 bits for the red/green/blue channels. Using BC6H texture compression (also known as BPTC HDR).
   */
  static readonly DATA_FORMAT_BC6H_SFLOAT_BLOCK: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * VRAM-compressed unsigned red/green/blue/alpha channel data format with normalized value. Values are in the `[0.0, 1.0]` range. The format's precision is between 4 and 7 bits for the red/green/blue channels and between 0 and 8 bits for the alpha channel. Also known as BPTC LDR.
   */
  static readonly DATA_FORMAT_BC7_UNORM_BLOCK: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * VRAM-compressed unsigned red/green/blue/alpha channel data format with normalized value and nonlinear sRGB encoding. Values are in the `[0.0, 1.0]` range. The format's precision is between 4 and 7 bits for the red/green/blue channels and between 0 and 8 bits for the alpha channel. Also known as BPTC LDR.
   */
  static readonly DATA_FORMAT_BC7_SRGB_BLOCK: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * VRAM-compressed unsigned red/green/blue channel data format with normalized value. Values are in the `[0.0, 1.0]` range. Using ETC2 texture compression.
   */
  static readonly DATA_FORMAT_ETC2_R8G8B8_UNORM_BLOCK: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * VRAM-compressed unsigned red/green/blue channel data format with normalized value and nonlinear sRGB encoding. Values are in the `[0.0, 1.0]` range. Using ETC2 texture compression.
   */
  static readonly DATA_FORMAT_ETC2_R8G8B8_SRGB_BLOCK: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * VRAM-compressed unsigned red/green/blue/alpha channel data format with normalized value. Values are in the `[0.0, 1.0]` range. Red/green/blue use 8 bit of precision each, with alpha using 1 bit of precision. Using ETC2 texture compression.
   */
  static readonly DATA_FORMAT_ETC2_R8G8B8A1_UNORM_BLOCK: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * VRAM-compressed unsigned red/green/blue/alpha channel data format with normalized value and nonlinear sRGB encoding. Values are in the `[0.0, 1.0]` range. Red/green/blue use 8 bit of precision each, with alpha using 1 bit of precision. Using ETC2 texture compression.
   */
  static readonly DATA_FORMAT_ETC2_R8G8B8A1_SRGB_BLOCK: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * VRAM-compressed unsigned red/green/blue/alpha channel data format with normalized value. Values are in the `[0.0, 1.0]` range. Red/green/blue use 8 bits of precision each, with alpha using 8 bits of precision. Using ETC2 texture compression.
   */
  static readonly DATA_FORMAT_ETC2_R8G8B8A8_UNORM_BLOCK: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * VRAM-compressed unsigned red/green/blue/alpha channel data format with normalized value and nonlinear sRGB encoding. Values are in the `[0.0, 1.0]` range. Red/green/blue use 8 bits of precision each, with alpha using 8 bits of precision. Using ETC2 texture compression.
   */
  static readonly DATA_FORMAT_ETC2_R8G8B8A8_SRGB_BLOCK: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * 11-bit VRAM-compressed unsigned red channel data format with normalized value. Values are in the `[0.0, 1.0]` range. Using ETC2 texture compression.
   */
  static readonly DATA_FORMAT_EAC_R11_UNORM_BLOCK: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * 11-bit VRAM-compressed signed red channel data format with normalized value. Values are in the `[-1.0, 1.0]` range. Using ETC2 texture compression.
   */
  static readonly DATA_FORMAT_EAC_R11_SNORM_BLOCK: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * 11-bit VRAM-compressed unsigned red/green channel data format with normalized value. Values are in the `[0.0, 1.0]` range. Using ETC2 texture compression.
   */
  static readonly DATA_FORMAT_EAC_R11G11_UNORM_BLOCK: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * 11-bit VRAM-compressed signed red/green channel data format with normalized value. Values are in the `[-1.0, 1.0]` range. Using ETC2 texture compression.
   */
  static readonly DATA_FORMAT_EAC_R11G11_SNORM_BLOCK: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * VRAM-compressed unsigned floating-point data format with normalized value, packed in 4×4 blocks (highest quality). Values are in the `[0.0, 1.0]` range. Using ASTC compression.
   */
  static readonly DATA_FORMAT_ASTC_4x4_UNORM_BLOCK: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * VRAM-compressed unsigned floating-point data format with normalized value and nonlinear sRGB encoding, packed in 4×4 blocks (highest quality). Values are in the `[0.0, 1.0]` range. Using ASTC compression.
   */
  static readonly DATA_FORMAT_ASTC_4x4_SRGB_BLOCK: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * VRAM-compressed unsigned floating-point data format with normalized value, packed in 5×4 blocks. Values are in the `[0.0, 1.0]` range. Using ASTC compression.
   */
  static readonly DATA_FORMAT_ASTC_5x4_UNORM_BLOCK: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * VRAM-compressed unsigned floating-point data format with normalized value and nonlinear sRGB encoding, packed in 5×4 blocks. Values are in the `[0.0, 1.0]` range. Using ASTC compression.
   */
  static readonly DATA_FORMAT_ASTC_5x4_SRGB_BLOCK: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * VRAM-compressed unsigned floating-point data format with normalized value, packed in 5×5 blocks. Values are in the `[0.0, 1.0]` range. Using ASTC compression.
   */
  static readonly DATA_FORMAT_ASTC_5x5_UNORM_BLOCK: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * VRAM-compressed unsigned floating-point data format with normalized value and nonlinear sRGB encoding, packed in 5×5 blocks. Values are in the `[0.0, 1.0]` range. Using ASTC compression.
   */
  static readonly DATA_FORMAT_ASTC_5x5_SRGB_BLOCK: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * VRAM-compressed unsigned floating-point data format with normalized value, packed in 6×5 blocks. Values are in the `[0.0, 1.0]` range. Using ASTC compression.
   */
  static readonly DATA_FORMAT_ASTC_6x5_UNORM_BLOCK: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * VRAM-compressed unsigned floating-point data format with normalized value and nonlinear sRGB encoding, packed in 6×5 blocks. Values are in the `[0.0, 1.0]` range. Using ASTC compression.
   */
  static readonly DATA_FORMAT_ASTC_6x5_SRGB_BLOCK: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * VRAM-compressed unsigned floating-point data format with normalized value, packed in 6×6 blocks. Values are in the `[0.0, 1.0]` range. Using ASTC compression.
   */
  static readonly DATA_FORMAT_ASTC_6x6_UNORM_BLOCK: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * VRAM-compressed unsigned floating-point data format with normalized value and nonlinear sRGB encoding, packed in 6×6 blocks. Values are in the `[0.0, 1.0]` range. Using ASTC compression.
   */
  static readonly DATA_FORMAT_ASTC_6x6_SRGB_BLOCK: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * VRAM-compressed unsigned floating-point data format with normalized value, packed in 8×5 blocks. Values are in the `[0.0, 1.0]` range. Using ASTC compression.
   */
  static readonly DATA_FORMAT_ASTC_8x5_UNORM_BLOCK: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * VRAM-compressed unsigned floating-point data format with normalized value and nonlinear sRGB encoding, packed in 8×5 blocks. Values are in the `[0.0, 1.0]` range. Using ASTC compression.
   */
  static readonly DATA_FORMAT_ASTC_8x5_SRGB_BLOCK: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * VRAM-compressed unsigned floating-point data format with normalized value, packed in 8×6 blocks. Values are in the `[0.0, 1.0]` range. Using ASTC compression.
   */
  static readonly DATA_FORMAT_ASTC_8x6_UNORM_BLOCK: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * VRAM-compressed unsigned floating-point data format with normalized value and nonlinear sRGB encoding, packed in 8×6 blocks. Values are in the `[0.0, 1.0]` range. Using ASTC compression.
   */
  static readonly DATA_FORMAT_ASTC_8x6_SRGB_BLOCK: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * VRAM-compressed unsigned floating-point data format with normalized value, packed in 8×8 blocks. Values are in the `[0.0, 1.0]` range. Using ASTC compression.
   */
  static readonly DATA_FORMAT_ASTC_8x8_UNORM_BLOCK: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * VRAM-compressed unsigned floating-point data format with normalized value and nonlinear sRGB encoding, packed in 8×8 blocks. Values are in the `[0.0, 1.0]` range. Using ASTC compression.
   */
  static readonly DATA_FORMAT_ASTC_8x8_SRGB_BLOCK: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * VRAM-compressed unsigned floating-point data format with normalized value, packed in 10×5 blocks. Values are in the `[0.0, 1.0]` range. Using ASTC compression.
   */
  static readonly DATA_FORMAT_ASTC_10x5_UNORM_BLOCK: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * VRAM-compressed unsigned floating-point data format with normalized value and nonlinear sRGB encoding, packed in 10×5 blocks. Values are in the `[0.0, 1.0]` range. Using ASTC compression.
   */
  static readonly DATA_FORMAT_ASTC_10x5_SRGB_BLOCK: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * VRAM-compressed unsigned floating-point data format with normalized value, packed in 10×6 blocks. Values are in the `[0.0, 1.0]` range. Using ASTC compression.
   */
  static readonly DATA_FORMAT_ASTC_10x6_UNORM_BLOCK: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * VRAM-compressed unsigned floating-point data format with normalized value and nonlinear sRGB encoding, packed in 10×6 blocks. Values are in the `[0.0, 1.0]` range. Using ASTC compression.
   */
  static readonly DATA_FORMAT_ASTC_10x6_SRGB_BLOCK: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * VRAM-compressed unsigned floating-point data format with normalized value, packed in 10×8 blocks. Values are in the `[0.0, 1.0]` range. Using ASTC compression.
   */
  static readonly DATA_FORMAT_ASTC_10x8_UNORM_BLOCK: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * VRAM-compressed unsigned floating-point data format with normalized value and nonlinear sRGB encoding, packed in 10×8 blocks. Values are in the `[0.0, 1.0]` range. Using ASTC compression.
   */
  static readonly DATA_FORMAT_ASTC_10x8_SRGB_BLOCK: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * VRAM-compressed unsigned floating-point data format with normalized value, packed in 10×10 blocks. Values are in the `[0.0, 1.0]` range. Using ASTC compression.
   */
  static readonly DATA_FORMAT_ASTC_10x10_UNORM_BLOCK: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * VRAM-compressed unsigned floating-point data format with normalized value and nonlinear sRGB encoding, packed in 10×10 blocks. Values are in the `[0.0, 1.0]` range. Using ASTC compression.
   */
  static readonly DATA_FORMAT_ASTC_10x10_SRGB_BLOCK: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * VRAM-compressed unsigned floating-point data format with normalized value, packed in 12×10 blocks. Values are in the `[0.0, 1.0]` range. Using ASTC compression.
   */
  static readonly DATA_FORMAT_ASTC_12x10_UNORM_BLOCK: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * VRAM-compressed unsigned floating-point data format with normalized value and nonlinear sRGB encoding, packed in 12×10 blocks. Values are in the `[0.0, 1.0]` range. Using ASTC compression.
   */
  static readonly DATA_FORMAT_ASTC_12x10_SRGB_BLOCK: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * VRAM-compressed unsigned floating-point data format with normalized value, packed in 12 blocks (lowest quality). Values are in the `[0.0, 1.0]` range. Using ASTC compression.
   */
  static readonly DATA_FORMAT_ASTC_12x12_UNORM_BLOCK: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * VRAM-compressed unsigned floating-point data format with normalized value and nonlinear sRGB encoding, packed in 12 blocks (lowest quality). Values are in the `[0.0, 1.0]` range. Using ASTC compression.
   */
  static readonly DATA_FORMAT_ASTC_12x12_SRGB_BLOCK: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * 8-bit-per-channel unsigned floating-point green/blue/red channel data format with normalized value. Values are in the `[0.0, 1.0]` range. Blue and red channel data is stored at halved horizontal resolution (i.e. 2 horizontally adjacent pixels will share the same value for the blue/red channel).
   */
  static readonly DATA_FORMAT_G8B8G8R8_422_UNORM: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * 8-bit-per-channel unsigned floating-point blue/green/red channel data format with normalized value. Values are in the `[0.0, 1.0]` range. Blue and red channel data is stored at halved horizontal resolution (i.e. 2 horizontally adjacent pixels will share the same value for the blue/red channel).
   */
  static readonly DATA_FORMAT_B8G8R8G8_422_UNORM: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * 8-bit-per-channel unsigned floating-point green/blue/red channel data with normalized value, stored across 3 separate planes (green + blue + red). Values are in the `[0.0, 1.0]` range. Blue and red channel data is stored at halved horizontal and vertical resolution (i.e. 2×2 adjacent pixels will share the same value for the blue/red channel).
   */
  static readonly DATA_FORMAT_G8_B8_R8_3PLANE_420_UNORM: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * 8-bit-per-channel unsigned floating-point green/blue/red channel data with normalized value, stored across 2 separate planes (green + blue/red). Values are in the `[0.0, 1.0]` range. Blue and red channel data is stored at halved horizontal and vertical resolution (i.e. 2×2 adjacent pixels will share the same value for the blue/red channel).
   */
  static readonly DATA_FORMAT_G8_B8R8_2PLANE_420_UNORM: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * 8-bit-per-channel unsigned floating-point green/blue/red channel data with normalized value, stored across 2 separate planes (green + blue + red). Values are in the `[0.0, 1.0]` range. Blue and red channel data is stored at halved horizontal resolution (i.e. 2 horizontally adjacent pixels will share the same value for the blue/red channel).
   */
  static readonly DATA_FORMAT_G8_B8_R8_3PLANE_422_UNORM: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * 8-bit-per-channel unsigned floating-point green/blue/red channel data with normalized value, stored across 2 separate planes (green + blue/red). Values are in the `[0.0, 1.0]` range. Blue and red channel data is stored at halved horizontal resolution (i.e. 2 horizontally adjacent pixels will share the same value for the blue/red channel).
   */
  static readonly DATA_FORMAT_G8_B8R8_2PLANE_422_UNORM: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * 8-bit-per-channel unsigned floating-point green/blue/red channel data with normalized value, stored across 3 separate planes. Values are in the `[0.0, 1.0]` range.
   */
  static readonly DATA_FORMAT_G8_B8_R8_3PLANE_444_UNORM: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * 10-bit-per-channel unsigned floating-point red channel data with normalized value, plus 6 unused bits, packed in 16 bits. Values are in the `[0.0, 1.0]` range.
   */
  static readonly DATA_FORMAT_R10X6_UNORM_PACK16: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * 10-bit-per-channel unsigned floating-point red/green channel data with normalized value, plus 6 unused bits after each channel, packed in 2×16 bits. Values are in the `[0.0, 1.0]` range.
   */
  static readonly DATA_FORMAT_R10X6G10X6_UNORM_2PACK16: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * 10-bit-per-channel unsigned floating-point red/green/blue/alpha channel data with normalized value, plus 6 unused bits after each channel, packed in 4×16 bits. Values are in the `[0.0, 1.0]` range.
   */
  static readonly DATA_FORMAT_R10X6G10X6B10X6A10X6_UNORM_4PACK16: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * 10-bit-per-channel unsigned floating-point green/blue/green/red channel data with normalized value, plus 6 unused bits after each channel, packed in 4×16 bits. Values are in the `[0.0, 1.0]` range. Blue and red channel data is stored at halved horizontal resolution (i.e. 2 horizontally adjacent pixels will share the same value for the blue/red channel). The green channel is listed twice, but contains different values to allow it to be represented at full resolution.
   */
  static readonly DATA_FORMAT_G10X6B10X6G10X6R10X6_422_UNORM_4PACK16: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * 10-bit-per-channel unsigned floating-point blue/green/red/green channel data with normalized value, plus 6 unused bits after each channel, packed in 4×16 bits. Values are in the `[0.0, 1.0]` range. Blue and red channel data is stored at halved horizontal resolution (i.e. 2 horizontally adjacent pixels will share the same value for the blue/red channel). The green channel is listed twice, but contains different values to allow it to be represented at full resolution.
   */
  static readonly DATA_FORMAT_B10X6G10X6R10X6G10X6_422_UNORM_4PACK16: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * 10-bit-per-channel unsigned floating-point green/blue/red channel data with normalized value, plus 6 unused bits after each channel. Packed in 3×16 bits and stored across 2 separate planes (green + blue + red). Values are in the `[0.0, 1.0]` range. Blue and red channel data is stored at halved horizontal and vertical resolution (i.e. 2×2 adjacent pixels will share the same value for the blue/red channel).
   */
  static readonly DATA_FORMAT_G10X6_B10X6_R10X6_3PLANE_420_UNORM_3PACK16: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * 10-bit-per-channel unsigned floating-point green/blue/red channel data with normalized value, plus 6 unused bits after each channel. Packed in 3×16 bits and stored across 2 separate planes (green + blue/red). Values are in the `[0.0, 1.0]` range. Blue and red channel data is stored at halved horizontal and vertical resolution (i.e. 2×2 adjacent pixels will share the same value for the blue/red channel).
   */
  static readonly DATA_FORMAT_G10X6_B10X6R10X6_2PLANE_420_UNORM_3PACK16: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * 10-bit-per-channel unsigned floating-point green/blue/red channel data with normalized value, plus 6 unused bits after each channel. Packed in 3×16 bits and stored across 3 separate planes (green + blue + red). Values are in the `[0.0, 1.0]` range. Blue and red channel data is stored at halved horizontal resolution (i.e. 2 horizontally adjacent pixels will share the same value for the blue/red channel).
   */
  static readonly DATA_FORMAT_G10X6_B10X6_R10X6_3PLANE_422_UNORM_3PACK16: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * 10-bit-per-channel unsigned floating-point green/blue/red channel data with normalized value, plus 6 unused bits after each channel. Packed in 3×16 bits and stored across 3 separate planes (green + blue/red). Values are in the `[0.0, 1.0]` range. Blue and red channel data is stored at halved horizontal resolution (i.e. 2 horizontally adjacent pixels will share the same value for the blue/red channel).
   */
  static readonly DATA_FORMAT_G10X6_B10X6R10X6_2PLANE_422_UNORM_3PACK16: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * 10-bit-per-channel unsigned floating-point green/blue/red channel data with normalized value, plus 6 unused bits after each channel. Packed in 3×16 bits and stored across 3 separate planes (green + blue + red). Values are in the `[0.0, 1.0]` range.
   */
  static readonly DATA_FORMAT_G10X6_B10X6_R10X6_3PLANE_444_UNORM_3PACK16: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * 12-bit-per-channel unsigned floating-point red channel data with normalized value, plus 6 unused bits, packed in 16 bits. Values are in the `[0.0, 1.0]` range.
   */
  static readonly DATA_FORMAT_R12X4_UNORM_PACK16: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * 12-bit-per-channel unsigned floating-point red/green channel data with normalized value, plus 6 unused bits after each channel, packed in 2×16 bits. Values are in the `[0.0, 1.0]` range.
   */
  static readonly DATA_FORMAT_R12X4G12X4_UNORM_2PACK16: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * 12-bit-per-channel unsigned floating-point red/green/blue/alpha channel data with normalized value, plus 6 unused bits after each channel, packed in 4×16 bits. Values are in the `[0.0, 1.0]` range.
   */
  static readonly DATA_FORMAT_R12X4G12X4B12X4A12X4_UNORM_4PACK16: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * 12-bit-per-channel unsigned floating-point green/blue/green/red channel data with normalized value, plus 6 unused bits after each channel, packed in 4×16 bits. Values are in the `[0.0, 1.0]` range. Blue and red channel data is stored at halved horizontal resolution (i.e. 2 horizontally adjacent pixels will share the same value for the blue/red channel). The green channel is listed twice, but contains different values to allow it to be represented at full resolution.
   */
  static readonly DATA_FORMAT_G12X4B12X4G12X4R12X4_422_UNORM_4PACK16: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * 12-bit-per-channel unsigned floating-point blue/green/red/green channel data with normalized value, plus 6 unused bits after each channel, packed in 4×16 bits. Values are in the `[0.0, 1.0]` range. Blue and red channel data is stored at halved horizontal resolution (i.e. 2 horizontally adjacent pixels will share the same value for the blue/red channel). The green channel is listed twice, but contains different values to allow it to be represented at full resolution.
   */
  static readonly DATA_FORMAT_B12X4G12X4R12X4G12X4_422_UNORM_4PACK16: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * 12-bit-per-channel unsigned floating-point green/blue/red channel data with normalized value, plus 6 unused bits after each channel. Packed in 3×16 bits and stored across 2 separate planes (green + blue + red). Values are in the `[0.0, 1.0]` range. Blue and red channel data is stored at halved horizontal and vertical resolution (i.e. 2×2 adjacent pixels will share the same value for the blue/red channel).
   */
  static readonly DATA_FORMAT_G12X4_B12X4_R12X4_3PLANE_420_UNORM_3PACK16: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * 12-bit-per-channel unsigned floating-point green/blue/red channel data with normalized value, plus 6 unused bits after each channel. Packed in 3×16 bits and stored across 2 separate planes (green + blue/red). Values are in the `[0.0, 1.0]` range. Blue and red channel data is stored at halved horizontal and vertical resolution (i.e. 2×2 adjacent pixels will share the same value for the blue/red channel).
   */
  static readonly DATA_FORMAT_G12X4_B12X4R12X4_2PLANE_420_UNORM_3PACK16: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * 12-bit-per-channel unsigned floating-point green/blue/red channel data with normalized value, plus 6 unused bits after each channel. Packed in 3×16 bits and stored across 3 separate planes (green + blue + red). Values are in the `[0.0, 1.0]` range. Blue and red channel data is stored at halved horizontal resolution (i.e. 2 horizontally adjacent pixels will share the same value for the blue/red channel).
   */
  static readonly DATA_FORMAT_G12X4_B12X4_R12X4_3PLANE_422_UNORM_3PACK16: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * 12-bit-per-channel unsigned floating-point green/blue/red channel data with normalized value, plus 6 unused bits after each channel. Packed in 3×16 bits and stored across 3 separate planes (green + blue/red). Values are in the `[0.0, 1.0]` range. Blue and red channel data is stored at halved horizontal resolution (i.e. 2 horizontally adjacent pixels will share the same value for the blue/red channel).
   */
  static readonly DATA_FORMAT_G12X4_B12X4R12X4_2PLANE_422_UNORM_3PACK16: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * 12-bit-per-channel unsigned floating-point green/blue/red channel data with normalized value, plus 6 unused bits after each channel. Packed in 3×16 bits and stored across 3 separate planes (green + blue + red). Values are in the `[0.0, 1.0]` range.
   */
  static readonly DATA_FORMAT_G12X4_B12X4_R12X4_3PLANE_444_UNORM_3PACK16: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * 16-bit-per-channel unsigned floating-point green/blue/red channel data format with normalized value. Values are in the `[0.0, 1.0]` range. Blue and red channel data is stored at halved horizontal resolution (i.e. 2 horizontally adjacent pixels will share the same value for the blue/red channel).
   */
  static readonly DATA_FORMAT_G16B16G16R16_422_UNORM: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * 16-bit-per-channel unsigned floating-point blue/green/red channel data format with normalized value. Values are in the `[0.0, 1.0]` range. Blue and red channel data is stored at halved horizontal resolution (i.e. 2 horizontally adjacent pixels will share the same value for the blue/red channel).
   */
  static readonly DATA_FORMAT_B16G16R16G16_422_UNORM: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * 16-bit-per-channel unsigned floating-point green/blue/red channel data with normalized value, plus 6 unused bits after each channel. Stored across 2 separate planes (green + blue + red). Values are in the `[0.0, 1.0]` range. Blue and red channel data is stored at halved horizontal and vertical resolution (i.e. 2×2 adjacent pixels will share the same value for the blue/red channel).
   */
  static readonly DATA_FORMAT_G16_B16_R16_3PLANE_420_UNORM: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * 16-bit-per-channel unsigned floating-point green/blue/red channel data with normalized value, plus 6 unused bits after each channel. Stored across 2 separate planes (green + blue/red). Values are in the `[0.0, 1.0]` range. Blue and red channel data is stored at halved horizontal and vertical resolution (i.e. 2×2 adjacent pixels will share the same value for the blue/red channel).
   */
  static readonly DATA_FORMAT_G16_B16R16_2PLANE_420_UNORM: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * 16-bit-per-channel unsigned floating-point green/blue/red channel data with normalized value, plus 6 unused bits after each channel. Stored across 3 separate planes (green + blue + red). Values are in the `[0.0, 1.0]` range. Blue and red channel data is stored at halved horizontal resolution (i.e. 2 horizontally adjacent pixels will share the same value for the blue/red channel).
   */
  static readonly DATA_FORMAT_G16_B16_R16_3PLANE_422_UNORM: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * 16-bit-per-channel unsigned floating-point green/blue/red channel data with normalized value, plus 6 unused bits after each channel. Stored across 3 separate planes (green + blue/red). Values are in the `[0.0, 1.0]` range. Blue and red channel data is stored at halved horizontal resolution (i.e. 2 horizontally adjacent pixels will share the same value for the blue/red channel).
   */
  static readonly DATA_FORMAT_G16_B16R16_2PLANE_422_UNORM: _GDNativeEnums.RenderingDevice.DataFormat;
  /**
   * 16-bit-per-channel unsigned floating-point green/blue/red channel data with normalized value, plus 6 unused bits after each channel. Stored across 3 separate planes (green + blue + red). Values are in the `[0.0, 1.0]` range.
   */
  static readonly DATA_FORMAT_G16_B16_R16_3PLANE_444_UNORM: _GDNativeEnums.RenderingDevice.DataFormat;
  static readonly DATA_FORMAT_ASTC_4x4_SFLOAT_BLOCK: _GDNativeEnums.RenderingDevice.DataFormat;
  static readonly DATA_FORMAT_ASTC_5x4_SFLOAT_BLOCK: _GDNativeEnums.RenderingDevice.DataFormat;
  static readonly DATA_FORMAT_ASTC_5x5_SFLOAT_BLOCK: _GDNativeEnums.RenderingDevice.DataFormat;
  static readonly DATA_FORMAT_ASTC_6x5_SFLOAT_BLOCK: _GDNativeEnums.RenderingDevice.DataFormat;
  static readonly DATA_FORMAT_ASTC_6x6_SFLOAT_BLOCK: _GDNativeEnums.RenderingDevice.DataFormat;
  static readonly DATA_FORMAT_ASTC_8x5_SFLOAT_BLOCK: _GDNativeEnums.RenderingDevice.DataFormat;
  static readonly DATA_FORMAT_ASTC_8x6_SFLOAT_BLOCK: _GDNativeEnums.RenderingDevice.DataFormat;
  static readonly DATA_FORMAT_ASTC_8x8_SFLOAT_BLOCK: _GDNativeEnums.RenderingDevice.DataFormat;
  static readonly DATA_FORMAT_ASTC_10x5_SFLOAT_BLOCK: _GDNativeEnums.RenderingDevice.DataFormat;
  static readonly DATA_FORMAT_ASTC_10x6_SFLOAT_BLOCK: _GDNativeEnums.RenderingDevice.DataFormat;
  static readonly DATA_FORMAT_ASTC_10x8_SFLOAT_BLOCK: _GDNativeEnums.RenderingDevice.DataFormat;
  static readonly DATA_FORMAT_ASTC_10x10_SFLOAT_BLOCK: _GDNativeEnums.RenderingDevice.DataFormat;
  static readonly DATA_FORMAT_ASTC_12x10_SFLOAT_BLOCK: _GDNativeEnums.RenderingDevice.DataFormat;
  static readonly DATA_FORMAT_ASTC_12x12_SFLOAT_BLOCK: _GDNativeEnums.RenderingDevice.DataFormat;
  /** Represents the size of the {@link DataFormat} enum. */
  static readonly DATA_FORMAT_MAX: _GDNativeEnums.RenderingDevice.DataFormat;
  // enum BarrierMask
  /** Vertex shader barrier mask. */
  static readonly BARRIER_MASK_VERTEX: int;
  /** Fragment shader barrier mask. */
  static readonly BARRIER_MASK_FRAGMENT: int;
  /** Compute barrier mask. */
  static readonly BARRIER_MASK_COMPUTE: int;
  /** Transfer barrier mask. */
  static readonly BARRIER_MASK_TRANSFER: int;
  /**
   * Raster barrier mask (vertex and fragment). Equivalent to `BARRIER_MASK_VERTEX | BARRIER_MASK_FRAGMENT`.
   */
  static readonly BARRIER_MASK_RASTER: int;
  /** Barrier mask for all types (vertex, fragment, compute, transfer). */
  static readonly BARRIER_MASK_ALL_BARRIERS: int;
  /** No barrier for any type. */
  static readonly BARRIER_MASK_NO_BARRIER: int;
  // enum TextureType
  /** 1-dimensional texture. */
  static readonly TEXTURE_TYPE_1D: _GDNativeEnums.RenderingDevice.TextureType;
  /** 2-dimensional texture. */
  static readonly TEXTURE_TYPE_2D: _GDNativeEnums.RenderingDevice.TextureType;
  /** 3-dimensional texture. */
  static readonly TEXTURE_TYPE_3D: _GDNativeEnums.RenderingDevice.TextureType;
  /** {@link Cubemap} texture. */
  static readonly TEXTURE_TYPE_CUBE: _GDNativeEnums.RenderingDevice.TextureType;
  /** Array of 1-dimensional textures. */
  static readonly TEXTURE_TYPE_1D_ARRAY: _GDNativeEnums.RenderingDevice.TextureType;
  /** Array of 2-dimensional textures. */
  static readonly TEXTURE_TYPE_2D_ARRAY: _GDNativeEnums.RenderingDevice.TextureType;
  /** Array of {@link Cubemap} textures. */
  static readonly TEXTURE_TYPE_CUBE_ARRAY: _GDNativeEnums.RenderingDevice.TextureType;
  /** Represents the size of the {@link TextureType} enum. */
  static readonly TEXTURE_TYPE_MAX: _GDNativeEnums.RenderingDevice.TextureType;
  // enum TextureSamples
  /** Perform 1 texture sample (this is the fastest but lowest-quality for antialiasing). */
  static readonly TEXTURE_SAMPLES_1: _GDNativeEnums.RenderingDevice.TextureSamples;
  /** Perform 2 texture samples. */
  static readonly TEXTURE_SAMPLES_2: _GDNativeEnums.RenderingDevice.TextureSamples;
  /** Perform 4 texture samples. */
  static readonly TEXTURE_SAMPLES_4: _GDNativeEnums.RenderingDevice.TextureSamples;
  /** Perform 8 texture samples. Not supported on mobile GPUs (including Apple Silicon). */
  static readonly TEXTURE_SAMPLES_8: _GDNativeEnums.RenderingDevice.TextureSamples;
  /** Perform 16 texture samples. Not supported on mobile GPUs and many desktop GPUs. */
  static readonly TEXTURE_SAMPLES_16: _GDNativeEnums.RenderingDevice.TextureSamples;
  /** Perform 32 texture samples. Not supported on most GPUs. */
  static readonly TEXTURE_SAMPLES_32: _GDNativeEnums.RenderingDevice.TextureSamples;
  /**
   * Perform 64 texture samples (this is the slowest but highest-quality for antialiasing). Not supported on most GPUs.
   */
  static readonly TEXTURE_SAMPLES_64: _GDNativeEnums.RenderingDevice.TextureSamples;
  /** Represents the size of the {@link TextureSamples} enum. */
  static readonly TEXTURE_SAMPLES_MAX: _GDNativeEnums.RenderingDevice.TextureSamples;
  // enum TextureUsageBits
  /** Texture can be sampled. */
  static readonly TEXTURE_USAGE_SAMPLING_BIT: int;
  /** Texture can be used as a color attachment in a framebuffer. */
  static readonly TEXTURE_USAGE_COLOR_ATTACHMENT_BIT: int;
  /** Texture can be used as a depth/stencil attachment in a framebuffer. */
  static readonly TEXTURE_USAGE_DEPTH_STENCIL_ATTACHMENT_BIT: int;
  /** Texture can be used as a depth/stencil resolve attachment in a framebuffer. */
  static readonly TEXTURE_USAGE_DEPTH_RESOLVE_ATTACHMENT_BIT: int;
  /**
   * Texture can be used as a storage image (https://registry.khronos.org/vulkan/specs/1.3-extensions/html/vkspec.html#descriptorsets-storageimage).
   */
  static readonly TEXTURE_USAGE_STORAGE_BIT: int;
  /**
   * Texture can be used as a storage image (https://registry.khronos.org/vulkan/specs/1.3-extensions/html/vkspec.html#descriptorsets-storageimage) with support for atomic operations.
   */
  static readonly TEXTURE_USAGE_STORAGE_ATOMIC_BIT: int;
  /**
   * Texture can be read back on the CPU using {@link texture_get_data} faster than without this bit, since it is always kept in the system memory.
   */
  static readonly TEXTURE_USAGE_CPU_READ_BIT: int;
  /** Texture can be updated using {@link texture_update}. */
  static readonly TEXTURE_USAGE_CAN_UPDATE_BIT: int;
  /** Texture can be a source for {@link texture_copy}. */
  static readonly TEXTURE_USAGE_CAN_COPY_FROM_BIT: int;
  /** Texture can be a destination for {@link texture_copy}. */
  static readonly TEXTURE_USAGE_CAN_COPY_TO_BIT: int;
  /**
   * Texture can be used as a input attachment (https://registry.khronos.org/vulkan/specs/1.3-extensions/html/vkspec.html#descriptorsets-inputattachment) in a framebuffer.
   */
  static readonly TEXTURE_USAGE_INPUT_ATTACHMENT_BIT: int;
  // enum TextureSwizzle
  /** Return the sampled value as-is. */
  static readonly TEXTURE_SWIZZLE_IDENTITY: _GDNativeEnums.RenderingDevice.TextureSwizzle;
  /** Always return `0.0` when sampling. */
  static readonly TEXTURE_SWIZZLE_ZERO: _GDNativeEnums.RenderingDevice.TextureSwizzle;
  /** Always return `1.0` when sampling. */
  static readonly TEXTURE_SWIZZLE_ONE: _GDNativeEnums.RenderingDevice.TextureSwizzle;
  /** Sample the red color channel. */
  static readonly TEXTURE_SWIZZLE_R: _GDNativeEnums.RenderingDevice.TextureSwizzle;
  /** Sample the green color channel. */
  static readonly TEXTURE_SWIZZLE_G: _GDNativeEnums.RenderingDevice.TextureSwizzle;
  /** Sample the blue color channel. */
  static readonly TEXTURE_SWIZZLE_B: _GDNativeEnums.RenderingDevice.TextureSwizzle;
  /** Sample the alpha channel. */
  static readonly TEXTURE_SWIZZLE_A: _GDNativeEnums.RenderingDevice.TextureSwizzle;
  /** Represents the size of the {@link TextureSwizzle} enum. */
  static readonly TEXTURE_SWIZZLE_MAX: _GDNativeEnums.RenderingDevice.TextureSwizzle;
  // enum TextureSliceType
  /** 2-dimensional texture slice. */
  static readonly TEXTURE_SLICE_2D: _GDNativeEnums.RenderingDevice.TextureSliceType;
  /** Cubemap texture slice. */
  static readonly TEXTURE_SLICE_CUBEMAP: _GDNativeEnums.RenderingDevice.TextureSliceType;
  /** 3-dimensional texture slice. */
  static readonly TEXTURE_SLICE_3D: _GDNativeEnums.RenderingDevice.TextureSliceType;
  /** 2-dimensional texture array slice. */
  static readonly TEXTURE_SLICE_2D_ARRAY: _GDNativeEnums.RenderingDevice.TextureSliceType;
  // enum SamplerFilter
  /**
   * Nearest-neighbor sampler filtering. Sampling at higher resolutions than the source will result in a pixelated look.
   */
  static readonly SAMPLER_FILTER_NEAREST: _GDNativeEnums.RenderingDevice.SamplerFilter;
  /**
   * Bilinear sampler filtering. Sampling at higher resolutions than the source will result in a blurry look.
   */
  static readonly SAMPLER_FILTER_LINEAR: _GDNativeEnums.RenderingDevice.SamplerFilter;
  // enum SamplerRepeatMode
  /** Sample with repeating enabled. */
  static readonly SAMPLER_REPEAT_MODE_REPEAT: _GDNativeEnums.RenderingDevice.SamplerRepeatMode;
  /**
   * Sample with mirrored repeating enabled. When sampling outside the `[0.0, 1.0]` range, return a mirrored version of the sampler. This mirrored version is mirrored again if sampling further away, with the pattern repeating indefinitely.
   */
  static readonly SAMPLER_REPEAT_MODE_MIRRORED_REPEAT: _GDNativeEnums.RenderingDevice.SamplerRepeatMode;
  /**
   * Sample with repeating disabled. When sampling outside the `[0.0, 1.0]` range, return the color of the last pixel on the edge.
   */
  static readonly SAMPLER_REPEAT_MODE_CLAMP_TO_EDGE: _GDNativeEnums.RenderingDevice.SamplerRepeatMode;
  /**
   * Sample with repeating disabled. When sampling outside the `[0.0, 1.0]` range, return the specified {@link RDSamplerState.border_color}.
   */
  static readonly SAMPLER_REPEAT_MODE_CLAMP_TO_BORDER: _GDNativeEnums.RenderingDevice.SamplerRepeatMode;
  /**
   * Sample with mirrored repeating enabled, but only once. When sampling in the `[-1.0, 0.0]` range, return a mirrored version of the sampler. When sampling outside the `[-1.0, 1.0]` range, return the color of the last pixel on the edge.
   */
  static readonly SAMPLER_REPEAT_MODE_MIRROR_CLAMP_TO_EDGE: _GDNativeEnums.RenderingDevice.SamplerRepeatMode;
  /** Represents the size of the {@link SamplerRepeatMode} enum. */
  static readonly SAMPLER_REPEAT_MODE_MAX: _GDNativeEnums.RenderingDevice.SamplerRepeatMode;
  // enum SamplerBorderColor
  /**
   * Return a floating-point transparent black color when sampling outside the `[0.0, 1.0]` range. Only effective if the sampler repeat mode is {@link SAMPLER_REPEAT_MODE_CLAMP_TO_BORDER}.
   */
  static readonly SAMPLER_BORDER_COLOR_FLOAT_TRANSPARENT_BLACK: _GDNativeEnums.RenderingDevice.SamplerBorderColor;
  /**
   * Return an integer transparent black color when sampling outside the `[0.0, 1.0]` range. Only effective if the sampler repeat mode is {@link SAMPLER_REPEAT_MODE_CLAMP_TO_BORDER}.
   */
  static readonly SAMPLER_BORDER_COLOR_INT_TRANSPARENT_BLACK: _GDNativeEnums.RenderingDevice.SamplerBorderColor;
  /**
   * Return a floating-point opaque black color when sampling outside the `[0.0, 1.0]` range. Only effective if the sampler repeat mode is {@link SAMPLER_REPEAT_MODE_CLAMP_TO_BORDER}.
   */
  static readonly SAMPLER_BORDER_COLOR_FLOAT_OPAQUE_BLACK: _GDNativeEnums.RenderingDevice.SamplerBorderColor;
  /**
   * Return an integer opaque black color when sampling outside the `[0.0, 1.0]` range. Only effective if the sampler repeat mode is {@link SAMPLER_REPEAT_MODE_CLAMP_TO_BORDER}.
   */
  static readonly SAMPLER_BORDER_COLOR_INT_OPAQUE_BLACK: _GDNativeEnums.RenderingDevice.SamplerBorderColor;
  /**
   * Return a floating-point opaque white color when sampling outside the `[0.0, 1.0]` range. Only effective if the sampler repeat mode is {@link SAMPLER_REPEAT_MODE_CLAMP_TO_BORDER}.
   */
  static readonly SAMPLER_BORDER_COLOR_FLOAT_OPAQUE_WHITE: _GDNativeEnums.RenderingDevice.SamplerBorderColor;
  /**
   * Return an integer opaque white color when sampling outside the `[0.0, 1.0]` range. Only effective if the sampler repeat mode is {@link SAMPLER_REPEAT_MODE_CLAMP_TO_BORDER}.
   */
  static readonly SAMPLER_BORDER_COLOR_INT_OPAQUE_WHITE: _GDNativeEnums.RenderingDevice.SamplerBorderColor;
  /** Represents the size of the {@link SamplerBorderColor} enum. */
  static readonly SAMPLER_BORDER_COLOR_MAX: _GDNativeEnums.RenderingDevice.SamplerBorderColor;
  // enum VertexFrequency
  /**
   * Vertex attribute addressing is a function of the vertex. This is used to specify the rate at which vertex attributes are pulled from buffers.
   */
  static readonly VERTEX_FREQUENCY_VERTEX: _GDNativeEnums.RenderingDevice.VertexFrequency;
  /**
   * Vertex attribute addressing is a function of the instance index. This is used to specify the rate at which vertex attributes are pulled from buffers.
   */
  static readonly VERTEX_FREQUENCY_INSTANCE: _GDNativeEnums.RenderingDevice.VertexFrequency;
  // enum IndexBufferFormat
  /**
   * Index buffer in 16-bit unsigned integer format. This limits the maximum index that can be specified to `65535`.
   */
  static readonly INDEX_BUFFER_FORMAT_UINT16: _GDNativeEnums.RenderingDevice.IndexBufferFormat;
  /**
   * Index buffer in 32-bit unsigned integer format. This limits the maximum index that can be specified to `4294967295`.
   */
  static readonly INDEX_BUFFER_FORMAT_UINT32: _GDNativeEnums.RenderingDevice.IndexBufferFormat;
  // enum StorageBufferUsage
  static readonly STORAGE_BUFFER_USAGE_DISPATCH_INDIRECT: int;
  // enum BufferCreationBits
  /**
   * Optionally, set this flag if you wish to use {@link buffer_get_device_address} functionality. You must first check the GPU supports it:
   */
  static readonly BUFFER_CREATION_DEVICE_ADDRESS_BIT: int;
  /**
   * Set this flag so that it is created as storage. This is useful if Compute Shaders need access (for reading or writing) to the buffer, e.g. skeletal animations are processed in Compute Shaders which need access to vertex buffers, to be later consumed by vertex shaders as part of the regular rasterization pipeline.
   */
  static readonly BUFFER_CREATION_AS_STORAGE_BIT: int;
  /**
   * Allows usage of this buffer as input data for an acceleration structure build operation. You must first check that the GPU supports it:
   */
  static readonly BUFFER_CREATION_ACCELERATION_STRUCTURE_BUILD_INPUT_READ_ONLY_BIT: int;
  // enum AccelerationStructureFlagBits
  /** Allows the acceleration structure to be updated after it has been built. */
  static readonly ACCELERATION_STRUCTURE_ALLOW_UPDATE_BIT: int;
  /** Allows the acceleration structure to be compacted to reduce memory usage after it has been built. */
  static readonly ACCELERATION_STRUCTURE_ALLOW_COMPACTION_BIT: int;
  /**
   * Prioritizes ray traversal performance over build performance when building the acceleration structure.
   */
  static readonly ACCELERATION_STRUCTURE_PREFER_FAST_TRACE_BIT: int;
  /**
   * Prioritizes build performance over ray traversal performance when building the acceleration structure.
   */
  static readonly ACCELERATION_STRUCTURE_PREFER_FAST_BUILD_BIT: int;
  /**
   * Reduces the memory usage of the acceleration structure, potentially at the cost of reduced ray traversal performance.
   */
  static readonly ACCELERATION_STRUCTURE_LOW_MEMORY_BIT: int;
  // enum AccelerationStructureGeometryFlagBits
  /** An opaque geometry does not invoke the any hit shaders. */
  static readonly ACCELERATION_STRUCTURE_GEOMETRY_OPAQUE_BIT: int;
  /** This geometry only calls the any hit shader a single time for each primitive. */
  static readonly ACCELERATION_STRUCTURE_GEOMETRY_NO_DUPLICATE_ANY_HIT_INVOCATION_BIT: int;
  // enum AccelerationStructureInstanceFlagBits
  /** Disables triangle face culling for this instance during ray traversal. */
  static readonly ACCELERATION_STRUCTURE_INSTANCE_TRIANGLE_FACING_CULL_DISABLE_BIT: int;
  /** Flips the triangle facing direction for this instance during ray traversal. */
  static readonly ACCELERATION_STRUCTURE_INSTANCE_TRIANGLE_FLIP_FACING_BIT: int;
  /**
   * Forces all geometries in this instance to be treated as opaque, preventing any hit shaders from being invoked.
   */
  static readonly ACCELERATION_STRUCTURE_INSTANCE_FORCE_OPAQUE_BIT: int;
  /**
   * Forces all geometries in this instance to be treated as non-opaque, allowing any hit shaders to be invoked.
   */
  static readonly ACCELERATION_STRUCTURE_INSTANCE_FORCE_NO_OPAQUE_BIT: int;
  // enum UniformType
  /** Sampler uniform. */
  static readonly UNIFORM_TYPE_SAMPLER: _GDNativeEnums.RenderingDevice.UniformType;
  /** Sampler uniform with a texture. */
  static readonly UNIFORM_TYPE_SAMPLER_WITH_TEXTURE: _GDNativeEnums.RenderingDevice.UniformType;
  /** Texture uniform. */
  static readonly UNIFORM_TYPE_TEXTURE: _GDNativeEnums.RenderingDevice.UniformType;
  /** Image uniform. */
  static readonly UNIFORM_TYPE_IMAGE: _GDNativeEnums.RenderingDevice.UniformType;
  /** Texture buffer uniform. */
  static readonly UNIFORM_TYPE_TEXTURE_BUFFER: _GDNativeEnums.RenderingDevice.UniformType;
  /** Sampler uniform with a texture buffer. */
  static readonly UNIFORM_TYPE_SAMPLER_WITH_TEXTURE_BUFFER: _GDNativeEnums.RenderingDevice.UniformType;
  /** Image buffer uniform. */
  static readonly UNIFORM_TYPE_IMAGE_BUFFER: _GDNativeEnums.RenderingDevice.UniformType;
  /** Uniform buffer uniform. */
  static readonly UNIFORM_TYPE_UNIFORM_BUFFER: _GDNativeEnums.RenderingDevice.UniformType;
  /** Storage buffer (https://vkguide.dev/docs/chapter-4/storage_buffers/) uniform. */
  static readonly UNIFORM_TYPE_STORAGE_BUFFER: _GDNativeEnums.RenderingDevice.UniformType;
  /** Input attachment uniform. */
  static readonly UNIFORM_TYPE_INPUT_ATTACHMENT: _GDNativeEnums.RenderingDevice.UniformType;
  /**
   * Same as UNIFORM_TYPE_UNIFORM_BUFFER but for buffers created with BUFFER_CREATION_DYNAMIC_PERSISTENT_BIT.
   * **Note:** This flag is not available to GD users due to being too dangerous (i.e. wrong usage can result in visual glitches).
   * It's exposed in case GD users receive a buffer created with such flag from Godot.
   */
  static readonly UNIFORM_TYPE_UNIFORM_BUFFER_DYNAMIC: _GDNativeEnums.RenderingDevice.UniformType;
  /**
   * Same as UNIFORM_TYPE_STORAGE_BUFFER but for buffers created with BUFFER_CREATION_DYNAMIC_PERSISTENT_BIT.
   * **Note:** This flag is not available to GD users due to being too dangerous (i.e. wrong usage can result in visual glitches).
   * It's exposed in case GD users receive a buffer created with such flag from Godot.
   */
  static readonly UNIFORM_TYPE_STORAGE_BUFFER_DYNAMIC: _GDNativeEnums.RenderingDevice.UniformType;
  /** Acceleration structure uniform. */
  static readonly UNIFORM_TYPE_ACCELERATION_STRUCTURE: _GDNativeEnums.RenderingDevice.UniformType;
  /** Represents the size of the {@link UniformType} enum. */
  static readonly UNIFORM_TYPE_MAX: _GDNativeEnums.RenderingDevice.UniformType;
  // enum RenderPrimitive
  /** Point rendering primitive (with constant size, regardless of distance from camera). */
  static readonly RENDER_PRIMITIVE_POINTS: _GDNativeEnums.RenderingDevice.RenderPrimitive;
  /** Line list rendering primitive. Lines are drawn separated from each other. */
  static readonly RENDER_PRIMITIVE_LINES: _GDNativeEnums.RenderingDevice.RenderPrimitive;
  /**
   * Line list rendering primitive with adjacency. (https://registry.khronos.org/vulkan/specs/1.3-extensions/html/vkspec.html#drawing-line-lists-with-adjacency)
   * **Note:** Adjacency is only useful with geometry shaders, which Godot does not expose.
   */
  static readonly RENDER_PRIMITIVE_LINES_WITH_ADJACENCY: _GDNativeEnums.RenderingDevice.RenderPrimitive;
  /** Line strip rendering primitive. Lines drawn are connected to the previous vertex. */
  static readonly RENDER_PRIMITIVE_LINESTRIPS: _GDNativeEnums.RenderingDevice.RenderPrimitive;
  /**
   * Line strip rendering primitive with adjacency. (https://registry.khronos.org/vulkan/specs/1.3-extensions/html/vkspec.html#drawing-line-strips-with-adjacency)
   * **Note:** Adjacency is only useful with geometry shaders, which Godot does not expose.
   */
  static readonly RENDER_PRIMITIVE_LINESTRIPS_WITH_ADJACENCY: _GDNativeEnums.RenderingDevice.RenderPrimitive;
  /** Triangle list rendering primitive. Triangles are drawn separated from each other. */
  static readonly RENDER_PRIMITIVE_TRIANGLES: _GDNativeEnums.RenderingDevice.RenderPrimitive;
  /**
   * Triangle list rendering primitive with adjacency. (https://registry.khronos.org/vulkan/specs/1.3-extensions/html/vkspec.html#drawing-triangle-lists-with-adjacency)
   * **Note:** Adjacency is only useful with geometry shaders, which Godot does not expose.
   */
  static readonly RENDER_PRIMITIVE_TRIANGLES_WITH_ADJACENCY: _GDNativeEnums.RenderingDevice.RenderPrimitive;
  /** Triangle strip rendering primitive. Triangles drawn are connected to the previous triangle. */
  static readonly RENDER_PRIMITIVE_TRIANGLE_STRIPS: _GDNativeEnums.RenderingDevice.RenderPrimitive;
  /**
   * Triangle strip rendering primitive with adjacency. (https://registry.khronos.org/vulkan/specs/1.3-extensions/html/vkspec.html#drawing-triangle-strips-with-adjacency)
   * **Note:** Adjacency is only useful with geometry shaders, which Godot does not expose.
   */
  static readonly RENDER_PRIMITIVE_TRIANGLE_STRIPS_WITH_AJACENCY: _GDNativeEnums.RenderingDevice.RenderPrimitive;
  /**
   * Triangle strip rendering primitive with *primitive restart* enabled. Triangles drawn are connected to the previous triangle, but a primitive restart index can be specified before drawing to create a second triangle strip after the specified index.
   * **Note:** Only compatible with indexed draws.
   */
  static readonly RENDER_PRIMITIVE_TRIANGLE_STRIPS_WITH_RESTART_INDEX: _GDNativeEnums.RenderingDevice.RenderPrimitive;
  /**
   * Tessellation patch rendering primitive. Only useful with tessellation shaders, which can be used to deform these patches.
   */
  static readonly RENDER_PRIMITIVE_TESSELATION_PATCH: _GDNativeEnums.RenderingDevice.RenderPrimitive;
  /** Represents the size of the {@link RenderPrimitive} enum. */
  static readonly RENDER_PRIMITIVE_MAX: _GDNativeEnums.RenderingDevice.RenderPrimitive;
  // enum PolygonCullMode
  /** Do not use polygon front face or backface culling. */
  static readonly POLYGON_CULL_DISABLED: _GDNativeEnums.RenderingDevice.PolygonCullMode;
  /** Use polygon frontface culling (faces pointing towards the camera are hidden). */
  static readonly POLYGON_CULL_FRONT: _GDNativeEnums.RenderingDevice.PolygonCullMode;
  /** Use polygon backface culling (faces pointing away from the camera are hidden). */
  static readonly POLYGON_CULL_BACK: _GDNativeEnums.RenderingDevice.PolygonCullMode;
  // enum PolygonFrontFace
  /** Clockwise winding order to determine which face of a polygon is its front face. */
  static readonly POLYGON_FRONT_FACE_CLOCKWISE: _GDNativeEnums.RenderingDevice.PolygonFrontFace;
  /** Counter-clockwise winding order to determine which face of a polygon is its front face. */
  static readonly POLYGON_FRONT_FACE_COUNTER_CLOCKWISE: _GDNativeEnums.RenderingDevice.PolygonFrontFace;
  // enum StencilOperation
  /** Keep the current stencil value. */
  static readonly STENCIL_OP_KEEP: _GDNativeEnums.RenderingDevice.StencilOperation;
  /** Set the stencil value to `0`. */
  static readonly STENCIL_OP_ZERO: _GDNativeEnums.RenderingDevice.StencilOperation;
  /** Replace the existing stencil value with the new one. */
  static readonly STENCIL_OP_REPLACE: _GDNativeEnums.RenderingDevice.StencilOperation;
  /**
   * Increment the existing stencil value and clamp to the maximum representable unsigned value if reached. Stencil bits are considered as an unsigned integer.
   */
  static readonly STENCIL_OP_INCREMENT_AND_CLAMP: _GDNativeEnums.RenderingDevice.StencilOperation;
  /**
   * Decrement the existing stencil value and clamp to the minimum value if reached. Stencil bits are considered as an unsigned integer.
   */
  static readonly STENCIL_OP_DECREMENT_AND_CLAMP: _GDNativeEnums.RenderingDevice.StencilOperation;
  /** Bitwise-invert the existing stencil value. */
  static readonly STENCIL_OP_INVERT: _GDNativeEnums.RenderingDevice.StencilOperation;
  /**
   * Increment the stencil value and wrap around to `0` if reaching the maximum representable unsigned. Stencil bits are considered as an unsigned integer.
   */
  static readonly STENCIL_OP_INCREMENT_AND_WRAP: _GDNativeEnums.RenderingDevice.StencilOperation;
  /**
   * Decrement the stencil value and wrap around to the maximum representable unsigned if reaching the minimum. Stencil bits are considered as an unsigned integer.
   */
  static readonly STENCIL_OP_DECREMENT_AND_WRAP: _GDNativeEnums.RenderingDevice.StencilOperation;
  /** Represents the size of the {@link StencilOperation} enum. */
  static readonly STENCIL_OP_MAX: _GDNativeEnums.RenderingDevice.StencilOperation;
  // enum CompareOperator
  /** "Never" comparison (opposite of {@link COMPARE_OP_ALWAYS}). */
  static readonly COMPARE_OP_NEVER: _GDNativeEnums.RenderingDevice.CompareOperator;
  /** "Less than" comparison. */
  static readonly COMPARE_OP_LESS: _GDNativeEnums.RenderingDevice.CompareOperator;
  /** "Equal" comparison. */
  static readonly COMPARE_OP_EQUAL: _GDNativeEnums.RenderingDevice.CompareOperator;
  /** "Less than or equal" comparison. */
  static readonly COMPARE_OP_LESS_OR_EQUAL: _GDNativeEnums.RenderingDevice.CompareOperator;
  /** "Greater than" comparison. */
  static readonly COMPARE_OP_GREATER: _GDNativeEnums.RenderingDevice.CompareOperator;
  /** "Not equal" comparison. */
  static readonly COMPARE_OP_NOT_EQUAL: _GDNativeEnums.RenderingDevice.CompareOperator;
  /** "Greater than or equal" comparison. */
  static readonly COMPARE_OP_GREATER_OR_EQUAL: _GDNativeEnums.RenderingDevice.CompareOperator;
  /** "Always" comparison (opposite of {@link COMPARE_OP_NEVER}). */
  static readonly COMPARE_OP_ALWAYS: _GDNativeEnums.RenderingDevice.CompareOperator;
  /** Represents the size of the {@link CompareOperator} enum. */
  static readonly COMPARE_OP_MAX: _GDNativeEnums.RenderingDevice.CompareOperator;
  // enum LogicOperation
  /** Clear logic operation (result is always `0`). See also {@link LOGIC_OP_SET}. */
  static readonly LOGIC_OP_CLEAR: _GDNativeEnums.RenderingDevice.LogicOperation;
  /** AND logic operation. */
  static readonly LOGIC_OP_AND: _GDNativeEnums.RenderingDevice.LogicOperation;
  /**
   * AND logic operation with the *destination* operand being inverted. See also {@link LOGIC_OP_AND_INVERTED}.
   */
  static readonly LOGIC_OP_AND_REVERSE: _GDNativeEnums.RenderingDevice.LogicOperation;
  /**
   * Copy logic operation (keeps the *source* value as-is). See also {@link LOGIC_OP_COPY_INVERTED} and {@link LOGIC_OP_NO_OP}.
   */
  static readonly LOGIC_OP_COPY: _GDNativeEnums.RenderingDevice.LogicOperation;
  /**
   * AND logic operation with the *source* operand being inverted. See also {@link LOGIC_OP_AND_REVERSE}.
   */
  static readonly LOGIC_OP_AND_INVERTED: _GDNativeEnums.RenderingDevice.LogicOperation;
  /** No-op logic operation (keeps the *destination* value as-is). See also {@link LOGIC_OP_COPY}. */
  static readonly LOGIC_OP_NO_OP: _GDNativeEnums.RenderingDevice.LogicOperation;
  /** Exclusive or (XOR) logic operation. */
  static readonly LOGIC_OP_XOR: _GDNativeEnums.RenderingDevice.LogicOperation;
  /** OR logic operation. */
  static readonly LOGIC_OP_OR: _GDNativeEnums.RenderingDevice.LogicOperation;
  /** Not-OR (NOR) logic operation. */
  static readonly LOGIC_OP_NOR: _GDNativeEnums.RenderingDevice.LogicOperation;
  /** Not-XOR (XNOR) logic operation. */
  static readonly LOGIC_OP_EQUIVALENT: _GDNativeEnums.RenderingDevice.LogicOperation;
  /** Invert logic operation. */
  static readonly LOGIC_OP_INVERT: _GDNativeEnums.RenderingDevice.LogicOperation;
  /**
   * OR logic operation with the *destination* operand being inverted. See also {@link LOGIC_OP_OR_REVERSE}.
   */
  static readonly LOGIC_OP_OR_REVERSE: _GDNativeEnums.RenderingDevice.LogicOperation;
  /** NOT logic operation (inverts the value). See also {@link LOGIC_OP_COPY}. */
  static readonly LOGIC_OP_COPY_INVERTED: _GDNativeEnums.RenderingDevice.LogicOperation;
  /** OR logic operation with the *source* operand being inverted. See also {@link LOGIC_OP_OR_REVERSE}. */
  static readonly LOGIC_OP_OR_INVERTED: _GDNativeEnums.RenderingDevice.LogicOperation;
  /** Not-AND (NAND) logic operation. */
  static readonly LOGIC_OP_NAND: _GDNativeEnums.RenderingDevice.LogicOperation;
  /** SET logic operation (result is always `1`). See also {@link LOGIC_OP_CLEAR}. */
  static readonly LOGIC_OP_SET: _GDNativeEnums.RenderingDevice.LogicOperation;
  /** Represents the size of the {@link LogicOperation} enum. */
  static readonly LOGIC_OP_MAX: _GDNativeEnums.RenderingDevice.LogicOperation;
  // enum BlendFactor
  /** Constant `0.0` blend factor. */
  static readonly BLEND_FACTOR_ZERO: _GDNativeEnums.RenderingDevice.BlendFactor;
  /** Constant `1.0` blend factor. */
  static readonly BLEND_FACTOR_ONE: _GDNativeEnums.RenderingDevice.BlendFactor;
  /** Color blend factor is `source color`. Alpha blend factor is `source alpha`. */
  static readonly BLEND_FACTOR_SRC_COLOR: _GDNativeEnums.RenderingDevice.BlendFactor;
  /** Color blend factor is `1.0 - source color`. Alpha blend factor is `1.0 - source alpha`. */
  static readonly BLEND_FACTOR_ONE_MINUS_SRC_COLOR: _GDNativeEnums.RenderingDevice.BlendFactor;
  /** Color blend factor is `destination color`. Alpha blend factor is `destination alpha`. */
  static readonly BLEND_FACTOR_DST_COLOR: _GDNativeEnums.RenderingDevice.BlendFactor;
  /** Color blend factor is `1.0 - destination color`. Alpha blend factor is `1.0 - destination alpha`. */
  static readonly BLEND_FACTOR_ONE_MINUS_DST_COLOR: _GDNativeEnums.RenderingDevice.BlendFactor;
  /** Color and alpha blend factor is `source alpha`. */
  static readonly BLEND_FACTOR_SRC_ALPHA: _GDNativeEnums.RenderingDevice.BlendFactor;
  /** Color and alpha blend factor is `1.0 - source alpha`. */
  static readonly BLEND_FACTOR_ONE_MINUS_SRC_ALPHA: _GDNativeEnums.RenderingDevice.BlendFactor;
  /** Color and alpha blend factor is `destination alpha`. */
  static readonly BLEND_FACTOR_DST_ALPHA: _GDNativeEnums.RenderingDevice.BlendFactor;
  /** Color and alpha blend factor is `1.0 - destination alpha`. */
  static readonly BLEND_FACTOR_ONE_MINUS_DST_ALPHA: _GDNativeEnums.RenderingDevice.BlendFactor;
  /**
   * Color blend factor is `blend constant color`. Alpha blend factor is `blend constant alpha` (see {@link draw_list_set_blend_constants}).
   */
  static readonly BLEND_FACTOR_CONSTANT_COLOR: _GDNativeEnums.RenderingDevice.BlendFactor;
  /**
   * Color blend factor is `1.0 - blend constant color`. Alpha blend factor is `1.0 - blend constant alpha` (see {@link draw_list_set_blend_constants}).
   */
  static readonly BLEND_FACTOR_ONE_MINUS_CONSTANT_COLOR: _GDNativeEnums.RenderingDevice.BlendFactor;
  /** Color and alpha blend factor is `blend constant alpha` (see {@link draw_list_set_blend_constants}). */
  static readonly BLEND_FACTOR_CONSTANT_ALPHA: _GDNativeEnums.RenderingDevice.BlendFactor;
  /**
   * Color and alpha blend factor is `1.0 - blend constant alpha` (see {@link draw_list_set_blend_constants}).
   */
  static readonly BLEND_FACTOR_ONE_MINUS_CONSTANT_ALPHA: _GDNativeEnums.RenderingDevice.BlendFactor;
  /** Color blend factor is `min(source alpha, 1.0 - destination alpha)`. Alpha blend factor is `1.0`. */
  static readonly BLEND_FACTOR_SRC_ALPHA_SATURATE: _GDNativeEnums.RenderingDevice.BlendFactor;
  /**
   * Color blend factor is `second source color`. Alpha blend factor is `second source alpha`. Only relevant for dual-source blending.
   */
  static readonly BLEND_FACTOR_SRC1_COLOR: _GDNativeEnums.RenderingDevice.BlendFactor;
  /**
   * Color blend factor is `1.0 - second source color`. Alpha blend factor is `1.0 - second source alpha`. Only relevant for dual-source blending.
   */
  static readonly BLEND_FACTOR_ONE_MINUS_SRC1_COLOR: _GDNativeEnums.RenderingDevice.BlendFactor;
  /** Color and alpha blend factor is `second source alpha`. Only relevant for dual-source blending. */
  static readonly BLEND_FACTOR_SRC1_ALPHA: _GDNativeEnums.RenderingDevice.BlendFactor;
  /**
   * Color and alpha blend factor is `1.0 - second source alpha`. Only relevant for dual-source blending.
   */
  static readonly BLEND_FACTOR_ONE_MINUS_SRC1_ALPHA: _GDNativeEnums.RenderingDevice.BlendFactor;
  /** Represents the size of the {@link BlendFactor} enum. */
  static readonly BLEND_FACTOR_MAX: _GDNativeEnums.RenderingDevice.BlendFactor;
  // enum BlendOperation
  /** Additive blending operation (`source + destination`). */
  static readonly BLEND_OP_ADD: _GDNativeEnums.RenderingDevice.BlendOperation;
  /** Subtractive blending operation (`source - destination`). */
  static readonly BLEND_OP_SUBTRACT: _GDNativeEnums.RenderingDevice.BlendOperation;
  /** Reverse subtractive blending operation (`destination - source`). */
  static readonly BLEND_OP_REVERSE_SUBTRACT: _GDNativeEnums.RenderingDevice.BlendOperation;
  /** Minimum blending operation (keep the lowest value of the two). */
  static readonly BLEND_OP_MINIMUM: _GDNativeEnums.RenderingDevice.BlendOperation;
  /** Maximum blending operation (keep the highest value of the two). */
  static readonly BLEND_OP_MAXIMUM: _GDNativeEnums.RenderingDevice.BlendOperation;
  /** Represents the size of the {@link BlendOperation} enum. */
  static readonly BLEND_OP_MAX: _GDNativeEnums.RenderingDevice.BlendOperation;
  // enum PipelineDynamicStateFlags
  /** Allows dynamically changing the width of rendering lines. */
  static readonly DYNAMIC_STATE_LINE_WIDTH: int;
  /** Allows dynamically changing the depth bias. */
  static readonly DYNAMIC_STATE_DEPTH_BIAS: int;
  static readonly DYNAMIC_STATE_BLEND_CONSTANTS: int;
  static readonly DYNAMIC_STATE_DEPTH_BOUNDS: int;
  static readonly DYNAMIC_STATE_STENCIL_COMPARE_MASK: int;
  static readonly DYNAMIC_STATE_STENCIL_WRITE_MASK: int;
  static readonly DYNAMIC_STATE_STENCIL_REFERENCE: int;
  // enum InitialAction
  /** Load the previous contents of the framebuffer. */
  static readonly INITIAL_ACTION_LOAD: _GDNativeEnums.RenderingDevice.InitialAction;
  /** Clear the whole framebuffer or its specified region. */
  static readonly INITIAL_ACTION_CLEAR: _GDNativeEnums.RenderingDevice.InitialAction;
  /**
   * Ignore the previous contents of the framebuffer. This is the fastest option if you'll overwrite all of the pixels and don't need to read any of them.
   */
  static readonly INITIAL_ACTION_DISCARD: _GDNativeEnums.RenderingDevice.InitialAction;
  /** Represents the size of the {@link InitialAction} enum. */
  static readonly INITIAL_ACTION_MAX: _GDNativeEnums.RenderingDevice.InitialAction;
  static readonly INITIAL_ACTION_CLEAR_REGION: _GDNativeEnums.RenderingDevice.InitialAction;
  static readonly INITIAL_ACTION_CLEAR_REGION_CONTINUE: _GDNativeEnums.RenderingDevice.InitialAction;
  static readonly INITIAL_ACTION_KEEP: _GDNativeEnums.RenderingDevice.InitialAction;
  static readonly INITIAL_ACTION_DROP: _GDNativeEnums.RenderingDevice.InitialAction;
  static readonly INITIAL_ACTION_CONTINUE: _GDNativeEnums.RenderingDevice.InitialAction;
  // enum FinalAction
  /** Store the result of the draw list in the framebuffer. This is generally what you want to do. */
  static readonly FINAL_ACTION_STORE: _GDNativeEnums.RenderingDevice.FinalAction;
  /**
   * Discard the contents of the framebuffer. This is the fastest option if you don't need to use the results of the draw list.
   */
  static readonly FINAL_ACTION_DISCARD: _GDNativeEnums.RenderingDevice.FinalAction;
  /** Represents the size of the {@link FinalAction} enum. */
  static readonly FINAL_ACTION_MAX: _GDNativeEnums.RenderingDevice.FinalAction;
  static readonly FINAL_ACTION_READ: _GDNativeEnums.RenderingDevice.FinalAction;
  static readonly FINAL_ACTION_CONTINUE: _GDNativeEnums.RenderingDevice.FinalAction;
  // enum ShaderStage
  /**
   * Vertex shader stage. This can be used to manipulate vertices from a shader (but not create new vertices).
   */
  static readonly SHADER_STAGE_VERTEX: _GDNativeEnums.RenderingDevice.ShaderStage;
  /**
   * Fragment shader stage (called "pixel shader" in Direct3D). This can be used to manipulate pixels from a shader.
   */
  static readonly SHADER_STAGE_FRAGMENT: _GDNativeEnums.RenderingDevice.ShaderStage;
  /** Tessellation control shader stage. This can be used to create additional geometry from a shader. */
  static readonly SHADER_STAGE_TESSELATION_CONTROL: _GDNativeEnums.RenderingDevice.ShaderStage;
  /** Tessellation evaluation shader stage. This can be used to create additional geometry from a shader. */
  static readonly SHADER_STAGE_TESSELATION_EVALUATION: _GDNativeEnums.RenderingDevice.ShaderStage;
  /**
   * Compute shader stage. This can be used to run arbitrary computing tasks in a shader, performing them on the GPU instead of the CPU.
   */
  static readonly SHADER_STAGE_COMPUTE: _GDNativeEnums.RenderingDevice.ShaderStage;
  /** Ray generation shader stage. This can be used to generate primary rays. */
  static readonly SHADER_STAGE_RAYGEN: _GDNativeEnums.RenderingDevice.ShaderStage;
  /**
   * Any hit shader stage. Invoked when ray intersections are not opaque. This can be used to specify what happens when a ray hits any of the geometry in the scene.
   */
  static readonly SHADER_STAGE_ANY_HIT: _GDNativeEnums.RenderingDevice.ShaderStage;
  /**
   * Closest hit shader stage. This can be used to specify what happens when a ray hits the closest geometry in the scene.
   */
  static readonly SHADER_STAGE_CLOSEST_HIT: _GDNativeEnums.RenderingDevice.ShaderStage;
  /**
   * Miss shader stage. This can be used to specify what happens if a ray does not hit anything in the scene.
   */
  static readonly SHADER_STAGE_MISS: _GDNativeEnums.RenderingDevice.ShaderStage;
  /**
   * Intersection shader stage. The intersection shader for triangles is built-in. This can be used to compute ray intersections with primitives that are not triangles.
   */
  static readonly SHADER_STAGE_INTERSECTION: _GDNativeEnums.RenderingDevice.ShaderStage;
  /** Represents the size of the {@link ShaderStage} enum. */
  static readonly SHADER_STAGE_MAX: _GDNativeEnums.RenderingDevice.ShaderStage;
  /** Vertex shader stage bit (see also {@link SHADER_STAGE_VERTEX}). */
  static readonly SHADER_STAGE_VERTEX_BIT: _GDNativeEnums.RenderingDevice.ShaderStage;
  /** Fragment shader stage bit (see also {@link SHADER_STAGE_FRAGMENT}). */
  static readonly SHADER_STAGE_FRAGMENT_BIT: _GDNativeEnums.RenderingDevice.ShaderStage;
  /** Tessellation control shader stage bit (see also {@link SHADER_STAGE_TESSELATION_CONTROL}). */
  static readonly SHADER_STAGE_TESSELATION_CONTROL_BIT: _GDNativeEnums.RenderingDevice.ShaderStage;
  /** Tessellation evaluation shader stage bit (see also {@link SHADER_STAGE_TESSELATION_EVALUATION}). */
  static readonly SHADER_STAGE_TESSELATION_EVALUATION_BIT: _GDNativeEnums.RenderingDevice.ShaderStage;
  /** Compute shader stage bit (see also {@link SHADER_STAGE_COMPUTE}). */
  static readonly SHADER_STAGE_COMPUTE_BIT: _GDNativeEnums.RenderingDevice.ShaderStage;
  /** Ray generation shader stage bit (see also {@link SHADER_STAGE_RAYGEN}). */
  static readonly SHADER_STAGE_RAYGEN_BIT: _GDNativeEnums.RenderingDevice.ShaderStage;
  /** Any hit shader stage bit (see also {@link SHADER_STAGE_ANY_HIT}). */
  static readonly SHADER_STAGE_ANY_HIT_BIT: _GDNativeEnums.RenderingDevice.ShaderStage;
  /** Closest hit shader stage bit (see also {@link SHADER_STAGE_CLOSEST_HIT}). */
  static readonly SHADER_STAGE_CLOSEST_HIT_BIT: _GDNativeEnums.RenderingDevice.ShaderStage;
  /** Miss shader stage bit (see also {@link SHADER_STAGE_MISS}). */
  static readonly SHADER_STAGE_MISS_BIT: _GDNativeEnums.RenderingDevice.ShaderStage;
  /** Intersection shader stage bit (see also {@link SHADER_STAGE_INTERSECTION}). */
  static readonly SHADER_STAGE_INTERSECTION_BIT: _GDNativeEnums.RenderingDevice.ShaderStage;
  // enum ShaderLanguage
  /**
   * Khronos' GLSL shading language (used natively by OpenGL and Vulkan). This is the language used for core Godot shaders.
   */
  static readonly SHADER_LANGUAGE_GLSL: _GDNativeEnums.RenderingDevice.ShaderLanguage;
  /**
   * Microsoft's High-Level Shading Language (used natively by Direct3D, but can also be used in Vulkan).
   */
  static readonly SHADER_LANGUAGE_HLSL: _GDNativeEnums.RenderingDevice.ShaderLanguage;
  // enum PipelineSpecializationConstantType
  /** Boolean specialization constant. */
  static readonly PIPELINE_SPECIALIZATION_CONSTANT_TYPE_BOOL: _GDNativeEnums.RenderingDevice.PipelineSpecializationConstantType;
  /** Integer specialization constant. */
  static readonly PIPELINE_SPECIALIZATION_CONSTANT_TYPE_INT: _GDNativeEnums.RenderingDevice.PipelineSpecializationConstantType;
  /** Floating-point specialization constant. */
  static readonly PIPELINE_SPECIALIZATION_CONSTANT_TYPE_FLOAT: _GDNativeEnums.RenderingDevice.PipelineSpecializationConstantType;
  // enum Features
  /** Support for MetalFX spatial upscaling. */
  static readonly SUPPORTS_METALFX_SPATIAL: _GDNativeEnums.RenderingDevice.Features;
  /** Support for MetalFX temporal upscaling. */
  static readonly SUPPORTS_METALFX_TEMPORAL: _GDNativeEnums.RenderingDevice.Features;
  /** Features support for buffer device address extension. */
  static readonly SUPPORTS_BUFFER_DEVICE_ADDRESS: _GDNativeEnums.RenderingDevice.Features;
  /** Support for 32-bit image atomic operations. */
  static readonly SUPPORTS_IMAGE_ATOMIC_32_BIT: _GDNativeEnums.RenderingDevice.Features;
  /**
   * Support for ray query extension.
   * **Note:** This is currently only supported when using Vulkan. This is not supported on macOS and iOS (even on hardware supporting raytracing) due to MoltenVK limitations.
   */
  static readonly SUPPORTS_RAY_QUERY: _GDNativeEnums.RenderingDevice.Features;
  /**
   * Support for raytracing pipeline extension.
   * **Note:** This is currently only supported when using Vulkan. This is not supported on macOS and iOS (even on hardware supporting raytracing) due to MoltenVK limitations.
   */
  static readonly SUPPORTS_RAYTRACING_PIPELINE: _GDNativeEnums.RenderingDevice.Features;
  /** Support for high dynamic range (HDR) output. */
  static readonly SUPPORTS_HDR_OUTPUT: _GDNativeEnums.RenderingDevice.Features;
  /**
   * Support for rasterization rate maps. The current implementation targets Metal on Apple platforms. This allows for foveated rendering, which is used by the visionOS XR module.
   */
  static readonly SUPPORTS_RASTERIZATION_RATE_MAP: _GDNativeEnums.RenderingDevice.Features;
  // enum Limit
  /** Maximum number of uniform sets that can be bound at a given time. */
  static readonly LIMIT_MAX_BOUND_UNIFORM_SETS: _GDNativeEnums.RenderingDevice.Limit;
  /** Maximum number of color framebuffer attachments that can be used at a given time. */
  static readonly LIMIT_MAX_FRAMEBUFFER_COLOR_ATTACHMENTS: _GDNativeEnums.RenderingDevice.Limit;
  /** Maximum number of textures that can be used per uniform set. */
  static readonly LIMIT_MAX_TEXTURES_PER_UNIFORM_SET: _GDNativeEnums.RenderingDevice.Limit;
  /** Maximum number of samplers that can be used per uniform set. */
  static readonly LIMIT_MAX_SAMPLERS_PER_UNIFORM_SET: _GDNativeEnums.RenderingDevice.Limit;
  /**
   * Maximum number of storage buffers (https://vkguide.dev/docs/chapter-4/storage_buffers/) per uniform set.
   */
  static readonly LIMIT_MAX_STORAGE_BUFFERS_PER_UNIFORM_SET: _GDNativeEnums.RenderingDevice.Limit;
  /** Maximum number of storage images per uniform set. */
  static readonly LIMIT_MAX_STORAGE_IMAGES_PER_UNIFORM_SET: _GDNativeEnums.RenderingDevice.Limit;
  /** Maximum number of uniform buffers per uniform set. */
  static readonly LIMIT_MAX_UNIFORM_BUFFERS_PER_UNIFORM_SET: _GDNativeEnums.RenderingDevice.Limit;
  /** Maximum index for an indexed draw command. */
  static readonly LIMIT_MAX_DRAW_INDEXED_INDEX: _GDNativeEnums.RenderingDevice.Limit;
  /** Maximum height of a framebuffer (in pixels). */
  static readonly LIMIT_MAX_FRAMEBUFFER_HEIGHT: _GDNativeEnums.RenderingDevice.Limit;
  /** Maximum width of a framebuffer (in pixels). */
  static readonly LIMIT_MAX_FRAMEBUFFER_WIDTH: _GDNativeEnums.RenderingDevice.Limit;
  /** Maximum number of texture array layers. */
  static readonly LIMIT_MAX_TEXTURE_ARRAY_LAYERS: _GDNativeEnums.RenderingDevice.Limit;
  /** Maximum supported 1-dimensional texture size (in pixels on a single axis). */
  static readonly LIMIT_MAX_TEXTURE_SIZE_1D: _GDNativeEnums.RenderingDevice.Limit;
  /** Maximum supported 2-dimensional texture size (in pixels on a single axis). */
  static readonly LIMIT_MAX_TEXTURE_SIZE_2D: _GDNativeEnums.RenderingDevice.Limit;
  /** Maximum supported 3-dimensional texture size (in pixels on a single axis). */
  static readonly LIMIT_MAX_TEXTURE_SIZE_3D: _GDNativeEnums.RenderingDevice.Limit;
  /** Maximum supported cubemap texture size (in pixels on a single axis of a single face). */
  static readonly LIMIT_MAX_TEXTURE_SIZE_CUBE: _GDNativeEnums.RenderingDevice.Limit;
  /** Maximum number of textures per shader stage. */
  static readonly LIMIT_MAX_TEXTURES_PER_SHADER_STAGE: _GDNativeEnums.RenderingDevice.Limit;
  /** Maximum number of samplers per shader stage. */
  static readonly LIMIT_MAX_SAMPLERS_PER_SHADER_STAGE: _GDNativeEnums.RenderingDevice.Limit;
  /**
   * Maximum number of storage buffers (https://vkguide.dev/docs/chapter-4/storage_buffers/) per shader stage.
   */
  static readonly LIMIT_MAX_STORAGE_BUFFERS_PER_SHADER_STAGE: _GDNativeEnums.RenderingDevice.Limit;
  /** Maximum number of storage images per shader stage. */
  static readonly LIMIT_MAX_STORAGE_IMAGES_PER_SHADER_STAGE: _GDNativeEnums.RenderingDevice.Limit;
  /** Maximum number of uniform buffers per uniform set. */
  static readonly LIMIT_MAX_UNIFORM_BUFFERS_PER_SHADER_STAGE: _GDNativeEnums.RenderingDevice.Limit;
  /**
   * Maximum size of a push constant. A lot of devices are limited to 128 bytes, so try to avoid exceeding 128 bytes in push constants to ensure compatibility even if your GPU is reporting a higher value.
   */
  static readonly LIMIT_MAX_PUSH_CONSTANT_SIZE: _GDNativeEnums.RenderingDevice.Limit;
  /** Maximum size of a uniform buffer. */
  static readonly LIMIT_MAX_UNIFORM_BUFFER_SIZE: _GDNativeEnums.RenderingDevice.Limit;
  /** Maximum vertex input attribute offset. */
  static readonly LIMIT_MAX_VERTEX_INPUT_ATTRIBUTE_OFFSET: _GDNativeEnums.RenderingDevice.Limit;
  /** Maximum number of vertex input attributes. */
  static readonly LIMIT_MAX_VERTEX_INPUT_ATTRIBUTES: _GDNativeEnums.RenderingDevice.Limit;
  /** Maximum number of vertex input bindings. */
  static readonly LIMIT_MAX_VERTEX_INPUT_BINDINGS: _GDNativeEnums.RenderingDevice.Limit;
  /** Maximum vertex input binding stride. */
  static readonly LIMIT_MAX_VERTEX_INPUT_BINDING_STRIDE: _GDNativeEnums.RenderingDevice.Limit;
  /** Minimum uniform buffer offset alignment. */
  static readonly LIMIT_MIN_UNIFORM_BUFFER_OFFSET_ALIGNMENT: _GDNativeEnums.RenderingDevice.Limit;
  /** Maximum shared memory size for compute shaders. */
  static readonly LIMIT_MAX_COMPUTE_SHARED_MEMORY_SIZE: _GDNativeEnums.RenderingDevice.Limit;
  /** Maximum number of workgroups for compute shaders on the X axis. */
  static readonly LIMIT_MAX_COMPUTE_WORKGROUP_COUNT_X: _GDNativeEnums.RenderingDevice.Limit;
  /** Maximum number of workgroups for compute shaders on the Y axis. */
  static readonly LIMIT_MAX_COMPUTE_WORKGROUP_COUNT_Y: _GDNativeEnums.RenderingDevice.Limit;
  /** Maximum number of workgroups for compute shaders on the Z axis. */
  static readonly LIMIT_MAX_COMPUTE_WORKGROUP_COUNT_Z: _GDNativeEnums.RenderingDevice.Limit;
  /** Maximum number of workgroup invocations for compute shaders. */
  static readonly LIMIT_MAX_COMPUTE_WORKGROUP_INVOCATIONS: _GDNativeEnums.RenderingDevice.Limit;
  /** Maximum workgroup size for compute shaders on the X axis. */
  static readonly LIMIT_MAX_COMPUTE_WORKGROUP_SIZE_X: _GDNativeEnums.RenderingDevice.Limit;
  /** Maximum workgroup size for compute shaders on the Y axis. */
  static readonly LIMIT_MAX_COMPUTE_WORKGROUP_SIZE_Y: _GDNativeEnums.RenderingDevice.Limit;
  /** Maximum workgroup size for compute shaders on the Z axis. */
  static readonly LIMIT_MAX_COMPUTE_WORKGROUP_SIZE_Z: _GDNativeEnums.RenderingDevice.Limit;
  /** Maximum viewport width (in pixels). */
  static readonly LIMIT_MAX_VIEWPORT_DIMENSIONS_X: _GDNativeEnums.RenderingDevice.Limit;
  /** Maximum viewport height (in pixels). */
  static readonly LIMIT_MAX_VIEWPORT_DIMENSIONS_Y: _GDNativeEnums.RenderingDevice.Limit;
  /**
   * Returns the smallest value for {@link ProjectSettings.rendering/scaling_3d/scale} when using the MetalFX temporal upscaler.
   * **Note:** The returned value is multiplied by a factor of `1000000` to preserve 6 digits of precision. It must be divided by `1000000.0` to convert the value to a floating point number.
   */
  static readonly LIMIT_METALFX_TEMPORAL_SCALER_MIN_SCALE: _GDNativeEnums.RenderingDevice.Limit;
  /**
   * Returns the largest value for {@link ProjectSettings.rendering/scaling_3d/scale} when using the MetalFX temporal upscaler.
   * **Note:** The returned value is multiplied by a factor of `1000000` to preserve 6 digits of precision. It must be divided by `1000000.0` to convert the value to a floating point number.
   */
  static readonly LIMIT_METALFX_TEMPORAL_SCALER_MAX_SCALE: _GDNativeEnums.RenderingDevice.Limit;
  // enum MemoryType
  /** Memory taken by textures. */
  static readonly MEMORY_TEXTURES: _GDNativeEnums.RenderingDevice.MemoryType;
  /** Memory taken by buffers. */
  static readonly MEMORY_BUFFERS: _GDNativeEnums.RenderingDevice.MemoryType;
  /**
   * Total memory taken. This is greater than the sum of {@link MEMORY_TEXTURES} and {@link MEMORY_BUFFERS}, as it also includes miscellaneous memory usage.
   */
  static readonly MEMORY_TOTAL: _GDNativeEnums.RenderingDevice.MemoryType;
  // enum BreadcrumbMarker
  /** No breadcrumb marker will be added. */
  static readonly NONE: _GDNativeEnums.RenderingDevice.BreadcrumbMarker;
  /**
   * During a GPU crash in dev or debug mode, Godot's error message will include `"REFLECTION_PROBES"` for added context as to when the crash occurred.
   */
  static readonly REFLECTION_PROBES: _GDNativeEnums.RenderingDevice.BreadcrumbMarker;
  /**
   * During a GPU crash in dev or debug mode, Godot's error message will include `"SKY_PASS"` for added context as to when the crash occurred.
   */
  static readonly SKY_PASS: _GDNativeEnums.RenderingDevice.BreadcrumbMarker;
  /**
   * During a GPU crash in dev or debug mode, Godot's error message will include `"LIGHTMAPPER_PASS"` for added context as to when the crash occurred.
   */
  static readonly LIGHTMAPPER_PASS: _GDNativeEnums.RenderingDevice.BreadcrumbMarker;
  /**
   * During a GPU crash in dev or debug mode, Godot's error message will include `"SHADOW_PASS_DIRECTIONAL"` for added context as to when the crash occurred.
   */
  static readonly SHADOW_PASS_DIRECTIONAL: _GDNativeEnums.RenderingDevice.BreadcrumbMarker;
  /**
   * During a GPU crash in dev or debug mode, Godot's error message will include `"SHADOW_PASS_CUBE"` for added context as to when the crash occurred.
   */
  static readonly SHADOW_PASS_CUBE: _GDNativeEnums.RenderingDevice.BreadcrumbMarker;
  /**
   * During a GPU crash in dev or debug mode, Godot's error message will include `"OPAQUE_PASS"` for added context as to when the crash occurred.
   */
  static readonly OPAQUE_PASS: _GDNativeEnums.RenderingDevice.BreadcrumbMarker;
  /**
   * During a GPU crash in dev or debug mode, Godot's error message will include `"ALPHA_PASS"` for added context as to when the crash occurred.
   */
  static readonly ALPHA_PASS: _GDNativeEnums.RenderingDevice.BreadcrumbMarker;
  /**
   * During a GPU crash in dev or debug mode, Godot's error message will include `"TRANSPARENT_PASS"` for added context as to when the crash occurred.
   */
  static readonly TRANSPARENT_PASS: _GDNativeEnums.RenderingDevice.BreadcrumbMarker;
  /**
   * During a GPU crash in dev or debug mode, Godot's error message will include `"POST_PROCESSING_PASS"` for added context as to when the crash occurred.
   */
  static readonly POST_PROCESSING_PASS: _GDNativeEnums.RenderingDevice.BreadcrumbMarker;
  /**
   * During a GPU crash in dev or debug mode, Godot's error message will include `"BLIT_PASS"` for added context as to when the crash occurred.
   */
  static readonly BLIT_PASS: _GDNativeEnums.RenderingDevice.BreadcrumbMarker;
  /**
   * During a GPU crash in dev or debug mode, Godot's error message will include `"UI_PASS"` for added context as to when the crash occurred.
   */
  static readonly UI_PASS: _GDNativeEnums.RenderingDevice.BreadcrumbMarker;
  /**
   * During a GPU crash in dev or debug mode, Godot's error message will include `"DEBUG_PASS"` for added context as to when the crash occurred.
   */
  static readonly DEBUG_PASS: _GDNativeEnums.RenderingDevice.BreadcrumbMarker;
  // enum DrawFlags
  /** Do not clear or ignore any attachments. */
  static readonly DRAW_DEFAULT_ALL: int;
  /** Clear the first color attachment. */
  static readonly DRAW_CLEAR_COLOR_0: int;
  /** Clear the second color attachment. */
  static readonly DRAW_CLEAR_COLOR_1: int;
  /** Clear the third color attachment. */
  static readonly DRAW_CLEAR_COLOR_2: int;
  /** Clear the fourth color attachment. */
  static readonly DRAW_CLEAR_COLOR_3: int;
  /** Clear the fifth color attachment. */
  static readonly DRAW_CLEAR_COLOR_4: int;
  /** Clear the sixth color attachment. */
  static readonly DRAW_CLEAR_COLOR_5: int;
  /** Clear the seventh color attachment. */
  static readonly DRAW_CLEAR_COLOR_6: int;
  /** Clear the eighth color attachment. */
  static readonly DRAW_CLEAR_COLOR_7: int;
  /** Mask for clearing all color attachments. */
  static readonly DRAW_CLEAR_COLOR_MASK: int;
  /** Clear all color attachments. */
  static readonly DRAW_CLEAR_COLOR_ALL: int;
  /** Ignore the previous contents of the first color attachment. */
  static readonly DRAW_IGNORE_COLOR_0: int;
  /** Ignore the previous contents of the second color attachment. */
  static readonly DRAW_IGNORE_COLOR_1: int;
  /** Ignore the previous contents of the third color attachment. */
  static readonly DRAW_IGNORE_COLOR_2: int;
  /** Ignore the previous contents of the fourth color attachment. */
  static readonly DRAW_IGNORE_COLOR_3: int;
  /** Ignore the previous contents of the fifth color attachment. */
  static readonly DRAW_IGNORE_COLOR_4: int;
  /** Ignore the previous contents of the sixth color attachment. */
  static readonly DRAW_IGNORE_COLOR_5: int;
  /** Ignore the previous contents of the seventh color attachment. */
  static readonly DRAW_IGNORE_COLOR_6: int;
  /** Ignore the previous contents of the eighth color attachment. */
  static readonly DRAW_IGNORE_COLOR_7: int;
  /** Mask for ignoring all the previous contents of the color attachments. */
  static readonly DRAW_IGNORE_COLOR_MASK: int;
  /** Ignore the previous contents of all color attachments. */
  static readonly DRAW_IGNORE_COLOR_ALL: int;
  /** Clear the depth attachment. */
  static readonly DRAW_CLEAR_DEPTH: int;
  /** Ignore the previous contents of the depth attachment. */
  static readonly DRAW_IGNORE_DEPTH: int;
  /** Clear the stencil attachment. */
  static readonly DRAW_CLEAR_STENCIL: int;
  /** Ignore the previous contents of the stencil attachment. */
  static readonly DRAW_IGNORE_STENCIL: int;
  /** Clear all attachments. */
  static readonly DRAW_CLEAR_ALL: int;
  /** Ignore the previous contents of all attachments. */
  static readonly DRAW_IGNORE_ALL: int;
  static readonly DeviceType: typeof _GDNativeEnums.RenderingDevice.DeviceType;
  static readonly DriverResource: typeof _GDNativeEnums.RenderingDevice.DriverResource;
  static readonly DataFormat: typeof _GDNativeEnums.RenderingDevice.DataFormat;
  static readonly BarrierMask: typeof _GDNativeEnums.RenderingDevice.BarrierMask;
  static readonly TextureType: typeof _GDNativeEnums.RenderingDevice.TextureType;
  static readonly TextureSamples: typeof _GDNativeEnums.RenderingDevice.TextureSamples;
  static readonly TextureUsageBits: typeof _GDNativeEnums.RenderingDevice.TextureUsageBits;
  static readonly TextureSwizzle: typeof _GDNativeEnums.RenderingDevice.TextureSwizzle;
  static readonly TextureSliceType: typeof _GDNativeEnums.RenderingDevice.TextureSliceType;
  static readonly SamplerFilter: typeof _GDNativeEnums.RenderingDevice.SamplerFilter;
  static readonly SamplerRepeatMode: typeof _GDNativeEnums.RenderingDevice.SamplerRepeatMode;
  static readonly SamplerBorderColor: typeof _GDNativeEnums.RenderingDevice.SamplerBorderColor;
  static readonly VertexFrequency: typeof _GDNativeEnums.RenderingDevice.VertexFrequency;
  static readonly IndexBufferFormat: typeof _GDNativeEnums.RenderingDevice.IndexBufferFormat;
  static readonly StorageBufferUsage: typeof _GDNativeEnums.RenderingDevice.StorageBufferUsage;
  static readonly BufferCreationBits: typeof _GDNativeEnums.RenderingDevice.BufferCreationBits;
  static readonly AccelerationStructureFlagBits: typeof _GDNativeEnums.RenderingDevice.AccelerationStructureFlagBits;
  static readonly AccelerationStructureGeometryFlagBits: typeof _GDNativeEnums.RenderingDevice.AccelerationStructureGeometryFlagBits;
  static readonly AccelerationStructureInstanceFlagBits: typeof _GDNativeEnums.RenderingDevice.AccelerationStructureInstanceFlagBits;
  static readonly UniformType: typeof _GDNativeEnums.RenderingDevice.UniformType;
  static readonly RenderPrimitive: typeof _GDNativeEnums.RenderingDevice.RenderPrimitive;
  static readonly PolygonCullMode: typeof _GDNativeEnums.RenderingDevice.PolygonCullMode;
  static readonly PolygonFrontFace: typeof _GDNativeEnums.RenderingDevice.PolygonFrontFace;
  static readonly StencilOperation: typeof _GDNativeEnums.RenderingDevice.StencilOperation;
  static readonly CompareOperator: typeof _GDNativeEnums.RenderingDevice.CompareOperator;
  static readonly LogicOperation: typeof _GDNativeEnums.RenderingDevice.LogicOperation;
  static readonly BlendFactor: typeof _GDNativeEnums.RenderingDevice.BlendFactor;
  static readonly BlendOperation: typeof _GDNativeEnums.RenderingDevice.BlendOperation;
  static readonly PipelineDynamicStateFlags: typeof _GDNativeEnums.RenderingDevice.PipelineDynamicStateFlags;
  static readonly InitialAction: typeof _GDNativeEnums.RenderingDevice.InitialAction;
  static readonly FinalAction: typeof _GDNativeEnums.RenderingDevice.FinalAction;
  static readonly ShaderStage: typeof _GDNativeEnums.RenderingDevice.ShaderStage;
  static readonly ShaderLanguage: typeof _GDNativeEnums.RenderingDevice.ShaderLanguage;
  static readonly PipelineSpecializationConstantType: typeof _GDNativeEnums.RenderingDevice.PipelineSpecializationConstantType;
  static readonly Features: typeof _GDNativeEnums.RenderingDevice.Features;
  static readonly Limit: typeof _GDNativeEnums.RenderingDevice.Limit;
  static readonly MemoryType: typeof _GDNativeEnums.RenderingDevice.MemoryType;
  static readonly BreadcrumbMarker: typeof _GDNativeEnums.RenderingDevice.BreadcrumbMarker;
  static readonly DrawFlags: typeof _GDNativeEnums.RenderingDevice.DrawFlags;
  static readonly [__native_enum_qualifiers]: Record<"DeviceType" | "DriverResource" | "DataFormat" | "BarrierMask" | "TextureType" | "TextureSamples" | "TextureUsageBits" | "TextureSwizzle" | "TextureSliceType" | "SamplerFilter" | "SamplerRepeatMode" | "SamplerBorderColor" | "VertexFrequency" | "IndexBufferFormat" | "StorageBufferUsage" | "BufferCreationBits" | "AccelerationStructureFlagBits" | "AccelerationStructureGeometryFlagBits" | "AccelerationStructureInstanceFlagBits" | "UniformType" | "RenderPrimitive" | "PolygonCullMode" | "PolygonFrontFace" | "StencilOperation" | "CompareOperator" | "LogicOperation" | "BlendFactor" | "BlendOperation" | "PipelineDynamicStateFlags" | "InitialAction" | "FinalAction" | "ShaderStage" | "ShaderLanguage" | "PipelineSpecializationConstantType" | "Features" | "Limit" | "MemoryType" | "BreadcrumbMarker" | "DrawFlags" | "ConnectFlags", true>;

  /** Returned by functions that return an ID if a value is invalid. */
  static readonly INVALID_ID: int;
  /** Returned by functions that return a format ID if a value is invalid. */
  static readonly INVALID_FORMAT_ID: int;
}

declare interface RenderingDevice extends _GDGetClassStaticProps<typeof RenderingDevice> {}

declare namespace RenderingDevice {
  export type DeviceType = _GDNativeEnums.RenderingDevice.DeviceType;
  export type DriverResource = _GDNativeEnums.RenderingDevice.DriverResource;
  export type DataFormat = _GDNativeEnums.RenderingDevice.DataFormat;
  export type BarrierMask = _GDNativeEnums.RenderingDevice.BarrierMask;
  export type TextureType = _GDNativeEnums.RenderingDevice.TextureType;
  export type TextureSamples = _GDNativeEnums.RenderingDevice.TextureSamples;
  export type TextureUsageBits = _GDNativeEnums.RenderingDevice.TextureUsageBits;
  export type TextureSwizzle = _GDNativeEnums.RenderingDevice.TextureSwizzle;
  export type TextureSliceType = _GDNativeEnums.RenderingDevice.TextureSliceType;
  export type SamplerFilter = _GDNativeEnums.RenderingDevice.SamplerFilter;
  export type SamplerRepeatMode = _GDNativeEnums.RenderingDevice.SamplerRepeatMode;
  export type SamplerBorderColor = _GDNativeEnums.RenderingDevice.SamplerBorderColor;
  export type VertexFrequency = _GDNativeEnums.RenderingDevice.VertexFrequency;
  export type IndexBufferFormat = _GDNativeEnums.RenderingDevice.IndexBufferFormat;
  export type StorageBufferUsage = _GDNativeEnums.RenderingDevice.StorageBufferUsage;
  export type BufferCreationBits = _GDNativeEnums.RenderingDevice.BufferCreationBits;
  export type AccelerationStructureFlagBits = _GDNativeEnums.RenderingDevice.AccelerationStructureFlagBits;
  export type AccelerationStructureGeometryFlagBits = _GDNativeEnums.RenderingDevice.AccelerationStructureGeometryFlagBits;
  export type AccelerationStructureInstanceFlagBits = _GDNativeEnums.RenderingDevice.AccelerationStructureInstanceFlagBits;
  export type UniformType = _GDNativeEnums.RenderingDevice.UniformType;
  export type RenderPrimitive = _GDNativeEnums.RenderingDevice.RenderPrimitive;
  export type PolygonCullMode = _GDNativeEnums.RenderingDevice.PolygonCullMode;
  export type PolygonFrontFace = _GDNativeEnums.RenderingDevice.PolygonFrontFace;
  export type StencilOperation = _GDNativeEnums.RenderingDevice.StencilOperation;
  export type CompareOperator = _GDNativeEnums.RenderingDevice.CompareOperator;
  export type LogicOperation = _GDNativeEnums.RenderingDevice.LogicOperation;
  export type BlendFactor = _GDNativeEnums.RenderingDevice.BlendFactor;
  export type BlendOperation = _GDNativeEnums.RenderingDevice.BlendOperation;
  export type PipelineDynamicStateFlags = _GDNativeEnums.RenderingDevice.PipelineDynamicStateFlags;
  export type InitialAction = _GDNativeEnums.RenderingDevice.InitialAction;
  export type FinalAction = _GDNativeEnums.RenderingDevice.FinalAction;
  export type ShaderStage = _GDNativeEnums.RenderingDevice.ShaderStage;
  export type ShaderLanguage = _GDNativeEnums.RenderingDevice.ShaderLanguage;
  export type PipelineSpecializationConstantType = _GDNativeEnums.RenderingDevice.PipelineSpecializationConstantType;
  export type Features = _GDNativeEnums.RenderingDevice.Features;
  export type Limit = _GDNativeEnums.RenderingDevice.Limit;
  export type MemoryType = _GDNativeEnums.RenderingDevice.MemoryType;
  export type BreadcrumbMarker = _GDNativeEnums.RenderingDevice.BreadcrumbMarker;
  export type DrawFlags = _GDNativeEnums.RenderingDevice.DrawFlags;
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}

declare namespace _GDNativeEnums.RenderingDevice {
  const enum DeviceType {
    DEVICE_TYPE_OTHER = 0,
    DEVICE_TYPE_INTEGRATED_GPU = 1,
    DEVICE_TYPE_DISCRETE_GPU = 2,
    DEVICE_TYPE_VIRTUAL_GPU = 3,
    DEVICE_TYPE_CPU = 4,
    DEVICE_TYPE_MAX = 5,
  }
  const enum DriverResource {
    DRIVER_RESOURCE_LOGICAL_DEVICE = 0,
    DRIVER_RESOURCE_PHYSICAL_DEVICE = 1,
    DRIVER_RESOURCE_TOPMOST_OBJECT = 2,
    DRIVER_RESOURCE_COMMAND_QUEUE = 3,
    DRIVER_RESOURCE_QUEUE_FAMILY = 4,
    DRIVER_RESOURCE_TEXTURE = 5,
    DRIVER_RESOURCE_TEXTURE_VIEW = 6,
    DRIVER_RESOURCE_TEXTURE_DATA_FORMAT = 7,
    DRIVER_RESOURCE_SAMPLER = 8,
    DRIVER_RESOURCE_UNIFORM_SET = 9,
    DRIVER_RESOURCE_BUFFER = 10,
    DRIVER_RESOURCE_COMPUTE_PIPELINE = 11,
    DRIVER_RESOURCE_RENDER_PIPELINE = 12,
    DRIVER_RESOURCE_VULKAN_DEVICE = 0,
    DRIVER_RESOURCE_VULKAN_PHYSICAL_DEVICE = 1,
    DRIVER_RESOURCE_VULKAN_INSTANCE = 2,
    DRIVER_RESOURCE_VULKAN_QUEUE = 3,
    DRIVER_RESOURCE_VULKAN_QUEUE_FAMILY_INDEX = 4,
    DRIVER_RESOURCE_VULKAN_IMAGE = 5,
    DRIVER_RESOURCE_VULKAN_IMAGE_VIEW = 6,
    DRIVER_RESOURCE_VULKAN_IMAGE_NATIVE_TEXTURE_FORMAT = 7,
    DRIVER_RESOURCE_VULKAN_SAMPLER = 8,
    DRIVER_RESOURCE_VULKAN_DESCRIPTOR_SET = 9,
    DRIVER_RESOURCE_VULKAN_BUFFER = 10,
    DRIVER_RESOURCE_VULKAN_COMPUTE_PIPELINE = 11,
    DRIVER_RESOURCE_VULKAN_RENDER_PIPELINE = 12,
  }
  const enum DataFormat {
    DATA_FORMAT_R4G4_UNORM_PACK8 = 0,
    DATA_FORMAT_R4G4B4A4_UNORM_PACK16 = 1,
    DATA_FORMAT_B4G4R4A4_UNORM_PACK16 = 2,
    DATA_FORMAT_R5G6B5_UNORM_PACK16 = 3,
    DATA_FORMAT_B5G6R5_UNORM_PACK16 = 4,
    DATA_FORMAT_R5G5B5A1_UNORM_PACK16 = 5,
    DATA_FORMAT_B5G5R5A1_UNORM_PACK16 = 6,
    DATA_FORMAT_A1R5G5B5_UNORM_PACK16 = 7,
    DATA_FORMAT_R8_UNORM = 8,
    DATA_FORMAT_R8_SNORM = 9,
    DATA_FORMAT_R8_USCALED = 10,
    DATA_FORMAT_R8_SSCALED = 11,
    DATA_FORMAT_R8_UINT = 12,
    DATA_FORMAT_R8_SINT = 13,
    DATA_FORMAT_R8_SRGB = 14,
    DATA_FORMAT_R8G8_UNORM = 15,
    DATA_FORMAT_R8G8_SNORM = 16,
    DATA_FORMAT_R8G8_USCALED = 17,
    DATA_FORMAT_R8G8_SSCALED = 18,
    DATA_FORMAT_R8G8_UINT = 19,
    DATA_FORMAT_R8G8_SINT = 20,
    DATA_FORMAT_R8G8_SRGB = 21,
    DATA_FORMAT_R8G8B8_UNORM = 22,
    DATA_FORMAT_R8G8B8_SNORM = 23,
    DATA_FORMAT_R8G8B8_USCALED = 24,
    DATA_FORMAT_R8G8B8_SSCALED = 25,
    DATA_FORMAT_R8G8B8_UINT = 26,
    DATA_FORMAT_R8G8B8_SINT = 27,
    DATA_FORMAT_R8G8B8_SRGB = 28,
    DATA_FORMAT_B8G8R8_UNORM = 29,
    DATA_FORMAT_B8G8R8_SNORM = 30,
    DATA_FORMAT_B8G8R8_USCALED = 31,
    DATA_FORMAT_B8G8R8_SSCALED = 32,
    DATA_FORMAT_B8G8R8_UINT = 33,
    DATA_FORMAT_B8G8R8_SINT = 34,
    DATA_FORMAT_B8G8R8_SRGB = 35,
    DATA_FORMAT_R8G8B8A8_UNORM = 36,
    DATA_FORMAT_R8G8B8A8_SNORM = 37,
    DATA_FORMAT_R8G8B8A8_USCALED = 38,
    DATA_FORMAT_R8G8B8A8_SSCALED = 39,
    DATA_FORMAT_R8G8B8A8_UINT = 40,
    DATA_FORMAT_R8G8B8A8_SINT = 41,
    DATA_FORMAT_R8G8B8A8_SRGB = 42,
    DATA_FORMAT_B8G8R8A8_UNORM = 43,
    DATA_FORMAT_B8G8R8A8_SNORM = 44,
    DATA_FORMAT_B8G8R8A8_USCALED = 45,
    DATA_FORMAT_B8G8R8A8_SSCALED = 46,
    DATA_FORMAT_B8G8R8A8_UINT = 47,
    DATA_FORMAT_B8G8R8A8_SINT = 48,
    DATA_FORMAT_B8G8R8A8_SRGB = 49,
    DATA_FORMAT_A8B8G8R8_UNORM_PACK32 = 50,
    DATA_FORMAT_A8B8G8R8_SNORM_PACK32 = 51,
    DATA_FORMAT_A8B8G8R8_USCALED_PACK32 = 52,
    DATA_FORMAT_A8B8G8R8_SSCALED_PACK32 = 53,
    DATA_FORMAT_A8B8G8R8_UINT_PACK32 = 54,
    DATA_FORMAT_A8B8G8R8_SINT_PACK32 = 55,
    DATA_FORMAT_A8B8G8R8_SRGB_PACK32 = 56,
    DATA_FORMAT_A2R10G10B10_UNORM_PACK32 = 57,
    DATA_FORMAT_A2R10G10B10_SNORM_PACK32 = 58,
    DATA_FORMAT_A2R10G10B10_USCALED_PACK32 = 59,
    DATA_FORMAT_A2R10G10B10_SSCALED_PACK32 = 60,
    DATA_FORMAT_A2R10G10B10_UINT_PACK32 = 61,
    DATA_FORMAT_A2R10G10B10_SINT_PACK32 = 62,
    DATA_FORMAT_A2B10G10R10_UNORM_PACK32 = 63,
    DATA_FORMAT_A2B10G10R10_SNORM_PACK32 = 64,
    DATA_FORMAT_A2B10G10R10_USCALED_PACK32 = 65,
    DATA_FORMAT_A2B10G10R10_SSCALED_PACK32 = 66,
    DATA_FORMAT_A2B10G10R10_UINT_PACK32 = 67,
    DATA_FORMAT_A2B10G10R10_SINT_PACK32 = 68,
    DATA_FORMAT_R16_UNORM = 69,
    DATA_FORMAT_R16_SNORM = 70,
    DATA_FORMAT_R16_USCALED = 71,
    DATA_FORMAT_R16_SSCALED = 72,
    DATA_FORMAT_R16_UINT = 73,
    DATA_FORMAT_R16_SINT = 74,
    DATA_FORMAT_R16_SFLOAT = 75,
    DATA_FORMAT_R16G16_UNORM = 76,
    DATA_FORMAT_R16G16_SNORM = 77,
    DATA_FORMAT_R16G16_USCALED = 78,
    DATA_FORMAT_R16G16_SSCALED = 79,
    DATA_FORMAT_R16G16_UINT = 80,
    DATA_FORMAT_R16G16_SINT = 81,
    DATA_FORMAT_R16G16_SFLOAT = 82,
    DATA_FORMAT_R16G16B16_UNORM = 83,
    DATA_FORMAT_R16G16B16_SNORM = 84,
    DATA_FORMAT_R16G16B16_USCALED = 85,
    DATA_FORMAT_R16G16B16_SSCALED = 86,
    DATA_FORMAT_R16G16B16_UINT = 87,
    DATA_FORMAT_R16G16B16_SINT = 88,
    DATA_FORMAT_R16G16B16_SFLOAT = 89,
    DATA_FORMAT_R16G16B16A16_UNORM = 90,
    DATA_FORMAT_R16G16B16A16_SNORM = 91,
    DATA_FORMAT_R16G16B16A16_USCALED = 92,
    DATA_FORMAT_R16G16B16A16_SSCALED = 93,
    DATA_FORMAT_R16G16B16A16_UINT = 94,
    DATA_FORMAT_R16G16B16A16_SINT = 95,
    DATA_FORMAT_R16G16B16A16_SFLOAT = 96,
    DATA_FORMAT_R32_UINT = 97,
    DATA_FORMAT_R32_SINT = 98,
    DATA_FORMAT_R32_SFLOAT = 99,
    DATA_FORMAT_R32G32_UINT = 100,
    DATA_FORMAT_R32G32_SINT = 101,
    DATA_FORMAT_R32G32_SFLOAT = 102,
    DATA_FORMAT_R32G32B32_UINT = 103,
    DATA_FORMAT_R32G32B32_SINT = 104,
    DATA_FORMAT_R32G32B32_SFLOAT = 105,
    DATA_FORMAT_R32G32B32A32_UINT = 106,
    DATA_FORMAT_R32G32B32A32_SINT = 107,
    DATA_FORMAT_R32G32B32A32_SFLOAT = 108,
    DATA_FORMAT_R64_UINT = 109,
    DATA_FORMAT_R64_SINT = 110,
    DATA_FORMAT_R64_SFLOAT = 111,
    DATA_FORMAT_R64G64_UINT = 112,
    DATA_FORMAT_R64G64_SINT = 113,
    DATA_FORMAT_R64G64_SFLOAT = 114,
    DATA_FORMAT_R64G64B64_UINT = 115,
    DATA_FORMAT_R64G64B64_SINT = 116,
    DATA_FORMAT_R64G64B64_SFLOAT = 117,
    DATA_FORMAT_R64G64B64A64_UINT = 118,
    DATA_FORMAT_R64G64B64A64_SINT = 119,
    DATA_FORMAT_R64G64B64A64_SFLOAT = 120,
    DATA_FORMAT_B10G11R11_UFLOAT_PACK32 = 121,
    DATA_FORMAT_E5B9G9R9_UFLOAT_PACK32 = 122,
    DATA_FORMAT_D16_UNORM = 123,
    DATA_FORMAT_X8_D24_UNORM_PACK32 = 124,
    DATA_FORMAT_D32_SFLOAT = 125,
    DATA_FORMAT_S8_UINT = 126,
    DATA_FORMAT_D16_UNORM_S8_UINT = 127,
    DATA_FORMAT_D24_UNORM_S8_UINT = 128,
    DATA_FORMAT_D32_SFLOAT_S8_UINT = 129,
    DATA_FORMAT_BC1_RGB_UNORM_BLOCK = 130,
    DATA_FORMAT_BC1_RGB_SRGB_BLOCK = 131,
    DATA_FORMAT_BC1_RGBA_UNORM_BLOCK = 132,
    DATA_FORMAT_BC1_RGBA_SRGB_BLOCK = 133,
    DATA_FORMAT_BC2_UNORM_BLOCK = 134,
    DATA_FORMAT_BC2_SRGB_BLOCK = 135,
    DATA_FORMAT_BC3_UNORM_BLOCK = 136,
    DATA_FORMAT_BC3_SRGB_BLOCK = 137,
    DATA_FORMAT_BC4_UNORM_BLOCK = 138,
    DATA_FORMAT_BC4_SNORM_BLOCK = 139,
    DATA_FORMAT_BC5_UNORM_BLOCK = 140,
    DATA_FORMAT_BC5_SNORM_BLOCK = 141,
    DATA_FORMAT_BC6H_UFLOAT_BLOCK = 142,
    DATA_FORMAT_BC6H_SFLOAT_BLOCK = 143,
    DATA_FORMAT_BC7_UNORM_BLOCK = 144,
    DATA_FORMAT_BC7_SRGB_BLOCK = 145,
    DATA_FORMAT_ETC2_R8G8B8_UNORM_BLOCK = 146,
    DATA_FORMAT_ETC2_R8G8B8_SRGB_BLOCK = 147,
    DATA_FORMAT_ETC2_R8G8B8A1_UNORM_BLOCK = 148,
    DATA_FORMAT_ETC2_R8G8B8A1_SRGB_BLOCK = 149,
    DATA_FORMAT_ETC2_R8G8B8A8_UNORM_BLOCK = 150,
    DATA_FORMAT_ETC2_R8G8B8A8_SRGB_BLOCK = 151,
    DATA_FORMAT_EAC_R11_UNORM_BLOCK = 152,
    DATA_FORMAT_EAC_R11_SNORM_BLOCK = 153,
    DATA_FORMAT_EAC_R11G11_UNORM_BLOCK = 154,
    DATA_FORMAT_EAC_R11G11_SNORM_BLOCK = 155,
    DATA_FORMAT_ASTC_4x4_UNORM_BLOCK = 156,
    DATA_FORMAT_ASTC_4x4_SRGB_BLOCK = 157,
    DATA_FORMAT_ASTC_5x4_UNORM_BLOCK = 158,
    DATA_FORMAT_ASTC_5x4_SRGB_BLOCK = 159,
    DATA_FORMAT_ASTC_5x5_UNORM_BLOCK = 160,
    DATA_FORMAT_ASTC_5x5_SRGB_BLOCK = 161,
    DATA_FORMAT_ASTC_6x5_UNORM_BLOCK = 162,
    DATA_FORMAT_ASTC_6x5_SRGB_BLOCK = 163,
    DATA_FORMAT_ASTC_6x6_UNORM_BLOCK = 164,
    DATA_FORMAT_ASTC_6x6_SRGB_BLOCK = 165,
    DATA_FORMAT_ASTC_8x5_UNORM_BLOCK = 166,
    DATA_FORMAT_ASTC_8x5_SRGB_BLOCK = 167,
    DATA_FORMAT_ASTC_8x6_UNORM_BLOCK = 168,
    DATA_FORMAT_ASTC_8x6_SRGB_BLOCK = 169,
    DATA_FORMAT_ASTC_8x8_UNORM_BLOCK = 170,
    DATA_FORMAT_ASTC_8x8_SRGB_BLOCK = 171,
    DATA_FORMAT_ASTC_10x5_UNORM_BLOCK = 172,
    DATA_FORMAT_ASTC_10x5_SRGB_BLOCK = 173,
    DATA_FORMAT_ASTC_10x6_UNORM_BLOCK = 174,
    DATA_FORMAT_ASTC_10x6_SRGB_BLOCK = 175,
    DATA_FORMAT_ASTC_10x8_UNORM_BLOCK = 176,
    DATA_FORMAT_ASTC_10x8_SRGB_BLOCK = 177,
    DATA_FORMAT_ASTC_10x10_UNORM_BLOCK = 178,
    DATA_FORMAT_ASTC_10x10_SRGB_BLOCK = 179,
    DATA_FORMAT_ASTC_12x10_UNORM_BLOCK = 180,
    DATA_FORMAT_ASTC_12x10_SRGB_BLOCK = 181,
    DATA_FORMAT_ASTC_12x12_UNORM_BLOCK = 182,
    DATA_FORMAT_ASTC_12x12_SRGB_BLOCK = 183,
    DATA_FORMAT_G8B8G8R8_422_UNORM = 184,
    DATA_FORMAT_B8G8R8G8_422_UNORM = 185,
    DATA_FORMAT_G8_B8_R8_3PLANE_420_UNORM = 186,
    DATA_FORMAT_G8_B8R8_2PLANE_420_UNORM = 187,
    DATA_FORMAT_G8_B8_R8_3PLANE_422_UNORM = 188,
    DATA_FORMAT_G8_B8R8_2PLANE_422_UNORM = 189,
    DATA_FORMAT_G8_B8_R8_3PLANE_444_UNORM = 190,
    DATA_FORMAT_R10X6_UNORM_PACK16 = 191,
    DATA_FORMAT_R10X6G10X6_UNORM_2PACK16 = 192,
    DATA_FORMAT_R10X6G10X6B10X6A10X6_UNORM_4PACK16 = 193,
    DATA_FORMAT_G10X6B10X6G10X6R10X6_422_UNORM_4PACK16 = 194,
    DATA_FORMAT_B10X6G10X6R10X6G10X6_422_UNORM_4PACK16 = 195,
    DATA_FORMAT_G10X6_B10X6_R10X6_3PLANE_420_UNORM_3PACK16 = 196,
    DATA_FORMAT_G10X6_B10X6R10X6_2PLANE_420_UNORM_3PACK16 = 197,
    DATA_FORMAT_G10X6_B10X6_R10X6_3PLANE_422_UNORM_3PACK16 = 198,
    DATA_FORMAT_G10X6_B10X6R10X6_2PLANE_422_UNORM_3PACK16 = 199,
    DATA_FORMAT_G10X6_B10X6_R10X6_3PLANE_444_UNORM_3PACK16 = 200,
    DATA_FORMAT_R12X4_UNORM_PACK16 = 201,
    DATA_FORMAT_R12X4G12X4_UNORM_2PACK16 = 202,
    DATA_FORMAT_R12X4G12X4B12X4A12X4_UNORM_4PACK16 = 203,
    DATA_FORMAT_G12X4B12X4G12X4R12X4_422_UNORM_4PACK16 = 204,
    DATA_FORMAT_B12X4G12X4R12X4G12X4_422_UNORM_4PACK16 = 205,
    DATA_FORMAT_G12X4_B12X4_R12X4_3PLANE_420_UNORM_3PACK16 = 206,
    DATA_FORMAT_G12X4_B12X4R12X4_2PLANE_420_UNORM_3PACK16 = 207,
    DATA_FORMAT_G12X4_B12X4_R12X4_3PLANE_422_UNORM_3PACK16 = 208,
    DATA_FORMAT_G12X4_B12X4R12X4_2PLANE_422_UNORM_3PACK16 = 209,
    DATA_FORMAT_G12X4_B12X4_R12X4_3PLANE_444_UNORM_3PACK16 = 210,
    DATA_FORMAT_G16B16G16R16_422_UNORM = 211,
    DATA_FORMAT_B16G16R16G16_422_UNORM = 212,
    DATA_FORMAT_G16_B16_R16_3PLANE_420_UNORM = 213,
    DATA_FORMAT_G16_B16R16_2PLANE_420_UNORM = 214,
    DATA_FORMAT_G16_B16_R16_3PLANE_422_UNORM = 215,
    DATA_FORMAT_G16_B16R16_2PLANE_422_UNORM = 216,
    DATA_FORMAT_G16_B16_R16_3PLANE_444_UNORM = 217,
    DATA_FORMAT_ASTC_4x4_SFLOAT_BLOCK = 218,
    DATA_FORMAT_ASTC_5x4_SFLOAT_BLOCK = 219,
    DATA_FORMAT_ASTC_5x5_SFLOAT_BLOCK = 220,
    DATA_FORMAT_ASTC_6x5_SFLOAT_BLOCK = 221,
    DATA_FORMAT_ASTC_6x6_SFLOAT_BLOCK = 222,
    DATA_FORMAT_ASTC_8x5_SFLOAT_BLOCK = 223,
    DATA_FORMAT_ASTC_8x6_SFLOAT_BLOCK = 224,
    DATA_FORMAT_ASTC_8x8_SFLOAT_BLOCK = 225,
    DATA_FORMAT_ASTC_10x5_SFLOAT_BLOCK = 226,
    DATA_FORMAT_ASTC_10x6_SFLOAT_BLOCK = 227,
    DATA_FORMAT_ASTC_10x8_SFLOAT_BLOCK = 228,
    DATA_FORMAT_ASTC_10x10_SFLOAT_BLOCK = 229,
    DATA_FORMAT_ASTC_12x10_SFLOAT_BLOCK = 230,
    DATA_FORMAT_ASTC_12x12_SFLOAT_BLOCK = 231,
    DATA_FORMAT_MAX = 232,
  }
  const enum BarrierMask {
    BARRIER_MASK_VERTEX = 1,
    BARRIER_MASK_FRAGMENT = 8,
    BARRIER_MASK_COMPUTE = 2,
    BARRIER_MASK_TRANSFER = 4,
    BARRIER_MASK_RASTER = 9,
    BARRIER_MASK_ALL_BARRIERS = 32767,
    BARRIER_MASK_NO_BARRIER = 32768,
  }
  const enum TextureType {
    TEXTURE_TYPE_1D = 0,
    TEXTURE_TYPE_2D = 1,
    TEXTURE_TYPE_3D = 2,
    TEXTURE_TYPE_CUBE = 3,
    TEXTURE_TYPE_1D_ARRAY = 4,
    TEXTURE_TYPE_2D_ARRAY = 5,
    TEXTURE_TYPE_CUBE_ARRAY = 6,
    TEXTURE_TYPE_MAX = 7,
  }
  const enum TextureSamples {
    TEXTURE_SAMPLES_1 = 0,
    TEXTURE_SAMPLES_2 = 1,
    TEXTURE_SAMPLES_4 = 2,
    TEXTURE_SAMPLES_8 = 3,
    TEXTURE_SAMPLES_16 = 4,
    TEXTURE_SAMPLES_32 = 5,
    TEXTURE_SAMPLES_64 = 6,
    TEXTURE_SAMPLES_MAX = 7,
  }
  const enum TextureUsageBits {
    TEXTURE_USAGE_SAMPLING_BIT = 1,
    TEXTURE_USAGE_COLOR_ATTACHMENT_BIT = 2,
    TEXTURE_USAGE_DEPTH_STENCIL_ATTACHMENT_BIT = 4,
    TEXTURE_USAGE_DEPTH_RESOLVE_ATTACHMENT_BIT = 4096,
    TEXTURE_USAGE_STORAGE_BIT = 8,
    TEXTURE_USAGE_STORAGE_ATOMIC_BIT = 16,
    TEXTURE_USAGE_CPU_READ_BIT = 32,
    TEXTURE_USAGE_CAN_UPDATE_BIT = 64,
    TEXTURE_USAGE_CAN_COPY_FROM_BIT = 128,
    TEXTURE_USAGE_CAN_COPY_TO_BIT = 256,
    TEXTURE_USAGE_INPUT_ATTACHMENT_BIT = 512,
  }
  const enum TextureSwizzle {
    TEXTURE_SWIZZLE_IDENTITY = 0,
    TEXTURE_SWIZZLE_ZERO = 1,
    TEXTURE_SWIZZLE_ONE = 2,
    TEXTURE_SWIZZLE_R = 3,
    TEXTURE_SWIZZLE_G = 4,
    TEXTURE_SWIZZLE_B = 5,
    TEXTURE_SWIZZLE_A = 6,
    TEXTURE_SWIZZLE_MAX = 7,
  }
  const enum TextureSliceType {
    TEXTURE_SLICE_2D = 0,
    TEXTURE_SLICE_CUBEMAP = 1,
    TEXTURE_SLICE_3D = 2,
    TEXTURE_SLICE_2D_ARRAY = 3,
  }
  const enum SamplerFilter {
    SAMPLER_FILTER_NEAREST = 0,
    SAMPLER_FILTER_LINEAR = 1,
  }
  const enum SamplerRepeatMode {
    SAMPLER_REPEAT_MODE_REPEAT = 0,
    SAMPLER_REPEAT_MODE_MIRRORED_REPEAT = 1,
    SAMPLER_REPEAT_MODE_CLAMP_TO_EDGE = 2,
    SAMPLER_REPEAT_MODE_CLAMP_TO_BORDER = 3,
    SAMPLER_REPEAT_MODE_MIRROR_CLAMP_TO_EDGE = 4,
    SAMPLER_REPEAT_MODE_MAX = 5,
  }
  const enum SamplerBorderColor {
    SAMPLER_BORDER_COLOR_FLOAT_TRANSPARENT_BLACK = 0,
    SAMPLER_BORDER_COLOR_INT_TRANSPARENT_BLACK = 1,
    SAMPLER_BORDER_COLOR_FLOAT_OPAQUE_BLACK = 2,
    SAMPLER_BORDER_COLOR_INT_OPAQUE_BLACK = 3,
    SAMPLER_BORDER_COLOR_FLOAT_OPAQUE_WHITE = 4,
    SAMPLER_BORDER_COLOR_INT_OPAQUE_WHITE = 5,
    SAMPLER_BORDER_COLOR_MAX = 6,
  }
  const enum VertexFrequency {
    VERTEX_FREQUENCY_VERTEX = 0,
    VERTEX_FREQUENCY_INSTANCE = 1,
  }
  const enum IndexBufferFormat {
    INDEX_BUFFER_FORMAT_UINT16 = 0,
    INDEX_BUFFER_FORMAT_UINT32 = 1,
  }
  const enum StorageBufferUsage {
    STORAGE_BUFFER_USAGE_DISPATCH_INDIRECT = 1,
  }
  const enum BufferCreationBits {
    BUFFER_CREATION_DEVICE_ADDRESS_BIT = 1,
    BUFFER_CREATION_AS_STORAGE_BIT = 2,
    BUFFER_CREATION_ACCELERATION_STRUCTURE_BUILD_INPUT_READ_ONLY_BIT = 8,
  }
  const enum AccelerationStructureFlagBits {
    ACCELERATION_STRUCTURE_ALLOW_UPDATE_BIT = 1,
    ACCELERATION_STRUCTURE_ALLOW_COMPACTION_BIT = 2,
    ACCELERATION_STRUCTURE_PREFER_FAST_TRACE_BIT = 4,
    ACCELERATION_STRUCTURE_PREFER_FAST_BUILD_BIT = 8,
    ACCELERATION_STRUCTURE_LOW_MEMORY_BIT = 16,
  }
  const enum AccelerationStructureGeometryFlagBits {
    ACCELERATION_STRUCTURE_GEOMETRY_OPAQUE_BIT = 1,
    ACCELERATION_STRUCTURE_GEOMETRY_NO_DUPLICATE_ANY_HIT_INVOCATION_BIT = 2,
  }
  const enum AccelerationStructureInstanceFlagBits {
    ACCELERATION_STRUCTURE_INSTANCE_TRIANGLE_FACING_CULL_DISABLE_BIT = 1,
    ACCELERATION_STRUCTURE_INSTANCE_TRIANGLE_FLIP_FACING_BIT = 2,
    ACCELERATION_STRUCTURE_INSTANCE_FORCE_OPAQUE_BIT = 4,
    ACCELERATION_STRUCTURE_INSTANCE_FORCE_NO_OPAQUE_BIT = 8,
  }
  const enum UniformType {
    UNIFORM_TYPE_SAMPLER = 0,
    UNIFORM_TYPE_SAMPLER_WITH_TEXTURE = 1,
    UNIFORM_TYPE_TEXTURE = 2,
    UNIFORM_TYPE_IMAGE = 3,
    UNIFORM_TYPE_TEXTURE_BUFFER = 4,
    UNIFORM_TYPE_SAMPLER_WITH_TEXTURE_BUFFER = 5,
    UNIFORM_TYPE_IMAGE_BUFFER = 6,
    UNIFORM_TYPE_UNIFORM_BUFFER = 7,
    UNIFORM_TYPE_STORAGE_BUFFER = 8,
    UNIFORM_TYPE_INPUT_ATTACHMENT = 9,
    UNIFORM_TYPE_UNIFORM_BUFFER_DYNAMIC = 10,
    UNIFORM_TYPE_STORAGE_BUFFER_DYNAMIC = 11,
    UNIFORM_TYPE_ACCELERATION_STRUCTURE = 12,
    UNIFORM_TYPE_MAX = 13,
  }
  const enum RenderPrimitive {
    RENDER_PRIMITIVE_POINTS = 0,
    RENDER_PRIMITIVE_LINES = 1,
    RENDER_PRIMITIVE_LINES_WITH_ADJACENCY = 2,
    RENDER_PRIMITIVE_LINESTRIPS = 3,
    RENDER_PRIMITIVE_LINESTRIPS_WITH_ADJACENCY = 4,
    RENDER_PRIMITIVE_TRIANGLES = 5,
    RENDER_PRIMITIVE_TRIANGLES_WITH_ADJACENCY = 6,
    RENDER_PRIMITIVE_TRIANGLE_STRIPS = 7,
    RENDER_PRIMITIVE_TRIANGLE_STRIPS_WITH_AJACENCY = 8,
    RENDER_PRIMITIVE_TRIANGLE_STRIPS_WITH_RESTART_INDEX = 9,
    RENDER_PRIMITIVE_TESSELATION_PATCH = 10,
    RENDER_PRIMITIVE_MAX = 11,
  }
  const enum PolygonCullMode {
    POLYGON_CULL_DISABLED = 0,
    POLYGON_CULL_FRONT = 1,
    POLYGON_CULL_BACK = 2,
  }
  const enum PolygonFrontFace {
    POLYGON_FRONT_FACE_CLOCKWISE = 0,
    POLYGON_FRONT_FACE_COUNTER_CLOCKWISE = 1,
  }
  const enum StencilOperation {
    STENCIL_OP_KEEP = 0,
    STENCIL_OP_ZERO = 1,
    STENCIL_OP_REPLACE = 2,
    STENCIL_OP_INCREMENT_AND_CLAMP = 3,
    STENCIL_OP_DECREMENT_AND_CLAMP = 4,
    STENCIL_OP_INVERT = 5,
    STENCIL_OP_INCREMENT_AND_WRAP = 6,
    STENCIL_OP_DECREMENT_AND_WRAP = 7,
    STENCIL_OP_MAX = 8,
  }
  const enum CompareOperator {
    COMPARE_OP_NEVER = 0,
    COMPARE_OP_LESS = 1,
    COMPARE_OP_EQUAL = 2,
    COMPARE_OP_LESS_OR_EQUAL = 3,
    COMPARE_OP_GREATER = 4,
    COMPARE_OP_NOT_EQUAL = 5,
    COMPARE_OP_GREATER_OR_EQUAL = 6,
    COMPARE_OP_ALWAYS = 7,
    COMPARE_OP_MAX = 8,
  }
  const enum LogicOperation {
    LOGIC_OP_CLEAR = 0,
    LOGIC_OP_AND = 1,
    LOGIC_OP_AND_REVERSE = 2,
    LOGIC_OP_COPY = 3,
    LOGIC_OP_AND_INVERTED = 4,
    LOGIC_OP_NO_OP = 5,
    LOGIC_OP_XOR = 6,
    LOGIC_OP_OR = 7,
    LOGIC_OP_NOR = 8,
    LOGIC_OP_EQUIVALENT = 9,
    LOGIC_OP_INVERT = 10,
    LOGIC_OP_OR_REVERSE = 11,
    LOGIC_OP_COPY_INVERTED = 12,
    LOGIC_OP_OR_INVERTED = 13,
    LOGIC_OP_NAND = 14,
    LOGIC_OP_SET = 15,
    LOGIC_OP_MAX = 16,
  }
  const enum BlendFactor {
    BLEND_FACTOR_ZERO = 0,
    BLEND_FACTOR_ONE = 1,
    BLEND_FACTOR_SRC_COLOR = 2,
    BLEND_FACTOR_ONE_MINUS_SRC_COLOR = 3,
    BLEND_FACTOR_DST_COLOR = 4,
    BLEND_FACTOR_ONE_MINUS_DST_COLOR = 5,
    BLEND_FACTOR_SRC_ALPHA = 6,
    BLEND_FACTOR_ONE_MINUS_SRC_ALPHA = 7,
    BLEND_FACTOR_DST_ALPHA = 8,
    BLEND_FACTOR_ONE_MINUS_DST_ALPHA = 9,
    BLEND_FACTOR_CONSTANT_COLOR = 10,
    BLEND_FACTOR_ONE_MINUS_CONSTANT_COLOR = 11,
    BLEND_FACTOR_CONSTANT_ALPHA = 12,
    BLEND_FACTOR_ONE_MINUS_CONSTANT_ALPHA = 13,
    BLEND_FACTOR_SRC_ALPHA_SATURATE = 14,
    BLEND_FACTOR_SRC1_COLOR = 15,
    BLEND_FACTOR_ONE_MINUS_SRC1_COLOR = 16,
    BLEND_FACTOR_SRC1_ALPHA = 17,
    BLEND_FACTOR_ONE_MINUS_SRC1_ALPHA = 18,
    BLEND_FACTOR_MAX = 19,
  }
  const enum BlendOperation {
    BLEND_OP_ADD = 0,
    BLEND_OP_SUBTRACT = 1,
    BLEND_OP_REVERSE_SUBTRACT = 2,
    BLEND_OP_MINIMUM = 3,
    BLEND_OP_MAXIMUM = 4,
    BLEND_OP_MAX = 5,
  }
  const enum PipelineDynamicStateFlags {
    DYNAMIC_STATE_LINE_WIDTH = 1,
    DYNAMIC_STATE_DEPTH_BIAS = 2,
    DYNAMIC_STATE_BLEND_CONSTANTS = 4,
    DYNAMIC_STATE_DEPTH_BOUNDS = 8,
    DYNAMIC_STATE_STENCIL_COMPARE_MASK = 16,
    DYNAMIC_STATE_STENCIL_WRITE_MASK = 32,
    DYNAMIC_STATE_STENCIL_REFERENCE = 64,
  }
  const enum InitialAction {
    INITIAL_ACTION_LOAD = 0,
    INITIAL_ACTION_CLEAR = 1,
    INITIAL_ACTION_DISCARD = 2,
    INITIAL_ACTION_MAX = 3,
    INITIAL_ACTION_CLEAR_REGION = 1,
    INITIAL_ACTION_CLEAR_REGION_CONTINUE = 1,
    INITIAL_ACTION_KEEP = 0,
    INITIAL_ACTION_DROP = 2,
    INITIAL_ACTION_CONTINUE = 0,
  }
  const enum FinalAction {
    FINAL_ACTION_STORE = 0,
    FINAL_ACTION_DISCARD = 1,
    FINAL_ACTION_MAX = 2,
    FINAL_ACTION_READ = 0,
    FINAL_ACTION_CONTINUE = 0,
  }
  const enum ShaderStage {
    SHADER_STAGE_VERTEX = 0,
    SHADER_STAGE_FRAGMENT = 1,
    SHADER_STAGE_TESSELATION_CONTROL = 2,
    SHADER_STAGE_TESSELATION_EVALUATION = 3,
    SHADER_STAGE_COMPUTE = 4,
    SHADER_STAGE_RAYGEN = 5,
    SHADER_STAGE_ANY_HIT = 6,
    SHADER_STAGE_CLOSEST_HIT = 7,
    SHADER_STAGE_MISS = 8,
    SHADER_STAGE_INTERSECTION = 9,
    SHADER_STAGE_MAX = 10,
    SHADER_STAGE_VERTEX_BIT = 1,
    SHADER_STAGE_FRAGMENT_BIT = 2,
    SHADER_STAGE_TESSELATION_CONTROL_BIT = 4,
    SHADER_STAGE_TESSELATION_EVALUATION_BIT = 8,
    SHADER_STAGE_COMPUTE_BIT = 16,
    SHADER_STAGE_RAYGEN_BIT = 32,
    SHADER_STAGE_ANY_HIT_BIT = 64,
    SHADER_STAGE_CLOSEST_HIT_BIT = 128,
    SHADER_STAGE_MISS_BIT = 256,
    SHADER_STAGE_INTERSECTION_BIT = 512,
  }
  const enum ShaderLanguage {
    SHADER_LANGUAGE_GLSL = 0,
    SHADER_LANGUAGE_HLSL = 1,
  }
  const enum PipelineSpecializationConstantType {
    PIPELINE_SPECIALIZATION_CONSTANT_TYPE_BOOL = 0,
    PIPELINE_SPECIALIZATION_CONSTANT_TYPE_INT = 1,
    PIPELINE_SPECIALIZATION_CONSTANT_TYPE_FLOAT = 2,
  }
  const enum Features {
    SUPPORTS_METALFX_SPATIAL = 3,
    SUPPORTS_METALFX_TEMPORAL = 4,
    SUPPORTS_BUFFER_DEVICE_ADDRESS = 6,
    SUPPORTS_IMAGE_ATOMIC_32_BIT = 7,
    SUPPORTS_RAY_QUERY = 11,
    SUPPORTS_RAYTRACING_PIPELINE = 12,
    SUPPORTS_HDR_OUTPUT = 13,
    SUPPORTS_RASTERIZATION_RATE_MAP = 14,
  }
  const enum Limit {
    LIMIT_MAX_BOUND_UNIFORM_SETS = 0,
    LIMIT_MAX_FRAMEBUFFER_COLOR_ATTACHMENTS = 1,
    LIMIT_MAX_TEXTURES_PER_UNIFORM_SET = 2,
    LIMIT_MAX_SAMPLERS_PER_UNIFORM_SET = 3,
    LIMIT_MAX_STORAGE_BUFFERS_PER_UNIFORM_SET = 4,
    LIMIT_MAX_STORAGE_IMAGES_PER_UNIFORM_SET = 5,
    LIMIT_MAX_UNIFORM_BUFFERS_PER_UNIFORM_SET = 6,
    LIMIT_MAX_DRAW_INDEXED_INDEX = 7,
    LIMIT_MAX_FRAMEBUFFER_HEIGHT = 8,
    LIMIT_MAX_FRAMEBUFFER_WIDTH = 9,
    LIMIT_MAX_TEXTURE_ARRAY_LAYERS = 10,
    LIMIT_MAX_TEXTURE_SIZE_1D = 11,
    LIMIT_MAX_TEXTURE_SIZE_2D = 12,
    LIMIT_MAX_TEXTURE_SIZE_3D = 13,
    LIMIT_MAX_TEXTURE_SIZE_CUBE = 14,
    LIMIT_MAX_TEXTURES_PER_SHADER_STAGE = 15,
    LIMIT_MAX_SAMPLERS_PER_SHADER_STAGE = 16,
    LIMIT_MAX_STORAGE_BUFFERS_PER_SHADER_STAGE = 17,
    LIMIT_MAX_STORAGE_IMAGES_PER_SHADER_STAGE = 18,
    LIMIT_MAX_UNIFORM_BUFFERS_PER_SHADER_STAGE = 19,
    LIMIT_MAX_PUSH_CONSTANT_SIZE = 20,
    LIMIT_MAX_UNIFORM_BUFFER_SIZE = 21,
    LIMIT_MAX_VERTEX_INPUT_ATTRIBUTE_OFFSET = 22,
    LIMIT_MAX_VERTEX_INPUT_ATTRIBUTES = 23,
    LIMIT_MAX_VERTEX_INPUT_BINDINGS = 24,
    LIMIT_MAX_VERTEX_INPUT_BINDING_STRIDE = 25,
    LIMIT_MIN_UNIFORM_BUFFER_OFFSET_ALIGNMENT = 26,
    LIMIT_MAX_COMPUTE_SHARED_MEMORY_SIZE = 27,
    LIMIT_MAX_COMPUTE_WORKGROUP_COUNT_X = 28,
    LIMIT_MAX_COMPUTE_WORKGROUP_COUNT_Y = 29,
    LIMIT_MAX_COMPUTE_WORKGROUP_COUNT_Z = 30,
    LIMIT_MAX_COMPUTE_WORKGROUP_INVOCATIONS = 31,
    LIMIT_MAX_COMPUTE_WORKGROUP_SIZE_X = 32,
    LIMIT_MAX_COMPUTE_WORKGROUP_SIZE_Y = 33,
    LIMIT_MAX_COMPUTE_WORKGROUP_SIZE_Z = 34,
    LIMIT_MAX_VIEWPORT_DIMENSIONS_X = 35,
    LIMIT_MAX_VIEWPORT_DIMENSIONS_Y = 36,
    LIMIT_METALFX_TEMPORAL_SCALER_MIN_SCALE = 46,
    LIMIT_METALFX_TEMPORAL_SCALER_MAX_SCALE = 47,
  }
  const enum MemoryType {
    MEMORY_TEXTURES = 0,
    MEMORY_BUFFERS = 1,
    MEMORY_TOTAL = 2,
  }
  const enum BreadcrumbMarker {
    NONE = 0,
    REFLECTION_PROBES = 65536,
    SKY_PASS = 131072,
    LIGHTMAPPER_PASS = 196608,
    SHADOW_PASS_DIRECTIONAL = 262144,
    SHADOW_PASS_CUBE = 327680,
    OPAQUE_PASS = 393216,
    ALPHA_PASS = 458752,
    TRANSPARENT_PASS = 524288,
    POST_PROCESSING_PASS = 589824,
    BLIT_PASS = 655360,
    UI_PASS = 720896,
    DEBUG_PASS = 786432,
  }
  const enum DrawFlags {
    DRAW_DEFAULT_ALL = 0,
    DRAW_CLEAR_COLOR_0 = 1,
    DRAW_CLEAR_COLOR_1 = 2,
    DRAW_CLEAR_COLOR_2 = 4,
    DRAW_CLEAR_COLOR_3 = 8,
    DRAW_CLEAR_COLOR_4 = 16,
    DRAW_CLEAR_COLOR_5 = 32,
    DRAW_CLEAR_COLOR_6 = 64,
    DRAW_CLEAR_COLOR_7 = 128,
    DRAW_CLEAR_COLOR_MASK = 255,
    DRAW_CLEAR_COLOR_ALL = 255,
    DRAW_IGNORE_COLOR_0 = 256,
    DRAW_IGNORE_COLOR_1 = 512,
    DRAW_IGNORE_COLOR_2 = 1024,
    DRAW_IGNORE_COLOR_3 = 2048,
    DRAW_IGNORE_COLOR_4 = 4096,
    DRAW_IGNORE_COLOR_5 = 8192,
    DRAW_IGNORE_COLOR_6 = 16384,
    DRAW_IGNORE_COLOR_7 = 32768,
    DRAW_IGNORE_COLOR_MASK = 65280,
    DRAW_IGNORE_COLOR_ALL = 65280,
    DRAW_CLEAR_DEPTH = 65536,
    DRAW_IGNORE_DEPTH = 131072,
    DRAW_CLEAR_STENCIL = 262144,
    DRAW_IGNORE_STENCIL = 524288,
    DRAW_CLEAR_ALL = 327935,
    DRAW_IGNORE_ALL = 720640,
  }
}
