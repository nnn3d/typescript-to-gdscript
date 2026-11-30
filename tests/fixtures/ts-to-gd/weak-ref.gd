# `WeakRef<T>` is TS-only: the type argument types `get_ref()` and is erased
# in GDScript, where WeakRef takes none.
class_name WeakRefs
extends Node

var target_ref: WeakRef = null
var any_ref: WeakRef = null

func track(target: Node2D) -> WeakRef:
	var ref: WeakRef = weakref(target)
	self.target_ref = ref
	return ref

func get_target() -> Node2D:
	if self.target_ref == null:
		return null
	return self.target_ref.get_ref()
