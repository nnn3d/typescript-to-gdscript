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
    // A missing key reads the default, `null` when there is none
    let score: int | null = scores.get("player");
    let scoreOr: int = scores.get("player", 0);
    // @ts-expect-error — get() without a default may read null
    let mustScore: int = scores.get("player");
    let added: int = scores.get_or_add("bonus", 0);
    let addedNull: int | null = scores.get_or_add("bonus");
    let allKeys: Array<string> = scores.keys();
    let allValues: Array<int> = scores.values();
    let hasPlayer: boolean = scores.has("player");
    scores.erase("player");

    // `[]` reads `.get()`, so a missing key is `null` in GD: `V | undefined`
    let read: int | undefined = scores["player"];
    // @ts-expect-error — any key of a typed dictionary may be missing
    let mustRead: int = scores["player"];
    let sure: int = scores["player"]!;
    scores["player"]! += 1;
    if (read != null) {
      let narrowed: int = read;
    }
    let dotRead: int | undefined = scores.player;
    // A shape with known keys has them
    let stats = { hp: 10 };
    let hp: int = stats["hp"];
    let hpGot: int = stats.get("hp");
    let maybeHp: { hp?: int } = {};
    let optGot: int | null = maybeHp.get("hp");
    // A hand-written index signature promises its keys, as JavaScript's does
    let promised: Record<string, int> = { a: 1 };
    let pRead: int = promised["a"];
    let pGot: int = promised.get("a");
    scores = promised;
    // @ts-expect-error — a Dictionary does not promise every key
    promised = scores;
    let mergedRec: Dictionary<string, int> = scores.merged(promised);
    let mergedLit: Dictionary<string, int> = scores.merged({ a: 1 });

    // Generic code over a typed dictionary
    const getOrNull = <V,>(d: Dictionary<string, V>, k: string): V | null =>
      d.get(k);
    const getOr = <V,>(d: Dictionary<string, V>, k: string, def: V): V =>
      d.get(k, def);
    const keyOf = <V,>(d: Dictionary<string, V>, v: V): string | null =>
      d.find_key(v);
    const valuesOf = <V,>(d: Dictionary<string, V>): Array<V> => d.values();
    const store = <V,>(d: Dictionary<string, V>, k: string, v: V): boolean =>
      d.set(k, v);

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

// ─── Untyped Dictionary: any literal, any string/number index ─────────

type HitShape = { damage: int; crit: boolean };
interface HitInterface {
  damage: int;
  crit: boolean;
}
type VersionShape = { major: int; minor: int };

class UntypedDictionaryTest extends Node {
  store: Dictionary = {};

  test_literals_and_index(d: Dictionary) {
    // A bare Dictionary holds any keys: literals with keys are assignable
    let named: Dictionary = { hp: 10, name: 'x' };
    let numbered: Dictionary = { 1: 'one' };
    this.store = { hp: 10 };
    d.merge({ extra: true });

    // Index reads and writes are allowed and typed unknown
    d['k'] = 1;
    d[2] = 'two';
    let v: unknown = d['k'];

    // Methods keep working
    d.set('k', 1);
    let ks: Array<unknown> = d.keys();
    print(named, numbered, v, ks);
  }

  // Typed dictionaries and type-alias shapes are Dictionaries too, as in GDScript
  test_typed_and_shapes_fit(byNode: Dictionary<Node, int>, typed: Dictionary<string, int>, hit: HitShape) {
    this.take(byNode);
    this.store.merge(byNode);
    this.take(typed);
    this.take(hit);
    let info = Engine.get_version_info() as VersionShape;
    let nodes: Array<Node> = byNode.keys();
    print(info, nodes);
  }

  // An untyped Dictionary does not pass for a typed one (Godot refuses it at runtime)
  test_untyped_is_not_typed(d: Dictionary) {
    // @ts-expect-error — untyped into a typed dictionary
    let typed: Dictionary<string, int> = d;
    print(typed);
  }

  // KNOWN LIMIT: TypeScript gives an `interface` no implicit index signature,
  // so a value typed by one does not fit a plain Dictionary. Use a `type`.
  test_interface_shape_does_not_fit(hit: HitInterface, d: Dictionary) {
    // @ts-expect-error — interface shapes need `type` to pass as a Dictionary
    this.take(hit);
    // ...and a Dictionary does not cast to one either
    // @ts-expect-error — `as` an interface shape
    let cast = d as HitInterface;
    print(cast);
  }

  take(d: Dictionary): void {
    print(d);
  }

  test_still_not_a_godot_object(n: Node) {
    // @ts-expect-error — a Godot object is not a Dictionary
    let bad: Dictionary = n;
    print(bad);
  }

  // Values that are no dictionary at all
  test_not_dictionaries(item: Item) {
    // @ts-expect-error — a number
    let a: Dictionary = 5;
    // @ts-expect-error — a value type
    let b: Dictionary = Vector2(1, 2);
    // @ts-expect-error — a class instance is an Object, not a Dictionary
    let c: Dictionary = item;
    print(a, b, c);
  }

  // Keys of any type (a GD `Variant` key): literals and string reads like a
  // string-keyed dictionary, values typed, and any key through the methods
  test_any_keys(n: Node, byAny: Dictionary<any, int>) {
    let byUnknown: Dictionary<unknown, int> = { a: 1 };
    let empty: Dictionary<unknown, int> = {};
    let i: int | undefined = byUnknown['a'];
    let g: int | null = byUnknown.get(Vector2(1, 2));
    byUnknown.set(n, 2);
    // @ts-expect-error — a key may be anything, not only a string or number
    let keys: Array<string | number> = byUnknown.keys();
    // @ts-expect-error — the value type is checked
    byUnknown.set('b', 'x');
    let fromAny: int = byAny.get(n, 0);
    print(empty, i, g, keys, fromAny);
  }

  // `any` values read as `unknown`, like a bare Dictionary
  test_any_values(both: Dictionary<any, any>) {
    // @ts-expect-error — values need a check
    let j: int = both['a'];
    let k: unknown = both['a'];
    print(j, k);
  }

  // gd.dict into a typed dictionary of unknown values still checks its keys
  test_gd_dict_keys(n: Node) {
    let mixed: Dictionary = gd.dict([
      [n, 1],
      ['k', 2],
    ]);
    // @ts-expect-error — a node key in a string-keyed dictionary
    let strings: Dictionary<string, int> = gd.dict([[n, 1]]);
    // any key, typed values
    let anyKey: Dictionary<unknown, int> = gd.dict([
      [n, 1],
      ['k', 2],
    ]);
    // @ts-expect-error — the value type is checked
    let badValue: Dictionary<unknown, int> = gd.dict([[n, 'x']]);
    print(mixed, strings, anyKey, badValue);
  }
}

class Item {
  amount: int = 1;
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
