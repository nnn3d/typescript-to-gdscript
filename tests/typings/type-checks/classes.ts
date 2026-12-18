// Tests for Godot class hierarchy and type relationships

// ─── Inheritance chain ──────────────────────────────────────

class InheritanceTest extends Node {
  test_inheritance() {
    let obj: GodotObject = new Node();
    let ref: RefCounted = new Resource();
    let node: Node = new Node2D();
    let node2d: Node2D = new Sprite2D();

    // @ts-expect-error — Node is not RefCounted (different branch)
    let bad: RefCounted = new Node();

    // @ts-expect-error — Sprite2D is not RefCounted
    let bad2: RefCounted = new Sprite2D();

    // @ts-expect-error — RefCounted is not Node
    let bad3: Node = new RefCounted();
  }
}

// ─── Node methods ───────────────────────────────────────────

class NodeMethodsTest extends Node {
  test_node_methods() {
    // Lifecycle methods
    this._ready();
    this._process(0.016);
    this._physics_process(0.016);

    // Tree operations
    let child = new Node();
    this.add_child(child);
    this.remove_child(child);
    let found: Node | null = this.get_node('Path/To/Node');
    let maybe: Node | null = this.get_node_or_null('Maybe');
    let count: int = this.get_child_count();
    let parent: Node | null = this.get_parent();
    let path: NodePath = this.get_path();

    // Node inherits GodotObject methods
    let cls: string = this.get_class();
    let id: int = this.get_instance_id();
    child.free();
  }
}

// ─── Vector2 ────────────────────────────────────────────────

class VectorTest extends Node {
  test_vector2() {
    let v = Vector2();
    v.x = 10.0;
    v.y = 20.0;

    let len: float = v.length();
    let norm: Vector2 = v.normalized();
    let dot: float = v.dot(Vector2());
    let dist: float = v.distance_to(Vector2());
    let angle: float = v.angle();
    let lerped: Vector2 = v.lerp(Vector2(), 0.5);
    let rotated: Vector2 = v.rotated(1.57);
    let abs_v: Vector2 = v.abs();

    // Static members
    let axis_x: int = Vector2.AXIS_X;
    let zero: Vector2 = Vector2.ZERO;

    // Static factory
    let from: Vector2 = Vector2.from_angle(1.0);

    // @ts-expect-error — Vector2 has no push method
    v.push(1);

    // @ts-expect-error — Vector2 has no length property (it's a method)
    let bad: number = v.length;
  }
}

// ─── Callable / Function ────────────────────────────────────

class CallableTest extends Node {
  test_callable_class() {
    let c = Callable();
    let result: unknown = c.call();
    c.call_deferred();
    let bound: Callable = c.bind();
    let method: string = c.get_method();
    let obj: GodotObject | null = c.get_object();
    let is_null: boolean = c.is_null();
    let is_valid: boolean = c.is_valid();

    // Static factory
    let created: Callable = Callable.create(this, 'method_name');
  }

  test_function_interface() {
    // Function interface has Callable-like methods (bind, call)
    let fn: Function = () => {};
    let bound: Callable = fn.bind();
    let result: unknown = fn.call();
    let arg_count: int = fn.get_argument_count();
  }
}

// ─── Signal type on classes ─────────────────────────────────

class SignalPropertyTest extends Node {
  test_builtin_signals() {
    // GodotObject has built-in signals
    this.property_list_changed.emit();
    this.script_changed.emit();

    // @ts-expect-error — these signals take no args
    this.property_list_changed.emit(42);
  }
}

// ─── GodotObject ─────────────────────────────────

class GodotObjectTest extends GodotObject {
  test_fn(value: string): number {
    return 0;
  }
  test_val = 10;
  test_builtin_methods() {
    const t: unknown = this.call('test_fn', 'sdf');
    // @ts-expect-error — problems with ts typings
    const t2: number = this.call('test_fn', 'sdf');
    // String fallback overload accepts any args
    const t3 = this.call('test_fn', 0);
    const t4 = this.call('test_val');
  }
}

// ─── Global functions ───────────────────────────────────────

class GlobalFunctionsTest extends Node {
  test_global_functions() {
    // Math functions
    let a: float = absf(-3.14);
    let b: int = absi(-42);
    let c: float = cos(1.0);
    let d: float = sin(1.0);
    let e: float = sqrt(4.0);
    let f: unknown = lerp(0.0, 1.0, 0.5);
    let g: float = clampf(1.5, 0.0, 1.0);
    let h: int = clampi(5, 0, 3);

    // Print functions
    print('hello');
    print('a', 'b', 'c');
    printerr('error');
    prints('spaced', 'output');

    // Utility
    let hashed: int = hash('test');
    let type: string = type_string(0);
    let valid: boolean = is_instance_valid(this);
  }
}

// ─── NodePath lookups ───────────────────────────────────────

class NodePathLookupTest extends Node {
  test_nodepath() {
    // Godot's own parameter type for these three. A `NodePath` value
    // carries no literal for the scene-tree lookup to match, so the
    // result is the untyped form.
    let path: NodePath = NodePath('Child');
    let node: Node | null = this.get_node(path);
    let maybe: Node | null = this.get_node_or_null(path);
    let exists: boolean = this.has_node(path);

    // A string path still resolves through the literal overloads.
    let byString: Node | null = this.get_node('Whatever/Deep');
  }
}

function test_native_enum_parameters(image: Image, profile: int) {
  image.compress(Image.COMPRESS_ASTC);
  image.compress_from_channels(Image.COMPRESS_ASTC, Image.USED_CHANNELS_RGBA);
  image.compress(
    Image.COMPRESS_ASTC,
    Image.COMPRESS_SOURCE_GENERIC,
    Image.COMPRESS_PROFILE_MAX_COMPRESSION,
  );
  image.compress(Image.COMPRESS_ASTC, Image.COMPRESS_SOURCE_GENERIC, profile);

  // @ts-expect-error — ASTCFormat is distinct from CompressProfile
  image.compress(Image.COMPRESS_ASTC, Image.COMPRESS_SOURCE_GENERIC, Image.ASTC_FORMAT_8x8);
  // @ts-expect-error — the other compression entry point also takes a profile
  image.compress_from_channels(Image.COMPRESS_ASTC, Image.USED_CHANNELS_RGBA, Image.ASTC_FORMAT_8x8);
  new Control().set_h_size_flags(Control.SIZE_FILL | Control.SIZE_EXPAND);
}

function test_native_enum_properties_and_results(image: Image, control: Control, mask: int) {
  Input.mouse_mode = Input.MouseMode.MOUSE_MODE_VISIBLE;
  Input.set_mouse_mode(Input.get_mouse_mode());
  image.convert(image.get_format());
  control.size_flags_horizontal = mask;
  control.set_h_size_flags(mask);

  // @ts-expect-error — a cursor shape is not a mouse mode
  Input.mouse_mode = Input.CURSOR_ARROW;
  // @ts-expect-error — implicit setters take the property's enum
  Input.set_mouse_mode(Input.CURSOR_ARROW);
  // @ts-expect-error — get_current_cursor_shape returns CursorShape
  Input.set_mouse_mode(Input.get_current_cursor_shape());
  // @ts-expect-error — property reads retain the enum
  const shape: Input.CursorShape = Input.mouse_mode;
  // @ts-expect-error — implicit getters return the property's enum
  const cursor: Input.CursorShape = Input.get_mouse_mode();
  // @ts-expect-error — get_format returns Format, not CompressProfile
  image.compress(Image.COMPRESS_ASTC, Image.COMPRESS_SOURCE_GENERIC, image.get_format());
}

function test_scene_result_enum(tree: SceneTree, path: GodotScenePaths) {
  const result: Error = tree.change_scene_to_file(path);
  // @ts-expect-error — both overloads return Error, not an arbitrary number
  const mode: Node.ProcessMode = tree.change_scene_to_file(path);
  // @ts-expect-error — the fallback for an unknown path has the same result
  const other: Node.ProcessMode = tree.change_scene_to_file('res://unknown.tscn');
}

function test_native_readonly_properties(
  motion: PhysicsCastMotionResult2D,
  collisions: PhysicsCollideShapeResult2D,
) {
  const fraction: float = motion.safe_fraction;
  // @ts-expect-error — the engine exposes only a getter
  motion.safe_fraction = fraction;
  collisions.max_collisions = 2;
  const vector = Vector2();
  vector.x = fraction;
}

function test_native_statics_on_instances(player: AnimationPlayer, image: Image) {
  player.set_process_callback(player.ANIMATION_PROCESS_PHYSICS);
  player.set_callback_mode_process(player.ANIMATION_CALLBACK_MODE_PROCESS_PHYSICS);
  image.create_empty(8, 8, false, image.FORMAT_RGBA8);

  // @ts-expect-error — mirroring a constant retains readonly
  player.ANIMATION_PROCESS_PHYSICS = AnimationPlayer.ANIMATION_PROCESS_IDLE;
  // @ts-expect-error — the instance keeps the enum's distinct type
  player.set_process_callback(player.ANIMATION_CALLBACK_MODE_PROCESS_PHYSICS);
  // @ts-expect-error — Godot exposes value-type constants only via the type
  Vector2().AXIS_X;
}

function test_native_named_enums(player: AnimationPlayer, control: Control) {
  const mode = AnimationPlayer.AnimationProcessCallback.ANIMATION_PROCESS_PHYSICS;
  player.set_process_callback(mode);
  player.set_process_callback(player.ANIMATION_PROCESS_IDLE);
  player.set_process_callback(AnimationPlayer.ANIMATION_PROCESS_PHYSICS);
  player.set_callback_mode_process(
    AnimationPlayer.AnimationCallbackModeProcess.ANIMATION_CALLBACK_MODE_PROCESS_PHYSICS,
  );

  Input.set_mouse_mode(Input.MouseMode.MOUSE_MODE_VISIBLE);
  const axis: int = Vector2.Axis.AXIS_X;
  control.set_h_size_flags(Control.SizeFlags.SIZE_FILL | Control.SizeFlags.SIZE_EXPAND);

  // @ts-expect-error — a member of another engine enum is still a different type
  player.set_process_callback(AnimationMixer.AnimationCallbackModeProcess.ANIMATION_CALLBACK_MODE_PROCESS_PHYSICS);

  const animationMode: Animation.LoopMode = Animation.LoopMode.LOOP_LINEAR;
  const spriteFramesMode: SpriteFrames.LoopMode = SpriteFrames.LoopMode.LOOP_LINEAR;
  // @ts-expect-error — the two LoopMode enums have different owners
  const wrongMode: Animation.LoopMode = spriteFramesMode;

  // @ts-expect-error — the enum name is a qualifier for a member
  const group = AnimationPlayer.AnimationProcessCallback;
  // @ts-expect-error — named enum access through a plain instance can fail in Godot
  player.AnimationProcessCallback.ANIMATION_PROCESS_IDLE;
  // @ts-expect-error — built-in value instances expose no static enum groups
  Vector2().Axis.AXIS_X;
}

declare class NativeClassWithoutEnumQualifiers {
  static readonly LIMIT: 3;
}

function test_native_static_props_without_enum_qualifiers(
  statics: _GDGetClassStaticProps<typeof NativeClassWithoutEnumQualifiers>,
) {
  const limit: 3 = statics.LIMIT;
  // @ts-expect-error — the constructor's prototype is not an instance static
  statics.prototype;
}

function test_signal_enum_parameters() {
  DisplayServer.orientation_changed.connect(
    (orientation: DisplayServer.SensorOrientation) => {
      print(orientation);
    },
  );
  DisplayServer.orientation_changed.emit(
    DisplayServer.SENSOR_ORIENTATION_PORTRAIT,
  );

  // @ts-expect-error — orientation_changed takes SensorOrientation, not ScreenOrientation
  DisplayServer.orientation_changed.emit(DisplayServer.SCREEN_PORTRAIT);
  // @ts-expect-error — callback parameter keeps DisplayServer.SensorOrientation
  DisplayServer.orientation_changed.connect((orientation: DisplayServer.ScreenOrientation) => {});
}

class GdScriptBuiltinEnumsTest extends Node {
  @export_custom(
    PropertyHint.PROPERTY_HINT_NONE,
    'suffix:m',
    PropertyUsageFlags.PROPERTY_USAGE_DEFAULT | PropertyUsageFlags.PROPERTY_USAGE_READ_ONLY,
  )
  distance: float = 0.0;

  // @ts-expect-error — export_custom hint expects PropertyHint, not Error
  @export_custom(Error.OK, 'suffix:m')
  bad_hint: float = 0.0;

  test_convert() {
    const converted: unknown = convert([1, 2], Variant.Type.TYPE_PACKED_INT32_ARRAY);
    // @ts-expect-error — convert type_ expects Variant.Type, not Error
    convert([1, 2], Error.OK);
    return converted;
  }
}

function test_packed_scene_instantiate(scene: PackedScene<Node2D>) {
  const a: Node2D = scene.instantiate();
  const b: Node2D = scene.instantiate(PackedScene.GEN_EDIT_STATE_DISABLED);
  const c: Node2D = scene.instantiate(PackedScene.GenEditState.GEN_EDIT_STATE_INSTANCE);
  // @ts-expect-error — edit_state expects PackedScene.GenEditState, not Node.ProcessMode
  scene.instantiate(Node.PROCESS_MODE_DISABLED);
}
