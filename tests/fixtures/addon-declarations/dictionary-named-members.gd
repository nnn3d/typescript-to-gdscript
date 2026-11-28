extends RefCounted
class_name DictionaryNamedMembers

# Members named like Dictionary methods, the way GUT's `optparse` has a
# `values` field. Dictionary's methods live on the global `Object`
# interface with a `this` that rejects Godot objects, so an addon class may
# declare these names as fields, methods or accessors of any type, with no
# warning.

var values: Dictionary = {}
var keys: Array[String] = []

var hash: String:
	get:
		return "fixed"

func size() -> int:
	return keys.size()

func clear() -> void:
	values.clear()
	keys.clear()

func merged(other: DictionaryNamedMembers) -> DictionaryNamedMembers:
	var result := DictionaryNamedMembers.new()
	result.keys = keys + other.keys
	return result
