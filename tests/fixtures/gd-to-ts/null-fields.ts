export class NullFields extends Node {
  // An untyped GD `var` is a Variant. Started at `null`, it still takes
  // anything later; started at an empty `[]` / `{}`, it is an Array / Dictionary.
  target: unknown = null;
  note: unknown = null;
  // set later
  static shared: unknown = null;
  typed: Node = null;

  guarded: unknown = gd.getset<unknown>({
    value: null,
    get: () => {
      return this.guarded;
    },
    set: (v) => {
      this.guarded = v;
    },
  });

  items: Array<any> = [];
  lookup: Dictionary = {};
  static registry: Dictionary = {};
  static pool: Array<any> = [];
  spaced: Array<any> = [];
  seeded = [1];

  _ready(): void {
    this.target = 1;
    this.target = "now a string";
    NullFields.shared = this;
    let local = null;
    local = 2;
    this.items.push_back(1);
    this.lookup["k"] = 2;
    this.lookup = {"hp": 10};
    NullFields.registry[this.name] = true;
    this.spaced.append("x");
    print(local, this.note, this.typed, this.guarded, this.items, this.lookup, this.spaced, this.seeded);
  }
}
