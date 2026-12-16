// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** Provides direct access to a physics space in the {@link PhysicsServer3D}. */
declare class PhysicsDirectSpaceState3D extends GodotObject {
  /**
   * Checks how far a {@link Shape3D} can move without colliding. All the parameters for the query, including the shape and the motion, are supplied through a {@link PhysicsShapeQueryParameters3D} object.
   * Returns an array with the safe and unsafe proportions (between 0 and 1) of the motion. The safe proportion is the maximum fraction of the motion that can be made without a collision. The unsafe proportion is the minimum fraction of the distance that must be moved for a collision. If no collision is detected a result of `[1.0, 1.0]` will be returned.
   * **Note:** Any {@link Shape3D}s that the shape is already colliding with e.g. inside of, will be ignored. Use {@link collide_shape} to determine the {@link Shape3D}s that the shape is already colliding with.
   */
  cast_motion(parameters: PhysicsShapeQueryParameters3D): PackedFloat32Array;
  /**
   * Checks how far a {@link Shape3D} can move without colliding. All the parameters for the query, including the shape and the motion, are supplied through a {@link PhysicsShapeQueryParameters3D} object.
   * If the query is successful, this method returns `true` and writes the motion results into the {@link PhysicsCastMotionResult3D} object passed in `result`. If no collision occurs, it returns `false`.
   * **Note:** Any {@link Shape3D}s that the shape is already colliding with e.g. inside of, will be ignored. Use {@link collide_shape_into} to determine the {@link Shape3D}s that the shape is already colliding with.
   */
  cast_motion_into(parameters: PhysicsShapeQueryParameters3D, result: PhysicsCastMotionResult3D): boolean;
  /**
   * Checks the intersections of a shape, given through a {@link PhysicsShapeQueryParameters3D} object, against the space. The resulting array contains a list of points where the shape intersects another. Like with {@link intersect_shape}, the number of returned results can be limited to save processing time.
   * Returned points are a list of pairs of contact points. For each pair the first one is in the shape passed in {@link PhysicsShapeQueryParameters3D} object, second one is in the collided shape from the physics space.
   * **Note:** This method does not take into account the `motion` property of the object.
   */
  collide_shape(parameters: PhysicsShapeQueryParameters3D, max_results?: int): Array<Vector3>;
  /**
   * Checks the intersections of a shape, given through a {@link PhysicsShapeQueryParameters3D} object, against the space.
   * If intersections are found, this method returns `true` and writes the collision points into the {@link PhysicsCollideShapeResult3D} object passed in `result`. If no intersections are found, it returns `false`.
   * The number of returned results can be limited using {@link PhysicsCollideShapeResult3D.max_collisions}, to reduce the processing time.
   * **Note:** This method does not take into account the `motion` property of the object.
   */
  collide_shape_into(parameters: PhysicsShapeQueryParameters3D, result: PhysicsCollideShapeResult3D): boolean;
  /**
   * Checks the intersections of a shape, given through a {@link PhysicsShapeQueryParameters3D} object, against the space. If it collides with more than one shape, the nearest one is selected. The returned object is a dictionary containing the following fields:
   * `collider_id`: The colliding object's ID.
   * `linear_velocity`: The colliding object's velocity {@link Vector3}. If the object is an {@link Area3D}, the result is `(0, 0, 0)`.
   * `normal`: The collision normal of the query shape at the intersection point, pointing away from the intersecting object.
   * `point`: The intersection point.
   * `rid`: The intersecting object's {@link RID}.
   * `shape`: The shape index of the colliding shape.
   * If the shape did not intersect anything, then an empty dictionary is returned instead.
   * **Note:** This method does not take into account the `motion` property of the object.
   */
  get_rest_info(parameters: PhysicsShapeQueryParameters3D): Dictionary;
  /**
   * Checks the intersections of a shape, given through a {@link PhysicsShapeQueryParameters3D} object, against the space.
   * If the shape collides with one or more shapes, this method returns `true` and writes the nearest collision information into the {@link PhysicsGetRestInfoResult3D} object passed in `result`. If no collisions occur, it returns `false`.
   * **Note:** This method does not take into account the `motion` property of the object.
   */
  get_rest_info_into(parameters: PhysicsShapeQueryParameters3D, result: PhysicsGetRestInfoResult3D): boolean;
  /**
   * Checks whether a point is inside any solid shape. Position and other parameters are defined through {@link PhysicsPointQueryParameters3D}. The shapes the point is inside of are returned in an array containing dictionaries with the following fields:
   * `collider`: The colliding object.
   * `collider_id`: The colliding object's ID.
   * `rid`: The intersecting object's {@link RID}.
   * `shape`: The shape index of the colliding shape.
   * The number of intersections can be limited with the `max_results` parameter, to reduce the processing time.
   */
  intersect_point(parameters: PhysicsPointQueryParameters3D, max_results?: int): Array<Dictionary>;
  /**
   * Checks whether a point is inside any solid shape. Position and other parameters are defined through {@link PhysicsPointQueryParameters3D}.
   * If one or more shapes overlap the point, this method returns `true` and writes the intersection data into the {@link PhysicsIntersectPointResult3D} object passed in `result`. If no intersections are found, it returns `false`.
   * The number of intersections can be limited using {@link PhysicsIntersectPointResult3D.max_intersections}, to reduce the processing time.
   */
  intersect_point_into(parameters: PhysicsPointQueryParameters3D, result: PhysicsIntersectPointResult3D): boolean;
  /**
   * Intersects a ray in a given space. Ray position and other parameters are defined through {@link PhysicsRayQueryParameters3D}. The returned object is a dictionary with the following fields:
   * `collider`: The colliding object.
   * `collider_id`: The colliding object's ID.
   * `normal`: The object's surface normal at the intersection point, or `Vector3(0, 0, 0)` if the ray starts inside the shape and {@link PhysicsRayQueryParameters3D.hit_from_inside} is `true`.
   * `position`: The intersection point.
   * `face_index`: The face index at the intersection point.
   * **Note:** Returns a valid number only if the intersected shape is a {@link ConcavePolygonShape3D}. Otherwise, `-1` is returned.
   * `rid`: The intersecting object's {@link RID}.
   * `shape`: The shape index of the colliding shape.
   * If the ray did not intersect anything, then an empty dictionary is returned instead.
   */
  intersect_ray(parameters: PhysicsRayQueryParameters3D): Dictionary;
  /**
   * Intersects a ray in a given space. Ray position and other parameters are defined through {@link PhysicsRayQueryParameters3D}.
   * If the ray hits a shape, this method returns `true` and writes the intersection information into the {@link PhysicsIntersectRayResult3D} object passed in `result`. If nothing is hit, it returns `false`.
   */
  intersect_ray_into(parameters: PhysicsRayQueryParameters3D, result: PhysicsIntersectRayResult3D): boolean;
  /**
   * Checks the intersections of a shape, given through a {@link PhysicsShapeQueryParameters3D} object, against the space. The intersected shapes are returned in an array containing dictionaries with the following fields:
   * `collider`: The colliding object.
   * `collider_id`: The colliding object's ID.
   * `rid`: The intersecting object's {@link RID}.
   * `shape`: The shape index of the colliding shape.
   * The number of intersections can be limited with the `max_results` parameter, to reduce the processing time.
   * **Note:** This method does not take into account the `motion` property of the object.
   */
  intersect_shape(parameters: PhysicsShapeQueryParameters3D, max_results?: int): Array<Dictionary>;
  /**
   * Checks the intersections of a shape, given through a {@link PhysicsShapeQueryParameters3D} object, against the space.
   * If one or more shapes are found to intersect, this method returns `true` and writes the intersection data into the {@link PhysicsIntersectShapeResult3D} object passed in `result`. If no shapes are found to intersect, it returns `false`.
   * The number of intersections can be limited using {@link PhysicsIntersectShapeResult3D.max_intersections}, to reduce the processing time.
   * **Note:** This method does not take into account the `motion` property of the object.
   */
  intersect_shape_into(parameters: PhysicsShapeQueryParameters3D, result: PhysicsIntersectShapeResult3D): boolean;
}

declare namespace PhysicsDirectSpaceState3D {
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}
