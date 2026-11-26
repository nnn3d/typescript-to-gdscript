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

  f: typeof this.e = gd.getset({
    value: this.e,
    get: () => {
      return this.f;
    },
    set: null,
  });

  // The type is what the getter returns, which is the value's only when the
  // getter returns the field itself.

  g: unknown = gd.getset<unknown>({
    value: this.e,
    get: () => {
      return "text";
    },
    set: null,
  });

  h: int = gd.getset({
    value: 5,
    get: this.get_h,
    set: null,
  });

  i: string = gd.getset({
    get: this.get_i,
    set: null,
  });

  k: string = gd.getset({
    get: this.get_i,
    set: this.set_i,
  });

  m: unknown = gd.getset<unknown>({
    get: this.get_untyped,
    set: null,
  });

  n: typeof this.e = gd.getset({
    value: this.e,
    get: null,
    set: (value) => {
      this.n = value;
    },
  });

  get_c(): int {
    return 10;
  }

  set_c(v: int) {
  }

  get_h(): int {
    return 1;
  }

  get_i(): string {
    return "";
  }

  set_i(v: string) {
  }

  get_untyped() {
    return 1;
  }
}
