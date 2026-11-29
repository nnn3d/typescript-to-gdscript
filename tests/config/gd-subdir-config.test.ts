import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { mkdirSync, rmSync, writeFileSync } from 'fs';
import { join } from 'path';
import { tmpdir } from 'os';
import { randomBytes } from 'crypto';
import { resolveConfig, type ConfigOverrides } from '../../src/config/index.ts';

let root: string;

beforeEach(() => {
  root = join(tmpdir(), `tstogd-gdsubdir-${randomBytes(4).toString('hex')}`);
  mkdirSync(root, { recursive: true });
});

afterEach(() => {
  rmSync(root, { recursive: true, force: true });
});

function resolveWith(config: object, overrides?: ConfigOverrides) {
  writeFileSync(join(root, 'tstogd.json'), JSON.stringify(config));
  return resolveConfig({ configDir: root, overrides });
}

describe('gdSubdir in resolveConfig', () => {
  it('puts gdDir on tsDir in subdir mode', () => {
    const cfg = resolveWith({ gdSubdir: 'gd' });
    expect(cfg.gdSubdir).toBe('gd');
    expect(cfg.gdDir).toBe(cfg.tsDir);
  });

  it('rejects gdDir and gdSubdir in the config file together', () => {
    expect(() => resolveWith({ gdDir: 'scripts', gdSubdir: 'gd' })).toThrow(
      /gdDir.*gdSubdir/,
    );
  });

  it('rejects an invalid gdSubdir name', () => {
    expect(() => resolveWith({ gdSubdir: '.gd' })).toThrow(/gdSubdir/);
  });

  it('lets --gd-subdir replace the config gdDir', () => {
    const cfg = resolveWith({ gdDir: 'scripts' }, { gdSubdir: 'gd' });
    expect(cfg.gdSubdir).toBe('gd');
    expect(cfg.gdDir).toBe(cfg.tsDir);
  });

  it('lets --gd-dir replace the config gdSubdir', () => {
    const cfg = resolveWith({ gdSubdir: 'gd' }, { gdDir: 'out' });
    expect(cfg.gdSubdir).toBeUndefined();
    expect(cfg.gdDir).toBe(join(root, 'out'));
  });

  it('rejects --gd-dir and --gd-subdir together', () => {
    expect(() => resolveWith({}, { gdDir: 'out', gdSubdir: 'gd' })).toThrow(
      /gd-dir.*gd-subdir/,
    );
  });

  it('keeps the default layout without gdSubdir', () => {
    const cfg = resolveWith({});
    expect(cfg.gdSubdir).toBeUndefined();
    expect(cfg.gdDir).toBe(join(root, 'scripts'));
  });
});
