export class MyClass extends Node {
  scores: int[] = [];
  names: Array<string> = [];
  nodes: Array<Node2D> = [];

  // GDScript has no nested typed collections.
  rows: int[][] = [];
  cubes: Array<Array<int[]>> = [];
  by_name: Record<string, int[]> = {};
  by_id: Dictionary<int, string[]> = Dictionary<int, string[]>();
  records: Record<string, int>[] = [];
  maps: Dictionary<string, int>[] = [];

  grid(table: string[][]): Node[][] {
    let cell: string[] = table[0];
    return [];
  }

  test_arrays() {
    let numbers = [1, 2, 3, 4, 5];
    let first = numbers[0];
    let length = numbers.size();

    numbers.append(6);
    numbers.remove_at(0);

    for (let n of numbers) {
      print(n);
    }
  }

  total(values: Array<float>): float {
    let sum = 0.0;
    for (const v of values) sum += v;
    return sum;
  }

  test_dictionaries() {
    let dict: { name: string; health: int; alive: boolean; score?: int } = {
      name: "Player",
      health: 100,
      alive: true,
    };
    let player_name = dict["name"];

    dict["score"] = 9001;
  }

  // A plain Dictionary holds any keys; reads become .get() as for any dictionary
  test_untyped_dictionary() {
    let stats: Dictionary = { hp: 10 };
    stats["mp"] = 5;
    let hp = stats["hp"];
    let mp = stats.mp;
    stats = { hp: 0, dead: true };
    print(hp, mp, stats);
  }

  // Keys of any type, typed values: reads become .get() too
  test_any_key_dictionary(n: Node) {
    let scores: Dictionary<unknown, int> = { a: 1 };
    scores["b"] = 2;
    let a = scores["a"];
    let fromNode = scores.get(n);
    print(a, fromNode);
  }
}
