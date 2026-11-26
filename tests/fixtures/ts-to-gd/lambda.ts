export class MyClass extends Node {
  any_arity: gd.AnyArity<(a: int, b: int) => int> = (a) => a;

  test_lambda() {
    let double = (x: int): int => x * 2;

    let numbers = [1, 2, 3];
    numbers.map((n: int): int => n * 2);
  }
}
