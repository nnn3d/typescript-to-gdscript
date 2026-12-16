// @godot-typings
type Mode = _GDNativeEnums.AnimationPlayer.AnimationProcessCallback;

export class NativeEnumNamespace extends Node {
  test(mode: _GDNativeEnums.AnimationPlayer.AnimationProcessCallback) {
    print(mode, _GDNativeEnums.Input.MouseMode.MOUSE_MODE_VISIBLE);
    print('_GDNativeEnums');
  }

  local() {
    const _GDNativeEnums = { value: 1 };
    print(_GDNativeEnums.value);
  }
}
