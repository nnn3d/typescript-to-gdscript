extends Node
class_name NullFields

# An untyped GD `var` is a Variant. Started at `null`, it still takes
# anything later; started at an empty `[]` / `{}`, it is an Array / Dictionary.

var target = null
var note = null # set later
static var shared = null
var typed: Node = null
var guarded = null:
	get:
		return guarded
	set(v):
		guarded = v
var items = []
var lookup = {}
static var registry = {}
static var pool = []
var spaced = [
	# filled in _ready
]
var seeded = [1]


func _ready() -> void:
	target = 1
	target = "now a string"
	shared = self
	var local = null
	local = 2
	items.push_back(1)
	lookup["k"] = 2
	lookup = {"hp": 10}
	registry[name] = true
	spaced.append("x")
	print(local, note, typed, guarded, items, lookup, spaced, seeded)
