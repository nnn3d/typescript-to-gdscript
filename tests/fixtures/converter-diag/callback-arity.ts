// @godot-typings
export type Handler = gd.AnyArity<(a: int, b: string) => int>;

export interface Config {
  on?: { [name: string]: Handler };
  entry?: Handler;
}

export interface Handlers {
  on_hit: (amount: int, from: string) => void;
}

// GDScript calls a Callable with exactly the arguments it is given: an extra
// one is a runtime error, where TypeScript lets a function ignore it. A `//!`
// line is an error: what the function takes, what it is called with.
export class CallbackArity extends Node {
  one: Signal<[int]> = gd.signal<[int]>();
  two: Signal<[a: int, b: string]> = gd.signal<[a: int, b: string]>();
  none: Signal<[]> = gd.signal<[]>();
  anything: Signal = gd.signal<any[]>();

  field: (a: int, b: int) => int = (a) => a; //! 1 2
  optional: (a: int, b?: int) => int = (a) => a; //! 1 2
  full: (a: int, b?: int) => int = (a, b = 1) => a + b;
  nullable: ((a: int) => void) | null = () => {}; //! 0 1

  on_none() {}
  on_one(a: int) {}
  on_two(a: int, b: string) {}
  on_optional(a: int, b: string = '') {}
  on_rest(...args: any[]) {}
  on_tuple_rest(...args: [int]) {}
  on_one_rest(a: int, ...args: any[]) {}
  static on_static() {}

  take(cb: (a: int, b: int) => int) {}
  take_rest(cb: (a: int, ...rest: string[]) => void) {}
  take_any(cb: (...args: any[]) => void) {}
  take_callable(cb: Callable) {}
  take_handlers(h: Handlers) {}
  take_list(list: Array<(a: int) => void>) {}
  take_default(cb: (a: int) => void = () => {}) {} //! 0 1
  take_union(cb: (() => int) | ((a: int, b: int) => int)) {}
  take_mixed(cb: int | ((a: int) => int)) {}
  take_or_callable(cb: ((a: int) => void) | Callable) {}
  take_generic<A extends any[]>(cb: (...args: A) => void, ...args: A) {}
  take_fn<F extends (...args: any[]) => any>(cb: F): F {
    return cb;
  }

  make(): (a: int) => int {
    return () => 1; //! 0 1
  }
  make_lambda(): () => (a: int) => int {
    return () => () => 1; //! 0 1
  }

  lambdas() {
    this.one.connect(() => {}); //! 0 1
    this.one.connect((a) => print(a));
    this.one.connect((a, b = 1) => print(a, b));
    this.one.connect((a?: int) => {});
    this.one.connect((...args: any[]) => print(args));
    this.two.connect((a) => print(a)); //! 1 2
    this.two.connect((a, ...rest: any[]) => print(a, rest));
    this.two.connect((a, b) => print(a, b));
    this.none.connect(() => {});
    this.none.connect((a = 1) => print(a));
    this.anything.connect(() => {});
    this.one.connect(function () {}); //! 0 1
    this.one.connect(async () => {}); //! 0 1
    this.one.connect(() => {}, 1); //! 0 1
    [1, 2].map(() => 7); //! 0 1
    [1, 2].map((a) => a);
    [1, 2].sort_custom((a) => a > 1); //! 1 2
    [1, 2].reduce((acc) => acc, 0); //! 1 2
    this.create_tween().tween_callback(() => {});
    this.take((a) => a); //! 1 2
    this.take((a, b) => a + b);
    this.take((a, b, c = 1) => a + b + c);
    this.take((...args: int[]) => args[0]);
    this.take((a, ...rest: int[]) => a + rest[0]);
    this.take_rest(() => {}); //! 0 1
    this.take_rest((a) => print(a));
    this.take_any(() => {});
    this.take_callable(() => {});
    this.take_union(() => 1);
    this.take_union((a, b) => a + b);
    this.take_mixed(() => 1); //! 0 1
    this.take_mixed((a) => a);
    this.take_or_callable(() => {});
    this.take_generic((a: int) => print(a), 1);
    this.take_fn(() => 1);
    this.take_handlers({ on_hit: (amount) => print(amount) }); //! 1 2
    this.take_handlers({ on_hit: (amount, from) => print(amount, from) });
    this.take_list([(a) => print(a), () => {}]); //! 0 1
    this.field = (a) => a; //! 1 2
    this.field = this.is_inside_tree() ? (a) => a : (a, b) => b; //! 1 2
    this.take(((a) => a)); //! 1 2
    this.take(((a: int) => a)!); //! 1 2
    this.take(((a: int) => a) as any);
    let untyped = () => 1;
    let local: (a: int) => int = untyped; //! 0 1
    let inferred = (a: int) => a;
    local = inferred;
    print(untyped(), local(1));
  }

  references() {
    this.one.connect(this.on_none); //! 0 1
    this.one.connect(this.on_one);
    this.one.connect(this.on_optional);
    this.one.connect(this.on_rest);
    this.one.connect(this.on_tuple_rest);
    this.one.connect(this.on_one_rest);
    this.one.connect(CallbackArity.on_static); //! 0 1
    this.two.connect(this.on_one); //! 1 2
    this.two.connect(this.on_two);
    this.two.connect(this.on_optional);
    this.two.connect(this.on_one_rest);
    this.one.disconnect(this.on_none); //! 0 1
    this.take_any(this.on_none);
    this.take_callable(this.on_none);
    let callable: Callable = this.on_none;
    this.take_callable(callable);
  }

  binding() {
    this.none.connect(this.on_one.bind(1));
    this.one.connect(this.on_one.bind(1)); //! 0 1
    this.one.connect(this.on_two.bind('x'));
    this.one.connect(this.on_optional.bind('x'));
    this.none.connect(this.on_two.bind(1, 'x'));
    this.one.connect(((a: int, tag: string) => print(a, tag)).bind('x'));
    this.on_none.bind(1); //! 0 1
    // @ts-expect-error more than it takes
    this.on_one.bind(1, 2); //! 1 2
    this.on_one_rest.bind(1, 2, 3);
    this.on_optional.bind(1, 'x');
    this.on_optional.bind(1);
    this.on_rest.bind(1);
    (() => {}).bind(1); //! 0 1
    this.on_none.bindv([1]); //! 0 1
    this.one.connect(this.on_none.unbind(1));
    this.one.connect((() => {}).unbind(1));
    this.two.connect(this.on_one.unbind(1));
    this.two.connect((() => {}).unbind(2));
    this.two.connect((() => {}).unbind(1)); //! 1 2
    this.two.connect(this.on_optional.unbind(1));
    this.one.connect(this.on_rest.unbind(1));
    this.one.connect(this.on_one.bind(5).unbind(1));
    this.none.connect(this.on_none.unbind(1).bind(5));
    // @ts-expect-error `a` is still required
    this.one.connect(this.on_optional.unbind(1));
    let n: int = 1;
    this.one.connect(this.on_none.unbind(n));
  }

  none_handler: gd.AnyArity<() => void> = () => {};
  optional_handler: gd.AnyArity<(a?: int) => void> = () => {};
  take_handler(h: Handler) {}
  take_config(c: Config) {}
  take_optional_handler(h?: Handler) {}

  unbind_either(either: (() => void) | ((a: int) => void)) {
    this.two.connect(either.unbind(1));
  }

  // The caller of an AnyArity reads `get_argument_count()` first.
  any_arity(handler: Handler) {
    this.take_handler(() => 1);
    this.take_handler((a) => a);
    this.take_handler((a, b) => a + b.length());
    this.take_handler((a, b, c = 1) => a + c);
    this.take_optional_handler(() => 1);
    this.take_config({ entry: () => 1, on: { hit: (a) => a } });
    // @ts-expect-error requires more than it is called with
    this.take_handler((a: int, b: string, c: int) => c);
    // @ts-expect-error the parameter types are checked
    this.take_handler((a: string) => 1);
    // @ts-expect-error so is the result
    this.take_handler(() => 'x');

    this.take_handler(handler);
    this.take_callable(handler);
    this.take_any(handler);
    let callable = handler as Callable;
    if (callable.get_argument_count() === 1) callable.call(1);
    // Nothing says how many arguments it takes.
    this.two.connect(handler); //? 2
    this.one.connect(handler.bind('x')); //? 2
    handler(1, 'x'); //? 2
    handler.call(1, 'x'); //? 2
    this.none_handler();
    this.optional_handler();
    this.optional_handler(1); //? 1
  }

  // Not a Callable in the output.
  got: int = gd.getset<int>({ value: 1, get: () => 1, set: () => {} });
}
