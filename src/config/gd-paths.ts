import {
  basename,
  dirname,
  isAbsolute,
  join,
  relative,
  resolve,
  sep,
} from 'path';

/**
 * Where the `.gd` for a `.ts` lives. Three layouts:
 * - separate tree: `<gdDir>/<path under tsDir>.gd`
 * - same dir: the tree layout with `gdDir === tsDir`
 * - subdir (`gdSubdir` set): `<folder of the .ts>/<gdSubdir>/<name>.gd`
 *
 * Every ts↔gd path computation goes through this module, so the layouts
 * cannot drift between the CLI, watcher, checker, plugin and typings.
 */
export interface GdLayout {
  tsDir: string;
  gdDir: string;
  gdSubdir?: string;
}

/** The `.gd` path `convert` writes for `tsPath`. */
export function tsToGdPath(tsPath: string, layout: GdLayout): string {
  if (layout.gdSubdir) {
    return join(
      dirname(resolve(tsPath)),
      layout.gdSubdir,
      basename(tsPath).replace(/\.ts$/, '.gd'),
    );
  }
  return resolve(
    layout.gdDir,
    relative(layout.tsDir, tsPath).replace(/\.ts$/, '.gd'),
  );
}

/**
 * The `.ts` a generated `.gd` comes from, or `undefined` when `gdPath` is
 * no output of this layout (a hand-written script, or one outside it).
 */
export function gdToTsPath(
  gdPath: string,
  layout: GdLayout,
): string | undefined {
  const abs = resolve(gdPath);
  if (layout.gdSubdir) {
    const folder = dirname(abs);
    if (basename(folder) !== layout.gdSubdir) return undefined;
    const tsPath = join(dirname(folder), basename(abs).replace(/\.gd$/, '.ts'));
    return isOutside(layout.tsDir, tsPath) ? undefined : tsPath;
  }
  if (isOutside(layout.gdDir, abs)) return undefined;
  return resolve(
    layout.tsDir,
    relative(layout.gdDir, abs).replace(/\.gd$/, '.ts'),
  );
}

/**
 * Why `name` can't be a `gdSubdir`, or `undefined` when it can. One path
 * segment only, so a `.gd` maps back to exactly one `.ts`; no leading dot,
 * since Godot does not scan hidden folders.
 */
export function gdSubdirError(name: string): string | undefined {
  if (name === '') return 'must not be empty';
  if (/[\\/]/.test(name))
    return 'must be a single folder name, without "/" or "\\"';
  if (name.startsWith('.')) {
    return 'must not start with "." (Godot does not scan hidden folders)';
  }
  return undefined;
}

function isOutside(dir: string, path: string): boolean {
  const rel = relative(dir, path);
  return rel === '..' || rel.startsWith(`..${sep}`) || isAbsolute(rel);
}
