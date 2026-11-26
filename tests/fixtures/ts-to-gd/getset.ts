// `Color` here is the USER's, not Godot's. Both the written
// annotation and the `value:`-inferred one must drop it rather than
// claim Godot's Color for a Dictionary.
type Color = { r: float };

export class GetsetTest extends Node {
  get a(): int {
    return this.a;
  }

  set a(value: int) {
    this.a = value;
  }

  b: int = gd.getset({
    value: 10,
    get: () => {
      return this.b;
    },
    set: (value) => {
      this.b = value;
    },
  });

  c: int = gd.getset({
    get: this.get_c,
    set: this.set_c,
  });

  get d(): int {
    return this.d;
  }

  set d(value: int) {
    this.d = value;
  }

  get e(): int {
    return this.e;
  }

  set e(value: int) {
    this.e = value;
  }

  f: any = gd.getset({
    value: this.e,
    get: () => {
      return this.f;
    },
    set: null,
  });

  g: int = gd.getset({
    get: null,
    set: (value) => {
      this.g = value;
    },
  });

  get h(): int {
    return this.h;
  }

  set h(value: int) {
  }

  i: int = gd.getset({
    get: () => {
      return this.i;
    },
    set: (value) => {
    },
  });

  points: int[] = [];

  j: any = gd.getset({
    value: this.points,
    get: () => {
      return this.j;
    },
    set: null,
  });

  names: string[] = [];

  k: any = gd.getset({
    value: this.names,
    get: () => {
      return this.k;
    },
    set: null,
  });

  tint: Color = { r: 1.0 };

  l: any = gd.getset({
    value: this.tint,
    get: () => {
      return this.l;
    },
    set: null,
  });

  // A default with function references: the setter doesn't run for it.
  m: int = gd.getset({
    value: 5,
    get: this.get_c,
    set: this.set_c,
  });

  // A written type that GDScript has no name for stays untyped: the value's
  // type is not the getter's. This is what GD-to-TS writes for such a getter.
  o: unknown = gd.getset<unknown>({
    value: this.e,
    get: () => {
      return 'text';
    },
    set: null,
  });

  // With no written type, the value gives the type only when the getter
  // returns the field.
  p = gd.getset({
    value: 5,
    get: () => {
      return 2.5;
    },
    set: null,
  });

  // What GD-to-TS writes for `var r = e` with a getter returning the field:
  // `typeof` is resolved, and the `int` behind it reads as `float`.
  r: typeof this.e = gd.getset({
    value: this.e,
    get: () => {
      return this.r;
    },
    set: null,
  });

  // `typeof` names the type of an expression, which a value type `| null`
  // has none for in GDScript.
  maybe: int | null = null;

  q: typeof this.maybe = gd.getset({
    value: this.maybe,
    get: () => {
      return this.q;
    },
    set: null,
  });

  get_c(): int {
    return 10;
  }

  set_c(v: int) {
  }
}
