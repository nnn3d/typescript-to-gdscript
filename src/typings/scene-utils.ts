import { readFileSync, readdirSync, statSync, existsSync } from 'fs';
import { join, relative, dirname, resolve } from 'path';
import { parseScene, resourceParser, getSectionAttr } from './scene-parser.ts';
import type { GodotClassRegistry } from './godot-registry.ts';
import { SyntaxType } from '../parser/godot-resource/types.ts';

// ─── Interfaces ────────────────────────────────────────────

export interface EnumMemberInfo { name: string; value: number }
export interface EnumInfo { name: string; members: EnumMemberInfo[] }
export interface InnerClassInfo { name: string; extendsName?: string }
export interface TypeParameterInfo { name: string; hasDefault: boolean }
export interface ScriptInfo {
  className: string;
  isAnonymous: boolean;
  tsAbsPath: string;
  enums: EnumInfo[];
  innerClasses: InnerClassInfo[];
  /** Whether this class extends Node (directly or transitively). */
  extendsNode: boolean;
  /** Type parameters of a generic class; empty otherwise. */
  typeParameters: TypeParameterInfo[];
  /** Types the namespace merged with the class exports. */
  namespaceTypes: string[];
}

export interface ScriptClassInfo {
  className: string;
  tsModulePath: string;
  /** Absolute path to the .ts source file */
  tsAbsPath: string;
  extendsClassName?: string;
}

export interface ScriptlessSceneInfo {
  alias: string;
  rootType: string;
  sceneMap?: Map<string, string>;
}

export interface AutoloadEntry {
  /** Global singleton name (e.g. "Globals", "LevelTransition") */
  name: string;
  /** Resource path (e.g. "res://Scripts/Globals.gd" or "res://level_transition.tscn") */
  resPath: string;
}

/**
 * Resolved signal handler info: method name -> typed parameters.
 */
export interface SignalHandlerInfo {
  /** Signal handler method name (e.g. "_on_area_entered") */
  method: string;
  /** Typed parameters from the connected signal */
  params: Array<{ name: string; gdType: string }>;
}

// ─── Naming Helpers ─────────────────────────────────────────

/** Derive a synthetic alias from a scene res:// path, e.g. "res://Level2.tscn" -> "_Level2Tscn" */
export function sceneResPathToAlias(resPath: string): string {
  const stripped = resPath.replace(/^res:\/\//, '').replace(/\.[^.]+$/, '');
  const name = stripped.split('/').map(p => p.replace(/[^a-zA-Z0-9]/g, '_')).join('_');
  return `_${name}Tscn`;
}

/** Derive output file name from scene res:// path, e.g. "res://Player.tscn" -> "Player.tscn.d.ts" */
export function sceneResPathToOutputFile(resPath: string): string {
  return resPath.replace(/^res:\/\//, '').replace(/\.tscn$/, '.tscn.d.ts');
}

/** Derive output file name from script res:// path, e.g. "res://Player.gd" -> "Player.gd.d.ts" */
export function scriptResPathToOutputFile(resPath: string): string {
  return resPath.replace(/^res:\/\//, '') + '.d.ts';
}

function normalizePathTypeName(path: string): string {
  return path.replaceAll(/[^\w\d_]/g, '_');
}

/** Derive scene tree interface name from scene res:// path, e.g. "res://Player.tscn" -> "_PlayerTscn_Tree" */
export function sceneResPathToTreeName(resPath: string): string {
  const base = resPath
    .replace(/^res:\/\//, '')
    .replace(/\.tscn$/, '');
  return normalizePathTypeName(`_${base}Tscn_Tree`);
}

/** Derive __Trees interface name from script res:// path, e.g. "res://Player.gd" -> "__PlayerGd__Trees" */
export function scriptResPathToTreesInterfaceName(resPath: string): string {
  const base = resPath
    .replace(/^res:\/\//, '')
    .replace(/\.gd$/, '');
  return normalizePathTypeName(`__${base}Gd__Trees`);
}

/** Derive __Parents interface name from scene res:// path, e.g. "res://Player.tscn" -> "__PlayerTscn__Parents" */
export function sceneResPathToParentsInterfaceName(resPath: string): string {
  const alias = sceneResPathToAlias(resPath);
  return `_${alias}__Parents`;
}

/** Derive a type name for a node in a scene, e.g. ("_PlayerTscn", "Sprite2D/AnimationPlayer") -> "_PlayerTscn_Sprite2D_AnimationPlayer" */
export function nodePathToTypeName(sceneAlias: string, nodePath: string): string {
  return `${sceneAlias}_${nodePath.replaceAll('/', '_').replace(/[^a-zA-Z0-9_]/g, '_')}`;
}

/** Derive output file name from a resource res:// path, e.g. "res://material.tres" -> "material.tres.d.ts" */
export function resourceResPathToOutputFile(resPath: string): string {
  return resPath.replace(/^res:\/\//, '') + '.d.ts';
}

/**
 * Compute a relative import path from an output file to a TS source
 * file. The project default is `moduleResolution: "bundler"` (set by
 * the `tstogd init` template), which resolves bare-name specifiers
 * via the `.ts` extension search order — so we strip the trailing
 * `.ts` and emit no extension at all. Callers that need the original
 * `.ts` form (for `declare module "<path>"`) can re-append it; see
 * `tsModulePath` in `src/typings/scenes.ts`.
 *
 * `.d.ts` is stripped too: addon typings point at emitted declarations
 * rather than at converted sources, and the same extensionless
 * specifier has to resolve to either form.
 */
export function computeTsImport(outputDir: string, fromOutputFile: string, tsAbsPath: string): string {
  const fromAbsDir = resolve(outputDir, dirname(fromOutputFile));
  let rel = relative(fromAbsDir, tsAbsPath).replace(/\\/g, '/');
  if (!rel.startsWith('.')) rel = './' + rel;
  return rel.replace(/\.(d\.)?ts$/, '');
}

/** Convert an absolute file path to a res:// path relative to rootDir */
export function absPathToResPath(absPath: string, rootDir: string): string {
  return 'res://' + relative(rootDir, absPath).replace(/\\/g, '/');
}

/**
 * The res:// path of the `.gd` a project `.ts` converts to: `convert` writes
 * it under `gdDir` at the path the `.ts` has under `tsDir`. Scenes attach
 * that path, so the script's typings must be keyed by it.
 */
export function tsScriptResPath(
  tsPath: string,
  dirs: { rootDir: string; tsDir: string; gdDir: string },
): string {
  const gdPath = resolve(dirs.gdDir, relative(dirs.tsDir, tsPath).replace(/\.ts$/, '.gd'));
  return absPathToResPath(gdPath, dirs.rootDir);
}

// ─── Signal Handler Resolution ──────────────────────────────

/**
 * Resolves signal handler types for a GDScript file by scanning .tscn scenes for connections.
 *
 * Given a script's res:// path, finds all scenes that reference it, parses their connections,
 * and looks up signal parameter types from the Godot class registry.
 *
 * @param scriptResPath - The res:// path of the GD script (e.g. "res://Player.gd")
 * @param sceneFiles - Array of absolute paths to .tscn files to scan
 * @param registry - GodotClassRegistry for signal parameter lookup
 * @returns Map of method name -> typed parameter info
 */
export function resolveSignalHandlers(
  scriptResPath: string,
  sceneFiles: string[],
  registry: GodotClassRegistry,
): Map<string, SignalHandlerInfo> {
  const handlers = new Map<string, SignalHandlerInfo>();

  for (const scenePath of sceneFiles) {
    const scene = parseScene(scenePath);
    if (!scene) continue;

    // Find script nodes that match the target script
    const scriptNodes = scene.scripts.filter(
      (s) => s.scriptResPath === scriptResPath,
    );
    if (scriptNodes.length === 0) continue;

    // Build set of node paths where this script is attached
    const scriptNodePaths = new Set(scriptNodes.map((s) => s.nodePath));

    for (const conn of scene.connections) {
      // Check if "to" node matches a script node for this script
      // Find the most specific script node that is an ancestor of (or equal to) the "to" path
      let targetMatch = false;
      for (const nodePath of scriptNodePaths) {
        if (conn.toPath === '.' && nodePath === '.') {
          targetMatch = true;
          break;
        }
        if (conn.toPath === nodePath) {
          targetMatch = true;
          break;
        }
        // Root script handles any "to" path that isn't handled by a more specific script
        if (nodePath === '.') {
          targetMatch = true;
        }
        // Check if script node is an ancestor of "to" path
        if (conn.toPath.startsWith(nodePath + '/')) {
          targetMatch = true;
        }
      }
      if (!targetMatch) continue;

      // Already resolved this method
      if (handlers.has(conn.method)) continue;

      // Resolve "from" node path -> Godot type
      const fromType = scene.nodeTypes.get(conn.fromPath);
      if (!fromType) continue;

      // Look up signal parameters on the emitter's type
      const signalParams = registry.getSignalParams(fromType, conn.signal);
      if (!signalParams) continue;

      handlers.set(conn.method, {
        method: conn.method,
        params: signalParams.map((p) => ({ name: p.name, gdType: p.type })),
      });
    }
  }

  return handlers;
}

/**
 * Pre-collects signal handler types for ALL scripts by parsing all scenes ONCE.
 * Returns Map<scriptResPath, Map<methodName, SignalHandlerInfo>>.
 * This is much faster than calling resolveSignalHandlers() per script file,
 * which would re-parse all scenes for every .gd file.
 */
export function collectAllSignalHandlers(
  sceneFiles: string[],
  registry: GodotClassRegistry,
): Map<string, Map<string, SignalHandlerInfo>> {
  const allHandlers = new Map<string, Map<string, SignalHandlerInfo>>();

  for (const scenePath of sceneFiles) {
    const scene = parseScene(scenePath);
    if (!scene) continue;

    for (const conn of scene.connections) {
      // Find which script(s) handle this connection's "to" node
      for (const script of scene.scripts) {
        const nodePath = script.nodePath;
        let targetMatch = false;

        if (conn.toPath === '.' && nodePath === '.') {
          targetMatch = true;
        } else if (conn.toPath === nodePath) {
          targetMatch = true;
        } else if (nodePath === '.') {
          // Root script handles any "to" path not handled by a more specific script
          targetMatch = true;
        } else if (conn.toPath.startsWith(nodePath + '/')) {
          targetMatch = true;
        }

        if (!targetMatch) continue;

        // Get or create handler map for this script
        let handlers = allHandlers.get(script.scriptResPath);
        if (!handlers) {
          handlers = new Map();
          allHandlers.set(script.scriptResPath, handlers);
        }

        // Skip if already resolved this method for this script
        if (handlers.has(conn.method)) continue;

        // Resolve "from" node path -> Godot type
        const fromType = scene.nodeTypes.get(conn.fromPath);
        if (!fromType) continue;

        // Look up signal parameters on the emitter's type
        const signalParams = registry.getSignalParams(fromType, conn.signal);
        if (!signalParams) continue;

        handlers.set(conn.method, {
          method: conn.method,
          params: signalParams.map((p) => ({ name: p.name, gdType: p.type })),
        });
      }
    }
  }

  return allHandlers;
}

// ─── Autoload Parsing ───────────────────────────────────────

/**
 * Resolve a Godot `uid://...` to a `res://...` path by scanning `.uid` files.
 *
 * Strategy:
 * 1. Try `<autoloadName>.gd.uid` and `<autoloadName>.tscn.uid` by name (fast path).
 * 2. Fall back to scanning all `.uid` files in the project directory.
 *
 * Returns `null` if the UID cannot be resolved.
 */
function resolveUidToResPath(uid: string, rootDir: string, autoloadName?: string): string | null {
  // Fast path: try <name>.gd.uid and <name>.tscn.uid by name
  if (autoloadName) {
    for (const ext of ['.gd.uid', '.tscn.uid']) {
      const candidate = findFileByName(autoloadName + ext, rootDir);
      if (candidate) {
        try {
          const content = readFileSync(candidate, 'utf-8').trim();
          if (content === uid) {
            const resourcePath = candidate.slice(0, -4); // strip ".uid"
            const relPath = relative(rootDir, resourcePath).replace(/\\/g, '/');
            return 'res://' + relPath;
          }
        } catch { /* skip */ }
      }
    }
  }
  // Slow path: scan all .uid files recursively
  return findUidFile(uid, rootDir, rootDir);
}

/** Find a file by name recursively in a directory. */
function findFileByName(fileName: string, dir: string): string | null {
  let entries: string[];
  try { entries = readdirSync(dir); } catch { return null; }
  for (const entry of entries) {
    if (entry.startsWith('.') || entry === 'node_modules') continue;
    const fullPath = join(dir, entry);
    try {
      if (entry === fileName) return fullPath;
      if (statSync(fullPath).isDirectory()) {
        const result = findFileByName(fileName, fullPath);
        if (result) return result;
      }
    } catch { /* skip */ }
  }
  return null;
}

/** Recursively search for a .uid file whose content matches the target UID. */
function findUidFile(targetUid: string, dir: string, rootDir: string): string | null {
  let entries: string[];
  try {
    entries = readdirSync(dir);
  } catch {
    return null;
  }
  for (const entry of entries) {
    if (entry.startsWith('.') || entry === 'node_modules') continue;
    const fullPath = join(dir, entry);
    try {
      if (statSync(fullPath).isDirectory()) {
        const result = findUidFile(targetUid, fullPath, rootDir);
        if (result) return result;
      } else if (entry.endsWith('.uid')) {
        const content = readFileSync(fullPath, 'utf-8').trim();
        if (content === targetUid) {
          // .uid file sits next to the resource: "Foo.gd.uid" -> "Foo.gd"
          const resourcePath = fullPath.slice(0, -4); // strip ".uid"
          const relPath = relative(rootDir, resourcePath).replace(/\\/g, '/');
          return 'res://' + relPath;
        }
      }
    } catch {
      // skip inaccessible
    }
  }
  return null;
}

/**
 * Parses the [autoload] section from a project.godot file.
 * Autoload entries look like: `Name="*res://path.gd"`, `Name="*res://path.tscn"`,
 * or `Name="*uid://..."` (Godot 4.4+).
 * The `*` prefix means the autoload is enabled.
 */
export function parseAutoloads(projectFilePath: string): AutoloadEntry[] {
  if (!existsSync(projectFilePath)) return [];

  const rootDir = dirname(projectFilePath);
  const content = readFileSync(projectFilePath, 'utf-8');
  const root = resourceParser.parse(content);
  const entries: AutoloadEntry[] = [];

  for (const section of root.namedChildren) {
    if (section.type !== SyntaxType.Section) continue;
    const sectionIdent = section.namedChildren.find(c => c.type === SyntaxType.Identifier);
    if (!sectionIdent || sectionIdent.text !== 'autoload') continue;

    // Parse properties: Name="*res://path" or Name="*uid://..."
    for (const child of section.namedChildren) {
      if (child.type !== SyntaxType.Property) continue;
      const parts = child.namedChildren;
      if (parts.length < 2) continue;
      const pathNode = parts[0]!;
      const valueNode = parts[1]!;
      if (pathNode.type !== SyntaxType.Path) continue;
      if (valueNode.type !== SyntaxType.String) continue;

      const name = pathNode.text;
      const rawValue = valueNode.text.slice(1, -1); // strip quotes
      if (!rawValue.startsWith('*')) continue;
      let resPath = rawValue.slice(1); // strip '*'

      // Resolve uid:// to res:// by scanning .uid files
      if (resPath.startsWith('uid://')) {
        const resolved = resolveUidToResPath(resPath, rootDir, name);
        if (!resolved) continue; // skip unresolvable UIDs
        resPath = resolved;
      }

      entries.push({ name, resPath });
    }
  }

  return entries;
}

// ─── Resource UIDs ──────────────────────────────────────────

/**
 * Reads the `uid="uid://…"` attribute from a `.tscn`/`.tres` header
 * (`[gd_scene …]` / `[gd_resource …]`). Returns undefined if absent.
 */
function parseGdResourceUidHeader(filePath: string): string | undefined {
  const content = readFileSync(filePath, 'utf-8');
  const root = resourceParser.parse(content);
  for (const section of root.namedChildren) {
    if (section.type !== SyntaxType.Section) continue;
    const ident = section.namedChildren.find(c => c.type === SyntaxType.Identifier);
    if (ident?.text !== 'gd_scene' && ident?.text !== 'gd_resource') continue;
    return getSectionAttr(section, 'uid');
  }
  return undefined;
}

/**
 * Resolves the Godot UID (`uid://…`) for a resource file, however it is
 * stored: `.uid` sidecar (scripts/shaders, Godot 4.4+), `.import` sidecar
 * (imported assets), or the `.tscn`/`.tres` header. Returns undefined when no
 * uid is present (e.g. the project has not been imported by Godot yet) — the
 * caller then emits only the `res://` key.
 */
export function resolveResourceUid(absPath: string): string | undefined {
  try {
    const sidecar = absPath + '.uid';
    if (existsSync(sidecar)) {
      const v = readFileSync(sidecar, 'utf-8').trim();
      return v.startsWith('uid://') ? v : undefined;
    }
    const importFile = absPath + '.import';
    if (existsSync(importFile)) {
      const m = readFileSync(importFile, 'utf-8').match(/\buid="(uid:\/\/[^"]+)"/);
      return m ? m[1] : undefined;
    }
    return parseGdResourceUidHeader(absPath);
  } catch {
    return undefined;
  }
}
