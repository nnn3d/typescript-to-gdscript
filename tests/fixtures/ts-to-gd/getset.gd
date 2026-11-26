class_name GetsetTest
extends Node

var a: int:
	get:
		return a
	set(value):
		a = value

var b: int = 10:
	get:
		return b
	set(value):
		b = value

var c: int:
	get = get_c, set = set_c

var d: int:
	get:
		return d
	set(value):
		d = value

var e: int:
	get:
		return e
	set(value):
		e = value

var f = self.e:
	get:
		return f

var g: int:
	set(value):
		g = value

var h: int:
	get:
		return h
	set(value):
		pass

var i: int:
	get:
		return i
	set(value):
		pass

var points: Array[int] = []

var j = self.points:
	get:
		return j

var names: Array[String] = []

var k = self.names:
	get:
		return k

var tint = {
	"r": 1.0,
}

var l = self.tint:
	get:
		return l

# A default with function references: the setter doesn't run for it.
var m: int = 5:
	get = get_c, set = set_c

# A written type that GDScript has no name for stays untyped: the value's
# type is not the getter's. This is what GD-to-TS writes for such a getter.
var o = self.e:
	get:
		return "text"

# With no written type, the value gives the type only when the getter
# returns the field.
var p = 5:
	get:
		return 2.5

# What GD-to-TS writes for `var r = e` with a getter returning the field:
# `typeof` is resolved, and the `int` behind it reads as `float`.
var r: float = self.e:
	get:
		return r

# `typeof` names the type of an expression, which a value type `| null`
# has none for in GDScript.
var maybe = null

var q = self.maybe:
	get:
		return q

func get_c() -> int:
	return 10

func set_c(v: int):
	pass
