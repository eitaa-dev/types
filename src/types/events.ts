import type { RequestedContact } from './init-data.js';

/**
 * Status of the Web App shortcut on the device home screen.
 * @see {@link https://developer.eitaa.com/docs/Develop/JsSDK/events Eitaa Events Docs}
 */
export type HomeScreenStatus = 'unsupported' | 'unknown' | 'added' | 'missed';

/**
 * Mapping of every supported event type to its handler signature.
 * Ensures strict type safety when using `onEvent` / `offEvent`.
 *
 * The first group contains all events listed on the official events docs page.
 * The second group contains events verified in `eitaa-web-app.js` but NOT listed
 * on that page (kept for completeness and backward compatibility).
 *
 * @see {@link https://developer.eitaa.com/docs/Develop/JsSDK/events Eitaa Events Docs}
 */
export interface WebAppEventMap {
  // ─────────────────────────────────────────────────────────────
  // Documented events (official JsSDK events page)
  // ─────────────────────────────────────────────────────────────

  /** Theme settings changed. Read new values from `themeParams` / `colorScheme`. */
  themeChanged: () => void;

  /**
   * Viewport changed.
   * `isStateStable` is `true` when resizing has finished, `false` while it continues.
   */
  viewportChanged: (params: { isStateStable: boolean }) => void;

  /** The Web App became active (in focus), e.g. restored from minimize. */
  activated: () => void;

  /** The Web App became inactive, e.g. minimized or moved to an inactive tab. */
  deactivated: () => void;

  /** Device safe area values changed. Read new values from `safeAreaInset`. */
  safeAreaChanged: () => void;

  /** Content safe area values changed. Read new values from `contentSafeAreaInset`. */
  contentSafeAreaChanged: () => void;

  /** Main button pressed. */
  mainButtonClicked: () => void;

  /** Back button pressed. */
  backButtonClicked: () => void;

  /** Settings item in the context menu pressed. */
  settingsButtonClicked: () => void;

  /**
   * Native popup closed.
   * `button_id` is the pressed button's id, or `null` if no button was pressed.
   */
  popupClosed: (params: { button_id: string | null }) => void;

  /** QR scanner read a text code. */
  qrTextReceived: (params: { data: string }) => void;

  /** QR scanner popup closed by the user. */
  scanQrPopupClosed: () => void;

  /** Write access request finished. */
  writeAccessRequested: (params: { status: 'allowed' | 'cancelled' }) => void;

  /**
   * Phone number request finished.
   * `status` is documented; `response` / `responseUnsafe` are provided by the SDK
   * when the user shares the contact (not listed on the events docs page).
   */
  contactRequested: (params: RequestedContact) => void;

  /** Entered or exited fullscreen. Check `isFullscreen`. */
  fullscreenChanged: () => void;

  /**
   * Fullscreen request failed.
   * `error` explains the cause (e.g. `'UNSUPPORTED'`, `'ALREADY_FULLSCREEN'`).
   */
  fullscreenFailed: (params: { error: string }) => void;

  /** Web App successfully added to the home screen. */
  homeScreenAdded: () => void;

  /** Home screen status checked. */
  homeScreenChecked: (params: { status: HomeScreenStatus }) => void;

  // ─────────────────────────────────────────────────────────────
  // SDK-only events (verified in eitaa-web-app.js, NOT on the docs events page)
  // ─────────────────────────────────────────────────────────────

  /**
   * Secondary button pressed.
   * @remarks Not listed on the official events page, but fired by the SDK.
   */
  secondaryButtonClicked: () => void;

  /**
   * BiometricManager state updated (initialized, access granted, token saved/removed).
   * @remarks Not listed on the official events page, but fired by the SDK.
   */
  biometricManagerUpdated: () => void;

  /**
   * Biometric authentication finished.
   * @remarks Not listed on the official events page, but fired by the SDK.
   */
  biometricAuthRequested: (params: { isAuthenticated: boolean; biometricToken?: string }) => void;

  /**
   * Biometric token saved or removed.
   * @remarks Not listed on the official events page, but fired by the SDK.
   */
  biometricTokenUpdated: (params: { isUpdated: boolean }) => void;
}

/**
 * Union of all supported event types.
 * Derived from `WebAppEventMap` so the two can never drift apart.
 */
export type WebAppEventType = keyof WebAppEventMap;
