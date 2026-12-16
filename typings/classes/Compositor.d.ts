// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** Stores attributes used to customize how a Viewport is rendered. */
declare class Compositor extends Resource {
  /**
   * The custom {@link CompositorEffect}s that are applied during rendering of viewports using this compositor.
   */
  compositor_effects: Array<CompositorEffect>;
  set_compositor_effects(value: Array<CompositorEffect>): void;
  get_compositor_effects(): Array<CompositorEffect>;
}

declare namespace Compositor {
  export type DeepDuplicateMode = _GDNativeEnums.Resource.DeepDuplicateMode;
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}
