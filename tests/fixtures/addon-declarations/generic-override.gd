class_name GenericOverride
extends RefCounted

# The parent's `has` is generic, and its `K` means nothing here.

var _items = {}

func has(key):
	return _items.has(key)
