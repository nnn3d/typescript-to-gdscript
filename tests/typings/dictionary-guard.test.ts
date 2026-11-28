import { describe, it, expect } from 'vitest';
import { guardDictionaryMethods } from '../../src/typings/dictionary-guard.ts';

const wrap = (...members: string[]) =>
  ['declare interface Object {', ...members, '}'].join('\n');

const guard = (...members: string[]) => guardDictionaryMethods(wrap(...members));

describe('guardDictionaryMethods', () => {
  it('extends an existing `this: T` and adds one where there is none', () => {
    expect(
      guard(
        '  /** Returns the keys. */',
        '  keys<T>(this: T): Array<keyof T>;',
        '  get<T, K extends keyof T>(this: T, key: K): T[K];',
        '  clear(): void;',
        '  has_all(keys: Array<unknown>): boolean;',
      ),
    ).toBe(
      wrap(
        '  /** Returns the keys. */',
        '  keys<T>(this: T & _NotGodotObject): Array<keyof T>;',
        '  get<T, K extends keyof T>(this: T & _NotGodotObject, key: K): T[K];',
        '  clear<T>(this: T & _NotGodotObject): void;',
        '  has_all<T>(this: T & _NotGodotObject, keys: Array<unknown>): boolean;',
      ),
    );
  });

  it('appends to an existing type parameter list, picking a free name', () => {
    expect(guard('  pick<K>(key: K): K;', '  swap<T,>(value: T): T;')).toBe(
      wrap(
        '  pick<K, T>(this: T & _NotGodotObject, key: K): K;',
        '  swap<T, T1,>(this: T1 & _NotGodotObject, value: T): T;',
      ),
    );
  });

  it('guards a signature spread over several lines, as prettier wraps it', () => {
    expect(
      guard(
        '  get_or_add<T, K extends keyof T>(',
        '    this: T,',
        '    key: K,',
        '  ): T[K];',
        '  merge(',
        '    dictionary: Dictionary,',
        '  ): void;',
      ),
    ).toBe(
      wrap(
        '  get_or_add<T, K extends keyof T>(',
        '    this: T & _NotGodotObject,',
        '    key: K,',
        '  ): T[K];',
        '  merge<T>(',
        '    this: T & _NotGodotObject,',
        '    dictionary: Dictionary,',
        '  ): void;',
      ),
    );
  });

  it('keeps a comment before the first parameter with that parameter', () => {
    expect(
      guard(
        '  merge(',
        '    /** The other dictionary. */',
        '    dictionary: Dictionary,',
        '  ): void;',
        '  assign(/* src */ dictionary: Dictionary): void;',
      ),
    ).toBe(
      wrap(
        '  merge<T>(',
        '    this: T & _NotGodotObject,',
        '    /** The other dictionary. */',
        '    dictionary: Dictionary,',
        '  ): void;',
        '  assign<T>(this: T & _NotGodotObject, /* src */ dictionary: Dictionary): void;',
      ),
    );
  });

  it('keeps CRLF line breaks in a wrapped list', () => {
    const src = ['declare interface Object {', '  merge(', '    dictionary: Dictionary,', '  ): void;', '}'];
    expect(guardDictionaryMethods(src.join('\r\n'))).toBe(
      [
        'declare interface Object {',
        '  merge<T>(',
        '    this: T & _NotGodotObject,',
        '    dictionary: Dictionary,',
        '  ): void;',
        '}',
      ].join('\r\n'),
    );
  });

  it('handles optional methods and function-typed constraints', () => {
    expect(
      guard('  maybe?(): void;', '  each<F extends (v: unknown) => void>(fn: F): void;'),
    ).toBe(
      wrap(
        '  maybe?<T>(this: T & _NotGodotObject): void;',
        '  each<F extends (v: unknown) => void, T>(this: T & _NotGodotObject, fn: F): void;',
      ),
    );
  });

  it('leaves comments, blank lines and symbol-keyed typing members alone', () => {
    const src = wrap(
      '  // Operator overloads',
      '',
      '  [__ops_eq]: { right: Dictionary; ret: boolean };',
      '  [__variant_converts]: Dictionary;',
    );
    expect(guardDictionaryMethods(src)).toBe(src);
  });

  it('refuses members a `this` guard cannot cover', () => {
    expect(() => guard('  size: int;')).toThrow(/not a method/);
    expect(() => guard("  ['values']: int;")).toThrow(/not a method/);
    expect(() => guard('  [key: string]: unknown;')).toThrow(/not a method/);
  });

  it('refuses a `this` it cannot extend', () => {
    expect(() => guard('  keys(this: Dictionary): Array<unknown>;')).toThrow(
      /not one of its own type parameters/,
    );
    expect(() => guard('  keys<T>(this: T | null): Array<unknown>;')).toThrow(
      /not one of its own type parameters/,
    );
  });

  it('refuses defaulted type parameters without a `this`', () => {
    expect(() => guard('  find<K = string>(key: K): K;')).toThrow(/defaulted/);
  });

  it('refuses a declaration without `interface Object`', () => {
    expect(() => guardDictionaryMethods('declare interface Other {}')).toThrow(/not found/);
  });
});
