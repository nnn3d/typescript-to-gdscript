// No `export class`, so nothing becomes the script and code here would be
// dropped. Imports, types and `declare` emit nothing anyway.
export interface Shape {
  size: int;
}
export type Id = int;
declare const AMBIENT_NO_SCRIPT: int;
export declare class Ghost extends Node {}

export namespace Ghost {
  export const MAX = 3;
}

class Helper extends Node {}
