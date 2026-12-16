// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** A unit quaternion used for representing 3D rotations. */
declare interface Quaternion {
  /**
   * W component of the quaternion. This is the "real" part.
   * **Note:** Quaternion components should usually not be manipulated directly.
   */
  w: float;
  /**
   * X component of the quaternion. This is the value along the "imaginary" `i` axis.
   * **Note:** Quaternion components should usually not be manipulated directly.
   */
  x: float;
  /**
   * Y component of the quaternion. This is the value along the "imaginary" `j` axis.
   * **Note:** Quaternion components should usually not be manipulated directly.
   */
  y: float;
  /**
   * Z component of the quaternion. This is the value along the "imaginary" `k` axis.
   * **Note:** Quaternion components should usually not be manipulated directly.
   */
  z: float;

  /**
   * Returns the angle between this quaternion and `to`. This is the magnitude of the angle you would need to rotate by to get from one to the other.
   * **Note:** The magnitude of the floating-point error for this method is abnormally high, so methods such as `is_zero_approx` will not work reliably.
   */
  angle_to(to: Quaternion | Basis): float;
  /**
   * Returns the dot product between this quaternion and `with`.
   * This is equivalent to `(quat.x * with.x) + (quat.y * with.y) + (quat.z * with.z) + (quat.w * with.w)`.
   */
  dot(with_: Quaternion | Basis): float;
  /**
   * Returns the exponential of this quaternion. The rotation axis of the result is the normalized rotation axis of this quaternion, the angle of the result is the length of the vector part of this quaternion.
   */
  exp(): Quaternion;
  /**
   * Returns the angle of the rotation represented by this quaternion.
   * **Note:** The quaternion must be normalized.
   */
  get_angle(): float;
  /** Returns the rotation axis of the rotation represented by this quaternion. */
  get_axis(): Vector3;
  /**
   * Returns this quaternion's rotation as a {@link Vector3} of Euler angles (https://en.wikipedia.org/wiki/Euler_angles), in radians.
   * The order of each consecutive rotation can be changed with `order` (see {@link EulerOrder} constants). In Godot, Euler angles always use intrinsic order. By default, the intrinsic YXZ convention is used ({@link EULER_ORDER_YXZ}): since we are decomposing, local Z (roll) is calculated first, then local X (pitch), and lastly local Y (yaw). When using the opposite method {@link from_euler} to compose a rotation, this order is reversed.
   */
  get_euler(order?: int): Vector3;
  /**
   * Returns the inverse version of this quaternion, inverting the sign of every component except {@link w}.
   */
  inverse(): Quaternion;
  /**
   * Returns `true` if this quaternion and `to` are approximately equal, by calling {@link @GlobalScope.is_equal_approx} on each component.
   */
  is_equal_approx(to: Quaternion | Basis): boolean;
  /**
   * Returns `true` if this quaternion is finite, by calling {@link @GlobalScope.is_finite} on each component.
   */
  is_finite(): boolean;
  /** Returns `true` if this quaternion is normalized. See also {@link normalized}. */
  is_normalized(): boolean;
  /** Returns this quaternion's length, also called magnitude. */
  length(): float;
  /**
   * Returns this quaternion's length, squared.
   * **Note:** This method is faster than {@link length}, so prefer it if you only need to compare quaternion lengths.
   */
  length_squared(): float;
  /**
   * Returns the logarithm of this quaternion. Multiplies this quaternion's rotation axis by its rotation angle, and stores the result in the returned quaternion's vector part ({@link x}, {@link y}, and {@link z}). The returned quaternion's real part ({@link w}) is always `0.0`.
   */
  log(): Quaternion;
  /**
   * Returns a copy of this quaternion, normalized so that its length is `1.0`. See also {@link is_normalized}.
   */
  normalized(): Quaternion;
  /**
   * Performs a spherical-linear interpolation with the `to` quaternion, given a `weight` and returns the result. Both this quaternion and `to` must be normalized.
   */
  slerp(to: Quaternion | Basis, weight: float): Quaternion;
  /**
   * Performs a spherical-linear interpolation with the `to` quaternion, given a `weight` and returns the result. Unlike {@link slerp}, this method does not check if the rotation path is smaller than 90 degrees. Both this quaternion and `to` must be normalized.
   */
  slerpni(to: Quaternion | Basis, weight: float): Quaternion;
  /**
   * Performs a spherical cubic interpolation between quaternions `pre_a`, this quaternion, `b`, and `post_b`, by the given amount `weight`.
   */
  spherical_cubic_interpolate(b: Quaternion | Basis, pre_a: Quaternion | Basis, post_b: Quaternion | Basis, weight: float): Quaternion;
  /**
   * Performs a spherical cubic interpolation between quaternions `pre_a`, this quaternion, `b`, and `post_b`, by the given amount `weight`.
   * It can perform smoother interpolation than {@link spherical_cubic_interpolate} by the time values.
   */
  spherical_cubic_interpolate_in_time(b: Quaternion | Basis, pre_a: Quaternion | Basis, post_b: Quaternion | Basis, weight: float, b_t: float, pre_a_t: float, post_b_t: float): Quaternion;

  // Operator overloads
  [__ops_ne]: { right: Quaternion; ret: boolean };
  [__ops_mul]: { right: Quaternion; ret: Quaternion } | { right: Vector3; ret: Vector3 } | { right: float; ret: Quaternion } | { right: int; ret: Quaternion };
  [__ops_add]: { right: Quaternion; ret: Quaternion };
  [__ops_sub]: { right: Quaternion; ret: Quaternion };
  [__ops_div]: { right: float; ret: Quaternion } | { right: int; ret: Quaternion };
  [__ops_eq]: { right: Quaternion; ret: boolean };
  [__ops_plus]: { ret: Quaternion };
  [__ops_minus]: { ret: Quaternion };

  [__variant_converts]: Quaternion | Basis;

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

declare interface QuaternionConstructor {
  readonly prototype: Quaternion;
  /**
   * Constructs a {@link Quaternion} identical to {@link IDENTITY}.
   * **Note:** In C#, this constructs a {@link Quaternion} with all of its components set to `0.0`.
   */
  (): Quaternion;
  /** Constructs a {@link Quaternion} as a copy of the given {@link Quaternion}. */
  (from_: Quaternion): Quaternion;
  /**
   * Constructs a {@link Quaternion} representing the shortest arc between `arc_from` and `arc_to`. These can be imagined as two points intersecting a sphere's surface, with a radius of `1.0`.
   */
  (arc_from: Vector3, arc_to: Vector3): Quaternion;
  /**
   * Constructs a {@link Quaternion} representing rotation around the `axis` by the given `angle`, in radians. The axis must be a normalized vector.
   */
  (axis: Vector3, angle: float): Quaternion;
  /**
   * Constructs a {@link Quaternion} from the given rotation {@link Basis}.
   * This constructor is faster than {@link Basis.get_rotation_quaternion}, but the given basis must be *orthonormalized* (see {@link Basis.orthonormalized}). Otherwise, the constructor fails and returns {@link IDENTITY}.
   */
  (from_: Basis): Quaternion;
  /**
   * Constructs a {@link Quaternion} defined by the given values.
   * **Note:** Only normalized quaternions represent rotation; if these values are not normalized, the new {@link Quaternion} will not be a valid rotation.
   */
  (x: float, y: float, z: float, w: float): Quaternion;
  /**
   * Constructs a new {@link Quaternion} from the given {@link Vector3} of Euler angles (https://en.wikipedia.org/wiki/Euler_angles), in radians. In Godot, Euler angles always use intrinsic order. This method always uses the intrinsic YXZ convention ({@link EULER_ORDER_YXZ}).
   */
  from_euler(euler: Vector3 | Vector3i): Quaternion;

  /**
   * The identity quaternion, representing no rotation. This has the same rotation as {@link Basis.IDENTITY}.
   * If a {@link Vector3} is rotated (multiplied) by this quaternion, it does not change.
   * **Note:** In GDScript, this constant is equivalent to creating a [constructor Quaternion] without any arguments. It can be used to make your code clearer, and for consistency with C#.
   */
  readonly IDENTITY: Quaternion;
}
declare const Quaternion: QuaternionConstructor;
