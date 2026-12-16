// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** An optimized translation. */
declare class OptimizedTranslation extends Translation {
  /**
   * Generates and sets an optimized translation from the given {@link Translation} resource. Returns `true` if successful.
   * **Note:** Messages in `from` should not use context or plural forms.
   * **Note:** This method is intended to be used in the editor. It does nothing when called from an exported project.
   */
  generate(from_: Translation): boolean;
}

declare namespace OptimizedTranslation {
  export type DeepDuplicateMode = _GDNativeEnums.Resource.DeepDuplicateMode;
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}
