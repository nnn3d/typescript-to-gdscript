class_name AddonInnerInit
extends Node

# A constructor takes what it likes, unlike a method overriding the base's.

class Item extends RefCounted:
	var title = ""

	func _init(text, _hint = ""):
		title = text

class Child extends Item:
	func _init(text, _min, _max):
		super(text)

func make():
	return Item.new("a")
