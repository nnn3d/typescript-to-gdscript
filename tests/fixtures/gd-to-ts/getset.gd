extends Node
class_name GetsetTest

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

var e: int:
	set(value):
		e = value

var f = e:
	get:
		return f

# The type is what the getter returns, which is the value's only when the
# getter returns the field itself.
var g = e:
	get:
		return "text"

var h = 5:
	get = get_h

var i:
	get = get_i

var k:
	get = get_i, set = set_i

var m:
	get = get_untyped

var n = e:
	set(value):
		n = value

func get_c() -> int:
	return 10

func set_c(v: int):
	pass

func get_h() -> int:
	return 1

func get_i() -> String:
	return ""

func set_i(v: String):
	pass

func get_untyped():
	return 1
