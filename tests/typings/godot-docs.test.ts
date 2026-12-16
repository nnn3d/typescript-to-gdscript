import { describe, it, expect } from 'vitest';
import { join } from 'path';
import { readFileSync, mkdtempSync, rmSync, readdirSync } from 'fs';
import { tmpdir } from 'os';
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
      expect(animationPlayer).toContain('mode: _GDNativeEnums.AnimationPlayer.AnimationMethodCallMode');
      expect(animationPlayer).toContain('trans_type?: _GDNativeEnums.Tween.TransitionType');
      expect(animationPlayer).not.toContain('const enum TransitionType {');
      expect(animationPlayer).toMatch(/static readonly \[__native_enum_qualifiers\]: Record<"AnimationProcessCallback"[^>]+"AnimationCallbackModeProcess"/);
      expect(animationPlayer).toContain('extends _GDGetClassStaticProps<typeof AnimationPlayer> {}');
      expect(animationPlayer).toContain(
        'export type AnimationCallbackModeProcess = _GDNativeEnums.AnimationMixer.AnimationCallbackModeProcess;',
      );
      expect(tween).toContain('declare namespace _GDNativeEnums.Tween {');
      expect(tween).toContain('const enum TransitionType {');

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
});
