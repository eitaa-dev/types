import type { EitaaWebApp } from '../index.js';
import type { RequestedContact } from './init-data.js';

/**
 * Home-screen shortcut status.
 * @see {@link https://developer.eitaa.com/docs/Develop/JsSDK/events}
 */
export type HomeScreenStatus = 'unsupported' | 'unknown' | 'added' | 'missed';

/**
 * Every event emitted by `eitaa-web-app.js`, mapped to its exact payload.
 * Inside a handler, `this` is bound to the WebApp instance (SDK uses
 * `callback.apply(WebApp, args)`), so handlers are typed with `this: EitaaWebApp`.
 *
 * Events marked [SDK-only] are verified in the SDK source but are NOT listed on
 * the docs site's Events page.
 * @see {@link https://developer.eitaa.com/docs/Develop/JsSDK/events}
 */
export interface WebAppEventMap {
  /** Theme changed. Read `this.themeParams` / `this.colorScheme`. */
  themeChanged: (this: EitaaWebApp) => void;
  /** Viewport resized. `isStateStable` is `true` once resizing finishes. */
  viewportChanged: (this: EitaaWebApp, params: { isStateStable: boolean }) => void;
  /** App became active (focused). */
  activated: (this: EitaaWebApp) => void;
  /** App became inactive (minimized / inactive tab). */
  deactivated: (this: EitaaWebApp) => void;
  /** Device safe area changed. Read `this.safeAreaInset`. */
  safeAreaChanged: (this: EitaaWebApp) => void;
  /** Content safe area changed. Read `this.contentSafeAreaInset`. */
  contentSafeAreaChanged: (this: EitaaWebApp) => void;
  /** Main button pressed. */
  mainButtonClicked: (this: EitaaWebApp) => void;
  /** Secondary button pressed. [SDK-only] (not on the docs Events page). */
  secondaryButtonClicked: (this: EitaaWebApp) => void;
  /** Back button pressed. */
  backButtonClicked: (this: EitaaWebApp) => void;
  /** Settings item pressed. */
  settingsButtonClicked: (this: EitaaWebApp) => void;
  /** Native popup closed. `button_id` is `null` if no button was pressed. */
  popupClosed: (this: EitaaWebApp, params: { button_id: string | null }) => void;
  /** QR scanner read text. `data` is `null` when the payload is absent. */
  qrTextReceived: (this: EitaaWebApp, params: { data: string | null }) => void;
  /** QR-scanner popup closed by the user. */
  scanQrPopupClosed: (this: EitaaWebApp) => void;
  /** Write-access request finished. */
  writeAccessRequested: (this: EitaaWebApp, params: { status: 'allowed' | 'cancelled' }) => void;
  /** Contact request finished. Payload is the full contact object. */
  contactRequested: (this: EitaaWebApp, params: RequestedContact) => void;
  /** Entered/exited fullscreen. Read `this.isFullscreen`. */
  fullscreenChanged: (this: EitaaWebApp) => void;
  /** Fullscreen request failed (e.g. "UNSUPPORTED", "ALREADY_FULLSCREEN"). */
  fullscreenFailed: (this: EitaaWebApp, params: { error: string }) => void;
  /** Added to the home screen. */
  homeScreenAdded: (this: EitaaWebApp) => void;
  /** Home-screen status checked. */
  homeScreenChecked: (this: EitaaWebApp, params: { status: HomeScreenStatus }) => void;
  /** Audio output switched speaker/earpiece. [SDK-only] */
  speakerChanged: (this: EitaaWebApp) => void;
  /** Speaker toggle failed. [SDK-only] */
  speakerFailed: (this: EitaaWebApp, params: { error: string }) => void;
  /** File-download request finished. [SDK-only] */
  fileDownloadRequested: (this: EitaaWebApp, params: { status: 'downloading' | 'cancelled' }) => void;
  /** BiometricManager state updated. [SDK-only] */
  biometricManagerUpdated: (this: EitaaWebApp) => void;
  /** Biometric auth finished. [SDK-only] Discriminated union. */
  biometricAuthRequested: (
    this: EitaaWebApp,
    params: { isAuthenticated: true; biometricToken: string } | { isAuthenticated: false }
  ) => void;
  /** Biometric token saved/removed. [SDK-only] */
  biometricTokenUpdated: (this: EitaaWebApp, params: { isUpdated: boolean }) => void;
  /** Accelerometer started. [SDK-only] */
  accelerometerStarted: (this: EitaaWebApp) => void;
  /** Accelerometer stopped. [SDK-only] */
  accelerometerStopped: (this: EitaaWebApp) => void;
  /** Accelerometer data changed. Read `this.Accelerometer.x/y/z`. [SDK-only] */
  accelerometerChanged: (this: EitaaWebApp) => void;
  /** Accelerometer failed. [SDK-only] */
  accelerometerFailed: (this: EitaaWebApp, params: { error: string }) => void;
  /** Device orientation started. [SDK-only] */
  deviceOrientationStarted: (this: EitaaWebApp) => void;
  /** Device orientation stopped. [SDK-only] */
  deviceOrientationStopped: (this: EitaaWebApp) => void;
  /** Device orientation data changed. [SDK-only] */
  deviceOrientationChanged: (this: EitaaWebApp) => void;
  /** Device orientation failed. [SDK-only] */
  deviceOrientationFailed: (this: EitaaWebApp, params: { error: string }) => void;
  /** Gyroscope started. [SDK-only] */
  gyroscopeStarted: (this: EitaaWebApp) => void;
  /** Gyroscope stopped. [SDK-only] */
  gyroscopeStopped: (this: EitaaWebApp) => void;
  /** Gyroscope data changed. [SDK-only] */
  gyroscopeChanged: (this: EitaaWebApp) => void;
  /** Gyroscope failed. [SDK-only] */
  gyroscopeFailed: (this: EitaaWebApp, params: { error: string }) => void;
}

/** Union of all supported event names (derived from the map — cannot drift). */
export type WebAppEventType = keyof WebAppEventMap;
