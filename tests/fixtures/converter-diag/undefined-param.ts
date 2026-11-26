// @godot-typings
export namespace Foo {
  export class Helper extends RefCounted {
    constructor(x: int = 10) {
      super();
    }
  }
  export class Base extends RefCounted {
    constructor(x: int | null = 10) {
      super();
    }
  }
  export class Sub extends Base {
    constructor(c?: int) {
      super(c);
    }
  }
  export class Wrapped extends Base {
    constructor(c?: int) {
      super(gd.orNull(c));
    }
  }
}

export class Foo extends Node {
  count?: number;
  other?: Foo;
  flag?: boolean;
  hit = gd.signal<[amount?: int]>();
  lost = gd.signal<[target?: Foo | null]>();
  scale(x = 10) {}
  pick(x: number | null = 5) {}
  optional(x?: number) {}

  // Reported where the parameter takes `null` (`gd.orNull` fits).
  takes_null(cb: (x: unknown) => void, f: any) {
    this.pick(this.count);
    print(this.other);
    is_instance_valid(this.other);
    cb(this.count);
    f(this.count);
    this.lost.emit(this.other);
  }

  // And where it does not (only narrowing fits).
  no_null() {
    this.scale(this.count);
    this.optional(this.count);
    new Foo.Helper(this.count);
    this.add_child(this, this.flag);
    this.hit.emit(this.count);
    this.scale.bind(this.count);
  }

  // Not reported: `gd.orNull`, a narrowed value.
  fixed() {
    this.pick(gd.orNull(this.count));
    print(gd.orNull(this.other));
    if (this.count != null) this.scale(this.count);
    // @ts-expect-error -- one argument
    gd.orNull(this.count, 1);
  }

  test(a: undefined) {}
  test2(a: number | undefined) {}
  test3(v?: number) {
    let v2 = v;
    this.scale(v);
    this.scale(v2);
  }
}
