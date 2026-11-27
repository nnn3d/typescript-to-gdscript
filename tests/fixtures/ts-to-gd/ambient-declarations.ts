// Every `declare` form is type-only: TypeScript emits nothing for it, and
// neither does the converter.
declare global {
  interface AmbientFixtureShape {
    size: int;
  }
  const ambient_fixture_hook: () => void;
  function ambient_fixture_fn(x: int): int;
  class AmbientFixtureExt extends Node {
    ping(): void;
  }
}

declare const AMBIENT_FILE_LIMIT: int;
declare function ambient_file_fn(): void;
declare class AmbientFileClass {}
declare enum AmbientFileEnum {
  A,
  B,
}
export declare class AmbientExported extends Node {}

export declare namespace AmbientDecls {
  type Mode = int;
}

export namespace AmbientDecls {
  export const MAX = 3;
  export declare const EXTERNAL: int;
}

export class AmbientDecls extends Node {
  // A function value declared ambient names something GDScript provides,
  // so it is called by name, not through `.call()`.
  run(): void {
    ambient_fixture_hook();
  }
}
