// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** A reusable group of {@link VisualShaderNode}s similar to a function in programming. */
declare class VisualShaderGroup extends Resource {
  /**
   * The display name of this group. This name is shown as the caption of the {@link VisualShaderNodeGroup} node in the editor.
   */
  group_name: string;
  /**
   * The number of input ports defined for this group. Shrinking the array removes the trailing ports along with any connections made to them.
   */
  input_port_count: int;
  /**
   * The name of the input port at `index`. It's used as a parameter name in the generated shader function, so it's converted into a valid identifier and made unique within the group.
   */
  'input_port_{index}/name': string;
  /** The {@link VisualShaderNode.PortType} of the input port at `index`. */
  'input_port_{index}/type': int;
  /**
   * The number of output ports defined for this group. Shrinking the array removes the trailing ports along with any connections made to them.
   */
  output_port_count: int;
  /**
   * The name of the output port at `index`. It's used as a parameter name in the generated shader function, so it's converted into a valid identifier and made unique within the group.
   */
  'output_port_{index}/name': string;
  /** The {@link VisualShaderNode.PortType} of the output port at `index`. */
  'output_port_{index}/type': int;
  set_group_name(value: string | NodePath): void;
  get_group_name(): string;
  set_input_port_count(value: int): void;
  get_input_port_count(): int;
  set_output_port_count(value: int): void;
  get_output_port_count(): int;

  /** Adds the specified `node` to the group. */
  add_node(node: VisualShaderNode, position: Vector2 | Vector2i, id: int): void;
  /** Attaches the given node to the given frame. */
  attach_node_to_frame(id: int, frame: int): void;
  /** Returns `true` if the specified nodes and ports can be connected. */
  can_connect_nodes(from_node: int, from_port: int, to_node: int, to_port: int): boolean;
  /** Connects the specified nodes and ports. */
  connect_nodes(from_node: int, from_port: int, to_node: int, to_port: int): Error;
  /** Connects the specified nodes and ports, even if they can't be connected. */
  connect_nodes_forced(from_node: int, from_port: int, to_node: int, to_port: int): void;
  /** Detaches the given node from the frame it is attached to. */
  detach_node_from_frame(id: int): void;
  /** Disconnects the specified nodes and ports. */
  disconnect_nodes(from_node: int, from_port: int, to_node: int, to_port: int): void;
  /** Returns the name of the input port at the given `id`. */
  get_input_port_name(id: int): string;
  /** Returns the type of the input port at the given `id`. */
  get_input_port_type(id: int): _GDNativeEnums.VisualShaderNode.PortType;
  /** Returns the shader node instance with the specified `id`. */
  get_node(id: int): VisualShaderNode | null;
  /** Returns the list of connected nodes. */
  get_node_connections(): Array<Dictionary>;
  /** Returns the list of all nodes in the group. */
  get_node_list(): PackedInt32Array;
  /** Returns the position of the specified node within the shader graph. */
  get_node_position(id: int): Vector2;
  /** Returns the name of the output port at the given `id`. */
  get_output_port_name(id: int): string;
  /** Returns the type of the output port at the given `id`. */
  get_output_port_type(id: int): _GDNativeEnums.VisualShaderNode.PortType;
  /** Returns the next valid node ID that can be added to the shader graph. */
  get_valid_node_id(): int;
  /**
   * Inserts an input port at the given `id` with the specified `type` and `name`.
   * Returns the validated port name, which may differ from `name` if a port with the same name already exists. Port names must be unique across both input and output ports.
   */
  insert_input_port(id: int, type_: _GDNativeEnums.VisualShaderNode.PortType, name: string | NodePath): string;
  /**
   * Inserts an output port at the given `id` with the specified `type` and `name`.
   * Returns the validated port name, which may differ from `name` if a port with the same name already exists. Port names must be unique across both input and output ports.
   */
  insert_output_port(id: int, type_: _GDNativeEnums.VisualShaderNode.PortType, name: string | NodePath): string;
  /** Returns `true` if the specified node and port connection exists. */
  is_node_connection(from_node: int, from_port: int, to_node: int, to_port: int): boolean;
  /**
   * Moves the input port at index `from` to index `to`. Connections from input nodes inside the group will be updated accordingly.
   */
  move_input_port(from_: int, to: int): void;
  /**
   * Moves the output port at index `from` to index `to`. Connections to output nodes inside the group will be updated accordingly.
   */
  move_output_port(from_: int, to: int): void;
  /** Removes the input port at the given `id`. */
  remove_input_port(id: int): void;
  /** Removes the specified node from the group. */
  remove_node(id: int): void;
  /** Removes the output port at the given `id`. */
  remove_output_port(id: int): void;
  /** Replaces the specified node with a node of the new class type. */
  replace_node(id: int, new_class: string): void;
  /** Sets the name of the input port at the given `id`. */
  set_input_port_name(id: int, name: string | NodePath): void;
  /** Sets the type of the input port at the given `id`. */
  set_input_port_type(id: int, type_: _GDNativeEnums.VisualShaderNode.PortType): void;
  /** Sets the position of the specified node. */
  set_node_position(id: int, position: Vector2 | Vector2i): void;
  /** Sets the name of the output port at the given `id`. */
  set_output_port_name(id: int, name: string | NodePath): void;
  /** Sets the type of the output port at the given `id`. */
  set_output_port_type(id: int, type_: _GDNativeEnums.VisualShaderNode.PortType): void;
}

declare namespace VisualShaderGroup {
  export type DeepDuplicateMode = _GDNativeEnums.Resource.DeepDuplicateMode;
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}
