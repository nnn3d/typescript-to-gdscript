// @godot-typings
export namespace EnumAccess {
  export enum Mode {
    IDLE,
  }

  export class Helper extends AnimationPlayer {}

  export const Aliased = Helper;
}

export class EnumAccess extends AnimationPlayer {
  static direct() {
    print(this.AnimationProcessCallback.ANIMATION_PROCESS_PHYSICS);
    print(EnumAccess.AnimationProcessCallback.ANIMATION_PROCESS_PHYSICS);
    print(this.Helper.AnimationProcessCallback.ANIMATION_PROCESS_PHYSICS);
  }

  player_class() {
    return AnimationPlayer;
  }

  test(other: typeof AnimationPlayer) {
    let player = AnimationPlayer;
    const fixed = AnimationPlayer;
    print(player.AnimationProcessCallback.ANIMATION_PROCESS_PHYSICS);
    print(fixed['AnimationProcessCallback'].ANIMATION_PROCESS_PHYSICS);
    print(other.AnimationProcessCallback.ANIMATION_PROCESS_PHYSICS);
    print(this.player_class().AnimationProcessCallback.ANIMATION_PROCESS_PHYSICS);

    print(player.ANIMATION_PROCESS_PHYSICS);
    print((AnimationPlayer).AnimationProcessCallback.ANIMATION_PROCESS_PHYSICS);
    print(Input.MouseMode.MOUSE_MODE_VISIBLE);
    print(Vector2.Axis.AXIS_X);

    const script = EnumAccess;
    print(script.Mode.IDLE);
  }

  shadow() {
    const EnumAccess = AnimationPlayer;
    print(EnumAccess.AnimationProcessCallback.ANIMATION_PROCESS_PHYSICS);
  }

  indexed() {
    print(AnimationPlayer['AnimationProcessCallback'].ANIMATION_PROCESS_PHYSICS);
  }

  singleton() {
    print(Input.ConnectFlags.CONNECT_DEFERRED);
    print(Engine.ConnectFlags.CONNECT_DEFERRED);

    const input = Input;
    print(input.ConnectFlags.CONNECT_DEFERRED);
    print(input.CONNECT_DEFERRED);
  }

  indexed_member() {
    print(Node.ProcessMode['PROCESS_MODE_DISABLED']);
    print(Input.MouseMode['MOUSE_MODE_VISIBLE']);
    print(Vector2['Axis']['AXIS_X']);
    print(Node['PROCESS_MODE_DISABLED']);
    print(EnumAccess.Mode['IDLE']);
  }

  computed_key(flag: bool) {
    const groups = flag ? 'AnimationProcessCallback' : 'AnimationMethodCallMode';
    print(AnimationPlayer[groups]);

    const mixed = flag ? 'AnimationProcessCallback' : 'ANIMATION_PROCESS_PHYSICS';
    print(AnimationPlayer[mixed]);

    const flat = flag ? 'ANIMATION_PROCESS_IDLE' : 'ANIMATION_PROCESS_PHYSICS';
    print(AnimationPlayer[flat]);
  }

  inner_class(other: typeof EnumAccess) {
    print(EnumAccess.Helper.AnimationProcessCallback.ANIMATION_PROCESS_PHYSICS);
    print(EnumAccess.Aliased.AnimationProcessCallback.ANIMATION_PROCESS_PHYSICS);

    const localOuter = EnumAccess;
    print(localOuter.Helper.AnimationProcessCallback.ANIMATION_PROCESS_PHYSICS);
    print(EnumAccess['Helper'].AnimationProcessCallback.ANIMATION_PROCESS_PHYSICS);
    print(localOuter.Aliased.AnimationProcessCallback.ANIMATION_PROCESS_PHYSICS);
    print(EnumAccess['Aliased'].AnimationProcessCallback.ANIMATION_PROCESS_PHYSICS);
    print(other.Helper.AnimationProcessCallback.ANIMATION_PROCESS_PHYSICS);
    print(EnumAccess['Helper'].AnimationProcessCallback['ANIMATION_PROCESS_PHYSICS']);
  }
}
