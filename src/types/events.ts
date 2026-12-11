import type { RequestedContact } from './init-data.js';

/** Status of the Web App shortcut on the device home screen. */
export type HomeScreenStatus = 'unsupported' | 'unknown' | 'added' | 'missed';

/**
 * Every event actually emitted by eitaa-web-app.js, mapped to its real payload.
 * Verified against the SDK source (receiveWebViewEvent + webViewEventName).
 * Includes all 18 events on the official docs page plus the SDK-only events.
 */
export interface WebAppEventMap {
  /** Theme settings changed. Read `themeParams` / `colorScheme`. */
  themeChanged: () => void;

  /** Viewport changed. `isStateStable` is true when resizing finished. */
  viewportChanged: (params: { isStateStable: boolean }) => void;

  /** Web App became active (in focus). */
  activated: () => void;

  /** Web App became inactive (minimized / inactive tab). */
  deactivated: () => void;

  /** Device safe area changed. Read `safeAreaInset`. */
  safeAreaChanged: () => void;

  /** Content safe area changed. Read `contentSafeAreaInset`. */
  contentSafeAreaChanged: () => void;

  /** Main button pressed. */
  mainButtonClicked: () => void;

  /** Secondary button pressed. */
  secondaryButtonClicked: () => void;

  /** Back button pressed. */
  backButtonClicked: () => void;

  /** Settings item in the context menu pressed. */
  settingsButtonClicked: () => void;

  /** Native popup closed. `button_id` is null if no button was pressed. */
  popupClosed: (params: { button_id: string | null }) => void;

  /** QR scanner read a text code. */
  qrTextReceived: (params: { data: string }) => void;

  /** QR scanner popup closed by the user. */
  scanQrPopupClosed: () => void;

  /** Write access request finished. */
  writeAccessRequested: (params: { status: 'allowed' | 'cancelled' }) => void;

  /** Phone number request finished. */
  contactRequested: (params: RequestedContact) => void;

  /** Entered or exited fullscreen. Check `isFullscreen`. */
  fullscreenChanged: () => void;

  /** Fullscreen request failed (e.g. 'UNSUPPORTED', 'ALREADY_FULLSCREEN'). */
  fullscreenFailed: (params: { error: string }) => void;

  /** Audio output switched between speaker and earpiece. */
  speakerChanged: () => void;

  /** Speaker toggle failed. */
  speakerFailed: (params: { error: string }) => void;

  /** Web App added to the home screen. */
  homeScreenAdded: () => void;

  /** Home screen status checked. */
  homeScreenChecked: (params: { status: HomeScreenStatus }) => void;

  /** File download request finished. */
  fileDownloadRequested: (params: { status: 'downloading' | 'cancelled' }) => void;

  /** BiometricManager state updated. */
  biometricManagerUpdated: () => void;

  /** Biometric authentication finished. */
  biometricAuthRequested: (params: { isAuthenticated: boolean; biometricToken?: string }) => void;

  /** Biometric token saved or removed. */
  biometricTokenUpdated: (params: { isUpdated: boolean }) => void;

  /** Accelerometer tracking started. */
  accelerometerStarted: () => void;

  /** Accelerometer tracking stopped. */
  accelerometerStopped: () => void;

  /** Accelerometer data changed. Read `Accelerometer.x/y/z`. */
  accelerometerChanged: () => void;

  /** Accelerometer failed. */
  accelerometerFailed: (params: { error: string }) => void;

  /** Device orientation tracking started. */
  deviceOrientationStarted: () => void;

  /** Device orientation tracking stopped. */
  deviceOrientationStopped: () => void;

  /** Device orientation data changed. Read `DeviceOrientation.alpha/beta/gamma`. */
  deviceOrientationChanged: () => void;

  /** Device orientation failed. */
  deviceOrientationFailed: (params: { error: string }) => void;

  /** Gyroscope tracking started. */
  gyroscopeStarted: () => void;

  /** Gyroscope tracking stopped. */
  gyroscopeStopped: () => void;

  /** Gyroscope data changed. Read `Gyroscope.x/y/z`. */
  gyroscopeChanged: () => void;

  /** Gyroscope failed. */
  gyroscopeFailed: (params: { error: string }) => void;
}

/** Union of all event types actually supported by the SDK. */
export type WebAppEventType = keyof WebAppEventMap;
