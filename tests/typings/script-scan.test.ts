import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import ts from 'typescript';
import { mkdtempSync, rmSync, writeFileSync } from 'fs';
import { tmpdir } from 'os';
import { join } from 'path';
import { scanTsFilesForClasses } from '../../src/typings/script-scan.ts';
import type { ScriptInfo } from '../../src/typings/scene-utils.ts';

let dir: string;

beforeEach(() => {
  dir = mkdtempSync(join(tmpdir(), 'tstogd-script-scan-'));
});

afterEach(() => {
  rmSync(dir, { recursive: true, force: true });
});

describe('scanTsFilesForClasses', () => {
  // Every class statement of a file is recorded under the same script
  // path, so the last one wins: a `declare class` after the script class
  // used to take its place.
  it('ignores `declare` classes and enums', () => {
    const file = join(dir, 'player.ts');
    writeFileSync(
      file,
      [
        'export class Player extends Node {}',
        'export declare class Ghost extends Node {}',
        'declare enum Ambient { A }',
        '',
      ].join('\n'),
    );
    const program = ts.createProgram([file], { noLib: true, types: [] });
    const map = new Map<string, ScriptInfo>();
    scanTsFilesForClasses(program, [file], () => 'res://player.gd', map);

    const info = map.get('res://player.gd');
    expect(info?.className).toBe('Player');
    expect(info?.enums).toEqual([]);
  });
});
