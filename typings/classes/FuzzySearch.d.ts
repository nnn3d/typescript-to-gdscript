// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** Provides fuzzy string searching and matching capabilities. */
declare class FuzzySearch extends RefCounted {
  /** Whether the query character casing should be matched exactly or not. */
  case_sensitive: boolean;
  /** Minimum score for filtering results returned by {@link search_all}. */
  filter_cutoff: float;
  /**
   * Biases the filtering cutoff score between the average score and max score. Value should be between `0` and `1`.
   */
  filter_factor: float;
  /**
   * If `true`, lower quality matches are not returned by {@link search_all}. The default filtering behavior is tuned to keep exact matches and reject significantly broken up matches. Setting this to `false` can potentially improve results when searching a small number of items.
   */
  filter_low_scores: boolean;
  /**
   * Maximum number of non-matched characters in the query before skipping a target as non-matching. This option is ignored if {@link use_exact_tokens} is `true`.
   */
  max_misses: int;
  /** Maximum number of results which can be returned by {@link search_all}. */
  max_results: int;
  /**
   * Number of leading characters to omit from matching. For example, this can be used to skip a common prefix such as `res://`.
   */
  start_offset: int;
  /**
   * If `true`, only targets which contain each token as a non-overlapping substring are returned. Gaps and missed characters are not considered valid matches, but {@link case_sensitive} is still used.
   */
  use_exact_tokens: boolean;
  set_case_sensitive(value: boolean): void;
  get_case_sensitive(): boolean;
  set_filter_cutoff(value: float): void;
  get_filter_cutoff(): float;
  set_filter_factor(value: float): void;
  get_filter_factor(): float;
  set_filter_low_scores(value: boolean): void;
  get_filter_low_scores(): boolean;
  set_max_misses(value: int): void;
  get_max_misses(): int;
  set_max_results(value: int): void;
  get_max_results(): int;
  set_start_offset(value: int): void;
  get_start_offset(): int;
  set_use_exact_tokens(value: boolean): void;
  get_use_exact_tokens(): boolean;

  /**
   * Searches the `target` for `query`, returning a {@link FuzzySearchMatch} instance on success or `null` otherwise.
   */
  search(query: string | NodePath, target: string | NodePath): FuzzySearchMatch | null;
  /**
   * Searches all of `targets` for `query` and returns up to the top {@link max_results} scoring values. The results are sorted by score in descending order. Low quality results are removed if {@link filter_low_scores} is `true`.
   */
  search_all(query: string | NodePath, targets: PackedStringArray | Array<unknown>): Array<FuzzySearchMatch>;
}

declare namespace FuzzySearch {
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}
