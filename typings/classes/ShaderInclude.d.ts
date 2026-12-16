// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** A snippet of shader code to be included in a {@link Shader} with `#include`. */
declare class ShaderInclude extends Resource {
  /**
   * Returns the code of the shader include file. The returned text is what the user has written, not the full generated code used internally.
   */
  code: string;
  set_code(value: string | NodePath): void;
  get_code(): string;
}

declare namespace ShaderInclude {
  export type DeepDuplicateMode = _GDNativeEnums.Resource.DeepDuplicateMode;
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}
