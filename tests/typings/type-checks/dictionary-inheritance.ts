// Dictionary methods on Godot objects: blocked when called, free to declare
// in any subclass (method, field, accessor, any type). `@ts-expect-error`
// marks every line that MUST error; all other lines MUST compile.
export {};


// ─── A. Calls on Godot objects without an own member are blocked ─────────
function a1_engine_instances(n: Node, r: RefCounted, res: Resource, o: GodotObject) {
  // @ts-expect-error
  n.values();
  // @ts-expect-error
  n.keys();
  // @ts-expect-error
  n.clear(); // not hidden before (some engine class owns `clear`)
  // @ts-expect-error
  n.size(); // same
  // @ts-expect-error
  n.is_empty(); // same
  // @ts-expect-error
  n.hash();
  // @ts-expect-error
  n.find_key(1);
  // @ts-expect-error
  n.get_or_add('x');
  // @ts-expect-error
  n.merged(n);
  // @ts-expect-error
  r.values();
  // @ts-expect-error
  res.keys();
  // @ts-expect-error
  o.values();
}

class A2Plain extends Node {
  test() {
    // @ts-expect-error — polymorphic `this`
    this.values();
    // @ts-expect-error
    this.keys();
    // @ts-expect-error
    this.clear();
  }
}
function a2_user_class_no_member(x: A2Plain) {
  // @ts-expect-error
  x.values();
}

function a3_generic_receiver<T extends Node>(t: T) {
  // @ts-expect-error
  t.values();
}

function a4_unions(u: Node | null, m: Node | { a: int }) {
  if (u != null) {
    // @ts-expect-error
    u.values();
  }
  // @ts-expect-error
  m.values();
}

function a5_engine_own_members(astar: AStar2D, c: Control) {
  astar.clear(); // AStar2D's own clear()
  let s: Vector2 = c.size; // Control's own property
}

// ─── B. Subclasses may declare Dictionary-named members ───────────────────
class B1Method extends Node {
  values(): Array<int> { return []; }
  keys(): Array<String> { return []; }
  hash(): String { return ''; }
  sort(by: String): void {}
  clear(): void {}
  size(): int { return 0; }
}
class B2Field extends Node {
  values: Array<int> = [];
  keys: int = 0;
  hash = 'x';
  size: Vector2 = Vector2(0, 0);
}
class B3Accessors extends Node {
  get values(): Array<int> { return []; }
  get keys(): int { return 1; }
  set keys(v: int) {}
}
class B4Optional extends RefCounted {
  values?: int;
  readonly keys: int = 1;
}
class B5Static extends Node {
  static values(): int { return 1; }
  static keys = 2;
}
class B6Overloads extends Node {
  find_key(k: int): int;
  find_key(k: String): String;
  find_key(k: int | String): int | String { return k; }
}
class B7Visibility extends Node {
  private values(): int { return 1; }
  protected keys(): int { return 1; }
  test() {
    let v: int = this.values();
    let k: int = this.keys();
  }
}
function b_usage(m: B1Method, f: B2Field, a: B3Accessors, s: B6Overloads) {
  let v: Array<int> = m.values();
  let k: Array<String> = m.keys();
  let h: String = m.hash();
  m.sort('x');
  let fv: Array<int> = f.values;
  let fk: int = f.keys;
  let fs: Vector2 = f.size;
  let av: Array<int> = a.values;
  a.keys = 5;
  let sv: int = B5Static.values();
  let si: int = s.find_key(1);
  let ss: String = s.find_key('x');
  // @ts-expect-error — own member not in Object's shape; a missing one stays blocked
  m.find_key(1);
}

// Multi-level chains
class C0 extends Node {}
class C1 extends C0 {
  values(): Array<int> { return []; }
}
class C2 extends C1 {
  values(): Array<int> { return [1]; } // compatible override
  test() {
    let v: Array<int> = this.values();
    let s: Array<int> = super.values();
    // @ts-expect-error — still blocked: C2 has no keys
    this.keys();
  }
}
class C3 extends C1 {
  // @ts-expect-error — ordinary override rule vs C1.values(), not the guard
  values: int = 1;
}
class C4 extends C0 {
  values: Array<int> = [];
}
class C5 extends C4 {
  values: Array<int> = [2]; // same-named field again
}
class C6 extends C4 {
  // @ts-expect-error — ordinary override rule: String is not Array<int>
  values: String = '';
}
class C7 extends C4 {
  // @ts-expect-error — ordinary rule: method over a field (TS2425)
  values(): Array<int> { return []; }
}

// Abstract / generic / engine base owning the name
abstract class D1 extends Node {
  abstract values(): Array<int>;
  use(): Array<int> { return this.values(); }
}
class D2 extends D1 {
  values(): Array<int> { return []; }
}
class D3<T> extends RefCounted {
  items: Array<T> = [];
  values(): Array<T> { return this.items; }
}
function d3_usage(d: D3<String>) {
  let v: Array<String> = d.values();
}
class D4 extends AStar2D {
  clear(): void {} // compatible override of the engine member
}
class D5 extends AStar2D {
  // @ts-expect-error — ordinary override rule vs AStar2D.clear(): void
  clear: int = 1;
}
class D6 extends Control {
  // @ts-expect-error — Control.size is a Vector2 property; ordinary override rule
  size(): int { return 1; }
}

// Ambient (addon-style) declarations and interfaces
declare class E1 extends Node {
  values(): Array<String>;
  keys: int;
}
interface E2 extends Node {
  values(): Array<int>;
}
interface E3 extends GodotObject {
  keys: Array<String>;
}
function e_usage(e1: E1, e2: E2, e3: E3) {
  let a: Array<String> = e1.values();
  let b: int = e1.keys;
  let c: Array<int> = e2.values();
  let d: Array<String> = e3.keys;
  // @ts-expect-error
  e2.keys();
}

// Implementing an interface that names a Dictionary method
interface HasValues {
  values(): Array<int>;
}
class F1 extends Node implements HasValues {
  values(): Array<int> { return []; }
}
// KNOWN GAP (also before the guard, when the member was `never`): TypeScript
// ignores a `this` parameter when comparing signatures for assignability, so
// the guarded Object method still satisfies an interface structurally. Only a
// CALL is checked. Pinned so a fix (or a regression in the call check) shows.
class F2 extends Node implements HasValues {}
function f_assign(n: Node, f: F1) {
  let ok: HasValues = f;
  let gap: HasValues = n;
}

// Inner class in a merged namespace
class G1 extends Node {}
namespace G1 {
  export class Inner extends RefCounted {
    values = 1;
  }
}
function g_usage(i: G1.Inner) {
  let v: int = i.values;
}

// Godot objects are not dictionaries
function h_assign(n: Node, m: B1Method) {
  // @ts-expect-error
  let d1: Dictionary = n;
  // @ts-expect-error
  let d2: Dictionary = m;
  // @ts-expect-error
  let d3: Dictionary<String, int> = n;
}

// ─── I. Dictionaries and literals are unaffected ──────────────────────────
function i_dicts(d: Dictionary, ds: Dictionary<String, int>, dv: Dictionary<Vector2, int>) {
  let lit = { a: 1, b: 'x' };
  let lk: Array<'a' | 'b'> = lit.keys();
  let lv: Array<int | String> = lit.values();
  let lg: int = lit.get('a');
  let lh: boolean = lit.has('b');
  lit.clear();
  let ln: int = lit.size();
  let e = {};
  let ek: Array<unknown> = e.keys();
  let dk: Array<unknown> = d.keys();
  let sk: Array<String> = ds.keys();
  let sv: Array<int> = ds.values();
  let vk: Array<Vector2> = dv.keys();
  let vv: Array<int> = dv.values();
  let dup: Dictionary<String, int> = ds.duplicate();
  // @ts-expect-error — the literal's own `values` field shadows the method, as today
  ({ values: 1 }).values();
}
function i_generic<T extends object>(o: T) {
  let k = o.keys();
}
function i_generic_unconstrained<T>(o: T & {}) {
  let k = o.keys();
}
function i_generic_dict<T extends Dictionary>(o: T) {
  let k = o.keys();
}
function i_value_types(v: Vector2) {
  // @ts-expect-error — value types keep their own never overrides
  v.values();
}
