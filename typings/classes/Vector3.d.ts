// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** A 3D vector using floating-point coordinates. */
declare interface Vector3 {
  /** The vector's X component. Also accessible by using the index position `[0]`. */
  x: float;
  /** The vector's Y component. Also accessible by using the index position `[1]`. */
  y: float;
  /** The vector's Z component. Also accessible by using the index position `[2]`. */
  z: float;

  /** Returns a new vector with all components in absolute values (i.e. positive). */
  abs(): Vector3;
  /** Returns the unsigned minimum angle to the given vector, in radians. */
  angle_to(to: Vector3 | Vector3i): float;
  /**
   * Returns the derivative at the given `t` on the Bézier curve (https://en.wikipedia.org/wiki/B%C3%A9zier_curve) defined by this vector and the given `control_1`, `control_2`, and `end` points.
   */
  bezier_derivative(control_1: Vector3 | Vector3i, control_2: Vector3 | Vector3i, end: Vector3 | Vector3i, t: float): Vector3;
  /**
   * Returns the point at the given `t` on the Bézier curve (https://en.wikipedia.org/wiki/B%C3%A9zier_curve) defined by this vector and the given `control_1`, `control_2`, and `end` points.
   */
  bezier_interpolate(control_1: Vector3 | Vector3i, control_2: Vector3 | Vector3i, end: Vector3 | Vector3i, t: float): Vector3;
  /**
   * Returns the vector "bounced off" from a plane defined by the given normal `n`.
   * **Note:** {@link bounce} performs the operation that most engines and frameworks call `reflect()`.
   */
  bounce(n: Vector3 | Vector3i): Vector3;
  /** Returns a new vector with all components rounded up (towards positive infinity). */
  ceil(): Vector3;
  /**
   * Returns a new vector with all components clamped between the components of `min` and `max`, by running {@link @GlobalScope.clamp} on each component.
   */
  clamp(min: Vector3 | Vector3i, max: Vector3 | Vector3i): Vector3;
  /**
   * Returns a new vector with all components clamped between `min` and `max`, by running {@link @GlobalScope.clamp} on each component.
   */
  clampf(min: float, max: float): Vector3;
  /**
   * Returns the cross product of this vector and `with`.
   * This returns a vector perpendicular to both this and `with`, which would be the normal vector of the plane defined by the two vectors. As there are two such vectors, in opposite directions, this method returns the vector defined by a right-handed coordinate system. If the two vectors are parallel this returns an empty vector, making it useful for testing if two vectors are parallel.
   */
  cross(with_: Vector3 | Vector3i): Vector3;
  /**
   * Performs a cubic interpolation between this vector and `b` using `pre_a` and `post_b` as handles, and returns the result at position `weight`. `weight` is on the range of `0.0` to `1.0`, representing the amount of interpolation.
   */
  cubic_interpolate(b: Vector3 | Vector3i, pre_a: Vector3 | Vector3i, post_b: Vector3 | Vector3i, weight: float): Vector3;
  /**
   * Performs a cubic interpolation between this vector and `b` using `pre_a` and `post_b` as handles, and returns the result at position `weight`. `weight` is on the range of `0.0` to `1.0`, representing the amount of interpolation.
   * It can perform smoother interpolation than {@link cubic_interpolate} by the time values.
   */
  cubic_interpolate_in_time(b: Vector3 | Vector3i, pre_a: Vector3 | Vector3i, post_b: Vector3 | Vector3i, weight: float, b_t: float, pre_a_t: float, post_b_t: float): Vector3;
  /**
   * Returns the normalized vector pointing from this vector to `to`.
   * `a.direction_to(b)` is equivalent to `(b - a).normalized()`. See also {@link normalized}.
   */
  direction_to(to: Vector3 | Vector3i): Vector3;
  /**
   * Returns the squared Euclidean distance (https://en.wikipedia.org/wiki/Euclidean_distance) between this vector and `to`.
   * This method runs faster than {@link distance_to}, so prefer it if you need to compare vectors or need the squared distance for some formula.
   */
  distance_squared_to(to: Vector3 | Vector3i): float;
  /**
   * Returns the Euclidean distance (https://en.wikipedia.org/wiki/Euclidean_distance) between this vector and `to`.
   */
  distance_to(to: Vector3 | Vector3i): float;
  /**
   * Returns the dot product of this vector and `with`. This can be used to compare the angle between two vectors. For example, this can be used to determine whether an enemy is facing the player.
   * The dot product will be `0` for a right angle (90 degrees), greater than 0 for angles narrower than 90 degrees and lower than 0 for angles wider than 90 degrees.
   * When using unit (normalized) vectors, the result will always be between `-1.0` (180 degree angle) when the vectors are facing opposite directions, and `1.0` (0 degree angle) when the vectors are aligned.
   * **Note:** `a.dot(b)` is equivalent to `b.dot(a)`.
   */
  dot(with_: Vector3 | Vector3i): float;
  /** Returns a new vector with all components rounded down (towards negative infinity). */
  floor(): Vector3;
  /** Returns the inverse of the vector. This is the same as `Vector3(1.0 / v.x, 1.0 / v.y, 1.0 / v.z)`. */
  inverse(): Vector3;
  /**
   * Returns `true` if this vector and `to` are approximately equal, by running {@link @GlobalScope.is_equal_approx} on each component.
   */
  is_equal_approx(to: Vector3 | Vector3i): boolean;
  /**
   * Returns `true` if this vector is finite, by calling {@link @GlobalScope.is_finite} on each component.
   */
  is_finite(): boolean;
  /** Returns `true` if the vector is normalized, i.e. its length is approximately equal to 1. */
  is_normalized(): boolean;
  /**
   * Returns `true` if this vector's values are approximately zero, by running {@link @GlobalScope.is_zero_approx} on each component.
   * This method is faster than using {@link is_equal_approx} with one value as a zero vector.
   */
  is_zero_approx(): boolean;
  /** Returns the length (magnitude) of this vector. */
  length(): float;
  /**
   * Returns the squared length (squared magnitude) of this vector.
   * This method runs faster than {@link length}, so prefer it if you need to compare vectors or need the squared distance for some formula.
   */
  length_squared(): float;
  /**
   * Returns the result of the linear interpolation between this vector and `to` by amount `weight`. `weight` is on the range of `0.0` to `1.0`, representing the amount of interpolation.
   */
  lerp(to: Vector3 | Vector3i, weight: float): Vector3;
  /**
   * Returns the vector with a maximum length by limiting its length to `length`. If the vector is non-finite, the result is undefined.
   */
  limit_length(length?: float): Vector3;
  /**
   * Returns the component-wise maximum of this and `with`, equivalent to `Vector3(maxf(x, with.x), maxf(y, with.y), maxf(z, with.z))`.
   */
  max(with_: Vector3 | Vector3i): Vector3;
  /**
   * Returns the axis of the vector's highest value. See `AXIS_*` constants. If all components are equal, this method returns {@link AXIS_X}.
   */
  max_axis_index(): int;
  /**
   * Returns the component-wise maximum of this and `with`, equivalent to `Vector3(maxf(x, with), maxf(y, with), maxf(z, with))`.
   */
  maxf(with_: float): Vector3;
  /**
   * Returns the component-wise minimum of this and `with`, equivalent to `Vector3(minf(x, with.x), minf(y, with.y), minf(z, with.z))`.
   */
  min(with_: Vector3 | Vector3i): Vector3;
  /**
   * Returns the axis of the vector's lowest value. See `AXIS_*` constants. If all components are equal, this method returns {@link AXIS_Z}.
   */
  min_axis_index(): int;
  /**
   * Returns the component-wise minimum of this and `with`, equivalent to `Vector3(minf(x, with), minf(y, with), minf(z, with))`.
   */
  minf(with_: float): Vector3;
  /**
   * Returns a new vector moved toward `to` by the fixed `delta` amount. Will not go past the final value.
   */
  move_toward(to: Vector3 | Vector3i, delta: float): Vector3;
  /**
   * Returns the result of scaling the vector to unit length. Equivalent to `v / v.length()`. Returns `(0, 0, 0)` if `v.length() == 0`. See also {@link is_normalized}.
   * **Note:** This function may return incorrect values if the input vector length is near zero.
   */
  normalized(): Vector3;
  /**
   * Returns the octahedral-encoded (oct32) form of this {@link Vector3} as a {@link Vector2}. Since a {@link Vector2} occupies 1/3 less memory compared to {@link Vector3}, this form of compression can be used to pass greater amounts of {@link normalized} {@link Vector3}s without increasing storage or memory requirements. See also {@link octahedron_decode}.
   * **Note:** {@link octahedron_encode} can only be used for {@link normalized} vectors. {@link octahedron_encode} does *not* check whether this {@link Vector3} is normalized, and will return a value that does not decompress to the original value if the {@link Vector3} is not normalized.
   * **Note:** Octahedral compression is *lossy*, although visual differences are rarely perceptible in real world scenarios.
   */
  octahedron_encode(): Vector2;
  /** Returns the outer product with `with`. */
  outer(with_: Vector3 | Vector3i): Basis;
  /**
   * Returns a vector composed of the {@link @GlobalScope.fposmod} of this vector's components and `mod`.
   */
  posmod(mod: float): Vector3;
  /**
   * Returns a vector composed of the {@link @GlobalScope.fposmod} of this vector's components and `modv`'s components.
   */
  posmodv(modv: Vector3 | Vector3i): Vector3;
  /**
   * Returns a new vector resulting from projecting this vector onto the given vector `b`. The resulting new vector is parallel to `b`. See also {@link slide}.
   * **Note:** If the vector `b` is a zero vector, the components of the resulting new vector will be {@link @GDScript.NAN}.
   */
  project(b: Vector3 | Vector3i): Vector3;
  /**
   * Returns the result of reflecting the vector through a plane defined by the given normal vector `n`.
   * **Note:** {@link reflect} differs from what other engines and frameworks call `reflect()`. In other engines, `reflect()` returns the result of the vector reflected by the given plane. The reflection thus passes through the given normal. While in Godot the reflection passes through the plane and can be thought of as bouncing off the normal. See also {@link bounce} which does what most engines call `reflect()`.
   */
  reflect(n: Vector3 | Vector3i): Vector3;
  /**
   * Returns the result of rotating this vector around a given axis by `angle` (in radians). The axis must be a normalized vector. See also {@link @GlobalScope.deg_to_rad}.
   */
  rotated(axis: Vector3 | Vector3i, angle: float): Vector3;
  /**
   * Returns a new vector with all components rounded to the nearest integer, with halfway cases rounded away from zero.
   */
  round(): Vector3;
  /**
   * Returns a new vector with each component set to `1.0` if it's positive, `-1.0` if it's negative, and `0.0` if it's zero. The result is identical to calling {@link @GlobalScope.sign} on each component.
   */
  sign(): Vector3;
  /**
   * Returns the signed angle to the given vector, in radians. The sign of the angle is positive in a counter-clockwise direction and negative in a clockwise direction when viewed from the side specified by the `axis`.
   */
  signed_angle_to(to: Vector3 | Vector3i, axis: Vector3 | Vector3i): float;
  /**
   * Returns the result of spherical linear interpolation between this vector and `to`, by amount `weight`. `weight` is on the range of 0.0 to 1.0, representing the amount of interpolation.
   * This method also handles interpolating the lengths if the input vectors have different lengths. For the special case of one or both input vectors having zero length, this method behaves like {@link lerp}.
   */
  slerp(to: Vector3 | Vector3i, weight: float): Vector3;
  /**
   * Returns a new vector resulting from sliding this vector along a plane with normal `n`. The resulting new vector is perpendicular to `n`, and is equivalent to this vector minus its projection on `n`. See also {@link project}.
   * **Note:** The vector `n` must be normalized. See also {@link normalized}.
   */
  slide(n: Vector3 | Vector3i): Vector3;
  /**
   * Returns a new vector with each component snapped to the nearest multiple of the corresponding component in `step`. This can also be used to round the components to an arbitrary number of decimals.
   */
  snapped(step: Vector3 | Vector3i): Vector3;
  /**
   * Returns a new vector with each component snapped to the nearest multiple of `step`. This can also be used to round the components to an arbitrary number of decimals.
   */
  snappedf(step: float): Vector3;

  // Operator overloads
  [__ops_ne]: { right: Vector3; ret: boolean };
  [__ops_mul]: { right: Basis; ret: Vector3 } | { right: Quaternion; ret: Vector3 } | { right: Transform3D; ret: Vector3 } | { right: Vector3; ret: Vector3 } | { right: float; ret: Vector3 } | { right: int; ret: Vector3 };
  [__ops_add]: { right: Vector3; ret: Vector3 };
  [__ops_sub]: { right: Vector3; ret: Vector3 };
  [__ops_div]: { right: Vector3; ret: Vector3 } | { right: float; ret: Vector3 } | { right: int; ret: Vector3 };
  [__ops_lt]: { right: Vector3; ret: boolean };
  [__ops_lte]: { right: Vector3; ret: boolean };
  [__ops_eq]: { right: Vector3; ret: boolean };
  [__ops_gt]: { right: Vector3; ret: boolean };
  [__ops_gte]: { right: Vector3; ret: boolean };
  [__ops_plus]: { ret: Vector3 };
  [__ops_minus]: { ret: Vector3 };

  [__variant_converts]: Vector3 | Vector3i;

  // Dictionary method overrides (prevent Object interface leaking)
  assign: never;
  clear: never;
  duplicate: never;
  duplicate_deep: never;
  erase: never;
  find_key: never;
  get: never;
  get_or_add: never;
  get_typed_key_builtin: never;
  get_typed_key_class_name: never;
  get_typed_key_script: never;
  get_typed_value_builtin: never;
  get_typed_value_class_name: never;
  get_typed_value_script: never;
  has: never;
  has_all: never;
  hash: never;
  is_empty: never;
  is_read_only: never;
  is_same_typed: never;
  is_same_typed_key: never;
  is_same_typed_value: never;
  is_typed: never;
  is_typed_key: never;
  is_typed_value: never;
  keys: never;
  make_read_only: never;
  merge: never;
  merged: never;
  recursive_equal: never;
  set: never;
  size: never;
  sort: never;
  values: never;
}

declare interface Vector3Constructor {
  readonly prototype: Vector3;
  /** Constructs a default-initialized {@link Vector3} with all components set to `0`. */
  (): Vector3;
  /** Constructs a {@link Vector3} as a copy of the given {@link Vector3}. */
  (from_: Vector3): Vector3;
  /** Constructs a new {@link Vector3} from {@link Vector3i}. */
  (from_: Vector3i): Vector3;
  /** Returns a {@link Vector3} with the given components. */
  (x: float, y: float, z: float): Vector3;
  /**
   * Returns the {@link Vector3} from an octahedral-compressed form created using {@link octahedron_encode} (stored as a {@link Vector2}).
   */
  octahedron_decode(uv: Vector2 | Vector2i): Vector3;

  // enum Axis
  /** Enumerated value for the X axis. Returned by {@link max_axis_index} and {@link min_axis_index}. */
  readonly AXIS_X: _GDNativeEnums.Vector3.Axis;
  /** Enumerated value for the Y axis. Returned by {@link max_axis_index} and {@link min_axis_index}. */
  readonly AXIS_Y: _GDNativeEnums.Vector3.Axis;
  /** Enumerated value for the Z axis. Returned by {@link max_axis_index} and {@link min_axis_index}. */
  readonly AXIS_Z: _GDNativeEnums.Vector3.Axis;
  readonly Axis: typeof _GDNativeEnums.Vector3.Axis;

  /** Zero vector, a vector with all components set to `0`. */
  readonly ZERO: Vector3;
  /** One vector, a vector with all components set to `1`. */
  readonly ONE: Vector3;
  /** Infinity vector, a vector with all components set to {@link @GDScript.INF}. */
  readonly INF: Vector3;
  /** Left unit vector. Represents the local direction of left, and the global direction of west. */
  readonly LEFT: Vector3;
  /** Right unit vector. Represents the local direction of right, and the global direction of east. */
  readonly RIGHT: Vector3;
  /** Up unit vector. */
  readonly UP: Vector3;
  /** Down unit vector. */
  readonly DOWN: Vector3;
  /**
   * Forward unit vector. Represents the local direction of forward, and the global direction of north. Keep in mind that the forward direction for lights, cameras, etc is different from 3D assets like characters, which face towards the camera by convention. Use {@link Vector3.MODEL_FRONT} and similar constants when working in 3D asset space.
   */
  readonly FORWARD: Vector3;
  /** Back unit vector. Represents the local direction of back, and the global direction of south. */
  readonly BACK: Vector3;
  /** Unit vector pointing towards the left side of imported 3D assets. */
  readonly MODEL_LEFT: Vector3;
  /** Unit vector pointing towards the right side of imported 3D assets. */
  readonly MODEL_RIGHT: Vector3;
  /** Unit vector pointing towards the top side (up) of imported 3D assets. */
  readonly MODEL_TOP: Vector3;
  /** Unit vector pointing towards the bottom side (down) of imported 3D assets. */
  readonly MODEL_BOTTOM: Vector3;
  /** Unit vector pointing towards the front side (facing forward) of imported 3D assets. */
  readonly MODEL_FRONT: Vector3;
  /** Unit vector pointing towards the rear side (back) of imported 3D assets. */
  readonly MODEL_REAR: Vector3;
}
declare const Vector3: Vector3Constructor;

declare namespace Vector3 {
  export type Axis = _GDNativeEnums.Vector3.Axis;
}

declare namespace _GDNativeEnums.Vector3 {
  const enum Axis {
    AXIS_X = 0,
    AXIS_Y = 1,
    AXIS_Z = 2,
  }
}
