/** Parameters for starting Accelerometer tracking. */
export interface AccelerometerStartParams {
  /**
   * Refresh rate in milliseconds.
   * @remarks Allowed values are between 20 and 1000. Default is 1000. Note: might not be supported on all platforms, and the actual sampling rate may differ.
   */
  refresh_rate?: number;
}

/** An object to control the device accelerometer. */
export interface Accelerometer {
  /** Indicates whether accelerometer tracking is currently active. */
  isStarted: boolean;

  /** Current acceleration on the X axis in m/s². */
  x: number;

  /** Current acceleration on the Y axis in m/s². */
  y: number;

  /** Current acceleration on the Z axis in m/s². */
  z: number;

  /**
   * Starts tracking accelerometer data.
   * @returns The Accelerometer instance for method chaining.
   */
  start(params?: AccelerometerStartParams, callback?: (success: boolean) => void): Accelerometer;

  /**
   * Stops tracking accelerometer data.
   * @returns The Accelerometer instance for method chaining.
   */
  stop(callback?: (success: boolean) => void): Accelerometer;
}

/** Parameters for starting Device Orientation tracking. */
export interface DeviceOrientationStartParams {
  /** Refresh rate in milliseconds (20-1000, default 1000). */
  refresh_rate?: number;

  /**
   * If true, absolute orientation data (relative to magnetic north) is requested.
   * @remarks Enable this for compass applications. If relative data is sufficient, pass false (default). Note: Some devices may not support absolute data.
   */
  need_absolute?: boolean;
}

/** An object to control device orientation. */
export interface DeviceOrientation {
  /** Indicates whether device orientation tracking is active. */
  isStarted: boolean;

  /** Specifies whether the provided orientation data is absolute. */
  absolute: boolean;

  /** Rotation around the Z axis (alpha angle) in radians. */
  alpha: number;

  /** Rotation around the X axis (beta angle) in radians. */
  beta: number;

  /** Rotation around the Y axis (gamma angle) in radians. */
  gamma: number;

  /** Starts tracking device orientation data. @returns The DeviceOrientation instance for method chaining. */
  start(params?: DeviceOrientationStartParams, callback?: (success: boolean) => void): DeviceOrientation;

  /** Stops tracking device orientation data. @returns The DeviceOrientation instance for method chaining. */
  stop(callback?: (success: boolean) => void): DeviceOrientation;
}

/** Parameters for starting Gyroscope tracking. */
export interface GyroscopeStartParams {
  /** Refresh rate in milliseconds (20-1000, default 1000). */
  refresh_rate?: number;
}

/** An object to control the device gyroscope. */
export interface Gyroscope {
  /** Indicates whether gyroscope tracking is currently active. */
  isStarted: boolean;

  /** Current rotation rate around the X axis in rad/s. */
  x: number;

  /** Current rotation rate around the Y axis in rad/s. */
  y: number;

  /** Current rotation rate around the Z axis in rad/s. */
  z: number;

  /** Starts tracking gyroscope data. @returns The Gyroscope instance for method chaining. */
  start(params?: GyroscopeStartParams, callback?: (success: boolean) => void): Gyroscope;

  /** Stops tracking gyroscope data. @returns The Gyroscope instance for method chaining. */
  stop(callback?: (success: boolean) => void): Gyroscope;
}
