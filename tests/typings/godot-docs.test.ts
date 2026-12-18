import { describe, it, expect } from 'vitest';
import { join } from 'path';
import { readFileSync, mkdtempSync, mkdirSync, writeFileSync, rmSync, readdirSync } from 'fs';
import { tmpdir } from 'os';
import ts from 'typescript';
import { generateGodotDocsTypings } from '../../src/typings/godot-docs.js';
import {
  gdDocToPlain,
  godotSourceDocDirs,
} from '../../src/typings/xml-parser.js';

// The same class reference `yarn generate:godot-typings` reads.
const GODOT_DOC_DIRS = godotSourceDocDirs(join(__dirname, '../../vendor/godot'));
const OVERRIDE_DIR = join(__dirname, '../../typings-overrides');
const VERSION_CLASSES_DIR = join(__dirname, '../../typings/classes');

describe('Godot Docs: typings generation', () => {
  it('handles arguments on Godot documentation code tags', () => {
    expect(
      gdDocToPlain(
        'Use [code skip-lint]INF[/code].\n[codeblock lang=text]\nExample\n[/codeblock]',
      ),
    ).toBe('Use `INF`.');
  });

  it('keeps BBCode literal inside inline code and formats the surrounding prose', () => {
    expect(
      gdDocToPlain(
        '[b]Use [code skip-lint][url=address]&lt;text&gt;[/url][/code][/b] with [url=address]the link[/url].',
      ),
    ).toBe('**Use `[url=address]<text>[/url]`** with the link (address).');
  });

  it('should generate per-class files matching typings/classes/', () => {
    const tmpDir = mkdtempSync(join(tmpdir(), 'godot-typings-'));

    try {
      generateGodotDocsTypings({
        classDocsDir: GODOT_DOC_DIRS,
        outputDir: tmpDir,
        overrideDirs: [OVERRIDE_DIR],
      });

      const generatedClassesDir = join(tmpDir, 'classes');
      const generatedFiles = readdirSync(generatedClassesDir).sort();
      const expectedFiles = readdirSync(VERSION_CLASSES_DIR).sort();

      // Same set of files
      expect(generatedFiles).toEqual(expectedFiles);
      expect(generatedFiles).not.toContain('_native-enums.d.ts');

      const animationPlayer = readFileSync(join(generatedClassesDir, 'AnimationPlayer.d.ts'), 'utf-8');
      const tween = readFileSync(join(generatedClassesDir, 'Tween.d.ts'), 'utf-8');
      expect(animationPlayer).toContain('declare namespace _GDNativeEnums.AnimationPlayer {');
      expect(animationPlayer).toContain('const enum AnimationMethodCallMode {');
      expect(animationPlayer).toContain('mode: AnimationPlayer.AnimationMethodCallMode');
      expect(animationPlayer).toContain('trans_type?: Tween.TransitionType');
      expect(animationPlayer).toContain(
        'static readonly ANIMATION_PROCESS_PHYSICS: AnimationPlayer.AnimationProcessCallback;',
      );
      expect(animationPlayer).toContain(
        'static readonly AnimationProcessCallback: typeof _GDNativeEnums.AnimationPlayer.AnimationProcessCallback;',
      );
      expect(animationPlayer).not.toContain('const enum TransitionType {');
      expect(animationPlayer).toMatch(/static readonly \[__native_enum_qualifiers\]: Record<"AnimationProcessCallback"[^>]+"AnimationCallbackModeProcess"/);
      expect(animationPlayer).toContain('extends _GDGetClassStaticProps<typeof AnimationPlayer> {}');
      expect(animationPlayer).toContain(
        'export type AnimationCallbackModeProcess = _GDNativeEnums.AnimationMixer.AnimationCallbackModeProcess;',
      );
      expect(tween).toContain('declare namespace _GDNativeEnums.Tween {');
      expect(tween).toContain('const enum TransitionType {');

      const objectDts = readFileSync(join(generatedClassesDir, 'Object.d.ts'), 'utf-8');
      expect(objectDts).toContain('static readonly CONNECT_DEFERRED: int;');
      expect(objectDts).toContain(
        'static readonly ConnectFlags: typeof _GDNativeEnums.Object.ConnectFlags;',
      );
      expect(objectDts).toContain(
        'export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;',
      );

      const vector2Dts = readFileSync(join(generatedClassesDir, 'Vector2.d.ts'), 'utf-8');
      expect(vector2Dts).toContain('readonly AXIS_X: Vector2.Axis;');
      expect(vector2Dts).toContain('readonly Axis: typeof _GDNativeEnums.Vector2.Axis;');

      const input = readFileSync(join(generatedClassesDir, 'Input.d.ts'), 'utf-8');
      const engine = readFileSync(join(generatedClassesDir, 'Engine.d.ts'), 'utf-8');
      expect(input).toContain('} & Pick<typeof GodotObject, "ConnectFlags">;');
      expect(engine).toContain(
        'declare const Engine: Engine & {\n' +
          '  readonly [__native_enum_qualifiers]: Record<"ConnectFlags", true>;\n' +
          '} & Pick<typeof GodotObject, "ConnectFlags">;',
      );
      expect(engine).toContain(
        'export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;',
      );

      const displayServer = readFileSync(join(generatedClassesDir, 'DisplayServer.d.ts'), 'utf-8');
      expect(displayServer).toContain(
        'orientation_changed: Signal<[DisplayServer.SensorOrientation]>;',
      );

      const globals = readFileSync(join(generatedClassesDir, '_globals.d.ts'), 'utf-8');
      expect(globals).toContain(
        'declare function convert(what: unknown, type_: Variant.Type): unknown;',
      );
      expect(globals).toContain(
        'declare function export_custom(hint: PropertyHint, hint_string: string, usage?: int): (target: any, context: any) => void;',
      );

      const packedScene = readFileSync(join(generatedClassesDir, 'PackedScene.d.ts'), 'utf-8');
      expect(packedScene).toContain(
        'instantiate(edit_state?: PackedScene.GenEditState): T;',
      );

      // Compare each file
      for (const file of expectedFiles) {
        const generated = readFileSync(
          join(generatedClassesDir, file),
          'utf-8',
        );
        const expected = readFileSync(join(VERSION_CLASSES_DIR, file), 'utf-8');

        const generatedLines = generated.split('\n');
        const expectedLines = expected.split('\n');

        const maxLen = Math.max(generatedLines.length, expectedLines.length);
        for (var i = 0; i < maxLen; i++) {
          const gen = generatedLines[i] ?? '<EOF>';
          const exp = expectedLines[i] ?? '<EOF>';
          if (gen !== exp) {
            expect.fail(
              `${file} line ${i + 1} mismatch:\n` +
                `  Expected: ${JSON.stringify(exp)}\n` +
                `  Got:      ${JSON.stringify(gen)}`,
            );
          }
        }

        expect(generatedLines.length).toBe(expectedLines.length);
      }
    } finally {
      rmSync(tmpDir, { recursive: true, force: true });
    }
  });

  it('falls back to _GDNativeEnums when an enum owner is in SKIP_CLASSES', () => {
    const tmpDir = mkdtempSync(join(tmpdir(), 'godot-skip-enum-'));
    try {
      const docsDir = join(tmpDir, 'docs');
      const outDir = join(tmpDir, 'out');
      mkdirSync(docsDir, { recursive: true });
      writeFileSync(
        join(docsDir, 'int.xml'),
        `<class name="int">
  <constants>
    <constant name="SPECIAL_ZERO" value="0" enum="Special" />
  </constants>
</class>`,
      );
      writeFileSync(
        join(docsDir, 'Probe.xml'),
        `<class name="Probe">
  <methods>
    <method name="use_special">
      <return type="void" />
      <param index="0" name="value" type="int" enum="int.Special" />
    </method>
  </methods>
</class>`,
      );

      generateGodotDocsTypings({
        classDocsDir: docsDir,
        outputDir: outDir,
      });

      const intDts = readFileSync(join(outDir, 'classes', 'int.d.ts'), 'utf-8');
      const probeDts = readFileSync(join(outDir, 'classes', 'Probe.d.ts'), 'utf-8');
      expect(intDts).toContain('declare namespace _GDNativeEnums._int {');
      expect(intDts).not.toContain('declare namespace int {');
      expect(probeDts).toContain('use_special(value: _GDNativeEnums._int.Special): void;');

      const globalsPath = join(tmpDir, 'globals.d.ts');
      writeFileSync(
        globalsPath,
        [
          'interface Array<T> {}',
          'interface Boolean {}',
          'interface Function {}',
          'interface IArguments {}',
          'interface Number {}',
          'interface Object {}',
          'interface RegExp {}',
          'interface String {}',
          'type int = number;',
          'declare const __native_enum_qualifiers: unique symbol;',
          'type _GDGetClassStaticProps<T> = {};',
          '',
        ].join('\n'),
      );
      const program = ts.createProgram(
        [globalsPath, join(outDir, 'classes', 'int.d.ts'), join(outDir, 'classes', 'Probe.d.ts')],
        { target: ts.ScriptTarget.ES2022, noLib: true, skipLibCheck: false, noEmit: true, types: [] },
      );
      const diags = ts.getPreEmitDiagnostics(program).map((d) =>
        ts.flattenDiagnosticMessageText(d.messageText, ' '),
      );
      expect(diags).toEqual([]);
    } finally {
      rmSync(tmpDir, { recursive: true, force: true });
    }
  });
});
