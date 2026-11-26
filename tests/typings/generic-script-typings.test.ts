/**
 * Typings of a generic script class, and of a class with a namespace.
 *
 * Each case generates the typings of a throwaway project and type-checks
 * it against the real Godot typings — the generated `.gd.d.ts` included,
 * which the project checker skips: an error there silently turns the
 * entry it is in into `any`.
 */

import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { mkdirSync, rmSync, writeFileSync } from 'fs';
import { basename, join } from 'path';
import { tmpdir } from 'os';
import { randomBytes } from 'crypto';
import ts from 'typescript';
import {
  generateFileTypings,
  generateTypings,
} from '../../src/typings/scenes.ts';
import { createTsProgram } from '../../src/parser/typescript/index.ts';
import { NOISE_CODES } from '../../src/checker/ts-diagnostics.ts';
import { convertTsToGd } from '../../src/converter/ts-to-gd/index.ts';

const REPO = join(__dirname, '..', '..');

let root: string;
let typingsDir: string;

beforeEach(() => {
  root = join(tmpdir(), `tstogd-generic-${randomBytes(4).toString('hex')}`);
  typingsDir = join(root, '_typings');
  mkdirSync(root, { recursive: true });
  writeFileSync(join(root, 'project.godot'), 'config_version=5\n');
  writeFileSync(
    join(root, 'tsconfig.json'),
    JSON.stringify({
      compilerOptions: {
        target: 'esnext',
        module: 'esnext',
        moduleResolution: 'bundler',
        noLib: true,
        strict: true,
        noEmit: true,
        skipLibCheck: false,
        types: [],
      },
      include: [join(REPO, 'typings'), './*.ts', '_typings/**/*.d.ts'],
    }),
  );
});

afterEach(() => {
  rmSync(root, { recursive: true, force: true });
});

interface Generated {
  /** Diagnostics of the project's own files, as `file:line TScode message`. */
  diagnostics: string[];
  program: ts.Program;
}

/** Write `files`, generate their typings, and type-check the project. */
function generate(
  files: Record<string, string>,
  { global = false, incremental = false } = {},
): Generated {
  for (const [name, content] of Object.entries(files)) {
    writeFileSync(join(root, name), content);
  }
  const tsFiles = Object.keys(files)
    .filter((f) => f.endsWith('.ts'))
    .map((f) => join(root, f));
  const options = {
    rootDir: root,
    tsDir: root,
    gdDir: root,
    outputDir: typingsDir,
    scenesDir: root,
    tsConfigPath: join(root, 'tsconfig.json'),
    generateGlobalClassTypes: global,
  };
  generateTypings({ ...options, files: tsFiles });
  if (incremental) generateFileTypings(tsFiles, tsFiles, options);

  const program = createTsProgram({
    rootDir: root,
    files: tsFiles,
    tsConfigPath: options.tsConfigPath,
  });
  const diagnostics: string[] = [];
  for (const sf of program.getSourceFiles()) {
    if (!sf.fileName.includes(basename(root))) continue;
    for (const d of [
      ...program.getSyntacticDiagnostics(sf),
      ...program.getSemanticDiagnostics(sf),
    ]) {
      if (NOISE_CODES.has(d.code)) continue;
      const line = sf.getLineAndCharacterOfPosition(d.start ?? 0).line + 1;
      diagnostics.push(
        `${basename(sf.fileName)}:${line} TS${d.code} ` +
          ts.flattenDiagnosticMessageText(d.messageText, '\n'),
      );
    }
  }
  return { diagnostics, program };
}

const XARGS = `export class XArgs<C, E> extends RefCounted {
  context!: Readonly<C>;
  event!: E;
}
`;

const USES_XARGS = `import { XArgs } from './x_args';
export class User extends RefCounted {
  read(a: XArgs<{ hp: int }, String>): int {
    const e: String = a.event;
    // @ts-expect-error the field keeps its own type argument
    const wrong: int = a.event;
    // @ts-expect-error a missing type argument
    let b: XArgs<int>;
    return a.context.hp;
  }
}
`;

/** Every kind of constraint and default, each of which names its type
 *  from a different place. */
const CONSTRAINED = `import { Schema, Box } from './schema';
export interface Shown { s: int }
interface Hidden { h: int }
export class Machine<
  A,
  B extends Hidden,
  C extends Shown,
  D extends Schema,
  K extends keyof D = keyof D,
  F extends Box<D> = Box<D>,
> extends RefCounted {
  static LIMIT = 3;
  static pick<Q extends Shown>(q: Q): Q { return q; }
  a!: A;
  b!: B;
  c!: C;
  d!: D;
  f!: F;
  limit(): int { return this.LIMIT; }
  pick_mine(): C { return this.pick(this.c); }
}
`;

const SCHEMA = `export interface Schema { ctx: int }
export class Box<T extends Schema = Schema> extends RefCounted {
  value!: T;
}
`;

const useConstrained = (header: string) => `${header}
import { Schema } from './schema';
type Hid = { h: int };
type Full = Machine<int, Hid, { s: int }, Schema>;
export class User extends RefCounted {
  run(m: Full): int {
    const v: Schema = m.f.value;
    const lim: int = m.LIMIT + Machine.LIMIT;
    const p: { s: int; t: String } = Machine.pick({ s: 1, t: 'x' });
    // @ts-expect-error the static generic keeps its constraint
    Machine.pick(1);
    // @ts-expect-error a constraint on a type the module does not export
    let b: Machine<int, int, { s: int }, Schema>;
    // @ts-expect-error a constraint on an exported type
    let c: Machine<int, Hid, int, Schema>;
    // @ts-expect-error a constraint on an imported type
    let d: Machine<int, Hid, { s: int }, int>;
    // @ts-expect-error a constraint on another parameter
    let k: Machine<int, Hid, { s: int }, Schema, 'nope'>;
    // @ts-expect-error a wrong field type
    const bad: String = m.a;
    return m.a + m.b.h + m.c.s + v.ctx + lim + p.s + m.limit();
  }
}
`;

describe('Typings: generic script class', () => {
  it('type-checks a RefCounted class and keeps its arguments strict', () => {
    const { diagnostics } = generate({
      'x_args.ts': XARGS,
      'user.ts': USES_XARGS,
    });
    expect(diagnostics).toEqual([]);
  });

  it('type-checks an anonymous class', () => {
    const { diagnostics } = generate({
      'x_args.ts': XARGS.replace('XArgs', '_XArgs'),
      'user.ts': USES_XARGS.replace('{ XArgs }', '{ _XArgs as XArgs }'),
    });
    expect(diagnostics).toEqual([]);
  });

  it('type-checks a Node class with typed tree methods', () => {
    const { diagnostics } = generate({
      'holder.ts': `export class Holder<T extends Resource> extends Node2D {
  static MAX = 2;
  item!: T;
  @onready sprite: Sprite2D = this.get_node('Sprite');
  max(): int { return this.MAX; }
}
`,
      'holder.tscn': `[gd_scene load_steps=2 format=3]

[ext_resource type="Script" path="res://holder.gd" id="1"]

[node name="Holder" type="Node2D"]
script = ExtResource("1")

[node name="Sprite" type="Sprite2D" parent="."]
`,
    });
    expect(diagnostics).toEqual([]);
  });

  it('keeps every kind of constraint and default', () => {
    const { diagnostics } = generate({
      'schema.ts': SCHEMA,
      'machine.ts': CONSTRAINED,
      'user.ts': useConstrained("import { Machine } from './machine';"),
    });
    expect(diagnostics).toEqual([]);
  });

  it('extends a generic class from another file', () => {
    const { diagnostics } = generate({
      'schema.ts': SCHEMA,
      'sub.ts': `import { Box, Schema } from './schema';
export class Sub<S extends Schema> extends Box<S> {
  twice(): S[] { return [this.value, this.value]; }
}
`,
    });
    expect(diagnostics).toEqual([]);
  });

  it('generates the same typings incrementally', () => {
    const { diagnostics } = generate(
      { 'x_args.ts': XARGS, 'user.ts': USES_XARGS },
      { incremental: true },
    );
    expect(diagnostics).toEqual([]);
  });

  it('gives the path entries a default where there is one, else `any`', () => {
    const { diagnostics } = generate({
      'schema.ts': SCHEMA,
      'x_args.ts': XARGS,
      'user.ts': `import { XArgs } from './x_args';
export class User extends RefCounted {
  run(a: GodotScripts['res://x_args.gd'], b: GodotScripts['res://schema.gd']) {
    const args: XArgs<int, String> = a;
    const n: int = b.value.ctx;
    // @ts-expect-error the default is a Schema
    const bad: String = b.value;
    // @ts-expect-error not an unresolved (any) entry
    a.nope;
    const made = preload('res://x_args.gd');
    const inst: XArgs<int, String> = new made<int, String>();
  }
}
`,
    });
    expect(diagnostics).toEqual([]);
  });

  it('types a scene node and an autoload with a generic script', () => {
    writeFileSync(
      join(root, 'project.godot'),
      'config_version=5\n\n[autoload]\n\nStore="*res://store.gd"\n',
    );
    const { diagnostics } = generate({
      'store.ts': `export class StoreScript<T> extends Node {
  item!: T;
  count: int = 0;
}
`,
      'level.ts': `import { StoreScript } from './store';
export class Level extends Node {
  @onready store = this.get_node('Store');
  run() {
    const s: StoreScript<String> = this.store;
    const n: int = this.store.count + Store.count;
    // @ts-expect-error the node is typed by its script
    const bad: String = this.store.count;
    // @ts-expect-error so is the autoload
    Store.nope;
  }
}
`,
      'level.tscn': `[gd_scene load_steps=3 format=3]

[ext_resource type="Script" path="res://level.gd" id="1"]
[ext_resource type="Script" path="res://store.gd" id="2"]

[node name="Level" type="Node"]
script = ExtResource("1")

[node name="Store" type="Node" parent="."]
script = ExtResource("2")
`,
    });
    expect(diagnostics).toEqual([]);
  });
});

describe('Typings: generic script class, global mode', () => {
  it('declares the class globally with its constraints and defaults', () => {
    const { diagnostics } = generate(
      {
        'schema.ts': SCHEMA,
        'machine.ts': CONSTRAINED,
        'user.ts': useConstrained(''),
      },
      { global: true },
    );
    expect(diagnostics).toEqual([]);
  });

  it('declares a Node class globally, and keeps its namespace', () => {
    const { diagnostics } = generate(
      {
        'holder.ts': `export namespace Holder {
  export enum State { IDLE, BUSY }
}
export class Holder<T> extends Node {
  item!: T;
  state: Holder.State = Holder.State.IDLE;
}
`,
        'user.ts': `export class User extends Holder<String> {
  run(h: Holder<int>): int {
    const s: String = this.item;
    // @ts-expect-error a wrong field type
    const bad: int = this.item;
    const st: Holder.State = h.state;
    const made: Holder<int> = new Holder<int>();
    return h.item + made.item;
  }
}
`,
      },
      { global: true },
    );
    expect(diagnostics).toEqual([]);
  });

  it('converts a reference to the global class by its bare name', () => {
    const file = `export class User extends XArgs<int, String> {
  other: XArgs<int, String> = new XArgs<int, String>();
  take(a: XArgs<int, String>): XArgs<int, String> { return a; }
}
`;
    const { diagnostics, program } = generate(
      { 'x_args.ts': XARGS, 'user.ts': file },
      { global: true },
    );
    expect(diagnostics).toEqual([]);
    const result = convertTsToGd({
      filePath: join(root, 'user.ts'),
      source: file,
      program,
    });
    expect(result.diagnostics).toEqual([]);
    expect(result.code.trim()).toBe(
      [
        'class_name User',
        'extends XArgs',
        '',
        'var other: XArgs = XArgs.new()',
        '',
        'func take(a: XArgs) -> XArgs:',
        '\treturn a',
      ].join('\n'),
    );
  });
});

/** The generated interface declares the type parameters a second time, in
 *  a declaration file, where the engine's own classes live too. */
describe('Typings: type parameter named like an engine type', () => {
  it.each([false, true])('stays out of the annotations (global: %s)', (global) => {
    const file = `export class Registry<Key, Node, Error> extends RefCounted {
  cur!: Key;
  list: Node[] = [];
  boxed = gd.getset({
    value: this.cur,
    get: () => this.cur,
    set: null,
  });
  any_boxed: any = gd.getset({
    value: this.cur,
    get: () => this.cur,
    set: null,
  });
  put(key: Key, e: Error): Node | null {
    const k: Key = key;
    const fn = (n: Node): Error => e;
    return null;
  }
}
`;
    const { diagnostics, program } = generate(
      { 'registry.ts': file },
      { global },
    );
    expect(diagnostics).toEqual([]);
    const result = convertTsToGd({
      filePath: join(root, 'registry.ts'),
      source: file,
      program,
    });
    expect(result.diagnostics).toEqual([]);
    expect(result.code).not.toMatch(/\b(Key|Node|Error)\b/);
    expect(result.code).toContain('func put(key, e):');
    expect(result.code).toContain('var list: Array = []');
  });
});

const NAMESPACED = `export namespace Unit {
  export enum Mode { IDLE, BUSY }
  export const LIMIT = 3;
  export class Loot extends RefCounted { amount: int = 1; }
  export class Bag<T> extends RefCounted { item!: T; }
  export interface Hit { damage: int }
}
export class Unit extends Node {
  mode: Unit.Mode = Unit.Mode.IDLE;
  take(hit: Unit.Hit): int { return hit.damage; }
}
`;

/** Reads the namespace through the global class, with nothing imported. */
const USES_NAMESPACED = `export class Squad extends Node {
  mode: Unit.Mode = Unit.Mode.BUSY;
  loot: Unit.Loot | null = null;
  optional?: Unit.Loot;
  optional_mode: Unit.Mode | null = null;
  bag: Unit.Bag<int> | null = null;
  test() {
    const unit = new Unit();
    unit.mode = this.mode;
    this.loot = new Unit.Loot();
    const limit: int = Unit.LIMIT;
    const hit: Unit.Hit = { damage: limit };
    const damage: int = unit.take(hit);
    // @ts-expect-error the enum keeps its own type
    this.mode = Key.KEY_A;
    // @ts-expect-error the class keeps its own members
    print(this.loot.missing);
  }
}
`;

describe('a class with a namespace', () => {
  for (const incremental of [false, true]) {
    it(`gives its types to the global class (incremental: ${incremental})`, () => {
      const { diagnostics, program } = generate(
        { 'unit.ts': NAMESPACED, 'squad.ts': USES_NAMESPACED },
        { global: true, incremental },
      );
      expect(diagnostics).toEqual([]);

      const file = program.getSourceFile(join(root, 'squad.ts'))!;
      const { code } = convertTsToGd({
        filePath: file.fileName,
        source: file,
        program,
      });
      expect(code).toContain('var mode: Unit.Mode = Unit.Mode.BUSY');
      expect(code).toContain('var loot: Unit.Loot = null');
      expect(code).toContain('var bag: Unit.Bag = null');
      expect(code).toMatch(/var optional: Unit.Loot$/m);
      expect(code).toContain('var optional_mode = null');
    });
  }
});
