export class Match extends Node {
  x: unknown;
  TYPE_FLOAT = "float";
  TYPE_STRING = "string";
  TYPE_ARRAY = "array";

  test_expression_pattern() {
    gd.match(gd.typeof(this.x), [
      {
        match: this.TYPE_FLOAT,
        do: () => {
          print("float");
        },
      },
      {
        match: this.TYPE_STRING,
        do: () => {
          print("text");
        },
      },
      {
        match: this.TYPE_ARRAY,
        do: () => {
          print("array");
        },
      },
      (new_var) => ({
        match: new_var,
        do: () => {
          print("it's ", new_var);
        },
      }),
    ]);
  }

  test_wildcard() {
    switch (this.x) {
      case 1:
        print("It's one!");
      case 2:
        print("It's one times two!");
      default:
        print("It's not 1 or 2. I don't care to be honest.");
    }
  }

  test_bodyless_branches() {
    // A branch with no statement must not merge into the next one:
    // in the TS `switch` a `case` with no body under it falls through.
    // A `"""..."""` is a statement in GDScript but a comment in TS, so
    // branch 4 needs the `{}` too — and it spans lines, which a
    // per-line check reads as code from the second line on.
    switch (this.x) {
      case 1:
        {
        // only a comment
        }
      case 2:
        {
        }
      case 3:
        {
        // @gd.eval: @warning_ignore("unused_variable")
        }
      case 4:
        {
        /*
        a note
        over two lines
        */
        }
      case 5:
        print("five");
    }
  }

  test_match_pattern() {
    gd.match(this.x, [
      {
        match: [],
        do: () => {
          print("Empty array");
        },
      },
      {
        match: [1, 3, "test", null],
        do: () => {
          print("Very specific array");
        },
      },
      (start) => ({
        match: [start, undefined, "test"],
        do: () => {
          print("First element is ", start, ", and the last is \"test\"");
        },
      }),
      {
        match: [42, ...[]],
        do: () => {
          print("Open ended array");
        },
      },
      (x, y) => ({
        match: [x, y],
        when: y === x,
        do: () => {
          print("Point on line y = x");
        },
      }),
      (x, y) => ({
        match: [x, y],
        when: y === -x,
        do: () => {
          print("Point on line y = -x");
        },
      }),
      (age) => ({
        match: { name: "Dennis", age: age },
        do: () => {
          print("Dennis is ", age, " years old.");
        },
      }),
      {
        match: { name: undefined, age: undefined },
        do: () => {
          print("Has a name and an age, but it's not Dennis :(");
        },
      },
      {
        match: { key: "godotisawesome", ...{} },
        do: () => {
          print("I only checked for one entry and ignored the rest");
        },
      },
      {
        matchMany: [1, 2, 3],
        do: () => {
          print("It's 1 - 3");
        },
      },
      {
        matchMany: ["Sword", "Splash potion", "Fist"],
        do: () => {
          print("Yep, you've taken damage");
        },
      },
    ]);
  }
}
