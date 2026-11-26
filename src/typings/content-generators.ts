import { existsSync } from 'fs';
import { join, relative } from 'path';
import type { ParseSceneResult, SceneConnection } from './scene-parser.ts';
import type { TreeNodeInfo } from './scene-tree.ts';
import type { AutoloadEntry } from './scene-utils.ts';
import { buildNodeTree, collectDescendantPaths } from './scene-tree.ts';
import {
  sceneResPathToAlias,
  sceneResPathToTreeName,
  sceneResPathToParentsInterfaceName,
  scriptResPathToTreesInterfaceName,
  nodePathToTypeName,
} from './scene-utils.ts';

// ─── Helpers ────────────────────────────────────────────────

/**
 * Compute a relative `/// <reference path>` from outputDir to godotTypingsDir/index.d.ts.
 * Returns undefined if the index.d.ts doesn't exist.
 */
export function resolveGodotTypingsRef(outputDir: string, godotTypingsDir: string): string | undefined {
  const indexPath = join(godotTypingsDir, 'index.d.ts');
  if (!existsSync(indexPath)) return undefined;
  return relative(outputDir, indexPath).replace(/\\/g, '/');
}

// ─── Content Generators ─────────────────────────────────────

/**
 * Generate .tscn.d.ts file content for a single scene.
 */
export function generateSceneTypingContent(
  sceneResPath: string,
  sceneData: ParseSceneResult,
  uniqueNameNodes: Set<string>,
  connections?: ResolvedConnection[],
  uid?: string,
): string {
  const lines: string[] = [];
  lines.push('// AUTO-GENERATED — do not edit manually.\n');

  const alias = sceneResPathToAlias(sceneResPath);
  const treeName = sceneResPathToTreeName(sceneResPath);
  const parentsInterface = sceneResPathToParentsInterfaceName(sceneResPath);

  const root = buildNodeTree(sceneData);

  // Every instanced child gets a scene-local type that extends the instanced
  // scene's tree (`__node_extends`) and names its parent in THIS scene. The
  // instanced scene's own root knows no parent: which scene holds it is a fact
  // of the instancing scene, and a union over every instancer was both a guess
  // (the scene may be added anywhere at runtime) and, compounded through
  // `get_parent()`, deep enough for TS2589 in a large project.
  const emittableNodes: TreeNodeInfo[] = [];
  function collectEmittable(node: TreeNodeInfo) {
    for (const child of node.children) {
      collectEmittable(child);
      emittableNodes.push(child);
    }
  }
  collectEmittable(root);

  // Build unique name entries and emit shared type (available from every subtree via intersection)
  const uniqueEntries: Array<{ name: string; typeName: string }> = [];
  {
    const allRootDescendants = collectDescendantPaths(root, alias);
    for (const uniqueName of uniqueNameNodes) {
      const match = allRootDescendants.find(p => {
        const parts = p.relativePath.split('/');
        return parts[parts.length - 1] === uniqueName;
      });
      if (match) {
        uniqueEntries.push({ name: uniqueName, typeName: match.typeName });
      }
    }
  }
  const uniqueNodesTypeName = `${alias}_UniqueNodes`;
  const hasUniqueNodes = uniqueEntries.length > 0;
  if (hasUniqueNodes) {
    lines.push(`type ${uniqueNodesTypeName} = {`);
    for (const { name, typeName: uTypeName } of uniqueEntries) {
      lines.push(`  "%${name}": ${uTypeName};`);
    }
    lines.push(`};\n`);
  }
  // Helper to emit __node_unique property on a node type
  const uniqueProp = hasUniqueNodes ? `  [__node_unique]: ${uniqueNodesTypeName};` : '';

  for (const node of emittableNodes) {
    const typeName = nodePathToTypeName(alias, node.fullPath);
    const parentTypeName = node.parentPath === '.'
      ? treeName
      : nodePathToTypeName(alias, node.parentPath!);
    const childTupleEntries = node.children.map(c => nodePathToTypeName(alias, c.fullPath));
    const descendantPaths = collectDescendantPaths(node, alias);

    if (node.instanceSceneResPath) {
      const baseResPath = node.instanceSceneResPath;
      lines.push(`type ${typeName} = {`);
      lines.push(`  [__node_extends]: GodotSceneTrees["${baseResPath}"];`);
      lines.push(`  [__node_root]: "${node.name}";`);
      lines.push(`  [__node_type]: _GDTreeGetType<GodotSceneTrees["${baseResPath}"]>;`);
      lines.push(`  [__node_parent]: ${parentTypeName};`);
      lines.push(`  [__node_children]: [${childTupleEntries.join(', ')}];`);
      if (hasUniqueNodes) {
        lines.push(`  [__node_unique]: _GDInstanceUnique<GodotSceneTrees["${baseResPath}"], ${uniqueNodesTypeName}>;`);
      }
    } else {
      const nodeTypeExpr = node.scriptResPath
        ? `_GDGetInterfaceNode<GodotScripts, "${node.scriptResPath}">`
        : node.type;
      lines.push(`type ${typeName} = {`);
      lines.push(`  [__node_type]: ${nodeTypeExpr};`);
      lines.push(`  [__node_parent]: ${parentTypeName};`);
      lines.push(`  [__node_children]: [${childTupleEntries.join(', ')}];`);
      lines.push(uniqueProp);
    }
    for (const { relativePath, typeName: childType } of descendantPaths) {
      lines.push(`  "${relativePath}": ${childType};`);
    }
    lines.push(`};\n`);
  }

  // Emit root _Tree type
  const rootScriptResPath = sceneData.rootScript?.scriptResPath;
  const inheritedSceneResPath = sceneData.inheritedSceneResPath;
  const rootNodeType = rootScriptResPath
    ? `_GDGetInterfaceNode<GodotScripts, "${rootScriptResPath}">`
    : inheritedSceneResPath
      ? `_GDTreeGetType<GodotSceneTrees["${inheritedSceneResPath}"]>`
      : (sceneData.nodeTypes.get('.') ?? 'Node');

  const rootChildTupleEntries = root.children.map(c => nodePathToTypeName(alias, c.fullPath));

  const rootDescendantPaths = collectDescendantPaths(root, alias);

  lines.push(`type ${treeName} = {`);
  if (inheritedSceneResPath) {
    lines.push(`  [__node_extends]: GodotSceneTrees["${inheritedSceneResPath}"];`);
  }
  lines.push(`  [__node_root]: "${sceneData.rootNodeName}";`);
  lines.push(`  [__node_type]: ${rootNodeType};`);
  lines.push(`  [__node_parent]: null;`);
  // The scenes that instance this one, read only to resolve `/root/...` paths.
  lines.push(`  [__node_instancers]: _GDGetInterfaceParent<${parentsInterface}>;`);
  lines.push(`  [__node_children]: [${rootChildTupleEntries.join(', ')}];`);
  lines.push(uniqueProp);
  for (const { relativePath, typeName } of rootDescendantPaths) {
    lines.push(`  "${relativePath}": ${typeName};`);
  }
  lines.push(`};\n`);

  // Emit declare global block
  lines.push(`declare global {`);
  lines.push(`  interface ${parentsInterface} {}\n`);

  // __ScriptGd__Trees entry (if root has a script)
  if (rootScriptResPath) {
    const treesInterface = scriptResPathToTreesInterfaceName(rootScriptResPath);
    lines.push(`  interface ${treesInterface} {`);
    lines.push(`    "${sceneResPath}": ${treeName};`);
    lines.push(`  }\n`);
  }

  // __ScriptGd__Trees entries for non-root scripted nodes: map the script's
  // Trees interface to the sub-tree type for this node.
  for (const node of emittableNodes) {
    if (!node.scriptResPath) continue;
    const treesInterface = scriptResPathToTreesInterfaceName(node.scriptResPath);
    const subTypeName = nodePathToTypeName(alias, node.fullPath);
    lines.push(`  interface ${treesInterface} {`);
    lines.push(`    "${sceneResPath}": ${subTypeName};`);
    lines.push(`  }\n`);
  }

  // Instanced scene parent entries
  const instancedParentEntries: Array<{ parentsInterface: string; sceneResPath: string }> = [];
  for (const child of root.children) {
    if (child.isInstanced && child.instanceSceneResPath) {
      instancedParentEntries.push({
        parentsInterface: sceneResPathToParentsInterfaceName(child.instanceSceneResPath),
        sceneResPath,
      });
    }
  }

  // TileMap embedded scene parent entries
  for (const [, { sceneResPaths }] of sceneData.embeddedScenes) {
    for (const embeddedResPath of sceneResPaths) {
      instancedParentEntries.push({
        parentsInterface: sceneResPathToParentsInterfaceName(embeddedResPath),
        sceneResPath,
      });
    }
  }

  if (instancedParentEntries.length > 0) {
    lines.push(`  // Instanced scene parents`);
    for (const { parentsInterface: pi, sceneResPath: srp } of instancedParentEntries) {
      lines.push(`  interface ${pi} { "${srp}": ${treeName}; }`);
    }
    lines.push('');
  }

  // GodotSceneTrees entry
  lines.push(`  interface GodotSceneTrees {`);
  lines.push(`    "${sceneResPath}": ${treeName};`);
  lines.push(`  }`);

  // GodotScenes entry (node type, not tree type)
  lines.push(`  interface GodotScenes {`);
  lines.push(`    "${sceneResPath}": _GDTreeNode<${treeName}>;`);
  lines.push(`  }`);

  // GodotResources entry
  lines.push(`  interface GodotResources {`);
  lines.push(`    "${sceneResPath}": PackedScene<_GDTreeNode<${treeName}>>;`);
  if (uid) lines.push(`    "${uid}": PackedScene<_GDTreeNode<${treeName}>>;`);
  lines.push(`  }`);

  // GodotGroups entries — per-group interfaces + GodotGroups mapping
  if (sceneData.nodeGroups.size > 0) {
    const groupEntries: Array<{ groupName: string; interfaceName: string; typeExpr: string }> = [];
    for (const [groupName, groupNodes] of sceneData.nodeGroups) {
      const treeExprs: string[] = [];
      for (const node of groupNodes) {
        if (node.nodePath === '.') {
          treeExprs.push(treeName);
        } else if (node.instanceSceneResPath) {
          // The instanced scene's own tree, not the per-instance local type:
          // every instance of one scene collapses into one union member, so
          // a group of many placed instances stays a small union.
          treeExprs.push(`GodotSceneTrees["${node.instanceSceneResPath}"]`);
        } else {
          treeExprs.push(nodePathToTypeName(alias, node.nodePath));
        }
      }
      if (treeExprs.length > 0) {
        const uniqueExprs = [...new Set(treeExprs)];
        const interfaceName = `__GodotGroup_${groupName.replace(/[^a-zA-Z0-9_]/g, '_')}`;
        lines.push(`  interface ${interfaceName} {`);
        lines.push(`    "${sceneResPath}": ${uniqueExprs.join(' | ')}`);
        lines.push(`  }`);
        groupEntries.push({ groupName, interfaceName, typeExpr: uniqueExprs.join(' | ') });
      }
    }
    if (groupEntries.length > 0) {
      lines.push(`  interface GodotGroups {`);
      for (const { groupName, interfaceName } of groupEntries) {
        lines.push(`    ${groupName}: ${interfaceName};`);
      }
      lines.push(`  }`);
    }
  }

  // Signal connections from [connection] entries
  if (connections && connections.length > 0) {
    lines.push(`  interface GodotConnections {`);
    lines.push(`    "${sceneResPath}": {`);
    for (const conn of connections) {
      lines.push(`      "${conn.fromNode}.${conn.signal}": _GDSignalConnection<`);
      lines.push(`        ${conn.fromType}["${conn.signal}"],`);
      lines.push(`        GodotScripts["${conn.receiverScript}"]["${conn.method}"]`);
      lines.push(`      >;`);
    }
    lines.push(`    };`);
    lines.push(`  }`);
  }

  lines.push(`}\n`);
  lines.push(`export {}`);

  return lines.join('\n');
}

/**
 * Generate .d.ts file content for a resource or asset file.
 */
export function generateResourceTypingContent(
  resPath: string,
  godotType: string,
): string {
  const lines: string[] = [];
  lines.push(`declare global {`);
  lines.push(`  interface GodotResources {`);
  lines.push(`    "${resPath}": ${godotType};`);
  lines.push(`  }`);
  lines.push(`}\n`);
  lines.push(`export {}`);
  return lines.join('\n');
}

/**
 * Generate _index.d.ts file content with empty global interfaces and autoload declarations.
 */
export function generateIndexTypingContent(
  autoloads: AutoloadEntry[],
  outputDir?: string,
  godotTypingsDir?: string,
): string {
  const lines: string[] = [];
  lines.push('// AUTO-GENERATED — do not edit manually.');
  // Reference the Godot engine typings so IDEs eagerly index all classes for autocomplete.
  if (outputDir && godotTypingsDir) {
    const ref = resolveGodotTypingsRef(outputDir, godotTypingsDir);
    if (ref) lines.push(`/// <reference path="${ref}" />`);
  }
  lines.push('');

  // Import autoload scripts (.gd autoloads need imports; .tscn autoloads use GodotSceneTrees)
  const gdAutoloads = autoloads.filter(a => a.resPath.endsWith('.gd'));
  const sceneAutoloads = autoloads.filter(a => a.resPath.endsWith('.tscn'));

  if (autoloads.length > 0) lines.push('');

  lines.push(`declare global {`);
  lines.push(`  interface GodotScripts {}`);
  lines.push(`  interface GodotSceneTrees {}`);
  lines.push(`  interface GodotScenes {}`);
  lines.push(`  interface GodotResources {}`);
  lines.push(`  interface GodotGroups {}`);
  lines.push(`  interface GodotConnections {}`);
  lines.push(``);
  lines.push(`  type GodotScriptName = keyof GodotScripts;`);
  lines.push(`  type GodotSceneTreeName = keyof GodotSceneTrees;`);
  lines.push(`  type GodotSceneName = keyof GodotScenes;`);
  lines.push(`  type GodotResourceName = keyof GodotResources;`);
  lines.push(`  type GodotGroupName = keyof GodotGroups;`);
  lines.push(`  type GodotConnectionSceneName = keyof GodotConnections;`);

  // Autoload singletons
  if (autoloads.length > 0) {
    lines.push(`  // Autoload singletons from project.godot`);
    for (const autoload of gdAutoloads) {
      lines.push(`  const ${autoload.name}: GodotScripts["${autoload.resPath}"];`);
    }
    for (const autoload of sceneAutoloads) {
      lines.push(`  const ${autoload.name}: _GDTreeNode<GodotSceneTrees["${autoload.resPath}"]>;`);
    }
  }

  lines.push(`}\n`);
  lines.push(`export {};`);

  return lines.join('\n');
}

// ─── Connections Typings ────────────────────────────────────

export interface ResolvedConnection {
  sceneResPath: string;
  /** Signal name (e.g. "pressed") */
  signal: string;
  /** Full emitter node path (e.g. "LevelDisplay/VBoxContainer2/MarginContainer/NextLevelButton") */
  fromNode: string;
  /** Godot type of the emitter node (e.g. "Button", "Timer") */
  fromType: string;
  /** Script res:// path of the receiver node */
  receiverScript: string;
  /** Handler method name (e.g. "_on_next_level_button_pressed") */
  method: string;
}

/**
 * Resolve raw scene connections into typed connection info.
 * Matches each connection's receiver node to its attached script.
 */
export function resolveConnections(
  sceneResPath: string,
  sceneData: ParseSceneResult,
): ResolvedConnection[] {
  const result: ResolvedConnection[] = [];

  // Build node path → script res:// path map
  const nodeScripts = new Map<string, string>();
  for (const script of sceneData.scripts) {
    nodeScripts.set(script.nodePath, script.scriptResPath);
  }
  if (sceneData.rootScript) {
    nodeScripts.set('.', sceneData.rootScript.scriptResPath);
  }

  for (const conn of sceneData.connections) {
    const fromType = sceneData.nodeTypes.get(conn.fromPath);
    if (!fromType) continue;

    const receiverScript = nodeScripts.get(conn.toPath);
    if (!receiverScript) continue;

    result.push({
      sceneResPath,
      signal: conn.signal,
      fromNode: conn.fromPath,
      fromType,
      receiverScript,
      method: conn.method,
    });
  }

  return result;
}

