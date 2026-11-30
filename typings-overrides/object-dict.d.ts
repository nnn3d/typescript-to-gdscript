/**
 * Override: Object (the structural base every value/dictionary inherits) —
 * `this: T` generic methods so plain object literals and typed Dictionaries
 * get key/value-aware typing for the Dictionary access methods.
 *
 * The `this: T` parameter (à la CallableFunction.apply/bind) infers the actual
 * receiver type at the call site, so `keyof this` resolves to the real keys
 * instead of collapsing to `keyof Object`. Each method pairs a typed overload
 * (literal/known keys → precise type) with a permissive fallback (`unknown`
 * key/value) so dynamic runtime keys, `{}` literals, and untyped Dictionaries
 * keep compiling — matching GDScript's Variant semantics where these methods
 * accept/return Variant. The typed overload comes first so it wins for known
 * literal keys.
 *
 * Value/key TYPE ENFORCEMENT for typed dictionaries comes from the index
 * signature on `Dictionary<K, V>` via the `[]` operator (`d[k] = v`), not from
 * these methods — the permissive fallback intentionally allows `.set()` etc.
 * with any value.
 *
 *   const d: Dictionary<string, int> = { x: 1 };
 *   d["x"];              // int | undefined (a key may be missing; `null` in GD)
 *   d.get("x");          // int | null (typed overload)
 *   d.get("x", 0);       // int
 *   d.get(someStr);      // unknown  (fallback)
 *   d.keys();            // Array<string>
 *   d["x"] = "no";       // ERROR    (index signature enforces value type)
 *
 * A plain object type promises its keys: `{ hp: int }` and a hand-written
 * `{ [k: string]: int }` / `Record<string, int>` read `int` through `[]`
 * and `get`, where `Dictionary<string, int>` may lack any key.
 *
 * The generator then widens every `this` here (and adds one to every other
 * method) to `this: T & _NotGodotObject`, so Godot objects cannot call them —
 * see src/typings/dictionary-guard.ts. Only methods may be declared here.
 */
interface Object {
  // A key that may be missing reads `undefined` through `[]`: an optional
  // property, or any key of a typed `Dictionary<string, V>` (its index is
  // optional). `get` reads `default_` for it, `null` when omitted. A stored
  // value is never `undefined`, so results `Exclude` it. Parameters take
  // plain `T[K]`: an `Exclude` there refuses a generic `V` (a deferred
  // conditional accepts nothing), and an `undefined` argument is a converter
  // error anyway.
  get<T, K extends keyof T>(
    this: T,
    key: K,
  ): Exclude<T[K], undefined> | (undefined extends T[K] ? null : never);
  get<T, K extends keyof T>(
    this: T,
    key: K,
    default_: T[K],
  ): Exclude<T[K], undefined>;
  get(key: unknown, default_?: unknown): unknown;
  get_or_add<T, K extends keyof T>(
    this: T,
    key: K,
  ): Exclude<T[K], undefined> | (undefined extends T[K] ? null : never);
  get_or_add<T, K extends keyof T>(
    this: T,
    key: K,
    default_: T[K],
  ): Exclude<T[K], undefined>;
  get_or_add(key: unknown, default_?: unknown): unknown;
  has<T, K extends keyof T>(this: T, key: K): boolean;
  has(key: unknown): boolean;
  erase<T, K extends keyof T>(this: T, key: K): boolean;
  erase(key: unknown): boolean;
  set<T, K extends keyof T>(this: T, key: K, value: T[K]): boolean;
  set(key: unknown, value: unknown): boolean;
  find_key<T>(this: T, value: T[keyof T]): keyof T | null;
  find_key(value: unknown): unknown;
  keys<T>(this: T): Array<keyof T>;
  values<T>(this: T): Array<Exclude<T[keyof T], undefined>>;
  duplicate<T>(this: T, deep?: boolean): T;
  // `T` comes from the receiver alone: inferred from the argument too, a
  // `Record<string, int>` or a literal would turn the receiver's type into its.
  merged<T>(this: T, dictionary: NoInfer<T>, overwrite?: boolean): T;
}
