class_name GetsetCallValue
extends Node

# `typeof` names a value, and a call is not one, so a getset variable whose
# value is a call has no type to take from it.

enum Mode { OFF, ON }

static var helper = preload("res://addons/Fixtures/anonymous-preload-helper.gd")
static var made = helper.new():
	get: return made
	set(_val): pass
