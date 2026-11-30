// `WeakRef<T>` is TS-only: the type argument types `get_ref()` and is erased
// in GDScript, where WeakRef takes none.
export class WeakRefs extends Node {
  target_ref: WeakRef<Node2D> | null = null;
  any_ref: WeakRef | null = null;

  track(target: Node2D): WeakRef<Node2D> {
    const ref: WeakRef<Node2D> = weakref(target);
    this.target_ref = ref;
    return ref;
  }

  get_target(): Node2D | null {
    if (this.target_ref === null) {
      return null;
    }
    return this.target_ref.get_ref();
  }
}
