class_name MyClass
extends Node

var scores: Array[int] = []
var names: Array[String] = []
var nodes: Array[Node2D] = []
# GDScript has no nested typed collections.
var rows: Array[Array] = []
var cubes: Array[Array] = []
var by_name = {}
var by_id: Dictionary = Dictionary()
var records: Array = []
var maps: Array[Dictionary] = []

func grid(table: Array[Array]) -> Array[Array]:
	var cell: Array[String] = table[0]
	return []

func test_arrays():
	var numbers = [1, 2, 3, 4, 5]
	var first = numbers[0]
	var length = numbers.size()
	numbers.append(6)
	numbers.remove_at(0)
	for n in numbers:
		print(n)

func total(values: Array[float]) -> float:
	var sum = 0.0
	for v in values:
		sum += v
	return sum

func test_dictionaries():
	var dict = {
		"name": "Player",
		"health": 100,
		"alive": true,
	}
	var player_name = dict.get("name")
	dict["score"] = 9001

# A plain Dictionary holds any keys; reads become .get() as for any dictionary
func test_untyped_dictionary():
	var stats: Dictionary = {
		"hp": 10,
	}
	stats["mp"] = 5
	var hp = stats.get("hp")
	var mp = stats.get("mp")
	stats = {
		"hp": 0,
		"dead": true,
	}
	print(hp, mp, stats)

# Keys of any type, typed values: reads become .get() too
func test_any_key_dictionary(n: Node):
	var scores: Dictionary = {
		"a": 1,
	}
	scores["b"] = 2
	var a = scores.get("a")
	var fromNode = scores.get(n)
	print(a, fromNode)
