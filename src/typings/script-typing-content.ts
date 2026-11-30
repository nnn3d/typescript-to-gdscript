import {
  scriptResPathToTreesInterfaceName,
  type TypeParameterInfo,
} from './scene-utils.ts';

/** `<A, B>`, or nothing for an empty list. */
function typeArgumentList(items: string[]): string {
  return items.length > 0 ? `<${items.join(', ')}>` : '';
}

/**
 * Generate .gd.d.ts file content for a single script.
 */
export function generateScriptTypingContent(
  scriptResPath: string,
  className: string,
  isAnonymous: boolean,
  tsImportPath: string,
  tsModulePath: string,
  enums: Array<{ name: string; members: Array<{ name: string; value: number }> }>,
  innerClasses: Array<{ name: string; extendsName?: string }>,
  extendsNode: boolean = true,
  /**
   * When true (default — preserves the legacy behavior used by addons
   * and by projects that opt into `generateGlobalClassTypes: true`), a
   * non-anonymous class is emitted into `declare global` so consumers
   * can use it without an explicit `import`. When false, the class
   * follows the same module-scoped layout as anonymous classes —
   * consumers must import it from the original `.ts` source.
   *
   * Anonymous classes ignore this flag (they're always module-scoped).
   */
  generateGlobal: boolean = true,
  uid?: string,
  /** The class's type parameters, when it is generic. */
  typeParameters: TypeParameterInfo[] = [],
  /** Types the namespace merged with the class exports. */
  namespaceTypes: string[] = [],
): string {
  const lines: string[] = [];
  lines.push('// AUTO-GENERATED — do not edit manually.\n');

  // An interface that merges with a generic class must declare the same type
  // parameters. Their names are enough: TypeScript takes constraints and
  // defaults from the class and compares only those written on both sides.
  // Left out on purpose — the types they name may not be reachable from here.
  const typeParams = typeArgumentList(typeParameters.map((p) => p.name));
  // What a script reached by its path is instantiated with: the defaults the
  // class declares, `any` for a parameter without one.
  const typeArgs = typeArgumentList(
    typeParameters.filter((p) => !p.hasDefault).map(() => 'any'),
  );

  const treesInterface = scriptResPathToTreesInterfaceName(scriptResPath);
  // The TS file's exported class is now always named per the converter
  // convention (`_FilenameInUpperCamel` for anonymous, the bare or
  // `G_`-escaped class_name for named) — no `__CLASS__` sentinel to
  // special-case anymore.
  const importName = className;

  // Import
  lines.push(`import type { ${importName} as ScriptClass } from "${tsImportPath}";\n`);

  // `StaticProps` exposes the user's class's static fields as instance
  // members (so `this.MAX_HEALTH` resolves on a live instance). This
  // mirrors GDScript's behavior — statics are reachable from `self`
  // — and applies to EVERY class, regardless of whether it extends
  // Node. The Node-specific typed `get_node`/`get_parent` overloads
  // below are conditional on `extendsNode`.
  lines.push(`type StaticProps = Omit<typeof ScriptClass, 'prototype' | keyof Function>;\n`);

  if (extendsNode) {
    // ScriptTree / ScriptPaths only feed the typed Node tree-method
    // overloads, so they live in the Node-only block.
    lines.push(`type ScriptTree = _GDGetInterfaceTree<${treesInterface}>;`);
    lines.push(`type ScriptPaths = _GDGetTreePaths<ScriptTree>;\n`);

    lines.push(`declare module "${tsModulePath}" {`);
    lines.push(`  interface ${importName}${typeParams} extends StaticProps {`);
    lines.push(`    get_node<P extends string & ScriptPaths>(path: P): _GDGetNode<ScriptTree, P>;`);
    lines.push(`    get_node<P extends '/root' | \`/root/\${string}\`>(path: P): _GDGetRootNode<ScriptTree, P>;`);
    lines.push(`    get_node(path: string): Node | null;`);
    // Godot's own parameter type for the three tree lookups. A
    // `NodePath` value carries no literal for `ScriptPaths` to match,
    // so these answer the untyped form.
    lines.push(`    get_node(path: NodePath): Node | null;`);
    lines.push(`    get_node_or_null<P extends string & ScriptPaths>(path: P): _GDGetNodeOrNull<ScriptTree, P>;`);
    lines.push(`    get_node_or_null<P extends '/root' | \`/root/\${string}\`>(path: P): _GDGetRootNode<ScriptTree, P> | null;`);
    lines.push(`    get_node_or_null(path: string): Node | null;`);
    lines.push(`    get_node_or_null(path: NodePath): Node | null;`);
    lines.push(`    has_node<P extends string & ScriptPaths>(path: P): boolean;`);
    lines.push(`    has_node(path: string): boolean;`);
    lines.push(`    has_node(path: NodePath): boolean;`);
    lines.push(`    get_child<Idx extends number & _GDChildIndices<ScriptTree>>(idx: Idx): _GDGetChild<ScriptTree, Idx>;`);
    lines.push(`    get_child(idx: int, include_internal?: boolean): Node;`);
    lines.push(`    get_parent(): _GDParentType<ScriptTree>;`);
    lines.push(`    get_parent<N extends Node = Node>(): N | null;`);
    lines.push(`  }`);
    lines.push(`}\n`);
  } else {
    // Non-Node base (RefCounted, Resource, etc.): we still need the
    // `extends StaticProps` augmentation to surface static fields on
    // instances, just without the Node tree-method overloads.
    lines.push(`declare module "${tsModulePath}" {`);
    lines.push(`  interface ${importName}${typeParams} extends StaticProps {}`);
    lines.push(`}\n`);
  }

  // Class declaration. Anonymous classes ALWAYS use the module-scoped
  // path. Non-anonymous classes use the module-scoped path too unless
  // `generateGlobal` is on, in which case they go into `declare global`
  // (legacy / opt-in / addon behavior).
  //
  // A generic class can't be subclassed in `declare global`: the subclass
  // would have to restate the constraints, and may not see the types they
  // name. It keeps the module-scoped layout plus a global alias, which
  // carries the type parameters as they are.
  const isGlobal = !isAnonymous && generateGlobal;
  const isGlobalAlias = isGlobal && typeParameters.length > 0;
  const useModuleScope = !isGlobal || isGlobalAlias;
  if (useModuleScope) {
    // For named classes the GodotScripts/GodotResources entries should
    // reference the user's actual class (so consumers' code that does
    // `let p: Player = scene.instantiate()` resolves correctly). For
    // anonymous classes there's no user-side global to point at, so we
    // synthesize a local `_Script` handle.
    const scriptsHandle = `ScriptClass`;
    // Realization with shadowing typed tree methods
    /*
    const scriptsHandle = isAnonymous
      ? '_Script'
      : `import("${tsModulePath}").${importName}`;
    if (isAnonymous) {
      lines.push(`declare class _Script extends ScriptClass {`);
      if (extendsNode) {
        lines.push(`  get_node(path: string): Node | null;`);
        lines.push(`  get_node_or_null(path: string): Node | null;`);
        lines.push(`  has_node(path: string): boolean;`);
        lines.push(`  get_child(idx: int, include_internal?: boolean): Node;`);
        lines.push(`  get_parent<N extends Node = Node>(): N | null;`);
      }
      lines.push(`}\n`);
    }
     */
    // Namespace for enum types and inner class types — merged with the
    // user's TS class (whose name is `${importName}`) via module
    // augmentation.
    if (enums.length > 0 || innerClasses.length > 0) {
      lines.push(`declare module "${tsModulePath}" {`);
      lines.push(`  namespace ${importName} {`);
      for (const e of enums) {
        lines.push(`    type ${e.name} = number & { readonly __brand: '${e.name}' };`);
      }
      for (const ic of innerClasses) {
        // File-scope `class X { ... }` lifts into the GD class as an
        // inner class. In TS the class lives at file scope, so we
        // alias via the type-only `import` to expose it under the
        // `Foo.X` namespace name (matches what users wrote pre-Phase-1).
        lines.push(`    type ${ic.name} = import("${tsModulePath}").${ic.name};`);
      }
      lines.push(`  }`);
      if (enums.length > 0) {
        lines.push(`  interface ${importName}${typeParams} {`);
        for (const e of enums) {
          const memberTypes = e.members.map(m => `${m.name}: ${importName}.${e.name}`).join('; ');
          lines.push(`    ${e.name}: { ${memberTypes} };`);
        }
        lines.push(`  }`);
      }
      lines.push(`}\n`);
    }

    if (isGlobalAlias) {
      lines.push(`import * as ScriptModule from "${tsImportPath}";\n`);
    }
    lines.push(`declare global {`);
    if (extendsNode) {
      lines.push(`  interface ${treesInterface} {}\n`);
    }
    if (isGlobalAlias) {
      lines.push(`  /** @see import("${tsModulePath}") */`);
      lines.push(`  export import ${className} = ScriptModule.${importName};\n`);
    }
    lines.push(`  interface GodotScripts {`);
    lines.push(`    "${scriptResPath}": ${scriptsHandle}${typeArgs};`);
    lines.push(`  }\n`);
    lines.push(`  interface GodotResources {`);
    lines.push(`    "${scriptResPath}": typeof ${scriptsHandle};`);
    if (uid) lines.push(`    "${uid}": typeof ${scriptsHandle};`);
    lines.push(`  }`);
    lines.push(`}`);
  } else {
    // Named class in declare global
    if (namespaceTypes.length > 0) {
      lines.push(`import * as ScriptModule from "${tsImportPath}";\n`);
    }
    lines.push(`declare global {`);
    if (extendsNode) {
      lines.push(`  interface ${treesInterface} {}\n`);
    }
    lines.push(`  /** @see import("${tsModulePath}") */`);
    // lines.push(`  type ${className} = ScriptClass;`)
    // lines.push(`  const ${className}: typeof ScriptClass;`)
    // Realization with shadowing typed tree methods
    lines.push(`  class ${className} extends ScriptClass {`);
    if (extendsNode) {
      lines.push(`    get_node(path: string): Node | null;`);
      lines.push(`    get_node(path: NodePath): Node | null;`);
      lines.push(`    get_node_or_null(path: string): Node | null;`);
      lines.push(`    get_node_or_null(path: NodePath): Node | null;`);
      lines.push(`    has_node(path: string): boolean;`);
      lines.push(`    has_node(path: NodePath): boolean;`);
      lines.push(`    get_child(idx: int, include_internal?: boolean): Node;`);
      lines.push(`    get_parent<N extends Node = Node>(): N | null;`);
    }
    lines.push(`  }`);
    // Namespace for enum types and inner class types
    if (enums.length > 0 || innerClasses.length > 0) {
      lines.push(`  namespace ${className} {`);
      for (const e of enums) {
        lines.push(`    const enum ${e.name} {`);
        for (const m of e.members) {
          lines.push(`      ${m.name} = ${m.value},`);
        }
        lines.push(`    }`);
      }
      for (const ic of innerClasses) {
        // File-scope `class X { ... }` lifts into the GD class as an
        // inner class. In TS the class lives at file scope, so we
        // alias via the type-only `import` to expose it under the
        // `Foo.X` namespace name (matches what users wrote pre-Phase-1).
        lines.push(`    type ${ic.name} = import("${tsModulePath}").${ic.name};`);
      }
      lines.push(`  }`);
    }
    // The subclass inherits the namespace's values as statics, but not what
    // it exports as types.
    if (namespaceTypes.length > 0) {
      lines.push(`  namespace ${className} {`);
      for (const name of namespaceTypes) {
        lines.push(`    export import ${name} = ScriptModule.${importName}.${name};`);
      }
      lines.push(`  }`);
    }
    lines.push('');
    lines.push(`  interface GodotScripts {`);
    lines.push(`    "${scriptResPath}": ${className};`);
    lines.push(`  }\n`);
    lines.push(`  interface GodotResources {`);
    lines.push(`    "${scriptResPath}": typeof ${className};`);
    if (uid) lines.push(`    "${uid}": typeof ${className};`);
    lines.push(`  }`);
    lines.push(`}`);
  }

  lines.push('\nexport {};');

  return lines.join('\n');
}
