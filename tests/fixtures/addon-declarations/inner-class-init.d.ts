// AUTO-GENERATED — do not edit manually.
export declare namespace AddonInnerInit {
    class Item extends RefCounted {
        title: string;
        constructor(text: any, _hint?: string);
    }
    class Child extends Item {
        constructor(text: any, _min: any, _max: any);
    }
}
export declare class AddonInnerInit extends Node {
    make(): AddonInnerInit.Item;
}
