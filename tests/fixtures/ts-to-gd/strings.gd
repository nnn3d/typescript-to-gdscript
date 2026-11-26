class_name MyClass
extends Node

func test_strings():
	var simple: String = "Hello, World!"
	var with_quotes: String = "He said \"hi\""
	var concat = "Hello" + " " + "World"
	var template = "" + str(concat) + "! === " + str(simple)
	# A template is several operands in GDScript, so it is grouped wherever
	# the code around it could take only one of them.
	var upper = ("a" + str(concat) + "b").to_upper()
	var size = ("" + str(concat)).length()
	var erased = ("a" + str(concat)).to_upper()
	var bang = ("a" + str(concat)).to_upper()
	var letter = ("a" + str(concat))[0]
	var chained = ("a" + str(concat)).to_upper().to_lower()
	var nested = "a" + str(("b" + str(concat)).to_upper())
	var plain = "abc".to_upper()
	var equal = ("a" + str(concat)) == ("b" + str(concat))
	var joined = "x" + ("a" + str(concat))
	var found = ("a" + str(concat)) in {
		"ab": 1,
	}
	var formatted = (("%s" + str(concat)) % [1])
	var negated = not ("a" + str(concat))
	var cast = ("a" + str(concat)) as String
	var picked = ("a" + str(concat)) if simple else ("b" + str(concat))
	var lazy = func(): return "a" + str(concat)
	var listed = ["a" + str(concat)]
	var keyed = {
		("a" + str(concat)): "b" + str(concat),
	}
	var grouped = "x" + ("a" + str(concat))
	print("a" + str(concat))
	simple = "a" + str(concat)
	var sn = StringName("my_action")
	var np = NodePath("Sprite2D/AnimationPlayer")
	var unique = self.get_node("%UniqueNode")
