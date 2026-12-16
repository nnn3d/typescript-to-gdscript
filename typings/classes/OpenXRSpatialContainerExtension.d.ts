// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** OpenXR extension that handles spatial containers. */
declare class OpenXRSpatialContainerExtension extends OpenXRExtensionWrapper {
  /** Retrieves the bounds of the main spatial container. */
  get_spatial_container_bounds(): Vector3;
  /** Retrieves the {@link OpenXRSpatialContainerState} of the main spatial container. */
  get_spatial_container_state(): OpenXRSpatialContainerState | null;
  /**
   * Returns an array of supported spatial container bounds mode, see {@link OpenXRSpatialContainerState.BoundsMode}.
   */
  get_supported_bounds_modes(): Array<unknown>;
  /**
   * Returns `true` if spatial containers are enabled in the project settings and available on the current runtime.
   */
  is_enabled(): boolean;
  /** Returns `true` if the main spatial container is active. */
  is_spatial_container_active(): boolean;
  /**
   * Sends a request to the runtime to update the bounds mode of the main spatial container.
   * If the request is accepted, {@link spatial_container_bounds_changed} will be emitted with the updated bounds mode.
   * Otherwise, {@link spatial_container_bounds_mode_request_denied} will be emitted.
   */
  request_spatial_container_bounds_mode(bounds_mode: _GDNativeEnums.OpenXRSpatialContainerState.BoundsMode): boolean;
  /**
   * Sends a request to the runtime to update the visibility of the spatial container.
   * If the request is accepted, {@link spatial_container_visible_changed} will be emitted with the updated visibility.
   * Otherwise, {@link spatial_container_visible_request_denied} will be emitted.
   */
  request_spatial_container_visible(visible: boolean): boolean;

  /** Emitted when the bounds of the spatial container specified by `spatial_container_rid` are updated. */
  spatial_container_bounds_changed: Signal<[RID, boolean, int, Vector3]>;
  /**
   * Emitted when a request to update the bounds mode of the spatial container specified by `spatial_container_rid` is denied by the runtime.
   */
  spatial_container_bounds_mode_request_denied: Signal<[RID]>;
  /** Emitted when the spatial container specified by `spatial_container_rid` is closed. */
  spatial_container_closed: Signal<[RID]>;
  /**
   * Emitted when the interactability of the spatial container specified by `spatial_container_rid` is updated.
   */
  spatial_container_interactable_changed: Signal<[RID, boolean]>;
  /**
   * Emitted when the visibility of the spatial container specified by `spatial_container_rid` is updated.
   */
  spatial_container_visible_changed: Signal<[RID, boolean]>;
  /**
   * Emitted when the runtime denies the visibility request of the spatial container specified by `spatial_container_rid`.
   */
  spatial_container_visible_request_denied: Signal<[RID]>;
}

declare namespace OpenXRSpatialContainerExtension {
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}
