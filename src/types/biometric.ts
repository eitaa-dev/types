/** Parameters for requesting biometric access. */
export interface BiometricRequestAccessParams {
  /** Text explaining why the app needs biometric access (0-128 chars). */
  reason?: string;
}

/** Parameters for biometric authentication. */
export interface BiometricAuthenticateParams {
  /** Text explaining the reason for authentication (0-128 chars). */
  reason?: string;
}

/**
 * Manages biometric authentication. Android only, SDK v1.6+.
 * All methods return the BiometricManager instance for chaining.
 */
export interface BiometricManager {
  /** Whether the biometric object has been initialized. */
  isInited: boolean;

  /** Whether biometrics are available on this device. */
  isBiometricAvailable: boolean;

  /**
   * The type of biometrics available.
   * @remarks Defaults to `'unknown'`; set from the device (e.g. `'finger'`, `'face'`).
   */
  biometricType: string;

  /** Whether a biometric access request has been sent. */
  isAccessRequested: boolean;

  /** Whether biometric access has been granted by the user. */
  isAccessGranted: boolean;

  /** Whether the biometric token is saved in secure storage. */
  isBiometricTokenSaved: boolean;

  /** Unique device identifier used to match the token to the device. */
  deviceId: string;

  /** Initializes the object. Must be called before first use. */
  init(callback?: (success: boolean) => void): BiometricManager;

  /** Requests biometric access permission. */
  requestAccess(params?: BiometricRequestAccessParams, callback?: (granted: boolean) => void): BiometricManager;

  /** Authenticates the user. On success the second callback arg holds the token. */
  authenticate(params?: BiometricAuthenticateParams, callback?: (success: boolean, token?: string) => void): BiometricManager;

  /** Updates or deletes the token (pass `""` to delete). */
  updateBiometricToken(token: string, callback?: (success: boolean) => void): BiometricManager;

  /** Opens biometric access settings. Call only in response to user interaction. */
  openSettings(): BiometricManager;
}
