class_name AmbientDecls
extends Node

const MAX = 3

# A function value declared ambient names something GDScript provides,
# so it is called by name, not through `.call()`.
func run() -> void:
	ambient_fixture_hook()
