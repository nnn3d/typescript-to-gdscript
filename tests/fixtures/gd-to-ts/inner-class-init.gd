class_name InnerClassInit
extends Node

class Item extends RefCounted:
	var count = 0

	func _init(start, step = 1):
		count = start + step

class Child extends Item:
	func _init(start):
		super(start)

func make():
	return Item.new(1)
