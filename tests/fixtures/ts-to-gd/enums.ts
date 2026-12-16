export namespace MyClass {
  export enum Direction { UP, DOWN, LEFT, RIGHT }
  export enum State { IDLE, WALKING, RUNNING = 5 }

  export class Weapon extends Node {
    damage: int = 10;
  }
}

export class MyClass extends Node {
  current_direction: int = 0;
  current_state: int = 0;
  mouse_mode: Input.MouseMode = Input.MouseMode.MOUSE_MODE_VISIBLE;

  set_direction(dir: int) {
    this.current_direction = dir;
    return bool(MyClass.Direction.LEFT || MyClass.State.IDLE);
  }

  test_typed(s: MyClass.State, w: MyClass.Weapon) {
    let state: MyClass.State = MyClass.State.IDLE;
  }

  test_native_enum(player: AnimationPlayer): int {
    player.set_process_callback(AnimationPlayer.AnimationProcessCallback.ANIMATION_PROCESS_PHYSICS);
    return player.ANIMATION_PROCESS_PHYSICS;
  }

  test_native_enum_types(
    mode: AnimationPlayer.AnimationProcessCallback,
    inherited: AnimationPlayer.AnimationCallbackModeProcess,
    flags: Engine.ConnectFlags,
    axis: Vector2.Axis,
  ): AnimationPlayer.AnimationProcessCallback[] {
    let modes: AnimationPlayer.AnimationProcessCallback[] = [mode];
    return modes;
  }

  optional(mode?: Node.ProcessMode, axis?: Vector2.Axis, state?: MyClass.State, target?: Node) {
    if (mode != null) this.process_mode = mode;
  }
}
