/**
 * Accelerometer start parameters.
 * @see {@link https://developer.eitaa.com/docs/Develop/JsSDK/sensors/#accelerometerstartparams}
 */
export interface AccelerometerStartParams {
  /** Refresh rate in ms (20–1000, default 1000). Actual rate may differ per platform. */
  refresh_rate?: number;
}

/**
 * Device accelerometer. Requires SDK >= 1.3.
 * @see {@link https://developer.eitaa.com/docs/Develop/JsSDK/sensors/#accelerometer}
 */
export interface Accelerometer {
  /** Whether tracking is active. */
  isStarted: boolean;
  /** X acceleration (m/s²). `null` until the first reading. */
  x: number | null;
  /** Y acceleration (m/s²). `null` until the first reading. */
  y: number | null;
  /** Z acceleration (m/s²). `null` until the first reading. */
  z: number | null;
  /** Starts tracking. `callback(success)` fires on start success/failure. */
  start(params?: AccelerometerStartParams, callback?: (success: boolean) => void): Accelerometer;
  /** Stops tracking. `callback(success)` fires on stop. */
  stop(callback?: (success: boolean) => void): Accelerometer;
}

/**
 * Device-orientation start parameters.
 * @see {@link https://developer.eitaa.com/docs/Develop/JsSDK/sensors/#deviceorientationstartparams}
 */
export interface DeviceOrientationStartParams {
  /** Refresh rate in ms (20–1000, default 1000). */
  refresh_rate?: number;
  /** Request absolute orientation (relative to magnetic north). Default: `false`. */
  need_absolute?: boolean;
}

/**
 * Device orientation. Requires SDK >= 1.3.
 * @see {@link https://developer.eitaa.com/docs/Develop/JsSDK/sensors/#deviceorientation}
 */
export interface DeviceOrientation {
  /** Whether tracking is active. */
  isStarted: boolean;
  /** Whether the data is absolute. Check this even if `need_absolute` was `true`. */
  absolute: boolean;
  /** Rotation around Z (alpha), radians. `null` until the first reading. */
  alpha: number | null;
  /** Rotation around X (beta), radians. `null` until the first reading. */
  beta: number | null;
  /** Rotation around Y (gamma), radians. `null` until the first reading. */
  gamma: number | null;
  /** Starts tracking. */
  start(params?: DeviceOrientationStartParams, callback?: (success: boolean) => void): DeviceOrientation;
  /** Stops tracking. */
  stop(callback?: (success: boolean) => void): DeviceOrientation;
}

/**
 * Gyroscope start parameters.
 * @see {@link https://developer.eitaa.com/docs/Develop/JsSDK/sensors/#gyroscope}
 */
export interface GyroscopeStartParams {
  /** Refresh rate in ms (20–1000, default 1000). */
  refresh_rate?: number;
}

/**
 * Device gyroscope. Requires SDK >= 1.3.
 * @see {@link https://developer.eitaa.com/docs/Develop/JsSDK/sensors/#gyroscope}
 */
export interface Gyroscope {
  /** Whether tracking is active. */
  isStarted: boolean;
  /** X rotation rate (rad/s). `null` until the first reading. */
  x: number | null;
  /** Y rotation rate (rad/s). `null` until the first reading. */
  y: number | null;
  /** Z rotation rate (rad/s). `null` until the first reading. */
  z: number | null;
  /** Starts tracking. */
  start(params?: GyroscopeStartParams, callback?: (success: boolean) => void): Gyroscope;
  /** Stops tracking. */
  stop(callback?: (success: boolean) => void): Gyroscope;
}
