// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** Result returned by {@link FuzzySearch} containing match information. */
declare class FuzzySearchMatch extends RefCounted {
  /**
   * The original index of {@link target} in the provided array of targets when using {@link FuzzySearch.search_all} otherwise `-1`.
   */
  original_index: int;
  /**
   * Match score determined by {@link FuzzySearch}. Scores are not normalized and generally should not be directly compared between different queries.
   */
  score: int;
  /** Target string which was matched against. */
  target: string;
  set_original_index(value: int): void;
  get_original_index(): int;
  set_score(value: int): void;
  get_score(): int;
  set_target(value: string | NodePath): void;
  get_target(): string;

  /**
   * Returns each matched substring interval of {@link target}. The {@link Vector2i.x} component is the start of the interval and the {@link Vector2i.y} component is the length, corresponding to the arguments for {@link String.substr}.
   */
  get_matched_substrings(): Array<Vector2i>;
}

declare namespace FuzzySearchMatch {
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}
