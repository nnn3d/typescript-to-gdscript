// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** A {@link Resource} that contains vertex array-based geometry. */
declare class Mesh extends Resource {
  /** Sets a hint to be used for lightmap resolution. */
  lightmap_size_hint: Vector2i;
  set_lightmap_size_hint(value: Vector2i | Vector2): void;
  get_lightmap_size_hint(): Vector2i;

  /** Virtual method to override the {@link AABB} for a custom class extending {@link Mesh}. */
  _get_aabb(): AABB;
  /** Virtual method to override the number of blend shapes for a custom class extending {@link Mesh}. */
  _get_blend_shape_count(): int;
  /**
   * Virtual method to override the retrieval of blend shape names for a custom class extending {@link Mesh}.
   */
  _get_blend_shape_name(index: int): string;
  /** Virtual method to override the surface count for a custom class extending {@link Mesh}. */
  _get_surface_count(): int;
  /** Virtual method to override the names of blend shapes for a custom class extending {@link Mesh}. */
  _set_blend_shape_name(index: int, name: string): void;
  /**
   * Virtual method to override the surface array index length for a custom class extending {@link Mesh}.
   */
  _surface_get_array_index_len(index: int): int;
  /** Virtual method to override the surface array length for a custom class extending {@link Mesh}. */
  _surface_get_array_len(index: int): int;
  /** Virtual method to override the surface arrays for a custom class extending {@link Mesh}. */
  _surface_get_arrays(index: int): Array<unknown>;
  /** Virtual method to override the blend shape arrays for a custom class extending {@link Mesh}. */
  _surface_get_blend_shape_arrays(index: int): Array<Array<unknown>>;
  /** Virtual method to override the surface format for a custom class extending {@link Mesh}. */
  _surface_get_format(index: int): int;
  /** Virtual method to override the surface LODs for a custom class extending {@link Mesh}. */
  _surface_get_lods(index: int): Dictionary;
  /** Virtual method to override the surface material for a custom class extending {@link Mesh}. */
  _surface_get_material(index: int): Material | null;
  /** Virtual method to override the surface primitive type for a custom class extending {@link Mesh}. */
  _surface_get_primitive_type(index: int): int;
  /**
   * Virtual method to override the setting of a `material` at the given `index` for a custom class extending {@link Mesh}.
   */
  _surface_set_material(index: int, material: Material): void;
  /**
   * Calculate a {@link ConvexPolygonShape3D} from the mesh.
   * If `clean` is `true` (default), duplicate and interior vertices are removed automatically. You can set it to `false` to make the process faster if not needed.
   * If `simplify` is `true`, the geometry can be further simplified to reduce the number of vertices. Disabled by default.
   */
  create_convex_shape(clean?: boolean, simplify?: boolean): ConvexPolygonShape3D;
  /**
   * Calculate an outline mesh at a defined offset (margin) from the original mesh.
   * **Note:** This method typically returns the vertices in reverse order (e.g. clockwise to counterclockwise).
   */
  create_outline(margin: float): Mesh | null;
  /** Creates a placeholder version of this resource ({@link PlaceholderMesh}). */
  create_placeholder(): Resource;
  /** Calculate a {@link ConcavePolygonShape3D} from the mesh. */
  create_trimesh_shape(): ConcavePolygonShape3D;
  /**
   * Generate a {@link TriangleMesh} from the mesh. Considers only surfaces using one of these primitive types: {@link PRIMITIVE_TRIANGLES}, {@link PRIMITIVE_TRIANGLE_STRIP}.
   */
  generate_triangle_mesh(): TriangleMesh | null;
  /**
   * Returns the smallest {@link AABB} enclosing this mesh in local space. Not affected by `custom_aabb`.
   * **Note:** This is only implemented for {@link ArrayMesh} and {@link PrimitiveMesh}.
   */
  get_aabb(): AABB;
  /**
   * Returns all the vertices that make up the faces of the mesh. Each three vertices represent one triangle.
   */
  get_faces(): PackedVector3Array;
  /**
   * Returns the number of surfaces that the {@link Mesh} holds. This is equivalent to {@link MeshInstance3D.get_surface_override_material_count}.
   */
  get_surface_count(): int;
  /**
   * Returns the arrays for the vertices, normals, UVs, etc. that make up the requested surface (see {@link ArrayMesh.add_surface_from_arrays}).
   */
  surface_get_arrays(surf_idx: int): Array<unknown>;
  /** Returns the blend shape arrays for the requested surface. */
  surface_get_blend_shape_arrays(surf_idx: int): Array<Array<unknown>>;
  /**
   * Returns a {@link Material} in a given surface. Surface is rendered using this material.
   * **Note:** This returns the material within the {@link Mesh} resource, not the {@link Material} associated to the {@link MeshInstance3D}'s Surface Material Override properties. To get the {@link Material} associated to the {@link MeshInstance3D}'s Surface Material Override properties, use {@link MeshInstance3D.get_surface_override_material} instead.
   */
  surface_get_material(surf_idx: int): Material | null;
  /**
   * Sets a {@link Material} for a given surface. Surface will be rendered using this material.
   * **Note:** This assigns the material within the {@link Mesh} resource, not the {@link Material} associated to the {@link MeshInstance3D}'s Surface Material Override properties. To set the {@link Material} associated to the {@link MeshInstance3D}'s Surface Material Override properties, use {@link MeshInstance3D.set_surface_override_material} instead.
   */
  surface_set_material(surf_idx: int, material: Material): void;

  // enum PrimitiveType
  /** Render array as points (one vertex equals one point). */
  static readonly PRIMITIVE_POINTS: _GDNativeEnums.Mesh.PrimitiveType;
  /** Render array as lines (every two vertices a line is created). */
  static readonly PRIMITIVE_LINES: _GDNativeEnums.Mesh.PrimitiveType;
  /** Render array as line strip. */
  static readonly PRIMITIVE_LINE_STRIP: _GDNativeEnums.Mesh.PrimitiveType;
  /** Render array as triangles (every three vertices a triangle is created). */
  static readonly PRIMITIVE_TRIANGLES: _GDNativeEnums.Mesh.PrimitiveType;
  /** Render array as triangle strips. */
  static readonly PRIMITIVE_TRIANGLE_STRIP: _GDNativeEnums.Mesh.PrimitiveType;
  // enum ArrayType
  /** {@link PackedVector3Array}, {@link PackedVector2Array}, or {@link Array} of vertex positions. */
  static readonly ARRAY_VERTEX: _GDNativeEnums.Mesh.ArrayType;
  /**
   * {@link PackedVector3Array} of vertex normals.
   * **Note:** The array has to consist of normal vectors, otherwise they will be normalized by the engine, potentially causing visual discrepancies.
   */
  static readonly ARRAY_NORMAL: _GDNativeEnums.Mesh.ArrayType;
  /**
   * {@link PackedFloat32Array} of vertex tangents. Each element in groups of 4 floats, first 3 floats determine the tangent, and the last the binormal direction as -1 or 1.
   */
  static readonly ARRAY_TANGENT: _GDNativeEnums.Mesh.ArrayType;
  /** {@link PackedColorArray} of vertex colors. */
  static readonly ARRAY_COLOR: _GDNativeEnums.Mesh.ArrayType;
  /** {@link PackedVector2Array} for UV coordinates. */
  static readonly ARRAY_TEX_UV: _GDNativeEnums.Mesh.ArrayType;
  /** {@link PackedVector2Array} for second UV coordinates. */
  static readonly ARRAY_TEX_UV2: _GDNativeEnums.Mesh.ArrayType;
  /**
   * Contains custom color channel 0. {@link PackedByteArray} if `(format >> Mesh.ARRAY_FORMAT_CUSTOM0_SHIFT) & Mesh.ARRAY_FORMAT_CUSTOM_MASK` is {@link ARRAY_CUSTOM_RGBA8_UNORM}, {@link ARRAY_CUSTOM_RGBA8_SNORM}, {@link ARRAY_CUSTOM_RG_HALF}, or {@link ARRAY_CUSTOM_RGBA_HALF}. {@link PackedFloat32Array} otherwise.
   */
  static readonly ARRAY_CUSTOM0: _GDNativeEnums.Mesh.ArrayType;
  /**
   * Contains custom color channel 1. {@link PackedByteArray} if `(format >> Mesh.ARRAY_FORMAT_CUSTOM1_SHIFT) & Mesh.ARRAY_FORMAT_CUSTOM_MASK` is {@link ARRAY_CUSTOM_RGBA8_UNORM}, {@link ARRAY_CUSTOM_RGBA8_SNORM}, {@link ARRAY_CUSTOM_RG_HALF}, or {@link ARRAY_CUSTOM_RGBA_HALF}. {@link PackedFloat32Array} otherwise.
   */
  static readonly ARRAY_CUSTOM1: _GDNativeEnums.Mesh.ArrayType;
  /**
   * Contains custom color channel 2. {@link PackedByteArray} if `(format >> Mesh.ARRAY_FORMAT_CUSTOM2_SHIFT) & Mesh.ARRAY_FORMAT_CUSTOM_MASK` is {@link ARRAY_CUSTOM_RGBA8_UNORM}, {@link ARRAY_CUSTOM_RGBA8_SNORM}, {@link ARRAY_CUSTOM_RG_HALF}, or {@link ARRAY_CUSTOM_RGBA_HALF}. {@link PackedFloat32Array} otherwise.
   */
  static readonly ARRAY_CUSTOM2: _GDNativeEnums.Mesh.ArrayType;
  /**
   * Contains custom color channel 3. {@link PackedByteArray} if `(format >> Mesh.ARRAY_FORMAT_CUSTOM3_SHIFT) & Mesh.ARRAY_FORMAT_CUSTOM_MASK` is {@link ARRAY_CUSTOM_RGBA8_UNORM}, {@link ARRAY_CUSTOM_RGBA8_SNORM}, {@link ARRAY_CUSTOM_RG_HALF}, or {@link ARRAY_CUSTOM_RGBA_HALF}. {@link PackedFloat32Array} otherwise.
   */
  static readonly ARRAY_CUSTOM3: _GDNativeEnums.Mesh.ArrayType;
  /**
   * {@link PackedFloat32Array} or {@link PackedInt32Array} of bone indices. Contains either 4 or 8 numbers per vertex depending on the presence of the {@link ARRAY_FLAG_USE_8_BONE_WEIGHTS} flag.
   */
  static readonly ARRAY_BONES: _GDNativeEnums.Mesh.ArrayType;
  /**
   * {@link PackedFloat32Array} or {@link PackedFloat64Array} of bone weights in the range `0.0` to `1.0` (inclusive). Contains either 4 or 8 numbers per vertex depending on the presence of the {@link ARRAY_FLAG_USE_8_BONE_WEIGHTS} flag.
   */
  static readonly ARRAY_WEIGHTS: _GDNativeEnums.Mesh.ArrayType;
  /**
   * {@link PackedInt32Array} of integers used as indices referencing vertices, colors, normals, tangents, and textures. All of those arrays must have the same number of elements as the vertex array. No index can be beyond the vertex array size. When this index array is present, it puts the function into "index mode," where the index selects the *i*'th vertex, normal, tangent, color, UV, etc. This means if you want to have different normals or colors along an edge, you have to duplicate the vertices.
   * For triangles, the index array is interpreted as triples, referring to the vertices of each triangle. For lines, the index array is in pairs indicating the start and end of each line.
   */
  static readonly ARRAY_INDEX: _GDNativeEnums.Mesh.ArrayType;
  /** Represents the size of the {@link ArrayType} enum. */
  static readonly ARRAY_MAX: _GDNativeEnums.Mesh.ArrayType;
  // enum ArrayCustomFormat
  /**
   * Indicates this custom channel contains unsigned normalized byte colors from 0 to 1, encoded as {@link PackedByteArray}.
   */
  static readonly ARRAY_CUSTOM_RGBA8_UNORM: _GDNativeEnums.Mesh.ArrayCustomFormat;
  /**
   * Indicates this custom channel contains signed normalized byte colors from -1 to 1, encoded as {@link PackedByteArray}.
   */
  static readonly ARRAY_CUSTOM_RGBA8_SNORM: _GDNativeEnums.Mesh.ArrayCustomFormat;
  /**
   * Indicates this custom channel contains half precision float colors, encoded as {@link PackedByteArray}. Only red and green channels are used.
   */
  static readonly ARRAY_CUSTOM_RG_HALF: _GDNativeEnums.Mesh.ArrayCustomFormat;
  /**
   * Indicates this custom channel contains half precision float colors, encoded as {@link PackedByteArray}.
   */
  static readonly ARRAY_CUSTOM_RGBA_HALF: _GDNativeEnums.Mesh.ArrayCustomFormat;
  /**
   * Indicates this custom channel contains full float colors, in a {@link PackedFloat32Array}. Only the red channel is used.
   */
  static readonly ARRAY_CUSTOM_R_FLOAT: _GDNativeEnums.Mesh.ArrayCustomFormat;
  /**
   * Indicates this custom channel contains full float colors, in a {@link PackedFloat32Array}. Only red and green channels are used.
   */
  static readonly ARRAY_CUSTOM_RG_FLOAT: _GDNativeEnums.Mesh.ArrayCustomFormat;
  /**
   * Indicates this custom channel contains full float colors, in a {@link PackedFloat32Array}. Only red, green and blue channels are used.
   */
  static readonly ARRAY_CUSTOM_RGB_FLOAT: _GDNativeEnums.Mesh.ArrayCustomFormat;
  /** Indicates this custom channel contains full float colors, in a {@link PackedFloat32Array}. */
  static readonly ARRAY_CUSTOM_RGBA_FLOAT: _GDNativeEnums.Mesh.ArrayCustomFormat;
  /** Represents the size of the {@link ArrayCustomFormat} enum. */
  static readonly ARRAY_CUSTOM_MAX: _GDNativeEnums.Mesh.ArrayCustomFormat;
  // enum ArrayFormat
  /** Mesh array contains vertices. All meshes require a vertex array so this should always be present. */
  static readonly ARRAY_FORMAT_VERTEX: int;
  /** Mesh array contains normals. */
  static readonly ARRAY_FORMAT_NORMAL: int;
  /** Mesh array contains tangents. */
  static readonly ARRAY_FORMAT_TANGENT: int;
  /** Mesh array contains colors. */
  static readonly ARRAY_FORMAT_COLOR: int;
  /** Mesh array contains UVs. */
  static readonly ARRAY_FORMAT_TEX_UV: int;
  /** Mesh array contains second UV. */
  static readonly ARRAY_FORMAT_TEX_UV2: int;
  /** Mesh array contains custom channel index 0. */
  static readonly ARRAY_FORMAT_CUSTOM0: int;
  /** Mesh array contains custom channel index 1. */
  static readonly ARRAY_FORMAT_CUSTOM1: int;
  /** Mesh array contains custom channel index 2. */
  static readonly ARRAY_FORMAT_CUSTOM2: int;
  /** Mesh array contains custom channel index 3. */
  static readonly ARRAY_FORMAT_CUSTOM3: int;
  /** Mesh array contains bones. */
  static readonly ARRAY_FORMAT_BONES: int;
  /** Mesh array contains bone weights. */
  static readonly ARRAY_FORMAT_WEIGHTS: int;
  /** Mesh array uses indices. */
  static readonly ARRAY_FORMAT_INDEX: int;
  /** Mask of mesh channels permitted in blend shapes. */
  static readonly ARRAY_FORMAT_BLEND_SHAPE_MASK: int;
  /** Shift of first custom channel. */
  static readonly ARRAY_FORMAT_CUSTOM_BASE: int;
  /** Number of format bits per custom channel. See {@link ArrayCustomFormat}. */
  static readonly ARRAY_FORMAT_CUSTOM_BITS: int;
  /** Amount to shift {@link ArrayCustomFormat} for custom channel index 0. */
  static readonly ARRAY_FORMAT_CUSTOM0_SHIFT: int;
  /** Amount to shift {@link ArrayCustomFormat} for custom channel index 1. */
  static readonly ARRAY_FORMAT_CUSTOM1_SHIFT: int;
  /** Amount to shift {@link ArrayCustomFormat} for custom channel index 2. */
  static readonly ARRAY_FORMAT_CUSTOM2_SHIFT: int;
  /** Amount to shift {@link ArrayCustomFormat} for custom channel index 3. */
  static readonly ARRAY_FORMAT_CUSTOM3_SHIFT: int;
  /**
   * Mask of custom format bits per custom channel. Must be shifted by one of the SHIFT constants. See {@link ArrayCustomFormat}.
   */
  static readonly ARRAY_FORMAT_CUSTOM_MASK: int;
  /**
   * Shift of first compress flag. Compress flags should be passed to {@link ArrayMesh.add_surface_from_arrays} and {@link SurfaceTool.commit}.
   */
  static readonly ARRAY_COMPRESS_FLAGS_BASE: int;
  /** Flag used to mark that the array contains 2D vertices. */
  static readonly ARRAY_FLAG_USE_2D_VERTICES: int;
  /** Flag used to mark that the mesh data will use `GL_DYNAMIC_DRAW` on GLES. Unused on Vulkan. */
  static readonly ARRAY_FLAG_USE_DYNAMIC_UPDATE: int;
  /**
   * Flag used to mark that the mesh contains up to 8 bone influences per vertex. This flag indicates that {@link ARRAY_BONES} and {@link ARRAY_WEIGHTS} elements will have double length.
   */
  static readonly ARRAY_FLAG_USE_8_BONE_WEIGHTS: int;
  /** Flag used to mark that the mesh intentionally contains no vertex array. */
  static readonly ARRAY_FLAG_USES_EMPTY_VERTEX_ARRAY: int;
  /**
   * Flag used to mark that a mesh is using compressed attributes (vertices, normals, tangents, UVs). When this form of compression is enabled, vertex positions will be packed into an RGBA16UNORM attribute and scaled in the vertex shader. The normal and tangent will be packed into an RG16UNORM representing an axis, and a 16-bit float stored in the A-channel of the vertex. UVs will use 16-bit normalized floats instead of full 32-bit signed floats. When using this compression mode you must use either vertices, normals, and tangents or only vertices. You cannot use normals without tangents. Importers will automatically enable this compression if they can.
   */
  static readonly ARRAY_FLAG_COMPRESS_ATTRIBUTES: int;
  /**
   * Flag used to mark that the surface's vertex, attribute, skin, and index buffers must be created with the storage-buffer usage bit so they can be bound as storage buffers in compute shaders. This is required to write into them from a compute pipeline through the {@link RID}s returned by {@link RenderingServer.mesh_surface_get_vertex_buffer_rd_rid} and the matching methods for the attribute, skin, and index buffers. Has no effect on the OpenGL backend, which does not expose {@link RenderingDevice} {@link RID}s.
   */
  static readonly ARRAY_FLAG_USE_STORAGE_BUFFER: int;
  // enum BlendShapeMode
  /** Blend shapes are normalized. */
  static readonly BLEND_SHAPE_MODE_NORMALIZED: _GDNativeEnums.Mesh.BlendShapeMode;
  /** Blend shapes are relative to base weight. */
  static readonly BLEND_SHAPE_MODE_RELATIVE: _GDNativeEnums.Mesh.BlendShapeMode;
  static readonly PrimitiveType: typeof _GDNativeEnums.Mesh.PrimitiveType;
  static readonly ArrayType: typeof _GDNativeEnums.Mesh.ArrayType;
  static readonly ArrayCustomFormat: typeof _GDNativeEnums.Mesh.ArrayCustomFormat;
  static readonly ArrayFormat: typeof _GDNativeEnums.Mesh.ArrayFormat;
  static readonly BlendShapeMode: typeof _GDNativeEnums.Mesh.BlendShapeMode;
  static readonly [__native_enum_qualifiers]: Record<"PrimitiveType" | "ArrayType" | "ArrayCustomFormat" | "ArrayFormat" | "BlendShapeMode" | "DeepDuplicateMode" | "ConnectFlags", true>;
}

declare interface Mesh extends _GDGetClassStaticProps<typeof Mesh> {}

declare namespace Mesh {
  export type PrimitiveType = _GDNativeEnums.Mesh.PrimitiveType;
  export type ArrayType = _GDNativeEnums.Mesh.ArrayType;
  export type ArrayCustomFormat = _GDNativeEnums.Mesh.ArrayCustomFormat;
  export type ArrayFormat = _GDNativeEnums.Mesh.ArrayFormat;
  export type BlendShapeMode = _GDNativeEnums.Mesh.BlendShapeMode;
  export type DeepDuplicateMode = _GDNativeEnums.Resource.DeepDuplicateMode;
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}

declare namespace _GDNativeEnums.Mesh {
  const enum PrimitiveType {
    PRIMITIVE_POINTS = 0,
    PRIMITIVE_LINES = 1,
    PRIMITIVE_LINE_STRIP = 2,
    PRIMITIVE_TRIANGLES = 3,
    PRIMITIVE_TRIANGLE_STRIP = 4,
  }
  const enum ArrayType {
    ARRAY_VERTEX = 0,
    ARRAY_NORMAL = 1,
    ARRAY_TANGENT = 2,
    ARRAY_COLOR = 3,
    ARRAY_TEX_UV = 4,
    ARRAY_TEX_UV2 = 5,
    ARRAY_CUSTOM0 = 6,
    ARRAY_CUSTOM1 = 7,
    ARRAY_CUSTOM2 = 8,
    ARRAY_CUSTOM3 = 9,
    ARRAY_BONES = 10,
    ARRAY_WEIGHTS = 11,
    ARRAY_INDEX = 12,
    ARRAY_MAX = 13,
  }
  const enum ArrayCustomFormat {
    ARRAY_CUSTOM_RGBA8_UNORM = 0,
    ARRAY_CUSTOM_RGBA8_SNORM = 1,
    ARRAY_CUSTOM_RG_HALF = 2,
    ARRAY_CUSTOM_RGBA_HALF = 3,
    ARRAY_CUSTOM_R_FLOAT = 4,
    ARRAY_CUSTOM_RG_FLOAT = 5,
    ARRAY_CUSTOM_RGB_FLOAT = 6,
    ARRAY_CUSTOM_RGBA_FLOAT = 7,
    ARRAY_CUSTOM_MAX = 8,
  }
  const enum ArrayFormat {
    ARRAY_FORMAT_VERTEX = 1,
    ARRAY_FORMAT_NORMAL = 2,
    ARRAY_FORMAT_TANGENT = 4,
    ARRAY_FORMAT_COLOR = 8,
    ARRAY_FORMAT_TEX_UV = 16,
    ARRAY_FORMAT_TEX_UV2 = 32,
    ARRAY_FORMAT_CUSTOM0 = 64,
    ARRAY_FORMAT_CUSTOM1 = 128,
    ARRAY_FORMAT_CUSTOM2 = 256,
    ARRAY_FORMAT_CUSTOM3 = 512,
    ARRAY_FORMAT_BONES = 1024,
    ARRAY_FORMAT_WEIGHTS = 2048,
    ARRAY_FORMAT_INDEX = 4096,
    ARRAY_FORMAT_BLEND_SHAPE_MASK = 7,
    ARRAY_FORMAT_CUSTOM_BASE = 13,
    ARRAY_FORMAT_CUSTOM_BITS = 3,
    ARRAY_FORMAT_CUSTOM0_SHIFT = 13,
    ARRAY_FORMAT_CUSTOM1_SHIFT = 16,
    ARRAY_FORMAT_CUSTOM2_SHIFT = 19,
    ARRAY_FORMAT_CUSTOM3_SHIFT = 22,
    ARRAY_FORMAT_CUSTOM_MASK = 7,
    ARRAY_COMPRESS_FLAGS_BASE = 25,
    ARRAY_FLAG_USE_2D_VERTICES = 33554432,
    ARRAY_FLAG_USE_DYNAMIC_UPDATE = 67108864,
    ARRAY_FLAG_USE_8_BONE_WEIGHTS = 134217728,
    ARRAY_FLAG_USES_EMPTY_VERTEX_ARRAY = 268435456,
    ARRAY_FLAG_COMPRESS_ATTRIBUTES = 536870912,
    ARRAY_FLAG_USE_STORAGE_BUFFER = 1073741824,
  }
  const enum BlendShapeMode {
    BLEND_SHAPE_MODE_NORMALIZED = 0,
    BLEND_SHAPE_MODE_RELATIVE = 1,
  }
}
