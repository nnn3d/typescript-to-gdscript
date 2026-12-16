class_name MyClass
extends Node

enum Direction { UP, DOWN, LEFT, RIGHT }

enum State { IDLE, WALKING, RUNNING = 5 }

class Weapon extends Node:
	var damage: int = 10

var current_direction: int = 0
var current_state: int = 0
var mouse_mode: Input.MouseMode = Input.MouseMode.MOUSE_MODE_VISIBLE

func set_direction(dir: int):
	self.current_direction = dir
	return bool(MyClass.Direction.LEFT or MyClass.State.IDLE)

func test_typed(s: State, w: Weapon):
	var state: State = MyClass.State.IDLE

func test_native_enum(player: AnimationPlayer) -> int:
	player.set_process_callback(AnimationPlayer.AnimationProcessCallback.ANIMATION_PROCESS_PHYSICS)
	return player.ANIMATION_PROCESS_PHYSICS

func test_native_enum_types(mode: AnimationPlayer.AnimationProcessCallback, inherited: AnimationMixer.AnimationCallbackModeProcess, flags: Object.ConnectFlags, axis: Vector2.Axis) -> Array[AnimationPlayer.AnimationProcessCallback]:
	var modes: Array[AnimationPlayer.AnimationProcessCallback] = [mode]
	return modes

func optional(mode = null, axis = null, state = null, target: Node = null):
	if mode != null:
		self.process_mode = mode
