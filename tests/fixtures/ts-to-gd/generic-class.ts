export class GenericClass<T, E extends String = String, N extends Node = Node> extends RefCounted {
  static COUNT: int = 0;

  changed = gd.signal<[value: T]>();

  item!: T;
  context!: Readonly<T>;
  node: N | null = null;
  list: T[] = [];
  nodes: Array<N> = [];
  other: GenericClass<T, E> | null = null;
  others: GenericClass<T, E>[] = [];
  handler!: (value: T) => E;

  static make<Q extends Node>(q: Q): Q {
    return q;
  }

  static create(): GenericClass<int> {
    return new GenericClass<int>();
  }

  map<R>(fn: (value: T) => R): R {
    return fn(this.item);
  }

  swap(value: T, node: N): T {
    const old: T = this.item;
    this.item = value;
    this.node = node;
    return old;
  }

  pair(other: GenericClass<T, E>): GenericClass<T, E> {
    return other;
  }
}
