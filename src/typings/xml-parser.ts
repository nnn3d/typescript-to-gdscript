/**
 * Godot XML class documentation parser.
 * Parses Godot's XML class reference files into structured data.
 */

import { existsSync, readFileSync, readdirSync } from 'fs';
import { join } from 'path';
import type { GodotEnumInfo } from './godot-registry.ts';

// ─── XML Data Types ──────────────────────────────────────────

export interface GodotClassXml {
  name: string;
  inherits?: string;
  briefDescription?: string;
  description?: string;
  methods: GodotMethodXml[];
  constructors: GodotMethodXml[];
  properties: GodotPropertyXml[];
  signals: GodotSignalXml[];
  constants: GodotConstantXml[];
  enums: GodotEnumInfo[];
  operators: GodotOperatorXml[];
  annotations: GodotAnnotationXml[];
}

export interface GodotMethodXml {
  name: string;
  returnType: string;
  returnEnum?: GodotEnumRef;
  parameters: GodotParamXml[];
  description?: string;
  isVirtual: boolean;
  isStatic: boolean;
  isConst: boolean;
  isVararg: boolean;
}

export interface GodotEnumRef {
  enumName?: string;
  isBitfield?: boolean;
}

export interface GodotParamXml extends GodotEnumRef {
  name: string;
  type: string;
  defaultValue?: string;
}

export interface GodotPropertyXml extends GodotEnumRef {
  name: string;
  type: string;
  description?: string;
  setter?: string;
  getter?: string;
}

export interface GodotSignalXml {
  name: string;
  parameters: GodotParamXml[];
  description?: string;
}

export interface GodotConstantXml extends GodotEnumRef {
  name: string;
  value: string;
  description?: string;
}

export interface GodotAnnotationXml {
  name: string;
  parameters: GodotParamXml[];
  description?: string;
  isVararg: boolean;
}

export interface GodotOperatorXml {
  /** e.g., "+", "-", "*", "/", "==", "!=", "<", "<=", ">", ">=", "unary+", "unary-" */
  operator: string;
  returnType: string;
  /** For binary operators, the right-hand operand type. Absent for unary. */
  rightType?: string;
  description?: string;
}

// ─── Helpers ─────────────────────────────────────────────────

/**
 * Extracts text content from a `<description>` tag within a body string.
 * Returns trimmed text or undefined if empty/missing.
 */
function extractDescription(body: string): string | undefined {
  const match = /<description>([\s\S]*?)<\/description>/.exec(body);
  if (!match) return undefined;
  const text = match[1]!.trim();
  return text || undefined;
}

/**
 * Converts Godot BBCode-style markup to plain text for JSDoc.
 * Strips [code], [b], [i], [url], [param], etc. tags.
 */
export function gdDocToPlain(text: string): string {
  // XML cannot contain NUL. Keep code out of the prose replacements while
  // allowing tags such as [b] to wrap both prose and inline code.
  const snippets: string[] = [];
  return (
    text
      .replace(/\[(codeblocks?|code)(?: [^\]\n]+)?\]([\s\S]*?)\[\/\1\]/g, (_match, tag: string, snippet: string) => {
        if (tag !== 'code') return '';
        return `\0${snippets.push(snippet) - 1}\0`;
      })
      .replace(/\[param\s+(\w+)\]/g, '`$1`')
      .replace(/\[b\](.*?)\[\/b\]/g, '**$1**')
      .replace(/\[i\](.*?)\[\/i\]/g, '*$1*')
      .replace(/\[url=([^\]]*)\](.*?)\[\/url\]/g, '$2 ($1)')
      .replace(/\[([A-Z]\w*)\]/g, '{@link $1}') // class refs like [Node]
      .replace(/\[method\s+([^\]]+)\]/g, '{@link $1}')
      .replace(/\[member\s+([^\]]+)\]/g, '{@link $1}')
      .replace(/\[signal\s+([^\]]+)\]/g, '{@link $1}')
      .replace(/\[constant\s+([^\]]+)\]/g, '{@link $1}')
      .replace(/\[enum\s+([^\]]+)\]/g, '{@link $1}')
      .replace(/\[kbd\](.*?)\[\/kbd\]/g, '`$1`')
      .replace(/\[annotation\s+[^\]]+\]/g, '')
      .replace(/\[theme_item\s+[^\]]+\]/g, '')
      .replace(/\[color=[^\]]*\](.*?)\[\/color\]/g, '$1')
      .replace(/\[font=[^\]]*\](.*?)\[\/font\]/g, '$1')
      .replace(/\[br\]/g, '\n')
      // Normalize indentation: replace tabs and collapse multi-spaces
      .split('\n')
      .map((l) => l.replace(/\t/g, '').trim())
      .join('\n')
      .replace(/\n{3,}/g, '\n\n')
      .trim()
      .replace(/\0(\d+)\0/g, (_match, index: string) => {
        const code = snippets[Number(index)]!;
        const longestRun = (code.match(/`+/g) ?? []).reduce(
          (max, run) => Math.max(max, run.length),
          0,
        );
        const fence = '`'.repeat(longestRun + 1);
        const pad = /^\s|\s$|^`|`$/.test(code) ? ' ' : '';
        return `${fence}${pad}${code}${pad}${fence}`;
      })
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/&amp;/g, '&')
  );
}

function xmlAttributes(text: string): Record<string, string> {
  return Object.fromEntries(
    Array.from(text.matchAll(/([\w-]+)="([^"]*)"/g), (match) => [
      match[1]!,
      match[2]!,
    ]),
  );
}

function enumAttributes(attrs: Record<string, string>): GodotEnumRef {
  return { enumName: attrs.enum, isBitfield: attrs.is_bitfield === 'true' };
}

function parseParameters(body: string): GodotParamXml[] {
  const parameters: GodotParamXml[] = [];
  for (const match of body.matchAll(/<param\s+([^>]*?)\/>/g)) {
    const attrs = xmlAttributes(match[1]!);
    if (attrs.name === undefined || attrs.type === undefined) continue;
    parameters.push({
      name: attrs.name,
      type: attrs.type,
      defaultValue: attrs.default,
      ...enumAttributes(attrs),
    });
  }
  return parameters;
}

// ─── Main Parsers ────────────────────────────────────────────

/**
 * Parses a Godot XML class documentation file.
 */
export function parseClassXml(xmlContent: string): GodotClassXml | null {
  const nameMatch = /<class name="([^"]+)"/.exec(xmlContent);
  if (!nameMatch) return null;

  const name = nameMatch[1]!;
  const inheritsMatch = /inherits="([^"]+)"/.exec(xmlContent);
  const inherits = inheritsMatch?.[1];

  // Parse class-level descriptions
  const briefMatch = /<brief_description>([\s\S]*?)<\/brief_description>/.exec(
    xmlContent,
  );
  const briefDescription = briefMatch?.[1]?.trim() || undefined;
  const classDescMatch = xmlContent.match(
    /<class[^>]*>[\s\S]*?<description>([\s\S]*?)<\/description>/,
  );
  const classDescription = classDescMatch?.[1]?.trim() || undefined;

  const methods: GodotMethodXml[] = [];
  const properties: GodotPropertyXml[] = [];
  const signals: GodotSignalXml[] = [];
  const constants: GodotConstantXml[] = [];

  // Parse methods
  const methodRegex = /<method name="([^"]+)"([^>]*)>([\s\S]*?)<\/method>/g;
  let match: RegExpExecArray | null;
  while ((match = methodRegex.exec(xmlContent)) !== null) {
    const methodName = match[1]!;
    const attrs = match[2]!;
    const body = match[3]!;

    const result = xmlAttributes(/<return\s+([^>]*)>/.exec(body)?.[1] ?? '');

    const qualifiers = attrs.match(/qualifiers="([^"]*)"/)?.[1] ?? '';

    methods.push({
      name: methodName,
      returnType: result.type ?? 'void',
      returnEnum: result.enum ? enumAttributes(result) : undefined,
      parameters: parseParameters(body),
      description: extractDescription(body),
      isVirtual: qualifiers.includes('virtual'),
      isStatic: qualifiers.includes('static'),
      isConst: qualifiers.includes('const'),
      isVararg: qualifiers.includes('vararg'),
    });
  }

  // Parse properties (members) -- may have inline text or child <description>
  //
  // The attribute run must stay LAZY. Greedy, it reaches the `>` that ends
  // the tag, and the alternation is then tried from there: `\/>` fails and
  // `>…</member>` succeeds by matching across the *next* `<member>`, which
  // disappears into this one's body. Alternation is tried before the run
  // gives the `/` back, so backtracking never rescues it.
  const propRegex = /<member\s+([^>]*?)(?:\/>|>([\s\S]*?)<\/member>)/g;
  while ((match = propRegex.exec(xmlContent)) !== null) {
    const attrs = xmlAttributes(match[1]!);
    if (attrs.name === undefined || attrs.type === undefined) continue;
    properties.push({
      name: attrs.name,
      type: attrs.type,
      description: match[2]?.trim() || undefined,
      setter: attrs.setter,
      getter: attrs.getter,
      ...enumAttributes(attrs),
    });
  }

  // Parse signals -- `name` is not always the only attribute (`deprecated`,
  // `experimental`), so the run after it has to be allowed and, as above,
  // has to be lazy.
  const signalRegex = /<signal name="([^"]+)"[^>]*?(?:\/>|>([\s\S]*?)<\/signal>)/g;
  while ((match = signalRegex.exec(xmlContent)) !== null) {
    const sigName = match[1]!;
    const body = match[2] ?? '';
    signals.push({
      name: sigName,
      parameters: parseParameters(body),
      description: extractDescription(body),
    });
  }

  // Parse constants -- may have inline text or child content
  const constRegex = /<constant\s+([^>]*?)(?:\/>|>([\s\S]*?)<\/constant>)/g;
  while ((match = constRegex.exec(xmlContent)) !== null) {
    const attrs = xmlAttributes(match[1]!);
    if (attrs.name === undefined || attrs.value === undefined) continue;
    constants.push({
      name: attrs.name,
      value: attrs.value,
      description: match[2]?.trim() || undefined,
      ...enumAttributes(attrs),
    });
  }

  // Group constants by enum
  const enumMap = new Map<string, GodotEnumInfo>();
  for (const c of constants) {
    if (c.enumName) {
      let e = enumMap.get(c.enumName);
      if (!e) {
        e = { name: c.enumName, values: [] };
        enumMap.set(c.enumName, e);
      }
      e.values.push({ name: c.name, value: c.value });
    }
  }

  // Parse operators
  const operators: GodotOperatorXml[] = [];
  const operatorRegex =
    /<operator name="operator ([^"]+)"[^>]*>([\s\S]*?)<\/operator>/g;
  while ((match = operatorRegex.exec(xmlContent)) !== null) {
    var opName = match[1]!
      .replace(/&amp;/g, '&')
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/&quot;/g, '"');
    const opBody = match[2]!;

    const returnMatch = /<return type="([^"]*)"/.exec(opBody);
    const returnType = returnMatch?.[1] ?? '';

    const paramMatch = /<param index="0" name="[^"]*" type="([^"]+)"/.exec(
      opBody,
    );
    const rightType = paramMatch?.[1];

    operators.push({
      operator: opName,
      returnType,
      rightType,
      description: extractDescription(opBody),
    });
  }

  // Parse constructors
  const constructorMethods: GodotMethodXml[] = [];
  const ctorRegex =
    /<constructor name="([^"]+)"[^>]*>([\s\S]*?)<\/constructor>/g;
  while ((match = ctorRegex.exec(xmlContent)) !== null) {
    const ctorBody = match[2]!;
    const returnMatch = /<return type="([^"]*)"/.exec(ctorBody);
    const returnType = returnMatch?.[1] ?? name;
    constructorMethods.push({
      name: match[1]!,
      returnType,
      parameters: parseParameters(ctorBody),
      description: extractDescription(ctorBody),
      isVirtual: false,
      isStatic: false,
      isConst: false,
      isVararg: false,
    });
  }

  // Parse annotations
  const annotations: GodotAnnotationXml[] = [];
  const annotationRegex =
    /<annotation name="@([^"]+)"(?:\s+qualifiers="([^"]*)")?[^>]*>([\s\S]*?)<\/annotation>/g;
  while ((match = annotationRegex.exec(xmlContent)) !== null) {
    const annName = match[1]!;
    const qualifiers = match[2] ?? '';
    const annBody = match[3]!;
    annotations.push({
      name: annName,
      parameters: parseParameters(annBody),
      description: extractDescription(annBody),
      isVararg: qualifiers.includes('vararg'),
    });
  }

  return {
    name,
    inherits,
    briefDescription,
    description: classDescription,
    methods,
    constructors: constructorMethods,
    properties,
    signals,
    constants,
    enums: [...enumMap.values()],
    operators,
    annotations,
  };
}

/**
 * Parses all Godot XML class docs from one or more directories.
 *
 * Godot's docs are spread across several locations — `doc/classes/` for
 * core classes plus `modules/<module>/doc_classes/` for per-module
 * additions (notably `modules/gdscript/doc_classes/@GDScript.xml`).
 * Pass an array to merge all of them into one class map.
 *
 * Merge order: directories are processed in the given order; later
 * directories overwrite same-named classes from earlier ones. This
 * mirrors the override-dir convention elsewhere in the codebase
 * ("later wins") and lets a user point a custom dir at the end of
 * the list to patch a single class without forking the whole tree.
 */
export function parseAllClassXmls(
  classDocsDir: string | string[],
): Map<string, GodotClassXml> {
  const dirs = Array.isArray(classDocsDir) ? classDocsDir : [classDocsDir];
  const classes = new Map<string, GodotClassXml>();

  for (const dir of dirs) {
    const xmlFiles = readdirSync(dir).filter((f) => f.endsWith('.xml'));
    for (const xmlFile of xmlFiles) {
      const xmlPath = join(dir, xmlFile);
      const xmlContent = readFileSync(xmlPath, 'utf-8');
      const cls = parseClassXml(xmlContent);
      if (cls) {
        classes.set(cls.name, cls);
      }
    }
  }

  return classes;
}

/**
 * Every class-reference directory in a Godot source tree: `doc/classes`
 * first, then each `modules/<name>/doc_classes`, then each
 * `platform/<name>/doc_classes` — the three roots Godot's own
 * `doc/Makefile` builds the class reference from — each sorted by name so
 * the result does not depend on directory-listing order.
 *
 * Godot documents most of its API in the modules, not in `doc/classes` —
 * `RegEx`, the CSG nodes, `GridMap`, `MultiplayerSpawner`, `FastNoiseLite`,
 * the Ogg/MP3 streams, `WebSocketPeer` all live there — so a list that
 * names only `doc/classes` plus `modules/gdscript/doc_classes` leaves out
 * hundreds of classes. The tree is read rather than a list kept.
 */
export function godotSourceDocDirs(godotSourceDir: string): string[] {
  const core = join(godotSourceDir, 'doc', 'classes');
  if (!existsSync(core)) {
    throw new Error(
      `Not a Godot source tree: ${godotSourceDir} has no doc/classes directory`,
    );
  }
  return [
    core,
    ...docClassDirsUnder(join(godotSourceDir, 'modules')),
    ...docClassDirsUnder(join(godotSourceDir, 'platform')),
  ];
}

/** Each `<root>/<name>/doc_classes` that exists, sorted by `<name>`. */
function docClassDirsUnder(root: string): string[] {
  if (!existsSync(root)) return [];
  return readdirSync(root)
    .sort()
    .map((name) => join(root, name, 'doc_classes'))
    .filter((dir) => existsSync(dir));
}
