// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** Holds a pattern to be copied from or pasted into {@link TileMap}s. */
declare class TileMapPattern extends Resource {
  /** Returns the tile alternative ID of the cell at `coords`. */
  get_cell_alternative_tile(coords: Vector2i | Vector2): int;
  /** Returns the tile atlas coordinates ID of the cell at `coords`. */
  get_cell_atlas_coords(coords: Vector2i | Vector2): Vector2i;
  /** Returns the tile source ID of the cell at `coords`. */
  get_cell_source_id(coords: Vector2i | Vector2): int;
  /** Returns the size, in cells, of the pattern. */
  get_size(): Vector2i;
  /** Returns the list of used cell coordinates in the pattern. */
  get_used_cells(): Array<Vector2i>;
  /** Returns whether the pattern has a tile at the given coordinates. */
  has_cell(coords: Vector2i | Vector2): boolean;
  /** Returns whether the pattern is empty or not. */
  is_empty(): boolean;
  /** Remove the cell at the given coordinates. */
  remove_cell(coords: Vector2i | Vector2, update_size: boolean): void;
  /** Sets the tile identifiers for the cell at coordinates `coords`. See {@link TileMap.set_cell}. */
  set_cell(coords: Vector2i | Vector2, source_id?: int, atlas_coords?: Vector2i | Vector2, alternative_tile?: int): void;
  /** Sets the size of the pattern. */
  set_size(size: Vector2i | Vector2): void;
}

declare namespace TileMapPattern {
  export type DeepDuplicateMode = _GDNativeEnums.Resource.DeepDuplicateMode;
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}
