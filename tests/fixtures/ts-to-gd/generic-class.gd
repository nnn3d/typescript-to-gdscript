class_name GenericClass
extends RefCounted

static var COUNT: int = 0
signal changed(value)
var item
var context
var node = null
var list: Array = []
var nodes: Array = []
var other: GenericClass = null
var others: Array[GenericClass] = []
var handler: Callable

static func make(q):
	return q

static func create() -> GenericClass:
	return GenericClass.new()

func map(fn: Callable):
	return fn.call(self.item)

func swap(value, node):
	var old = self.item
	self.item = value
	self.node = node
	return old

func pair(other: GenericClass) -> GenericClass:
	return other
