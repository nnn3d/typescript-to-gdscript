export namespace OptionalFields {
  export enum Mode {
    IDLE,
    BUSY,
  }
  export class Inner extends RefCounted {
    count?: int;
  }
}

export class OptionalFields<T, N extends Node = Node> extends Node {
  // An unset `?` field is `null`, as `T | null` is: a class keeps its type,
  // a value type can't hold `null` and goes out untyped.
  speed?: float;
  flag?: boolean;
  label?: 'a' | 'b';
  scores?: int[];
  table?: Dictionary<string, int>;
  offset?: Vector2;
  key?: Key;
  mode?: OptionalFields.Mode;
  on_done?: () => void;
  with_default?: int = 5;
  @exports exported?: Color;
  @export_range(0, 10) level?: int;
  static shared?: Vector2;
  target?: Node2D;
  inner?: OptionalFields.Inner;
  variant?: Variant;
  nullable_target?: Node2D | null;

  // Types GDScript doesn't have are dropped, as they are without `?`.
  nullable?: int | null;
  hit?: { damage: int };
  anything?: unknown;
  item?: T;
  items?: T[];
  node?: N;
  @exports exported_nullable?: int | null;

  place(at: Node2D | null = null, speed: float | null = 5) {}

  // An argument may not be `undefined`: `gd.orNull` tells TypeScript it is
  // the `null` GDScript passes, so `speed` gets `null`, not 5.
  pass_on() {
    this.place(gd.orNull(this.target), gd.orNull(this.speed));
  }

  // It groups its argument, as the call does in TypeScript.
  choose(on: boolean) {
    print(gd.orNull(on ? this.target : this.nullable_target) === null);
    const at = gd.orNull(on ? this.target : this.nullable_target)!.position;
    print(gd.orNull(on ? this.target : this.nullable_target));
    print(gd.is(gd.orNull(on ? this.speed : this.nullable), float));
  }

  async later() {
    await this.get_tree().process_frame;
    return this.target;
  }

  // `await` takes the call chain after it in GDScript.
  async chain() {
    const at = gd.orNull(await this.later())!.position;
    print(gd.orNull(await this.later()) instanceof Node2D);
  }
}
