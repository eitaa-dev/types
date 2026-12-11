/** Parameters for requesting biometric access. */
export interface BiometricRequestAccessParams {
  /**
   * Text displayed in the popup to explain why the app needs biometric access.
   * @remarks Length: 0-128 characters.
   */
  reason?: string;
}

/** Parameters for biometric authentication. */
export interface BiometricAuthenticateParams {
  /**
   * Text displayed in the popup to explain the reason for authentication and the action that will be taken.
   * @remarks Length: 0-128 characters.
   */
  reason?: string;
}

/**
 * An object to manage biometric authentication (e.g., fingerprint).
 * @remarks Available only on the Android platform from SDK version v1.6 onwards.
 */
export interface BiometricManager {
  /** Indicates whether the biometric object has been initialized. */
  isInited: boolean;

  /** Indicates whether biometrics are available on the current device. */
  isBiometricAvailable: boolean;

  /** Indicates whether a biometric access request has been sent. */
  isAccessRequested: boolean;

  /** Indicates whether biometric access has been granted by the user. */
  isAccessGranted: boolean;

  /** Indicates whether the biometric token is saved in the device's secure storage. */
  isBiometricTokenSaved: boolean;

  /** A unique device identifier that can be used to match the token to the device. */
  deviceId: string;

  /**
   * Initializes the BiometricManager object. Must be called before first use.
   * @returns The BiometricManager instance for method chaining.
   */
  init(callback?: (success: boolean) => void): BiometricManager;

  /**
   * Requests biometric access permission from the user.
   * @returns The BiometricManager instance for method chaining.
   */
  requestAccess(params?: BiometricRequestAccessParams, callback?: (granted: boolean) => void): BiometricManager;

  /**
   * Authenticates the user using biometrics.
   * @returns The BiometricManager instance for method chaining.
   */
  authenticate(params?: BiometricAuthenticateParams, callback?: (success: boolean, token?: string) => void): BiometricManager;

  /**
   * Updates or deletes the biometric token in the device's secure storage.
   * @param token - The new token string. Pass an empty string `""` to delete the existing token.
   * @returns The BiometricManager instance for method chaining.
   */
  updateBiometricToken(token: string, callback?: (success: boolean) => void): BiometricManager;

  /**
   * Opens the biometric access settings for the app.
   * @remarks Should ONLY be called in direct response to a user interaction (e.g., a button click).
   * @returns The BiometricManager instance for method chaining.
   */
  openSettings(): BiometricManager;
}
