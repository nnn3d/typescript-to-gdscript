import { describe, it, expect, afterEach } from 'vitest';
import ts from 'typescript';
import { mkdtempSync, writeFileSync, rmSync } from 'fs';
import { tmpdir } from 'os';
import { join } from 'path';
import { publicEnumTypeText } from '../../src/converter/gd-to-ts/helpers/type-text.ts';

describe('GD to TS: publicEnumTypeText', () => {
  const dirs: string[] = [];

  afterEach(() => {
    for (const dir of dirs.splice(0)) {
      rmSync(dir, { recursive: true, force: true });
    }
  });

  function setupProgram(declText: string, sourceText: string) {
    const dir = mkdtempSync(join(tmpdir(), 'tstogd-typetext-'));
    dirs.push(dir);
    const dtsPath = join(dir, 'enums.d.ts');
    const tsPath = join(dir, 'main.ts');
    writeFileSync(dtsPath, declText);
    writeFileSync(tsPath, sourceText);
    const program = ts.createProgram([dtsPath, tsPath], {
      target: ts.ScriptTarget.ES2022,
      module: ts.ModuleKind.Node16,
      moduleResolution: ts.ModuleResolutionKind.Node16,
      strict: true,
      noEmit: true,
      noLib: true,
      types: [],
    });
    const checker = program.getTypeChecker();
    const sf = program.getSourceFile(tsPath)!;
    return { dir, program, checker, sf };
  }

  const NATIVE_DECL = `
declare class GodotObject {
  static readonly ConnectFlags: typeof _GDNativeEnums.Object.ConnectFlags;
}
declare namespace GodotObject {
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}
declare namespace _GDNativeEnums.Object {
  const enum ConnectFlags {
    CONNECT_ONE_SHOT = 4,
  }
}

declare class AnimationPlayer {
  static readonly AnimationProcessCallback: typeof _GDNativeEnums.AnimationPlayer.AnimationProcessCallback;
}
declare namespace AnimationPlayer {
  export type AnimationProcessCallback = _GDNativeEnums.AnimationPlayer.AnimationProcessCallback;
}
declare namespace _GDNativeEnums.AnimationPlayer {
  const enum AnimationProcessCallback {
    ANIMATION_PROCESS_PHYSICS = 0,
  }
}

declare class myClass {
  static readonly default: typeof _GDNativeEnums._myClass._default;
}
declare namespace myClass {
  export type _default = _GDNativeEnums._myClass._default;
}
declare namespace _GDNativeEnums._myClass {
  const enum _default {
    FIRST = 0,
  }
}
`;

  it('rewrites _GDNativeEnums references and unprefixes lowercase/keyword group property names', () => {
    const { dir, checker, sf } = setupProgram(NATIVE_DECL, 'const x = 0;\n');
    const rewrite = (typeText: string) =>
      publicEnumTypeText(typeText, checker, sf);

    expect(
      rewrite('_GDNativeEnums.AnimationPlayer.AnimationProcessCallback'),
    ).toBe('AnimationPlayer.AnimationProcessCallback');
    expect(rewrite('_GDNativeEnums.Object.ConnectFlags')).toBe(
      'GodotObject.ConnectFlags',
    );
    expect(
      rewrite(
        '_GDNativeEnums.AnimationPlayer.AnimationProcessCallback.ANIMATION_PROCESS_PHYSICS',
      ),
    ).toBe(
      '(typeof AnimationPlayer)["AnimationProcessCallback"]["ANIMATION_PROCESS_PHYSICS"]',
    );
    expect(
      rewrite('typeof _GDNativeEnums.AnimationPlayer.AnimationProcessCallback'),
    ).toBe('(typeof AnimationPlayer)["AnimationProcessCallback"]');

    // Non-[A-Z] names are `_`-prefixed inside _GDNativeEnums and type aliases,
    // while static class properties use the raw Godot name (`default`).
    expect(rewrite('_GDNativeEnums._myClass._default')).toBe(
      'myClass._default',
    );
    const rewrittenMember = rewrite('_GDNativeEnums._myClass._default.FIRST');
    expect(rewrittenMember).toBe('(typeof myClass)["default"]["FIRST"]');
    const rewrittenGroup = rewrite('typeof _GDNativeEnums._myClass._default');
    expect(rewrittenGroup).toBe('(typeof myClass)["default"]');

    // Verify string literals are untouched
    expect(
      rewrite(
        '"_GDNativeEnums._myClass._default" | _GDNativeEnums._myClass._default',
      ),
    ).toBe('"_GDNativeEnums._myClass._default" | myClass._default');

    // Type-check the rewritten syntax against the declarations
    const checkPath = join(dir, 'check.ts');
    writeFileSync(
      checkPath,
      [
        `let a: ${rewrite('_GDNativeEnums._myClass._default')} = myClass.default.FIRST;`,
        `let b: ${rewrittenMember} = myClass.default.FIRST;`,
        `type Group = ${rewrittenGroup};`,
        `let c: Group['FIRST'] = myClass.default.FIRST;`,
      ].join('\n'),
    );
    const checkProgram = ts.createProgram(
      [join(dir, 'enums.d.ts'), checkPath],
      {
        target: ts.ScriptTarget.ES2022,
        module: ts.ModuleKind.Node16,
        moduleResolution: ts.ModuleResolutionKind.Node16,
        strict: true,
        noEmit: true,
        noLib: true,
        types: [],
      },
    );
    const checkSf = checkProgram.getSourceFile(checkPath)!;
    const diags = checkProgram.getSemanticDiagnostics(checkSf);
    expect(
      diags.map((d) => ts.flattenDiagnosticMessageText(d.messageText, ' ')),
    ).toEqual([]);
  });

  it('does not rewrite when _GDNativeEnums resolves to a user namespace', () => {
    const { checker, sf } = setupProgram(
      '',
      [
        'namespace _GDNativeEnums {',
        '  export namespace Fake {',
        '    export enum Mode { A = 0 }',
        '  }',
        '}',
        'const x = 0;',
      ].join('\n'),
    );
    expect(publicEnumTypeText('_GDNativeEnums.Fake.Mode', checker, sf)).toBe(
      '_GDNativeEnums.Fake.Mode',
    );
  });
});
