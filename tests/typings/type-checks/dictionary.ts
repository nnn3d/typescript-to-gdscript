// Tests for Dictionary type — default objects `{}` should have Dictionary methods

class DictionaryTest extends Node {
  test_dictionary_class() {
    // Dictionary as a class
    let dict = Dictionary();
    dict.has('key');
    dict.get('key');
    dict.set('key', 'value');
    dict.erase('key');
    dict.clear();
    let s: int = dict.size();
    let empty: boolean = dict.is_empty();
    let k: Array<unknown> = dict.keys();
    let v: Array<unknown> = dict.values();
    // @ts-expect-error — Dictionary is not GodotObject
    dict.get_class();
    dict.is_same_typed_key(Dictionary());
    dict.merge(Dictionary());
    let merged: Dictionary = dict.merged(Dictionary());
    let duped: Dictionary = dict.duplicate();
    dict.sort();
  }

  test_dictionary_literal() {
    // With noLib, {} literals inherit Object interface = Dictionary methods
    let dict = {};
    dict.has('key');
    dict.get('key');
    dict.set('key', 'value');
    dict.erase('key');
    dict.clear();
    let s: int = dict.size();
    let empty: boolean = dict.is_empty();
    let k: Array<unknown> = dict.keys();
    let v: Array<unknown> = dict.values();
    dict.is_same_typed_key(Dictionary());
    dict.merge(Dictionary());
    let merged: Dictionary = dict.merged(Dictionary());
    let duped: Dictionary = dict.duplicate();
    dict.sort();
  }

  test_godot_object_via_global() {
    // Global let Object = typeof GodotObject
    let obj = new Object();
    obj.get_class();
    obj.has_method('test');
    obj.get_instance_id();
    obj._get_property_list();
    // @ts-expect-error — keys() is a Dictionary method; its `this` rejects Godot objects
    obj.keys();
  }

  test_godot_object_vie_extends() {
    class Test extends GodotObject {}

    let obj = new Test();
    obj.get_class();
    obj.has_method('test');
    obj.get_instance_id();
    obj._get_property_list();
    // @ts-expect-error — values() is a Dictionary method; its `this` rejects Godot objects
    obj.values();
  }

  test_dictionary_type_assignment() {
    let dict: Dictionary = Dictionary();

    // @ts-expect-error — Node is not Dictionary (structurally incompatible)
    let bad: Dictionary = new Node();
  }

  test_dictionary_generics() {
    // Typed dictionary via explicit type annotation
    let scores = Dictionary() as Dictionary<string, int>;
    scores.set("player", 100);
    let score: int = scores.get("player");
    let allKeys: Array<string> = scores.keys();
    let allValues: Array<int> = scores.values();
    let hasPlayer: boolean = scores.has("player");
    scores.erase("player");

    // `.set()` is permissive (Variant semantics) — value-type enforcement is
    // via index assignment on the typed Dictionary, not the method:
    scores.set("player", "not a number"); // allowed (permissive method)
    // @ts-expect-error — index assignment enforces the value type
    scores["player"] = "not a number";

    // Typed methods return typed results
    let found: string | null = scores.find_key(100);
    let duped: Dictionary<string, int> = scores.duplicate();
    let merged: Dictionary<string, int> = scores.merged(scores);

    // Untyped dictionary still works (defaults to <unknown, unknown>)
    let untyped: Dictionary = Dictionary();
    untyped.set("anything", 42);
    untyped.set(123, "also fine");
    let untypedKeys: Array<unknown> = untyped.keys();

    // {} literal has Dictionary methods (via Object interface)
    let literal = {};
    literal.has("key");
    literal.set("key", "value");
    let litKeys: Array<unknown> = literal.keys();
  }
}

// ─── GodotObject / RefCounted methods ───────────────────────

class GodotObjectMethodsTest extends RefCounted {
  test_refcounted_has_godot_object_methods() {
    // RefCounted extends GodotObject — has GodotObject methods
    let cls: string = this.get_class();
    let has: boolean = this.has_method('test');
    let has_sig: boolean = this.has_signal('my_signal');
    this.set('property', 42);
    let val: unknown = this.get('property');
    this.connect('signal_name', Callable());
    this.disconnect('signal_name', Callable());
    let id: int = this.get_instance_id();
    this.set_meta('key', 'value');
    let meta: unknown = this.get_meta('key');
    this.notification(0);
    let script: unknown = this.get_script();
    let str: string = this.to_string();

    // RefCounted-specific methods
    let count: int = this.get_reference_count();
    this.reference();
    this.unreference();
  }

  test_dictionary_only_methods_blocked() {
    // Dictionary methods reject a Godot object as `this` (dictionary-inheritance.ts covers subclasses)
    // @ts-expect-error — keys() is a Dictionary method
    this.keys();

    // @ts-expect-error — values() is a Dictionary method
    this.values();

    // @ts-expect-error — has_all() is a Dictionary method
    this.has_all([]);

    // @ts-expect-error — merged() is a Dictionary method
    this.merged(Dictionary());

    // @ts-expect-error — find_key() is a Dictionary method
    this.find_key('value');
  }

  test_node_specific_methods_not_on_refcounted() {
    // RefCounted does NOT have Node-specific methods
    // @ts-expect-error — no add_child
    this.add_child(new Node());

    // @ts-expect-error — no get_node
    this.get_node('path');

    // @ts-expect-error — no _ready
    this._ready();

    // @ts-expect-error — no _process
    this._process(0.016);
  }
}
