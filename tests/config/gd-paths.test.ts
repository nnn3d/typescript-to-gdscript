import { describe, expect, it } from 'vitest';
import { resolve } from 'path';
import {
  gdSubdirError,
  gdToTsPath,
  tsToGdPath,
  type GdLayout,
} from '../../src/config/gd-paths.ts';

const R = resolve('/project');
const p = (rel: string): string => resolve(R, rel);

const tree: GdLayout = { tsDir: p('src'), gdDir: p('scripts') };
const sameDir: GdLayout = { tsDir: p('src'), gdDir: p('src') };
const subdir: GdLayout = { tsDir: p('src'), gdDir: p('src'), gdSubdir: 'gd' };

const cases: Array<[string, GdLayout, string, string]> = [
  ['tree layout', tree, 'src/a/b.ts', 'scripts/a/b.gd'],
  ['same-dir layout', sameDir, 'src/a/b.ts', 'src/a/b.gd'],
  ['subdir at the source root', subdir, 'src/script.ts', 'src/gd/script.gd'],
  [
    'subdir in a nested folder',
    subdir,
    'src/helpers/util.ts',
    'src/helpers/gd/util.gd',
  ],
  [
    'subdir under a folder named like it',
    subdir,
    'src/gd/x.ts',
    'src/gd/gd/x.gd',
  ],
];

describe('tsToGdPath / gdToTsPath', () => {
  for (const [name, layout, ts, gd] of cases) {
    it(`maps ${name} forward`, () => {
      expect(tsToGdPath(p(ts), layout)).toBe(p(gd));
    });
    it(`maps ${name} back`, () => {
      expect(gdToTsPath(p(gd), layout)).toBe(p(ts));
    });
  }

  it('has no .ts for a .gd outside a gdSubdir folder', () => {
    expect(gdToTsPath(p('src/helpers/util.gd'), subdir)).toBeUndefined();
  });

  it('has no .ts for a gdSubdir folder outside tsDir', () => {
    expect(gdToTsPath(p('other/gd/x.gd'), subdir)).toBeUndefined();
  });

  it('has no .ts for a .gd outside gdDir in the tree layout', () => {
    expect(gdToTsPath(p('elsewhere/x.gd'), tree)).toBeUndefined();
  });
});

describe('gdSubdirError', () => {
  for (const name of ['gd', '_gd', 'gen-gd']) {
    it(`accepts ${JSON.stringify(name)}`, () => {
      expect(gdSubdirError(name)).toBeUndefined();
    });
  }
  for (const name of ['', '.', '..', '.gd', 'a/b', 'a\\b']) {
    it(`rejects ${JSON.stringify(name)}`, () => {
      expect(gdSubdirError(name)).toEqual(expect.any(String));
    });
  }
});
