export class MyClass extends Node {
  test_strings() {
    let simple: string = "Hello, World!";
    let with_quotes: string = "He said \"hi\"";
    let concat = "Hello" + " " + "World";
    let template = `${concat}! === ${simple}`;
    // A template is several operands in GDScript, so it is grouped wherever
    // the code around it could take only one of them.
    let upper = `a${concat}b`.to_upper();
    let size = `${concat}`.length();
    let erased = (`a${concat}` as string)!.to_upper();
    let bang = `a${concat}`!.to_upper();
    let letter = `a${concat}`[0];
    let chained = `a${concat}`.to_upper().to_lower();
    let nested = `a${`b${concat}`.to_upper()}`;
    let plain = `abc`.to_upper();
    let equal = `a${concat}` === `b${concat}`;
    let joined = 'x' + `a${concat}`;
    let found = `a${concat}` in { ab: 1 };
    let formatted = gd.ops.rem(`%s${concat}`, [1]);
    let negated = !`a${concat}`;
    let cast = gd.as(`a${concat}`, String);
    let picked = simple ? `a${concat}` : `b${concat}`;
    let lazy = () => `a${concat}`;
    let listed = [`a${concat}`];
    let keyed = { [`a${concat}`]: `b${concat}` };
    let grouped = 'x' + (`a${concat}`);
    print(`a${concat}`);
    simple = `a${concat}`;
    let sn = StringName("my_action");
    let np = NodePath("Sprite2D/AnimationPlayer");
    let unique = this.get_node("%UniqueNode");
  }
}
