---
title: 'Typings'
description: 'typings generation commands (Godot classes, scene typings, addons, project classes) and the structure of the generated typings tree.'
---

> Brief: typings generation commands (Godot classes, scene typings, addons, project classes) and the structure of the generated typings tree.

## Typings folder layout

The bundled engine typings and class registry come from the Godot 4.8-stable XML documentation. Inline code in engine descriptions keeps its original syntax in editor tooltips. Typings are stored in a flat `typings/` folder (no version subdirectories):

```
typings/
  index.d.ts                # Entry point (references globals/, classes/)
  globals/                  # Static stubs that ship with the package (NOT regenerated from Godot docs)
    globals.d.ts            # noLib stubs (Boolean, Number, RegExp, …) used when consumers set "noLib": true
    gd-helpers.d.ts         # gd namespace types (signal, getset, dict, as, is, typeof, eval, match, ops) + int/float/bool/String casts + StringName/NodePath constructors + Promise deprecation overlay
  godot-class-registry.json # Class hierarchy JSON
  classes/                  # Per-class .d.ts files
```

The `generate-gdscript-global-typings` command outputs the generated `classes/`, `godot-class-registry.json` to `--output-dir`. It also copies the bundled static `globals/` folder and `index.d.ts` from the installed package's `typings/` into `--output-dir` (skipped when `--output-dir` _is_ the package's own bundled folder, e.g. when re-running `yarn generate:godot-typings` in the source tree).

A plain `Dictionary` (no type arguments) is `UntypedDictionary`: the dictionary methods plus a string / number index signature of `unknown`, so it accepts literals with any keys and `d["key"]`, and every typed `Dictionary<K, V>` and object-literal type fits it. A value typed by an `interface` does not, and a `Dictionary` does not cast to one with `as`: TypeScript gives interfaces no implicit index signature, so describe dictionary shapes with `type`. A `Dictionary<unknown, V>` or `Dictionary<any, V>` (keys of any type, a GD `Variant` key) is `AnyKeyDictionary<V>`: it takes literals and `d["key"]` like a string-keyed dictionary, and `get` / `set` take a key of any type with values of type `V`; `d["key"]` reads `V | undefined`. Type errors name the bare type `UntypedDictionary` where the code says `Dictionary`. `Dictionary<K, V>` with string or number keys is an object with an optional index (`{ [P in K]?: V }`), so `d[k]` reads `V | undefined`; with any other key type it offers only the typed methods (`get`, `set`, `keys`, …).

Value types (Vector2, Color, etc.), `Dictionary`, and `Callable` use call syntax constructors (no `new`). `Dictionary` and `Callable` constructors and static methods are generated from Godot XML docs via a shared `generateConstructorInterface()` utility.

### Engine method parameters and properties

Parameters with a Godot default are optional in TypeScript. Properties documented with a getter and an empty setter are `readonly`.

Engine object instances and scripts that extend them expose inherited constants and static methods. Constants stay `readonly` and retain their enum type. Use the type name to access statics of value types such as `Vector2`.

Engine, script, and addon declarations use `_GDGetClassStaticProps` from the engine typings to expose these members on instances. Named enum groups stay on the class.

### Engine enums

Godot's global enums keep their GDScript spelling. Undotted ones are plain `const enum`s (`Key.KEY_A`); a dotted one becomes a namespace, so `Variant.Type` reads the same in TypeScript as it does in GDScript:

```typescript
let kind: Variant.Type = gd.typeof(value);
if (kind === Variant.Type.TYPE_INT) { ... }
```

Engine class constants support both `Image.COMPRESS_ASTC` and `Image.CompressMode.COMPRESS_ASTC`. Both spellings refer to the same enum. On an object instance, use the flat spelling (`image.COMPRESS_ASTC`). Properties, getters, setters, parameters (including signals and `@GDScript` functions/annotations), and return values keep their documented enum types. For example, `image.get_format()` returns `Image.Format`, so TypeScript rejects it as a compression profile. Bitfields accept numeric masks. In Godot 4.8, `Image.compress` and `compress_from_channels` take a `COMPRESS_PROFILE_*` constant for the compression profile. To request ASTC 8×8, use `Image.COMPRESS_PROFILE_MAX_COMPRESSION`.

Each generated class file contains the declarations for the enums that class defines. The files share an internal namespace, so `AnimationPlayer.play_with_capture()` can use the `TransitionType` defined in `Tween.d.ts`.

Use the public enum type in annotations, such as `mode: AnimationPlayer.AnimationProcessCallback`. The converter reports an error for direct references to `_GDNativeEnums`.

Engine singleton names also expose inherited enum groups. For example, `Input.ConnectFlags.CONNECT_DEFERRED` and `Engine.ConnectFlags.CONNECT_DEFERRED` use the enum defined by Godot's `Object` class.

A global function whose Godot name is a TypeScript keyword gets no declaration of its own — `typeof` is the only one, and it lives on the `gd` namespace as [`gd.typeof`](/typescript-to-gdscript/reference/gd-helpers/#variant-type-gdtypeof).

## Nullable reference types

Generated typings distinguish between value types and reference types for nullability:

- **Reference types** (Node, Material, Texture2D, etc.) — properties and method return types are generated as `T | null`, matching GDScript semantics where these can be `null` at runtime.
- **Value types** (Vector2, Color, int, float, Rect2, Transform2D, etc.) — remain non-nullable, since GDScript always initializes them to a default value.
- **Elements of a typed `Array` or `Dictionary`** — a method that reads `null` when there is no element is typed `T | null`, whatever `T` is: `pop_back`, `pop_front`, `pop_at`, `front`, `back`, `get`, `pick_random`, `max` and `min` on `Array<T>`, and `get` / `get_or_add` without a default on `Dictionary<K, V>` (with a default they return `V`). An index or dot read on a typed dictionary (`d[k]`, `d.hp`) becomes `.get()`, so it is `V | undefined`: `Dictionary<K, V>` with string or number keys has an optional index. A plain object type promises its keys: a shape like `{ hp: 1 }`, and a hand-written `{ [k: string]: int }` or `Record<string, int>`, read `V`. A `Dictionary<string, int>` does not pass for such a type. Indexing (`arr[i]`) stays `T`: out of range it stops the script rather than returning `null`.

A type is classified as a value type if its Godot XML documentation includes a copy constructor (a constructor with a single parameter of its own type). This is derived automatically from the parsed XML docs at generation time — no hardcoded type lists.

**Overrides**: `typings-overrides/non-nullable.json` restores non-null return types for specific members where `null` is never returned in practice, such as `Node.get_tree()`, `get_viewport()` and `get_window()`. See [`non-nullable.json`](#2-non-nullablejson--opt-members-out-of-t--null).

## Generic engine classes

A few engine classes take a type argument that GDScript doesn't have. It only types TypeScript and is dropped from the `.gd`, where the annotation stays `PackedScene` or `WeakRef`.

- `PackedScene<T>`: `instantiate()` returns `T`, the scene's root node. `load()` and `preload()` fill it in from the scene file.
- `WeakRef<T>`: `get_ref()` returns `T | null` (`null` once the object is freed). `weakref(obj)` infers `T` from `obj`, and a bare `WeakRef` holds any object.

## `tstogd generate-typings`

> Both `tstogd convert` and `tstogd watch` run this automatically on every conversion, so you normally never call it directly. Use it standalone only to regenerate typings _without_ converting (CI, scripted builds, or after editing scenes outside a running watcher).

Generates scene typings — per-file `.d.ts` declarations that provide typed `get_node()`, `get_parent()`, `get_child()`, and group methods based on your `.tscn` scene structure.

```bash
tstogd generate-typings
```

This generates in your `typingsDir`:

- **`.tscn.d.ts`** — Tree type structure for each scene (node types, parent/child relationships, flat paths)
- **`.gd.d.ts`** — Module augmentation per script with typed `get_node()` overloads. A script is keyed by the `res://` path of the `.gd` that `convert` writes under `gdDir`, the path your scenes attach.
- **`_resources.d.ts`** — Bundled `GodotResources` entries for all asset files. A `.tres` / `.res` is typed as the class in its `[gd_resource]` header, or, when a script is attached to it, as that script's class (looked up by the script's path, so a script without `class_name` works too). Other assets are typed by extension (`.png` → `Texture2D`, …)
- **`_index.d.ts`** — Empty global interfaces (`GodotScripts`, `GodotSceneTrees`, `GodotScenes`, `GodotResources`, `GodotGroups`, `GodotConnections`), the six `keyof` aliases (`GodotResourceName`, `GodotSceneName`, `GodotSceneTreeName`, `GodotScriptName`, `GodotGroupName`, `GodotConnectionSceneName`), and autoload singleton declarations

### Global project key-union types

Each of the six project-wide interfaces gets a parallel `Godot<X>Name` alias defined as `keyof Godot<X>s`. The aliases live in `_index.d.ts` inside `declare global`, so they're available without an `import`.

| Alias                      | Equivalent to            | What its values look like                                                                 |
| -------------------------- | ------------------------ | ----------------------------------------------------------------------------------------- |
| `GodotResourceName`        | `keyof GodotResources`   | `"res://Player.tscn"`, `"res://Enemy.gd"`, `"res://icon.png"`, …                          |
| `GodotSceneName`           | `keyof GodotScenes`      | `"res://Player.tscn"`, `"res://Level.tscn"`, …                                            |
| `GodotSceneTreeName`       | `keyof GodotSceneTrees`  | Same set as `GodotSceneName` — pick this one if you want the tree type, not the root node |
| `GodotScriptName`          | `keyof GodotScripts`     | `"res://Player.gd"`, `"res://Enemy.gd"`, …                                                |
| `GodotGroupName`           | `keyof GodotGroups`      | `"enemies"`, `"entities"`, … (group identifiers from `.tscn`)                             |
| `GodotConnectionSceneName` | `keyof GodotConnections` | Scene paths that have `[connection]` entries                                              |

`keyof` is resolved lazily, so each alias picks up new entries as more `.tscn.d.ts` / `.gd.d.ts` / `_resources.d.ts` files merge into the underlying interfaces. Typos in resource paths or group names become compile-time errors, and IDEs autocomplete the literal union as you type.

```typescript
class AssetRegistry extends Node {
  cache: Dictionary<GodotResourceName, Resource> = {};

  preload_asset(path: GodotResourceName) {
    if (!this.cache.has(path)) this.cache.set(path, load(path));
    return this.cache.get(path);
  }

  pick_random_group(group: GodotGroupName): Node | null {
    const nodes = this.get_tree().get_nodes_in_group(group);
    return nodes.size() > 0 ? nodes[0] : null;
  }
}
```

For the typed lookup itself (turning a path into its resource type, a group name into its node-union, a script path into its class), index the interface directly:

```typescript
const player_class: GodotScripts["res://Player.gd"] = Player;       // typeof Player
const level_tree: GodotSceneTrees["res://Level.tscn"]   = /* ... */; // tree type
const enemies: GodotGroups["enemies"]["res://Level.tscn"] = /* ... */;
```

### `uid://` paths

Each `GodotResources` entry is also keyed by the resource's Godot UID, so `load("uid://…")`, `preload("uid://…")`, and `change_scene_to_file("uid://…")` resolve to the exact same type as their `res://` form:

```typescript
const player = preload('uid://test_player_scene'); // PackedScene<…>, same as preload("res://Player.tscn")
```

UIDs are read from Godot's own metadata — the `.tscn`/`.tres` header, the `.gd.uid` sidecar (scripts/shaders), or the `.import` sidecar (imported assets) — so a `uid://` key only appears once Godot has imported the project and written that metadata. Resources without a UID still resolve normally through their `res://` path.

### Scene typings features

- **Typed `get_node()`**: autocomplete for node paths, returns exact node types

  ```typescript
  let sprite: Sprite2D = this.get_node('Sprite2D');
  let label: Label = this.get_node('UI/ScoreLabel');
  ```

- **Typed `get_node_or_null()`**: same as `get_node()` but always includes `| null`

- **`NodePath` values**: `get_node`, `get_node_or_null` and `has_node` also accept a `NodePath`, as Godot's own signatures do. A path held in a variable carries no literal to look up, so the result is untyped (`Node | null`).

- **Absolute `/root/` paths**: type-inferred from the root scene tree

  ```typescript
  let player: Player = this.get_node('/root/Level/Player');
  ```

- **Unique name nodes (`%Name`)**: accessible from any node in the scene

  ```typescript
  let health: ProgressBar = this.get_node('%HealthBar');
  ```

- **Typed `get_parent()`**: resolves to the parent's type in the same scene, including the parent of an instanced scene seen from the scene that instances it. A scene's root node gets `Node | null`: which scene holds it isn't part of its own scene, and it can be added anywhere at runtime, or not yet. Pass a type when you know it: `get_parent<Level>()` gives `Level | null`.

- **Typed `get_child(idx)`**: resolves to child node type by index

- **Instanced scene support**: instanced scene nodes carry their full tree, enabling deep path traversal

- **Scene inheritance (`__node_extends`)**: extended scenes inherit base scene paths lazily

- **Group typing**: `get_nodes_in_group()` returns typed arrays based on which nodes are in each group; `get_first_node_in_group()` returns that type `| null`, since a group can be empty

  ```typescript
  let enemies: Array<Player | Enemy> =
    this.get_tree().get_nodes_in_group('entities');
  ```

- **Autoload scenes**: scene autoloads typed as tree nodes with `get_node()` support

  ```typescript
  let bar: ProgressBar = UIManager.get_node('HealthBar');
  ```

- **Static fields on instances**: class static members (enums, etc.) accessible on instances via `StaticProps`

- **Namespace types**: with `generateGlobalClassTypes`, enums, inner classes and types of a class's namespace are reachable through the global class (`Player.State`), no import needed

- **Generic classes**: a script class can have type parameters. Looked up by its path (a scene node, an autoload, `GodotScripts[...]`) it gets the defaults you declared, and `any` for a parameter without one, because a scene can't say which types to use

- **Non-Node scripts excluded**: scripts that don't extend Node (e.g. `extends Resource`) skip tree navigation typings (ScriptTree, `get_node` overrides, `__Trees` interface) since they have no scene tree context

## `tstogd generate-addon-typings`

Generate TypeScript typings for GDScript addon files in `addons/`. Each `.gd` file is converted to TypeScript (via GD-to-TS), and a declaration is emitted from it alongside the `.gd.d.ts` typings with global class declarations, `GodotScripts`/`GodotResources` entries, and namespace enums.

```bash
tstogd generate-addon-typings
```

Options:

- `-o, --output <path>` — Output directory for generated typings
- `--root-dir <dir>` — Root directory (default: `.`)

Output structure preserves the addon directory layout:

```
ts/_typings/
  addons/MyAddon/
    my_script.d.ts        ← declarations for the addon's classes
    my_script.gd.d.ts     ← typings (global class, GodotScripts, enums)
```

Only declarations are written — the converted TypeScript is an intermediate step and never lands in your typings folder. Your editor loads signatures instead of addon bodies, so there's nothing to exclude from `tsconfig.json` and nothing for the type checker to re-check on every project load.

Dropping the bodies doesn't cost you types: a GDScript function with no return annotation still gets one, inferred from what its body returns. Only parameters fall back to `any`, and only where GDScript left them untyped — the same as before. A function that returns a value on only some paths is typed `T | null`, because on the others GDScript returns `null`.

Stale files in the addon typings folder are removed on every run — declarations for addons you deleted or excluded, and the converted `.ts` that earlier versions of `tstogd` wrote there. The latter matters when upgrading: a leftover `my_script.ts` takes priority over `my_script.d.ts` in module resolution, so leaving it would keep your editor on the old types with nothing to show for it. Only files that start with a header tstogd writes are ever removed, so a file you write yourself is never deleted — though one at the path of an addon that is still generated is overwritten on the next run. To keep hand-fixed typings for an addon, follow [When an addon's typings are wrong](/typescript-to-gdscript/guide/addons/#when-an-addons-typings-are-wrong).

Problems in the generated declarations are reported under an `ADDON` heading as warnings and never fail the run: addon code is third-party, and one malformed addon shouldn't block your build. A warning is shown again on later runs that reuse the cached result, so it doesn't disappear just because nothing changed.

This command is run automatically by `convert` (every run), `watch` (first run) and `initial-convert-gd-to-ts`. It can also be run standalone.

> Addon typings are cached by the contents of the addon files alone. When something outside `addons/` that an addon's types depend on changes — your Godot typings (after `generate-gdscript-global-typings`), a project script the addon extends or uses, your `tsconfig.json` — run `tstogd clear-cache`, or `convert --no-cache` once, so the addon declarations are rebuilt against it.

## `tstogd generate-gdscript-global-typings`

> **Most users never run this.** The package already ships pre-generated typings for the supported stock Godot version (`typings/classes/` + `godot-class-registry.json`). You only need this command if you're on a different engine version, a fork, or one with extra C++ modules / GDExtension classes — and want the engine-class typings to match your build exactly.

Generate the bundled Godot **engine class** typings and class registry from Godot's XML class docs. The Godot version is auto-detected from `version.py` next to the docs (or `vendor/godot/version.py`).

Point `--godot-source` at a Godot source tree and it reads the whole class reference, from the same three places Godot's own documentation build does: `doc/classes/` for the core, every `modules/<module>/doc_classes/`, and every `platform/<platform>/doc_classes/` (the editor's export platforms). The modules matter — `RegEx`, the CSG nodes, `GridMap`, `MultiplayerSpawner`, `FastNoiseLite`, the Ogg and MP3 streams and more are documented there, not in `doc/classes/`.

`--docs-dir` takes extra XML directories for a layout `--godot-source` doesn't describe. It is **variadic**, so place it _last_ on the command line — it consumes every following positional value until the next flag. Later dirs override earlier ones for same-named classes.

Options:

- `--godot-source <dir>` — A Godot source tree; reads `doc/classes/`, every `modules/*/doc_classes/` and every `platform/*/doc_classes/`.
- `--docs-dir <dirs...>` — Extra Godot XML class documentation directories. One of the two options is required.
- `--output-dir <dir>` — Root typings output directory (default: `typings`).
- `--override-dir <dir>` — User override directory for `.d.ts` files and `non-nullable.json` (combined with bundled defaults).
- `--no-default-overrides` — Disable the bundled default overrides.

### Using it for a custom Godot build

The Godot source tree contains the class XML you need under `doc/classes/` (core) and `modules/<name>/doc_classes/` (per-module / custom classes) — `--godot-source` reads both, including custom modules you placed under `modules/`. A module built from outside the tree (SCons `custom_modules=`) is not there: add its `doc_classes/` with `--docs-dir`. Generate typings into a folder you control, then point both `tsconfig.json` and `tstogd.json` at it.

**1. Generate the typings from your Godot's docs.** Pick an output directory outside `node_modules` (so it survives reinstalls), e.g. `_godot-typings/`:

```bash
tstogd generate-gdscript-global-typings \
  --output-dir _godot-typings \
  --godot-source /path/to/your-godot
```

This writes `_godot-typings/classes/`, `_godot-typings/godot-class-registry.json`, and copies the static `globals/` + `index.d.ts` into it — a complete, self-contained typings tree.

**2. Point `tsconfig.json` at the custom typings** instead of the bundled package ones. Replace the `node_modules/typescript-to-gdscript/typings` entry in `include` with your folder:

```jsonc
{
  "compilerOptions": {
    "noLib": true,
    "strict": true,
    "noEmit": true,
    "types": [],
  },
  "include": [
    "_godot-typings", // ← your generated engine typings (was node_modules/typescript-to-gdscript/typings)
    "src/**/*.ts",
    "src/_typings/**/*.d.ts",
  ],
}
```

**3. Point `tstogd.json` at the same folder** via `godotTypingsDir`:

```json
{
  "tsDir": "src",
  "gdDir": "scripts",
  "typingsDir": "src/_typings",
  "godotTypingsDir": "_godot-typings"
}
```

`godotTypingsDir` (resolved relative to the directory containing `tstogd.json`) is what `generate-typings` writes into the `/// <reference path="…" />` line at the top of the generated `_index.d.ts`, so your IDE eagerly indexes your custom engine classes for autocomplete. It defaults to the bundled package typings when unset.

After a breaking tstogd upgrade, regenerate custom engine typings before regenerating script and addon typings so all declarations use the current helpers.

**Conversion registry (GD → TS only).** The `godot-class-registry.json` the converter uses for `this.`-resolution, operator detection, and nullable classification is separate from the typings tree — it is **not** read from `godotTypingsDir`. If you're migrating GDScript with custom classes, pass your generated registry explicitly:

```bash
tstogd initial-convert-gd-to-ts --registry _godot-typings/godot-class-registry.json
```

(`generate-typings` and `convert` always use the bundled registry; only `initial-convert-gd-to-ts` accepts `--registry`.)

Re-run step 1 whenever you rebuild Godot with new/changed classes.

> Keep `_godot-typings/` in version control (or a build step) so teammates and CI get the same engine surface. The bundled package typings remain the default whenever `godotTypingsDir` is unset.

### Custom override files

Godot's XML docs don't capture everything TypeScript wants — some methods are documented as returning a base class when they always return a concrete one, some return values are never actually `null`, and some methods deserve extra overloads or generics. The generator applies a layer of **overrides** on top of the raw XML to fix these. The package ships a default set — browse [`typings-overrides/`](https://github.com/nnn3d/typescript-to-gdscript/blob/master/typings-overrides) as a working reference — and you can supply **your own** via `--override-dir`, useful for custom-module classes, project-specific refinements, or correcting an engine signature you know better than the docs.

```bash
tstogd generate-gdscript-global-typings \
  --output-dir _godot-typings \
  --override-dir my-overrides \
  --godot-source /path/to/your-godot
```

Your directory is **combined with the bundled defaults** (defaults loaded first, your dir second). Pass `--no-default-overrides` to drop the bundled set entirely and use only yours. Conflicts resolve **by declaration name**: if both you and the bundled set override the same class `X`, your declaration of `X` replaces the bundled one _as a whole_ (re-list any bundled members you still want). Classes you don't touch keep their bundled overrides. An override directory can contain two kinds of files:

#### 1. `.d.ts` member overrides

Each `.d.ts` file declares one or more `interface X { … }` / `declare class X { … }` blocks. The **declaration name** (not the filename) is the key — the members you list are applied on top of the class `X` generated from the XML. A member you declare **replaces** the generated one; a member that doesn't exist yet is **added**; multiple signatures for the same name become **overloads**. Members of `X` you don't mention keep their XML-generated form.

```typescript
// my-overrides/resource.d.ts
declare class Resource {
  // `duplicate()` is documented as returning Resource; refine to `this`
  // so subclasses keep their own type.
  duplicate(deep?: boolean): this;
}
```

```typescript
// my-overrides/node.d.ts — add a generic so the result type is precise
declare class Node {
  get_parent<N extends Node = Node>(): N | null;
}
```

This is exactly how the bundled defaults work — see [`typings-overrides/`](https://github.com/nnn3d/typescript-to-gdscript/blob/master/typings-overrides) for real examples: [`array.d.ts`](https://github.com/nnn3d/typescript-to-gdscript/blob/master/typings-overrides/array.d.ts), [`dictionary.d.ts`](https://github.com/nnn3d/typescript-to-gdscript/blob/master/typings-overrides/dictionary.d.ts), [`node.d.ts`](https://github.com/nnn3d/typescript-to-gdscript/blob/master/typings-overrides/node.d.ts), [`packed-scene.d.ts`](https://github.com/nnn3d/typescript-to-gdscript/blob/master/typings-overrides/packed-scene.d.ts), and more. A special [`_globals.d.ts`](https://github.com/nnn3d/typescript-to-gdscript/blob/master/typings-overrides/_globals.d.ts) overrides **global functions** (the `@GlobalScope` free functions like `load`, `preload`, `str`) the same way.

An override of `interface Object` (Dictionary's methods, which every object literal has) may only declare methods. The generator gives each of them a `this` parameter that rejects Godot objects, so `node.keys()` stays an error. A method that declares its own `this` must type it as one of its type parameters (`keys<T>(this: T): Array<keyof T>`). Anything else, a property included, stops the generator with an error.

#### 2. `non-nullable.json` — opt members out of `T | null`

By default every reference-typed return is widened to `T | null` (see [Nullable reference types](#nullable-reference-types)). When a method _never_ returns null in practice, list it in `non-nullable.json` to keep its return type strict. The format is `ClassName → [methodName, …]`:

```json
{
  "Node": ["get_tree", "get_viewport", "get_window"],
  "SceneTree": ["create_timer", "create_tween", "root"],
  "MyCustomSingleton": ["get_instance"]
}
```

With the entry above, `node.get_tree()` is typed `SceneTree` instead of `SceneTree | null`. Your `non-nullable.json` merges with the bundled one **per class**: a class you list replaces the bundled member list for that class (so re-list the bundled members if you're extending an already-covered class like `Node`), while classes you omit keep their bundled entries. See the bundled [`typings-overrides/non-nullable.json`](https://github.com/nnn3d/typescript-to-gdscript/blob/master/typings-overrides/non-nullable.json) for the full default set.

> Both file kinds are optional and independent — an override dir can have just `.d.ts` files, just `non-nullable.json`, or both. After generating, point `tsconfig.json` + `tstogd.json` at the output folder as shown above.
