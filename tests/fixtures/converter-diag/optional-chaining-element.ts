// @godot-typings
// `?.[` stops at a missing value in TypeScript; GDScript has no such
// short-circuit, so it is rejected like `?.` on a property or call.
export class Foo extends Node {
  nest: Dictionary<string, Dictionary<string, int>> = {};
  list: Array<int> | null = null;

  test(k: string) {
    let inner = this.nest[k]?.[k];
    let first = this.list?.[0];
  }
}
