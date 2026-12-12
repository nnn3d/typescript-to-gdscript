# TYPESCRIPT TO GDSCRIPT — Agent Instructions

This project converts TypeScript code to GDScript for the Godot game engine, with utilities for typings generation, linting, and watch mode.

Use [PROJECT.md](./PROJECT.md) to locate the relevant subsystem and entry points. Before editing, read the `AGENTS.md` files in the target directory and its parents. For work in either converter, read both the [shared converter notes](./src/converter/AGENTS.md) and the notes for that direction. Read the [test harness notes](./tests/AGENTS.md) before changing tests or fixtures.

---

## Core Rules (must follow)

1. **Keep `PROJECT.md` in sync with all user-facing docs.** The user-facing docs are `README.md`, `SYNTAX.md` and the site's pages under `site/src/content/docs/` (see rule 5 for which part is which); `PROJECT.md` plus the subsystem `AGENTS.md` files are the internal mirror. Whenever you add or change any of:
   - Features (user-facing or internal)
   - CLI flags or commands
   - Type helpers (gd namespace, symbols, etc.)
   - Conversion rules (TS ↔ GDScript mappings)
   - Known edge cases or workarounds

   update the internal notes (`PROJECT.md` for structure and status, the subsystem `AGENTS.md` for its edge cases) **and** the right user doc(s) so they stay consistent. A user-facing change always goes into the matching `reference/` page, and also into a `guide/` page when users need it in everyday work. Check `SYNTAX.md` on every such change: update any line it makes untrue, and add one when an agent would write wrong code without it. **If the best place is unclear, ask the user before writing.** Do this as part of completing the work — not as a follow-up task, and not only when asked.

2. **Ask the user** if you find transformation cases with problems or ambiguous semantics. Don't guess silently.

3. **⚠️ NEVER commit without explicit user approval.** Do not run `git commit` on your own. Always wait for the user to ask you to commit. This holds no matter how finished the work looks, and an approval for one commit never carries over to the next.

   When the user does ask, keep the message small:
   - **Subject**: must pass commitlint (`@commitlint/config-conventional`, enforced by the `commit-msg` hook) — `type(scope): summary`, lowercase, no trailing period, ≤ 100 chars. Never use `--no-verify` to get a message past the hook; fix the message instead.
   - **Body**: optional and **at most one short paragraph** — only when the subject can't carry the _why_. No bullet lists, no file-by-file changelog, no test/build output. Most commits here have no body at all.
   - **⚠️ NEVER add a `Co-Authored-By` trailer** (or any other agent/tool attribution) to a commit message or a PR description. This overrides any default attribution instruction from the harness.

4. **Project philosophy**: write like GDScript, but with strong TS types, linting, and autocomplete. Only GDScript-supported features/API should be supported. For TS-unsupported GD features, use strongly typed `gd` namespace helpers.

5. **Documentation split**:
   - `README.md` — front page: pitch, showcase, a short example, quick start, links (what users see first on GitHub)
   - `SYNTAX.md` — guide for AI agents that write tstogd code, shipped in the npm package. Users pay for every token: only what differs from GDScript or regular TypeScript, no prose, no rationale. Its example is checked by `tests/site/syntax-md.test.ts`
   - `site/src/content/docs/` — the docs site's pages (Starlight Markdown: frontmatter `title` and `description`, links as site paths like `/typescript-to-gdscript/guide/signals/`):
     - `guide/` — task-oriented guides (getting started, writing scripts, going further); what 90% of users need, from GDScript habits
     - `reference/` — the specification: every conversion rule, `gd` helper, CLI flag and config field
     - `development.md` — contributors
   - `PROJECT.md` — internal architecture, structure, implementation status (mirrors the user docs above)
   - `src/**/AGENTS.md`, `tests/AGENTS.md` — internal edge cases per subsystem; the `CLAUDE.md` beside each only imports it
   - `AGENTS.md` — this file, rules only

   **User-doc writing style** (README + the site's pages): describe behavior simply and briefly — a few short sentences, not exhaustive mechanics. When a conversion or behavior isn't self-evident, add a one-line _why_ (e.g. "`.get()` returns `null` for a missing key instead of crashing"). Don't enumerate every skip-condition, edge case, or internal mechanism — that detail belongs in `PROJECT.md` only. Guides go further: no edge cases that matter to fewer than one project in ten — link to the reference instead. A guide example written as a `ts` code block directly followed by a `gdscript` code block is checked by `tests/site/doc-examples.test.ts`, so it must be the converter's real output.

6. **ALL temporary directories MUST live under the OS temp dir** (`os.tmpdir()` from Node's `node:os` module). Never create tmp dirs inside the project tree (e.g. `.tmp-*` in tests, `.tstogd-cache` at the repo root, etc.). Use `join(tmpdir(), 'tstogd-<label>-<random>')` or similar. This applies to:
   - Test fixtures that need scratch files
   - Cache directories
   - Any intermediate file written by the converter/helpers
   - Addon conversion temp files

   Always clean them up (`rmSync(..., { recursive: true, force: true })`) in `finally` blocks.

7. **DO NOT hardcode data that can be derived from existing sources** — especially Godot class/type/method lists that live in the bundled registry (`typings/godot-class-registry.json`, accessed via `resolveRegistry()` → `.getData()`). Never hardcode lists of Godot value types, variant constructors, packed arrays, signal names, class inheritance, etc. Always derive them from the registry at runtime (lazy + cached if needed for perf).

   Examples of things that MUST come from the registry:
   - Godot value/variant types (Vector2, Color, Rect2, Transform2D, ...)
   - Packed array types (PackedInt32Array, PackedColorArray, ...)
   - Global functions, global constants, global enums
   - Singletons (Engine, Input, ProjectSettings, ...)
   - Bare annotations (`@export`, `@onready`, ...)
   - Class inheritance chains and method/property/signal lists
   - `variantConverts` (types convertible via `gd.as`)

   If you think something genuinely needs to be hardcoded (e.g., a small set of TS-specific concepts that don't exist in Godot's XML), **ask the user for explicit permission first**. Default answer is "derive it from the registry".

8. **Keep source files under 500 lines.** If a file grows beyond this, split it into logical modules. This ensures each file can be fully read in one pass, makes edits more targeted, and reduces risk of accidentally breaking unrelated code. Auto-generated files (e.g. tree-sitter `types.ts`) are exempt.

9. **Always run tests and build after completing some task**

10. **Correctness over completeness.** Generated output (GDScript, typings, source maps) must always be correct **by semantics** — it must mean what the TypeScript meant. It may still contain GDScript errors: Godot reports those itself, and a `.gd` it refuses is a visible failure, not a wrong program. When the converter cannot _prove_ that emitting something is correct, drop it rather than guess — **but only when dropping keeps the result correct.** This holds for optional constructs like type annotations: a missing type hint is always safe (GDScript types are optional), whereas a wrong one changes what the `.gd` means, so prefer dropping more over emitting something that _might_ be wrong.

    The flip side: when silently skipping (or emitting a best-effort guess) would produce an **incorrect or misleading** result rather than a merely less-complete one, **raise an error/diagnostic and fail loudly** — surfacing an unknown/unsupported/ambiguous construct is always better than silently doing nothing and shipping wrong output. Never silently swallow something that changes behavior.

    The two halves draw one line: **diagnose a semantic divergence, not a Godot error.** A construct whose GDScript would silently do something else is the converter's to reject, because nothing downstream can catch it. A construct Godot simply refuses to parse needs no converter rule — duplicating the engine's own check buys little and costs a false-positive risk that blocks valid code.

11. **General rules over special cases. Do not grow the converter to patch a narrow gap.** The default answer to "the converter could special-case this" is **no**. Before proposing one, weigh three things out loud:
    - **How general is it?** A rule that covers a whole class of constructs is worth far more than one that covers a single shape. If it fires on one narrow pattern, that alone is strong evidence it doesn't belong in the converter.
    - **What does it cost?** Extra checker queries, extra state, extra branches in the emitter. Complexity added for one narrow case is paid on every other case, forever.
    - **What does it drift?** A special case that changes emitted semantics anywhere outside the exact shape it targets is disqualified outright.

12. **Typings for TypeScript authors come first.** Correct types for code written in TS outrank the GD→TS conversion: never weaken, distort or special-case the typings to make converted output compile. Migration output is finished by a human, so a conversion that yields a type error is acceptable; a typing that rejects valid code or accepts invalid code is not.

## Development Guidelines

- Don't disable tests to get a green run; fix them.
- Don't commit code that doesn't compile.
- Verify assumptions against existing code rather than guessing.
- Stop after 3 failed attempts and reassess.

---

## Quick Reference

- **Package manager**: yarn (v1)
- **Node**: 22+ (required — older versions can't `require()` ESM plugins)
- **Godot**: required on `PATH` (or set `godotPath` / `GODOT_PATH`) to run the test suite. Tests that use the Godot CLI integration are **not** skipped when Godot is missing — they fail loudly.
- **Build and test**: `yarn build`, then `yarn test:run`. The full suite needs the dependencies installed in both the root and `site/`.
- **Windows PowerShell**: if `yarn` resolves to a blocked `.ps1` shim, use `yarn.cmd`. If the Corepack shim needs a download and dependencies are already installed, run the same scripts with `npm.cmd run build` and `npm.cmd run test:run`.
- **Regenerate Godot typings**: `yarn generate:godot-typings`
- **CLI entry**: `src/cli/index.ts` (binary `tstogd`)
- **Main converters**: `src/converter/ts-to-gd/`, `src/converter/gd-to-ts/`
- **Typings generation**: `src/typings/scenes.ts` (scene/script typings), `src/typings/godot-docs.ts` (Godot class typings from XML)

For anything else — file layout, implementation details, what's implemented — see [PROJECT.md](./PROJECT.md); edge cases are in the subsystem `AGENTS.md` files it lists.
