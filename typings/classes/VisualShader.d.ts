// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** A custom shader program with a visual editor. */
declare class VisualShader extends Shader {
  /** Deprecated. */
  graph_offset: Vector2;
  set_graph_offset(value: Vector2 | Vector2i): void;
  get_graph_offset(): Vector2;

  /** Adds the specified `node` to the shader. */
  add_node(type_: _GDNativeEnums.VisualShader.Type, node: VisualShaderNode, position: Vector2 | Vector2i, id: int): void;
  /** Adds a new varying value node to the shader. */
  add_varying(name: string | NodePath, mode: _GDNativeEnums.VisualShader.VaryingMode, type_: _GDNativeEnums.VisualShader.VaryingType): void;
  /** Attaches the given node to the given frame. */
  attach_node_to_frame(type_: _GDNativeEnums.VisualShader.Type, id: int, frame: int): void;
  /** Returns `true` if the specified nodes and ports can be connected together. */
  can_connect_nodes(type_: _GDNativeEnums.VisualShader.Type, from_node: int, from_port: int, to_node: int, to_port: int): boolean;
  /** Connects the specified nodes and ports. */
  connect_nodes(type_: _GDNativeEnums.VisualShader.Type, from_node: int, from_port: int, to_node: int, to_port: int): Error;
  /**
   * Connects the specified nodes and ports, even if they can't be connected. Such connection is invalid and will not function properly.
   */
  connect_nodes_forced(type_: _GDNativeEnums.VisualShader.Type, from_node: int, from_port: int, to_node: int, to_port: int): void;
  /** Detaches the given node from the frame it is attached to. */
  detach_node_from_frame(type_: _GDNativeEnums.VisualShader.Type, id: int): void;
  /** Connects the specified nodes and ports. */
  disconnect_nodes(type_: _GDNativeEnums.VisualShader.Type, from_node: int, from_port: int, to_node: int, to_port: int): void;
  /** Returns the shader node instance with specified `type` and `id`. */
  get_node(type_: _GDNativeEnums.VisualShader.Type, id: int): VisualShaderNode | null;
  /** Returns the list of connected nodes with the specified type. */
  get_node_connections(type_: _GDNativeEnums.VisualShader.Type): Array<Dictionary>;
  /** Returns the list of all nodes in the shader with the specified type. */
  get_node_list(type_: _GDNativeEnums.VisualShader.Type): PackedInt32Array;
  /** Returns the position of the specified node within the shader graph. */
  get_node_position(type_: _GDNativeEnums.VisualShader.Type, id: int): Vector2;
  /** Returns next valid node ID that can be added to the shader graph. */
  get_valid_node_id(type_: _GDNativeEnums.VisualShader.Type): int;
  /** Returns `true` if the shader has a varying with the given `name`. */
  has_varying(name: string | NodePath): boolean;
  /** Returns `true` if the specified node and port connection exists. */
  is_node_connection(type_: _GDNativeEnums.VisualShader.Type, from_node: int, from_port: int, to_node: int, to_port: int): boolean;
  /** Removes the specified node from the shader. */
  remove_node(type_: _GDNativeEnums.VisualShader.Type, id: int): void;
  /**
   * Removes a varying value node with the given `name`. Prints an error if a node with this name is not found.
   */
  remove_varying(name: string | NodePath): void;
  /** Replaces the specified node with a node of new class type. */
  replace_node(type_: _GDNativeEnums.VisualShader.Type, id: int, new_class: string): void;
  /** Sets the mode of this shader. */
  set_mode(mode: _GDNativeEnums.Shader.Mode): void;
  /** Sets the position of the specified node. */
  set_node_position(type_: _GDNativeEnums.VisualShader.Type, id: int, position: Vector2 | Vector2i): void;

  // enum Type
  /** A vertex shader, operating on vertices. */
  static readonly TYPE_VERTEX: _GDNativeEnums.VisualShader.Type;
  /** A fragment shader, operating on fragments (pixels). */
  static readonly TYPE_FRAGMENT: _GDNativeEnums.VisualShader.Type;
  /** A shader for light calculations. */
  static readonly TYPE_LIGHT: _GDNativeEnums.VisualShader.Type;
  /** A function for the "start" stage of particle shader. */
  static readonly TYPE_START: _GDNativeEnums.VisualShader.Type;
  /** A function for the "process" stage of particle shader. */
  static readonly TYPE_PROCESS: _GDNativeEnums.VisualShader.Type;
  /** A function for the "collide" stage (particle collision handler) of particle shader. */
  static readonly TYPE_COLLIDE: _GDNativeEnums.VisualShader.Type;
  /** A function for the "start" stage of particle shader, with customized output. */
  static readonly TYPE_START_CUSTOM: _GDNativeEnums.VisualShader.Type;
  /** A function for the "process" stage of particle shader, with customized output. */
  static readonly TYPE_PROCESS_CUSTOM: _GDNativeEnums.VisualShader.Type;
  /** A shader for 3D environment's sky. */
  static readonly TYPE_SKY: _GDNativeEnums.VisualShader.Type;
  /** A compute shader that runs for each froxel of the volumetric fog map. */
  static readonly TYPE_FOG: _GDNativeEnums.VisualShader.Type;
  /** A shader used to process blit calls to a DrawableTexture. */
  static readonly TYPE_TEXTURE_BLIT: _GDNativeEnums.VisualShader.Type;
  /** Represents the size of the {@link Type} enum. */
  static readonly TYPE_MAX: _GDNativeEnums.VisualShader.Type;
  // enum VaryingMode
  /** Varying is passed from `Vertex` function to `Fragment` and `Light` functions. */
  static readonly VARYING_MODE_VERTEX_TO_FRAG_LIGHT: _GDNativeEnums.VisualShader.VaryingMode;
  /** Varying is passed from `Fragment` function to `Light` function. */
  static readonly VARYING_MODE_FRAG_TO_LIGHT: _GDNativeEnums.VisualShader.VaryingMode;
  /** Represents the size of the {@link VaryingMode} enum. */
  static readonly VARYING_MODE_MAX: _GDNativeEnums.VisualShader.VaryingMode;
  // enum VaryingType
  /** Varying is of type [float]. */
  static readonly VARYING_TYPE_FLOAT: _GDNativeEnums.VisualShader.VaryingType;
  /** Varying is of type [int]. */
  static readonly VARYING_TYPE_INT: _GDNativeEnums.VisualShader.VaryingType;
  /** Varying is of type unsigned [int]. */
  static readonly VARYING_TYPE_UINT: _GDNativeEnums.VisualShader.VaryingType;
  /** Varying is of type {@link Vector2}. */
  static readonly VARYING_TYPE_VECTOR_2D: _GDNativeEnums.VisualShader.VaryingType;
  /** Varying is of type {@link Vector3}. */
  static readonly VARYING_TYPE_VECTOR_3D: _GDNativeEnums.VisualShader.VaryingType;
  /** Varying is of type {@link Vector4}. */
  static readonly VARYING_TYPE_VECTOR_4D: _GDNativeEnums.VisualShader.VaryingType;
  /** Varying is of type [bool]. */
  static readonly VARYING_TYPE_BOOLEAN: _GDNativeEnums.VisualShader.VaryingType;
  /** Varying is of type {@link Transform3D}. */
  static readonly VARYING_TYPE_TRANSFORM: _GDNativeEnums.VisualShader.VaryingType;
  /** Represents the size of the {@link VaryingType} enum. */
  static readonly VARYING_TYPE_MAX: _GDNativeEnums.VisualShader.VaryingType;
  static readonly Type: typeof _GDNativeEnums.VisualShader.Type;
  static readonly VaryingMode: typeof _GDNativeEnums.VisualShader.VaryingMode;
  static readonly VaryingType: typeof _GDNativeEnums.VisualShader.VaryingType;
  static readonly [__native_enum_qualifiers]: Record<"Type" | "VaryingMode" | "VaryingType" | "Mode" | "DeepDuplicateMode" | "ConnectFlags", true>;

  /** Indicates an invalid {@link VisualShader} node. */
  static readonly NODE_ID_INVALID: int;
  /** Indicates an output node of {@link VisualShader}. */
  static readonly NODE_ID_OUTPUT: int;
}

declare interface VisualShader extends _GDGetClassStaticProps<typeof VisualShader> {}

declare namespace VisualShader {
  export type Type = _GDNativeEnums.VisualShader.Type;
  export type VaryingMode = _GDNativeEnums.VisualShader.VaryingMode;
  export type VaryingType = _GDNativeEnums.VisualShader.VaryingType;
  export type Mode = _GDNativeEnums.Shader.Mode;
  export type DeepDuplicateMode = _GDNativeEnums.Resource.DeepDuplicateMode;
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}

declare namespace _GDNativeEnums.VisualShader {
  const enum Type {
    TYPE_VERTEX = 0,
    TYPE_FRAGMENT = 1,
    TYPE_LIGHT = 2,
    TYPE_START = 3,
    TYPE_PROCESS = 4,
    TYPE_COLLIDE = 5,
    TYPE_START_CUSTOM = 6,
    TYPE_PROCESS_CUSTOM = 7,
    TYPE_SKY = 8,
    TYPE_FOG = 9,
    TYPE_TEXTURE_BLIT = 10,
    TYPE_MAX = 11,
  }
  const enum VaryingMode {
    VARYING_MODE_VERTEX_TO_FRAG_LIGHT = 0,
    VARYING_MODE_FRAG_TO_LIGHT = 1,
    VARYING_MODE_MAX = 2,
  }
  const enum VaryingType {
    VARYING_TYPE_FLOAT = 0,
    VARYING_TYPE_INT = 1,
    VARYING_TYPE_UINT = 2,
    VARYING_TYPE_VECTOR_2D = 3,
    VARYING_TYPE_VECTOR_3D = 4,
    VARYING_TYPE_VECTOR_4D = 5,
    VARYING_TYPE_BOOLEAN = 6,
    VARYING_TYPE_TRANSFORM = 7,
    VARYING_TYPE_MAX = 8,
  }
}
