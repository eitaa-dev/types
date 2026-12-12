/**
 * Biometric access-request parameters.
 * @see {@link https://developer.eitaa.com/docs/Develop/JsSDK/biometric-manager/#biometricrequestaccessparams}
 */
export interface BiometricRequestAccessParams {
  /** Reason shown in the popup (0–128 chars). Longer values make the SDK throw. */
  reason?: string;
}

/**
 * Biometric authentication parameters.
 * @see {@link https://developer.eitaa.com/docs/Develop/JsSDK/biometric-manager/#biometricauthenticateparams}
 */
export interface BiometricAuthenticateParams {
  /** Reason shown in the popup (0–128 chars). Longer values make the SDK throw. */
  reason?: string;
}

/**
 * Biometric (fingerprint/face) manager. ANDROID only, SDK >= 1.6.
 * All methods return the instance for chaining. Call `init` before first use.
 * @see {@link https://developer.eitaa.com/docs/Develop/JsSDK/biometric-manager/#biometricmanager}
 */
export interface BiometricManager {
  /** Whether `init` has completed. */
  isInited: boolean;
  /** Whether biometrics are available on this device. */
  isBiometricAvailable: boolean;
  /**
   * Biometric type reported by the client.
   * @remarks [SDK-only] Present in `eitaa-web-app.js`; not listed on the docs site.
   * `'unknown'` when unavailable.
   */
  biometricType: 'unknown' | 'finger' | 'face';
  /** Whether an access request has been sent. */
  isAccessRequested: boolean;
  /** Whether the user granted biometric access. */
  isAccessGranted: boolean;
  /** Whether a token is stored in the device secure storage. */
  isBiometricTokenSaved: boolean;
  /** Device identifier used to match the stored token. */
  deviceId: string;
  /**
   * Initializes the manager.
   * @remarks The callback receives NO arguments (verified in SDK). After it fires,
   * read `isInited` / `isBiometricAvailable` to decide the next step.
   */
  init(callback?: () => void): BiometricManager;
  /**
   * Requests biometric access. `params` is REQUIRED (pass `{}` if no reason).
   * `callback(granted)` reports the user's decision.
   */
  requestAccess(params: BiometricRequestAccessParams, callback?: (granted: boolean) => void): BiometricManager;
  /**
   * Authenticates the user. `params` is REQUIRED (pass `{}` if no reason).
   * `callback(isAuthenticated, token)`: `token` is the stored token on success,
   * or `null` on failure.
   */
  authenticate(
    params: BiometricAuthenticateParams,
    callback?: (isAuthenticated: boolean, token: string | null) => void
  ): BiometricManager;
  /**
   * Saves (`token`) or deletes (`''`) the biometric token (max 1024 chars).
   * `callback(success)` reports whether the operation applied.
   */
  updateBiometricToken(token: string, callback?: (success: boolean) => void): BiometricManager;
  /**
   * Opens the biometric access settings.
   * @remarks Call ONLY in direct response to a user interaction (e.g. a click).
   */
  openSettings(): BiometricManager;
}
