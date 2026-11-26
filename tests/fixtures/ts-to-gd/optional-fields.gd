class_name OptionalFields
extends Node

enum Mode { IDLE, BUSY }

class Inner extends RefCounted:
	var count

# An unset `?` field is `null`, as `T | null` is: a class keeps its type,
# a value type can't hold `null` and goes out untyped.
var speed
var flag
var label
var scores
var table
var offset
var key
var mode
var on_done
var with_default = 5
@export
var exported: Variant
@export_range(0, 10)
var level
static var shared
var target: Node2D
var inner: Inner
var variant: Variant
var nullable_target: Node2D
# Types GDScript doesn't have are dropped, as they are without `?`.
var nullable
var hit
var anything
var item
var items
var node
@export
var exported_nullable: Variant

func place(at: Node2D = null, speed = 5):
	pass

# An argument may not be `undefined`: `gd.orNull` tells TypeScript it is
# the `null` GDScript passes, so `speed` gets `null`, not 5.
func pass_on():
	self.place(self.target, self.speed)

# It groups its argument, as the call does in TypeScript.
func choose(on: bool):
	print((self.target if on else self.nullable_target) == null)
	var at = (self.target if on else self.nullable_target).position
	print(self.target if on else self.nullable_target)
	print((self.speed if on else self.nullable) is float)

func later():
	await self.get_tree().process_frame
	return self.target

# `await` takes the call chain after it in GDScript.
func chain():
	var at = (await self.later()).position
	print((await self.later()) is Node2D)
