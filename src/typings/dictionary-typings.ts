/**
 * The type side of Godot's `Dictionary`: the typed method surface, the bare
 * (untyped) dictionary and the `Dictionary<K, V>` alias that picks between
 * them. Emitted into `classes/Dictionary.d.ts` after the global `Object`
 * interface (Dictionary's own methods, see `dictionary-guard.ts`).
 */

import type { ParsedOverride } from './override-system.ts';

/**
 * Emit a standalone interface declaration from a parsed override (header +
 * members + extras), for override-defined interfaces that aren't merged into
 * a generated declaration.
 */
function emitOverrideInterface(ov: ParsedOverride): string {
  const lines = [(ov.header ?? '') + ' {'];
  for (const [, text] of ov.members) lines.push(text);
  for (const extra of ov.extras) lines.push(extra);
  lines.push('}');
  return lines.join('\n');
}

const TYPED_METHODS_HEADER = /^interface (DictionaryTypedMethods<[^{]*?>) \{/m;

/**
 * `DictionaryTypedMethods`, emitted as a TYPE ALIAS although the override
 * file declares an interface: TypeScript gives only an object-literal type an
 * implicit index signature, so as an interface a `Dictionary<Node, int>`
 * would not fit the index signature of a bare `Dictionary`. Throws when the
 * header has a shape the rewrite cannot handle (an `extends` clause, say):
 * leaving it an interface would refuse valid code with nothing reported.
 */
function typedMethodsAlias(ov: ParsedOverride): string {
  const text = emitOverrideInterface(ov);
  if (!TYPED_METHODS_HEADER.test(text)) {
    throw new Error(
      'DictionaryTypedMethods override: expected a header ' +
        '`interface DictionaryTypedMethods<…> {` to emit as a type alias',
    );
  }
  return text.replace(TYPED_METHODS_HEADER, 'type $1 = {');
}

/**
 * The declarations that follow the global `Object` interface in
 * `Dictionary.d.ts`. `DictionaryTypedMethods` and `DictionaryConstructor`
 * come from the override system (`typings-overrides/dictionary.d.ts`);
 * `DictionaryKeyMethods` is derived from the typed methods here, so the
 * method-name list lives only in the override.
 *
 * `Dictionary<K, V>` is a conditional alias (aliases aren't handled by the
 * override system):
 *  - keys of any type (`unknown` or `any`, a GD `Variant` key) with typed
 *    values → `AnyKeyDictionary<V>`: the methods typed by V (any key, `get`
 *    returns V, `keys()` is `Array<unknown>`) plus a string/number index of
 *    `V | undefined`, so literals and `d["k"]` work as on a string-keyed
 *    dictionary. An
 *    intersection, because an interface cannot hold methods next to an
 *    index of V (TS2411); `isPlainObjectType` accepts an intersection of
 *    plain object types, so TS→GD still rewrites its reads to `.get()`.
 *    `any` values count as unknown ones;
 *  - a bare `Dictionary` (unknown keys and values) → `UntypedDictionary`, the
 *    method surface plus a string/number index signature of `unknown`: it
 *    holds any keys, so a literal with keys (`{ hp: 10 }`) fits and `d[k]`
 *    reads `unknown`. Neither a class nor a user's `interface` has an
 *    implicit index signature, so Godot objects stay out and so do
 *    interface-typed values (documented: describe dictionary shapes with
 *    `type`). It is an interface, not an intersection, because TS→GD
 *    rewrites reads to `.get()` only on a plain object type
 *    (`isPlainObjectType`). The optional `[__any_key_dictionary]` brand (on
 *    `AnyKeyDictionary` too) lets other declarations tell a dictionary of any
 *    keys from a string-keyed one, whose index makes `keyof` look the same
 *    (`GdDictEntry` in `gd-helpers.d.ts`);
 *  - string/number keys → a mapped object with an OPTIONAL index, so literals
 *    fit and `d[k]` reads `V | undefined`: TS→GD rewrites it to `.get()`,
 *    which reads `null` for a missing key (access methods come from the
 *    ambient `Object`, which strip the `undefined` from stored values);
 *  - any other key → `DictionaryKeyMethods`, the methods typed by K and V.
 */
export function dictionaryTypeDeclarations(
  overrides: Map<string, ParsedOverride>,
): string[] {
  const lines: string[] = [];
  const typedMethods = overrides.get('DictionaryTypedMethods');
  if (typedMethods) lines.push(typedMethodsAlias(typedMethods));
  lines.push(
    'type DictionaryKeyMethods<K = unknown, V = unknown> = Omit<',
    '  Object,',
    '  keyof DictionaryTypedMethods',
    '> &',
    '  DictionaryTypedMethods<K, V>;',
    'declare const __any_key_dictionary: unique symbol;',
    'interface UntypedDictionary extends DictionaryKeyMethods {',
    '  [key: string]: unknown;',
    '  [key: number]: unknown;',
    '  readonly [__any_key_dictionary]?: never;',
    '}',
    'type AnyKeyDictionary<V> = DictionaryKeyMethods<unknown, V> & {',
    '  [key: string]: V | undefined;',
    '  [key: number]: V | undefined;',
    '  readonly [__any_key_dictionary]?: never;',
    '};',
    'type Dictionary<K = unknown, V = unknown> =',
    '  unknown extends K',
    '    ? unknown extends V',
    '      ? UntypedDictionary',
    '      : AnyKeyDictionary<V>',
    '    : [K] extends [string | number]',
    '      ? { [P in K & (string | number)]?: V }',
    '      : DictionaryKeyMethods<K, V>;',
  );
  const ctor = overrides.get('DictionaryConstructor');
  if (ctor) lines.push(emitOverrideInterface(ctor));
  lines.push('declare const Dictionary: DictionaryConstructor;');
  return lines;
}
