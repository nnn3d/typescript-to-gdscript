import {
  writeFileSync,
  readFileSync,
  existsSync,
  mkdirSync,
  rmSync,
} from 'fs';
import { join } from 'path';
import {
  parseAllClassXmls,
  parseClassXml,
  generateRegistryData,
  GodotClassRegistry,
  type GodotClassXml,
} from './godot-registry.ts';
import {
  godotTypeToTs,
  deriveValueTypes,
  deriveVariantParamConverts,
  loadNonNullableOverrides,
  emptyTypeContext,
  sanitizeClassName,
  INTERFACE_CLASSES,
  CLASS_NAME_CONFLICTS,
  type TypeContext,
} from './type-mapping.ts';
import {
  emitEnumQualifierKeys,
  emitEnumQualifiers,
  generateClassDeclaration,
  generateValueTypeDeclaration,
  generateInterfaceDeclaration,
  generateConstructorInterface,
} from './class-generator.ts';
import {
  SKIP_CLASSES,
  generateGlobalScopeDeclaration,
  generateGDScriptDeclaration,
  generateNumberOperatorOverloads,
  collectAllDictMembers,
} from './global-generator.ts';
import {
  guardDictionaryMethods,
  notGodotObjectDeclarations,
} from './dictionary-guard.ts';
import { dictionaryTypeDeclarations } from './dictionary-typings.ts';
import {
  collectClassEnumTypes,
  emitClassEnumDeclaration,
  emitClassEnumTypeAliases,
} from './class-enums.ts';
import { addStaticPropsToClass } from './static-props.ts';
import {
  loadOverrides,
  loadGlobalOverrides,
  applyOverride,
  applyGlobalOverrides,
} from './override-system.ts';

// ─── Re-exports (public API) ─────────────────────────────────────

export { godotTypeToTs } from './type-mapping.ts';

// ─── Types ───────────────────────────────────────────────────────

export interface GodotDocsTypingsOptions {
  /**
   * Path(s) to Godot docs XML class reference directories. Accepts a
   * single dir (legacy) or an array — Godot ships docs across several
   * locations (`doc/classes/`, `modules/gdscript/doc_classes/`,
   * `modules/<module>/doc_classes/`, …). Later dirs override earlier
   * ones for same-named classes.
   */
  classDocsDir: string | string[];
  /** Output directory for generated .d.ts files */
  outputDir: string;
  /** Override directories (.d.ts files + non-nullable.json) in priority order — later dirs override earlier. */
  overrideDirs?: string[];
  /** Also generate the class registry JSON at this path */
  registryOutputPath?: string;
  /** Godot version label */
  version?: string;
}

// ─── Main entry point ────────────────────────────────────────────

/**
 * Generates TypeScript typings from Godot XML class documentation.
 * Also generates the class registry JSON if registryOutputPath is specified.
 * Returns the GodotClassRegistry if generated.
 */
export function generateGodotDocsTypings(
  options: GodotDocsTypingsOptions,
): GodotClassRegistry | null {
  const classes = parseAllClassXmls(options.classDocsDir);

  // `@GDScript.xml` lives in `modules/gdscript/doc_classes/` (a sibling
  // of `doc/classes/`). Preferred path: caller already passes that dir
  // in `classDocsDir` (multi-dir API), so the class is in the merged
  // map. Fallback: legacy single-dir callers still get auto-detection
  // via the sibling-of-first-dir path so existing scripts keep working.
  let gdscriptCls: GodotClassXml | null = classes.get('@GDScript') ?? null;
  if (!gdscriptCls) {
    const firstDir = Array.isArray(options.classDocsDir)
      ? options.classDocsDir[0]
      : options.classDocsDir;
    if (firstDir) {
      const gdscriptXmlPath = join(
        firstDir,
        '../../modules/gdscript/doc_classes/@GDScript.xml',
      );
      if (existsSync(gdscriptXmlPath)) {
        const xmlContent = readFileSync(gdscriptXmlPath, 'utf-8');
        gdscriptCls = parseClassXml(xmlContent);
      }
    }
  }

  // Build the type context used throughout generation (replaces module-level state).
  // Bootstrap order matters: deriveValueTypes calls godotTypeToTs (which reads
  // ctx.knownClasses), so we pass a minimal ctx with only knownClasses populated.
  const knownClasses = new Set(
    [...classes.keys()].filter((n) => !n.startsWith('@')),
  );
  // `@GlobalScope`'s enums are the global ones — same source the registry
  // reads for `globalEnums`, so the two agree by construction.
  const globalEnumNames = new Set(
    (classes.get('@GlobalScope')?.enums ?? []).map((e) => e.name),
  );
  const bootstrapCtx: TypeContext = {
    ...emptyTypeContext(),
    knownClasses,
    globalEnumNames,
  };
  const overrideDirs = options.overrideDirs ?? [];
  const typeCtx: TypeContext = {
    ...bootstrapCtx,
    classEnumTypes: collectClassEnumTypes(classes.values()),
    valueTypes: deriveValueTypes(classes, bootstrapCtx),
    variantParamConverts: deriveVariantParamConverts(classes),
    nonNullableMembers: loadNonNullableOverrides(overrideDirs),
  };

  // Load override .d.ts files (merged across all override dirs)
  const overrides = loadOverrides(overrideDirs);
  const globalOverrides = loadGlobalOverrides(overrideDirs);

  // Report unmatched overrides (class name not found in Godot docs)
  // Special overrides that don't map to a Godot class directly
  const SPECIAL_OVERRIDES = new Set(['CallableFunction']);
  for (const overrideName of overrides.keys()) {
    if (SPECIAL_OVERRIDES.has(overrideName)) continue;
    // Map interface names back to GD class names for validation
    var found = false;
    for (const [gdName, tsName] of INTERFACE_CLASSES) {
      if (tsName === overrideName) {
        found = true;
        break;
      }
    }
    if (!found) {
      const sanitizedName =
        [...CLASS_NAME_CONFLICTS.entries()].find(
          ([_, v]) => v === overrideName,
        )?.[0] ?? overrideName;
      found = classes.has(sanitizedName) || classes.has(overrideName);
    }
    if (!found) {
      console.warn(
        `Warning: override for "${overrideName}" does not match any Godot class`,
      );
    }
  }

  // Collect all Dictionary members for value type anti-dict overrides
  const allDictMembers = collectAllDictMembers(classes);

  // Prepare classes/ subdirectory — clean and recreate
  const classesDir = join(options.outputDir, 'classes');
  if (existsSync(classesDir)) {
    rmSync(classesDir, { recursive: true, force: true });
  }
  mkdirSync(classesDir, { recursive: true });

  const header =
    '// AUTO-GENERATED from Godot class documentation.\n// Manual overrides applied from typings-overrides/*.d.ts\n';

  // Track generated files for the index
  const generatedFiles: string[] = [];

  function writeClassDeclaration(
    cls: GodotClassXml,
    declaration: string,
    enumOwners: Iterable<readonly [name: string, owner: string]> =
      cls.enums.map((e) => [e.name, cls.name] as const),
  ): void {
    const enums = emitClassEnumDeclaration(cls);
    const aliases = declaration
      ? emitClassEnumTypeAliases(sanitizeClassName(cls.name), enumOwners)
      : '';
    const content = enums || aliases
      ? [declaration.trimEnd(), aliases, enums].filter(Boolean).join('\n\n')
      : declaration;
    const fileName = `${cls.name}.d.ts`;
    writeFileSync(join(classesDir, fileName), header + '\n' + content + '\n');
    generatedFiles.push(fileName);
  }

  // Build set of singleton class names (from @GlobalScope properties)
  const globalScope = classes.get('@GlobalScope');
  const singletonClassNames = new Set<string>(
    globalScope?.properties.map((p) => p.type) ?? [],
  );

  // Find singletons that are extended by other classes —
  // these need `declare var` with `new()` instead of `declare const`
  const extendedSingletons = new Set<string>();
  for (const [, cls] of classes) {
    if (cls.inherits && singletonClassNames.has(cls.inherits)) {
      extendedSingletons.add(cls.inherits);
    }
  }

  const valueTypes = typeCtx.valueTypes;

  // Sort class names for deterministic output
  const sortedNames = [...classes.keys()].sort();

  for (const name of sortedNames) {
    const cls = classes.get(name)!;
    if (name === '@GlobalScope') {
      let globalsContent = generateGlobalScopeDeclaration(cls, typeCtx);
      // Append @GDScript built-in constants, functions, and annotation decorators
      if (gdscriptCls) {
        globalsContent += generateGDScriptDeclaration(gdscriptCls, typeCtx);
      }
      globalsContent = applyGlobalOverrides(globalsContent, globalOverrides);
      const content = header + '\n' + globalsContent + '\n';
      const fileName = '_globals.d.ts';
      writeFileSync(join(classesDir, fileName), content);
      generatedFiles.push(fileName);
      continue;
    }

    // Skip other @-prefixed special docs
    if (name.startsWith('@')) continue;

    // Primitive types are handled by gd-helpers.d.ts or TS builtins. A custom
    // XML source can still define enums that other declarations reference.
    if (SKIP_CLASSES.has(name)) {
      if (cls.enums.length > 0) writeClassDeclaration(cls, '');
      continue;
    }

    // StringName has identical API to String — emit as a type alias
    if (name === 'StringName') {
      writeClassDeclaration(cls, 'type StringName = String;');
      continue;
    }

    // Some GD classes are emitted as TS interfaces (replacing built-in types)
    const interfaceName = INTERFACE_CLASSES.get(name);
    if (interfaceName) {
      const fileLines: string[] = [];

      var declaration = generateInterfaceDeclaration(cls, interfaceName, typeCtx);

      // Apply overrides if available (by TS interface name)
      const override = overrides.get(interfaceName);
      if (override) {
        declaration = applyOverride(declaration, override);
      }
      // Dictionary's methods live on the global `Object`; guard each one so
      // it rejects Godot objects (see dictionary-guard.ts).
      if (name === 'Dictionary') {
        declaration = guardDictionaryMethods(declaration);
      }

      fileLines.push(declaration);
      fileLines.push('');

      // Emit renamed alias so existing references still work
      const renamedName = CLASS_NAME_CONFLICTS.get(name);
      if (renamedName) {
        fileLines.push(
          `type ${renamedName} = ${interfaceName};`,
        );
      }
      // Dictionary → Object interface + Dictionary<K,V> type alias + constructor
      if (name === 'Dictionary') {
        fileLines.push(notGodotObjectDeclarations());
        fileLines.push(...dictionaryTypeDeclarations(overrides));
        fileLines.push('declare var Object: typeof GodotObject;');
      }
      // Callable → Function, keep Callable alias + constructor + CallableFunction/NewableFunction
      if (name === 'Callable') {
        fileLines.push(`type Callable = Function;`);
        fileLines.push(generateConstructorInterface(cls, 'Callable', 'Callable', typeCtx));
        const cfOverride = overrides.get('CallableFunction');
        if (cfOverride) {
          const cfHeader = cfOverride.header!.replace(
            /^(interface|class)\s/m,
            'declare $1 ',
          );
          const cfLines = [cfHeader + ' {'];
          for (const [, text] of cfOverride.members) {
            cfLines.push(text);
          }
          for (const extra of cfOverride.extras) {
            cfLines.push(extra);
          }
          cfLines.push('}');
          fileLines.push(cfLines.join('\n'));
        } else {
          fileLines.push(
            'declare interface CallableFunction extends Function {}',
          );
        }
        fileLines.push('declare interface NewableFunction extends Function {}');
      }
      // Array → ArrayConstructor with call signatures only (GDScript arrays can't use `new`)
      if (name === 'Array') {
        const hasGenerics = override?.header?.includes('<') ?? false;
        const typeParam = hasGenerics ? '<T>' : '';
        fileLines.push('declare interface ArrayConstructor {');
        // What `value instanceof Array` narrows to, as every other value
        // type's constructor declares; without it the value stays `{}`.
        fileLines.push(`  readonly prototype: Array${hasGenerics ? '<unknown>' : ''};`);
        fileLines.push(`  ${typeParam}(): Array${typeParam};`);
        fileLines.push(`  ${typeParam}(...items: ${hasGenerics ? 'T' : 'unknown'}[]): Array${typeParam};`);
        // "from" constructors from Godot XML (PackedByteArray → Array<int>, etc.)
        for (const ctor of cls.constructors) {
          if (ctor.parameters.length !== 1) continue;
          const param = ctor.parameters[0]!;
          if (param.name !== 'from' && !param.name.startsWith('from')) continue;
          const paramType = godotTypeToTs(param.type, typeCtx);
          // Skip the `from: Array` variant (redundant with `(): Array`)
          if (paramType.startsWith('Array')) continue;
          fileLines.push(`  ${typeParam}(from_: ${paramType}): Array${typeParam};`);
        }
        fileLines.push('}');
        fileLines.push('declare var Array: ArrayConstructor;');
      }

      writeClassDeclaration(cls, fileLines.join('\n'));
      continue;
    }

    // Value types: emitted as interface + constructor function (no `new`)
    if (valueTypes.has(name)) {
      var valueDecl = generateValueTypeDeclaration(cls, allDictMembers, typeCtx);

      // Apply overrides if available
      const className = sanitizeClassName(name);
      const classOverride = overrides.get(className);
      if (classOverride) {
        valueDecl = applyOverride(valueDecl, classOverride);
      }

      writeClassDeclaration(cls, valueDecl);
      continue;
    }

    // Collect explicit method names and property names from ancestor classes.
    // Generated setter/getter methods must not clash with inherited explicit methods
    // (which may have different signatures) or inherited properties (TS can't have
    // a method override a property).
    const inheritedMemberNames = new Set<string>();
    const enumOwners = new Map(cls.enums.map((e) => [e.name, name]));
    let ancestor = cls.inherits;
    while (ancestor) {
      const ancestorCls = classes.get(ancestor);
      if (!ancestorCls) break;
      for (const e of ancestorCls.enums) {
        if (!enumOwners.has(e.name)) enumOwners.set(e.name, ancestor);
      }
      for (const m of ancestorCls.methods) inheritedMemberNames.add(m.name);
      for (const p of ancestorCls.properties) {
        inheritedMemberNames.add(p.name);
        if (p.setter) inheritedMemberNames.add(p.setter);
        if (p.getter) inheritedMemberNames.add(p.getter);
      }
      ancestor = ancestorCls.inherits;
    }
    const singleton = singletonClassNames.has(name);
    var classDecl = generateClassDeclaration(cls, typeCtx, {
      inheritedMemberNames,
      enumQualifierNames: enumOwners.keys(),
      singleton,
    });

    // Apply overrides if available (by TS class name)
    const className = sanitizeClassName(name);
    const classOverride = overrides.get(className);
    if (classOverride) {
      classDecl = applyOverride(classDecl, classOverride);
    }

    // Singleton classes: convert to interface + global instance value.
    // Interfaces can't have `static` members, so strip the `static` keyword.
    if (singleton) {
      // Replace `declare class` with `declare interface`
      classDecl = classDecl.replace(
        /^declare class /m,
        'declare interface ',
      );
      // Strip `static` keyword from members (interfaces don't support it;
      // all members become instance members accessible via the global const/var).
      classDecl = classDecl.replace(/^(\s+)static readonly /gm, '$1readonly ');
      classDecl = classDecl.replace(/^(\s+)static /gm, '$1');

      const qualifiers = emitEnumQualifiers(cls, typeCtx);
      if (enumOwners.size > 0) {
        qualifiers.push(emitEnumQualifierKeys(enumOwners.keys()));
      }

      // Pick inherited groups from their owners so the TS checker retains
      // the original property declaration used by the enum access diagnostic.
      const inheritedQualifiers: string[] = [];
      for (const [enumName, owner] of enumOwners) {
        if (owner !== name) {
          inheritedQualifiers.push(
            ` & Pick<typeof ${sanitizeClassName(owner)}, ${JSON.stringify(enumName)}>`,
          );
        }
      }

      // Extended singletons need a constructor type for TS extends clauses.
      const extended = extendedSingletons.has(name);
      if (extended) {
        qualifiers.push(`  new(): ${className};`, `  readonly prototype: ${className};`);
      }
      const binding = extended ? 'var' : 'const';
      const extra = qualifiers.length ? ` & {\n${qualifiers.join('\n')}\n}` : '';
      classDecl += `\ndeclare ${binding} ${className}: ${className}${extra}${inheritedQualifiers.join('')};\n`;
    } else {
      classDecl = addStaticPropsToClass(classDecl);
    }

    writeClassDeclaration(cls, classDecl, enumOwners);
  }

  // Generate Number interface extension with int/float operator overloads
  const numberOps = generateNumberOperatorOverloads(classes, typeCtx);
  if (numberOps) {
    const fileName = '_number-ops.d.ts';
    writeFileSync(join(classesDir, fileName), header + '\n' + numberOps + '\n');
    generatedFiles.push(fileName);
  }

  // Generate classes/index.d.ts that references all class files
  const indexLines = generatedFiles
    .sort()
    .map((f) => `/// <reference path="${f}" />`);
  writeFileSync(join(classesDir, 'index.d.ts'), indexLines.join('\n') + '\n');

  // Generate registry JSON if requested
  let registry: GodotClassRegistry | null = null;
  if (options.registryOutputPath) {
    const data = generateRegistryData(classes, gdscriptCls);
    data.version = options.version ?? '';
    writeFileSync(options.registryOutputPath, JSON.stringify(data, null, 2));
    registry = new GodotClassRegistry(data);
  }

  return registry;
}
