export namespace InnerClassInit {
  export class Item extends RefCounted {
    count = 0;
    constructor(start, step = 1) {
      this.count = start + step;
    }
  }
  export class Child extends Item {
    constructor(start) {
      super(start);
    }
  }
}

export class InnerClassInit extends Node {
  make() {
    return new InnerClassInit.Item(1);
  }
}
