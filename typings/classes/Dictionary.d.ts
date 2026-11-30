// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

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
declare interface Object {
  /**
   * Assigns elements of another `dictionary` into the dictionary. Resizes the dictionary to match `dictionary`. Performs type conversions if the dictionary is typed.
   */
  assign<T>(this: T & _NotGodotObject, dictionary: Dictionary): void;
  /** Clears the dictionary, removing all entries from it. */
  clear<T>(this: T & _NotGodotObject): void;
  /**
   * Returns a new copy of the dictionary.
   * By default, a **shallow** copy is returned: all nested {@link Array}, {@link Dictionary}, and {@link Resource} keys and values are shared with the original dictionary. Modifying any of those in one dictionary will also affect them in the other.
   * If `deep` is `true`, a **deep** copy is returned: all nested arrays and dictionaries are also duplicated (recursively). Any {@link Resource} is still shared with the original dictionary, though.
   */
  duplicate<T>(this: T & _NotGodotObject, deep?: boolean): T;
  /**
   * Duplicates this dictionary, deeply, like {@link duplicate} when passing `true`, with extra control over how subresources are handled.
   * `deep_subresources_mode` must be one of the values from {@link Resource.DeepDuplicateMode}. By default, only internal resources will be duplicated (recursively).
   */
  duplicate_deep<T>(this: T & _NotGodotObject, deep_subresources_mode?: int): Dictionary;
  /**
   * Removes the dictionary entry by key, if it exists. Returns `true` if the given `key` existed in the dictionary, otherwise `false`.
   * **Note:** Do not erase entries while iterating over the dictionary. You can iterate over the {@link keys} array instead.
   */
  erase<T, K extends keyof T>(this: T & _NotGodotObject, key: K): boolean;
  erase<T>(this: T & _NotGodotObject, key: unknown): boolean;
  /**
   * Finds and returns the first key whose associated value is equal to `value`, or `null` if it is not found.
   * **Note:** `null` is also a valid key. If inside the dictionary, {@link find_key} may give misleading results.
   */
  find_key<T>(this: T & _NotGodotObject, value: T[keyof T]): keyof T | null;
  find_key<T>(this: T & _NotGodotObject, value: unknown): unknown;
  /**
   * Returns the corresponding value for the given `key` in the dictionary. If the `key` does not exist, returns `default`, or `null` if the parameter is omitted.
   * **Note:** If the `default` argument is computationally expensive or has unwanted side effects, consider using the {@link has} method instead:
   */
  get<T, K extends keyof T>(
  this: T & _NotGodotObject,
  key: K,
  ): Exclude<T[K], undefined> | (undefined extends T[K] ? null : never);
  get<T, K extends keyof T>(
  this: T & _NotGodotObject,
  key: K,
  default_: T[K],
  ): Exclude<T[K], undefined>;
  get<T>(this: T & _NotGodotObject, key: unknown, default_?: unknown): unknown;
  /**
   * Gets a value and ensures the key is set. If the `key` exists in the dictionary, this behaves like {@link get}. Otherwise, the `default` value is inserted into the dictionary and returned.
   */
  get_or_add<T, K extends keyof T>(
  this: T & _NotGodotObject,
  key: K,
  ): Exclude<T[K], undefined> | (undefined extends T[K] ? null : never);
  get_or_add<T, K extends keyof T>(
  this: T & _NotGodotObject,
  key: K,
  default_: T[K],
  ): Exclude<T[K], undefined>;
  get_or_add<T>(this: T & _NotGodotObject, key: unknown, default_?: unknown): unknown;
  /**
   * Returns the built-in {@link Variant} type of the typed dictionary's keys as a {@link Variant.Type} constant. If the keys are not typed, returns {@link TYPE_NIL}. See also {@link is_typed_key}.
   */
  get_typed_key_builtin<T>(this: T & _NotGodotObject): int;
  /**
   * Returns the **built-in** class name of the typed dictionary's keys, if the built-in {@link Variant} type is {@link TYPE_OBJECT}. Otherwise, returns an empty {@link StringName}. See also {@link is_typed_key} and {@link Object.get_class}.
   */
  get_typed_key_class_name<T>(this: T & _NotGodotObject): string;
  /**
   * Returns the {@link Script} instance associated with this typed dictionary's keys, or `null` if it does not exist. See also {@link is_typed_key}.
   */
  get_typed_key_script<T>(this: T & _NotGodotObject): unknown;
  /**
   * Returns the built-in {@link Variant} type of the typed dictionary's values as a {@link Variant.Type} constant. If the values are not typed, returns {@link TYPE_NIL}. See also {@link is_typed_value}.
   */
  get_typed_value_builtin<T>(this: T & _NotGodotObject): int;
  /**
   * Returns the **built-in** class name of the typed dictionary's values, if the built-in {@link Variant} type is {@link TYPE_OBJECT}. Otherwise, returns an empty {@link StringName}. See also {@link is_typed_value} and {@link Object.get_class}.
   */
  get_typed_value_class_name<T>(this: T & _NotGodotObject): string;
  /**
   * Returns the {@link Script} instance associated with this typed dictionary's values, or `null` if it does not exist. See also {@link is_typed_value}.
   */
  get_typed_value_script<T>(this: T & _NotGodotObject): unknown;
  /**
   * Returns `true` if the dictionary contains an entry with the given `key`.
   * In GDScript, this is equivalent to the `in` operator:
   * **Note:** This method returns `true` as long as the `key` exists, even if its corresponding value is `null`.
   */
  has<T, K extends keyof T>(this: T & _NotGodotObject, key: K): boolean;
  has<T>(this: T & _NotGodotObject, key: unknown): boolean;
  /** Returns `true` if the dictionary contains all keys in the given `keys` array. */
  has_all<T>(this: T & _NotGodotObject, keys: Array<unknown>): boolean;
  /**
   * Returns a hashed 32-bit integer value representing the dictionary contents.
   * **Note:** Dictionaries with the same entries but in a different order will not have the same hash.
   * **Note:** Dictionaries with equal hash values are *not* guaranteed to be the same, because of hash collisions. On the contrary, dictionaries with different hash values are guaranteed to be different.
   */
  hash<T>(this: T & _NotGodotObject): int;
  /** Returns `true` if the dictionary is empty (its size is `0`). See also {@link size}. */
  is_empty<T>(this: T & _NotGodotObject): boolean;
  /**
   * Returns `true` if the dictionary is read-only. See {@link make_read_only}. Dictionaries are automatically read-only if declared with `const` keyword.
   */
  is_read_only<T>(this: T & _NotGodotObject): boolean;
  /** Returns `true` if the dictionary is typed the same as `dictionary`. */
  is_same_typed<T>(this: T & _NotGodotObject, dictionary: Dictionary): boolean;
  /** Returns `true` if the dictionary's keys are typed the same as `dictionary`'s keys. */
  is_same_typed_key<T>(this: T & _NotGodotObject, dictionary: Dictionary): boolean;
  /** Returns `true` if the dictionary's values are typed the same as `dictionary`'s values. */
  is_same_typed_value<T>(this: T & _NotGodotObject, dictionary: Dictionary): boolean;
  /**
   * Returns `true` if the dictionary is typed. Typed dictionaries can only store keys/values of their associated type and provide type safety for the `[]` operator. Methods of typed dictionary still return {@link Variant}.
   */
  is_typed<T>(this: T & _NotGodotObject): boolean;
  /** Returns `true` if the dictionary's keys are typed. */
  is_typed_key<T>(this: T & _NotGodotObject): boolean;
  /** Returns `true` if the dictionary's values are typed. */
  is_typed_value<T>(this: T & _NotGodotObject): boolean;
  /** Returns the list of keys in the dictionary. */
  keys<T>(this: T & _NotGodotObject): Array<keyof T>;
  /**
   * Makes the dictionary read-only, i.e. disables modification of the dictionary's contents. Does not apply to nested content, e.g. content of nested dictionaries.
   */
  make_read_only<T>(this: T & _NotGodotObject): void;
  /**
   * Adds entries from `dictionary` to this dictionary. By default, duplicate keys are not copied over, unless `overwrite` is `true`.
   * **Note:** {@link merge} is *not* recursive. Nested dictionaries are considered as keys that can be overwritten or not depending on the value of `overwrite`, but they will never be merged together.
   */
  merge<T>(this: T & _NotGodotObject, dictionary: Dictionary, overwrite?: boolean): void;
  /**
   * Returns a copy of this dictionary merged with the other `dictionary`. By default, duplicate keys are not copied over, unless `overwrite` is `true`. See also {@link merge}.
   * This method is useful for quickly making dictionaries with default values:
   */
  merged<T>(this: T & _NotGodotObject, dictionary: NoInfer<T>, overwrite?: boolean): T;
  /**
   * Returns `true` if the two dictionaries contain the same keys and values, inner {@link Dictionary} and {@link Array} keys and values are compared recursively.
   */
  recursive_equal<T>(this: T & _NotGodotObject, dictionary: Dictionary, recursion_count: int): boolean;
  /**
   * Sets the value of the element at the given `key` to the given `value`. Returns `true` if the value is set successfully. Fails and returns `false` if the dictionary is read-only, or if `key` and `value` don't match the dictionary's types. This is the same as using the `[]` operator (`dict[key] = value`).
   */
  set<T, K extends keyof T>(this: T & _NotGodotObject, key: K, value: T[K]): boolean;
  set<T>(this: T & _NotGodotObject, key: unknown, value: unknown): boolean;
  /**
   * Returns the number of entries in the dictionary. Empty dictionaries (`{ }`) always return `0`. See also {@link is_empty}.
   */
  size<T>(this: T & _NotGodotObject): int;
  /**
   * Sorts the dictionary in ascending order, by key. The final order is dependent on the "less than" (`<`) comparison between keys.
   * This method ensures that the dictionary's entries are ordered consistently when {@link keys} or {@link values} are called, or when the dictionary needs to be converted to a string through {@link @GlobalScope.str} or {@link JSON.stringify}.
   */
  sort<T>(this: T & _NotGodotObject): void;
  /** Returns the list of values in this dictionary. */
  values<T>(this: T & _NotGodotObject): Array<Exclude<T[keyof T], undefined>>;

  // Operator overloads
  [__ops_ne]: { right: Dictionary; ret: boolean };
  [__ops_eq]: { right: Dictionary; ret: boolean };

  [__variant_converts]: Dictionary;
}

declare const __godot_object: unique symbol;
/** GodotObject is not a Dictionary: Dictionary methods take a `this` that rejects Godot objects. */
interface _NotGodotObject {
  readonly [__godot_object]?: never;
}
/**
 * Override: Dictionary typed surface.
 *
 * `DictionaryTypedMethods<K, V>` is the single source of truth for the
 * key/value-typed access methods. The generator derives `DictionaryKeyMethods`
 * from it — `Omit<Object, keyof DictionaryTypedMethods> & DictionaryTypedMethods`
 * — so the method-name list lives only here. A bare `Dictionary` is
 * `UntypedDictionary` (generated): these methods plus a string/number index
 * signature, so literals with any keys fit it. The generator emits this
 * interface as a TYPE ALIAS (and `DictionaryKeyMethods` as one): only an
 * object-literal type gets an implicit index signature, which a typed
 * dictionary needs to fit a bare `Dictionary`.
 */
type DictionaryTypedMethods<K = unknown, V = unknown> = {
  get(key: K): V | null;
  get(key: K, default_: V): V;
  get_or_add(key: K): V | null;
  get_or_add(key: K, default_: V): V;
  set(key: K, value: V): boolean;
  has(key: K): boolean;
  has_all(keys: Array<K>): boolean;
  erase(key: K): boolean;
  find_key(value: V): K | null;
  keys(): Array<K>;
  values(): Array<V>;
  assign(dictionary: Dictionary<K, V>): void;
  merge(dictionary: Dictionary<K, V>, overwrite?: boolean): void;
  merged(dictionary: Dictionary<K, V>, overwrite?: boolean): Dictionary<K, V>;
  duplicate(deep?: boolean): Dictionary<K, V>;
}
type DictionaryKeyMethods<K = unknown, V = unknown> = Omit<
  Object,
  keyof DictionaryTypedMethods
> &
  DictionaryTypedMethods<K, V>;
declare const __any_key_dictionary: unique symbol;
interface UntypedDictionary extends DictionaryKeyMethods {
  [key: string]: unknown;
  [key: number]: unknown;
  readonly [__any_key_dictionary]?: never;
}
type AnyKeyDictionary<V> = DictionaryKeyMethods<unknown, V> & {
  [key: string]: V | undefined;
  [key: number]: V | undefined;
  readonly [__any_key_dictionary]?: never;
};
type Dictionary<K = unknown, V = unknown> =
  unknown extends K
    ? unknown extends V
      ? UntypedDictionary
      : AnyKeyDictionary<V>
    : [K] extends [string | number]
      ? { [P in K & (string | number)]?: V }
      : DictionaryKeyMethods<K, V>;
/**
 * Override: DictionaryConstructor — generic call signatures so
 * `Dictionary<K, V>()` yields a typed dictionary. (Inference from a contextual
 * type or a copy argument can't flow through the conditional `Dictionary` alias,
 * so use explicit type arguments for a typed result.)
 */
declare interface DictionaryConstructor {
  readonly prototype: Dictionary;
  <K = unknown, V = unknown>(): Dictionary<K, V>;
  <K = unknown, V = unknown>(from_: Dictionary<K, V>): Dictionary<K, V>;
  <K = unknown, V = unknown>(
    base: Dictionary<K, V>,
    key_type: int,
    key_class_name: string,
    key_script: unknown,
    value_type: int,
    value_class_name: string,
    value_script: unknown,
  ): Dictionary<K, V>;
}
declare const Dictionary: DictionaryConstructor;
declare var Object: typeof GodotObject;
