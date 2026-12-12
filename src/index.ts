import './global.js';

import type { WebAppInitData, RequestedContact } from './types/init-data.js';
import type { ThemeParams } from './types/theme-params.js';
import type { BottomButton, BackButton, SettingsButton } from './types/buttons.js';
import type { SafeAreaInset, ContentSafeAreaInset } from './types/safe-area.js';
import type { HapticFeedback } from './types/haptic-feedback.js';
import type { Accelerometer, DeviceOrientation, Gyroscope } from './types/sensors.js';
import type { BiometricManager } from './types/biometric.js';
import type { PopupParams, ScanQrPopupParams } from './types/popups.js';
import type { OpenLinkOptions, OpenEitaaLinkOptions, CloseOptions, DownloadFileParams } from './types/links.js';
import type { WebAppEventType, WebAppEventMap, HomeScreenStatus } from './types/events.js';

export * from './types/init-data.js';
export * from './types/theme-params.js';
export * from './types/buttons.js';
export * from './types/popups.js';
export * from './types/safe-area.js';
export * from './types/sensors.js';
export * from './types/haptic-feedback.js';
export * from './types/biometric.js';
export * from './types/links.js';
export * from './types/events.js';

/**
 * The `window.Eitaa` namespace exposed by the official JsSDK script.
 * @see {@link https://developer.eitaa.com/docs/Develop/JsSDK/}
 */
export interface EitaaSDK {
  /** The Web App controller. */
  WebApp: EitaaWebApp;
}

/**
 * Eitaa Web App controller (`window.Eitaa.WebApp`).
 * Matches the official docs and the actual `eitaa-web-app.js` (30 properties, 33 methods).
 *
 * Read-only members are getter-only in the SDK; assigning to them throws in strict mode.
 * Members marked [SDK-only] exist in the SDK but are not listed on the docs site.
 * @see {@link https://developer.eitaa.com/docs/Develop/JsSDK/}
 */
export interface EitaaWebApp {
  /** Raw init data string. VALIDATE ON THE SERVER. Read-only. */
  readonly initData: string;
  /** Parsed init data. UNSAFE — display only. Read-only. */
  readonly initDataUnsafe: WebAppInitData;
  /** SDK version in the user's Eitaa app (e.g. "1.6"). Read-only. */
  readonly version: string;
  /** User's platform (e.g. "android", "ios", "web", "unknown"). Read-only. */
  readonly platform: string;
  /** Current color scheme. CSS: `--tg-color-scheme`. Read-only. */
  readonly colorScheme: 'light' | 'dark';
  /** Current theme colors. Read-only. */
  readonly themeParams: ThemeParams;
  /** Whether expanded to max height. Read-only. */
  readonly isExpanded: boolean;
  /** Whether active (focused). Read-only. */
  readonly isActive: boolean;
  /** Whether in fullscreen. Read-only. */
  readonly isFullscreen: boolean;
  /** Whether audio plays via speaker (`true`) or earpiece (`false`). Read-only. */
  readonly isSpeakerOn: boolean;
  /** Whether orientation lock is active. */
  isOrientationLocked: boolean;
  /** Whether screenshot/recording prevention is active. Default: `true`. */
  isWindowSecureEnabled: boolean;
  /** Current bottom bar color. */
  bottomBarColor: string;
  /** Secondary bottom button. Read-only reference. */
  readonly SecondaryButton: BottomButton;
  /** Screen safe-area insets. Read-only. */
  readonly safeAreaInset: SafeAreaInset;
  /** Content safe-area insets. Read-only. */
  readonly contentSafeAreaInset: ContentSafeAreaInset;
  /** Current visible height. CSS: `--tg-viewport-height`. Prefer stable height for pinning UI. Read-only. */
  readonly viewportHeight: number;
  /** Last stable visible height. CSS: `--tg-viewport-stable-height`. Read-only. */
  readonly viewportStableHeight: number;
  /** Current header color (`#RRGGBB`). */
  headerColor: string;
  /** Current background color (`#RRGGBB`). */
  backgroundColor: string;
  /** Whether a closing-confirmation prompt is shown. Default: `false`. */
  isClosingConfirmationEnabled: boolean;
  /** Whether vertical close/minimize swipes are enabled. The SDK disables them on load. */
  isVerticalSwipesEnabled: boolean;
  /** Back button in the header. Read-only reference. */
  readonly BackButton: BackButton;
  /** Main bottom button. Read-only reference. */
  readonly MainButton: BottomButton;
  /** Settings item in the context menu. Read-only reference. */
  readonly SettingsButton: SettingsButton;
  /** Haptic feedback controller. Read-only reference. */
  readonly HapticFeedback: HapticFeedback;
  /** Accelerometer controller. Read-only reference. */
  readonly Accelerometer: Accelerometer;
  /** Device-orientation controller. Read-only reference. */
  readonly DeviceOrientation: DeviceOrientation;
  /** Gyroscope controller. Read-only reference. */
  readonly Gyroscope: Gyroscope;
  /** Biometric manager. Read-only reference. */
  readonly BiometricManager: BiometricManager;

  /** Returns `true` if the user's SDK version is >= `version`. */
  isVersionAtLeast(version: string): boolean;
  /** Sets header color (`#RRGGBB`, or `bg_color` / `secondary_bg_color`). */
  setHeaderColor(color: string): void;
  /** Sets background color (`#RRGGBB`, or `bg_color` / `secondary_bg_color`). */
  setBackgroundColor(color: string): void;
  /** Sets bottom bar color. */
  setBottomBarColor(color: string): void;
  /** Enables the closing-confirmation prompt. */
  enableClosingConfirmation(): void;
  /** Disables the closing-confirmation prompt. */
  disableClosingConfirmation(): void;
  /** Enables vertical close/minimize swipes. */
  enableVerticalSwipes(): void;
  /** Disables vertical close/minimize swipes. */
  disableVerticalSwipes(): void;
  /** Registers an event handler. Use a stable reference to remove it later. */
  onEvent<K extends WebAppEventType>(eventType: K, eventHandler: WebAppEventMap[K]): void;
  /** Removes a previously registered handler (same function reference). */
  offEvent<K extends WebAppEventType>(eventType: K, eventHandler: WebAppEventMap[K]): void;
  /**
   * Opens a link in an external browser. User-interaction only.
   * @remarks Payment gateways MUST be opened with this method, outside Eitaa.
   */
  openLink(url: string, options?: OpenLinkOptions): void;
  /** Opens an `eitaa.com` link inside Eitaa. Host must be `eitaa.com`. */
  openEitaaLink(url: string, options?: OpenEitaaLinkOptions): void;
  /** Shows a native popup. Callback receives the pressed button id, or `null`. */
  showPopup(params: PopupParams, callback?: (buttonId: string | null) => void): void;
  /** Shows a simple alert with a Close button. Callback takes no arguments. */
  showAlert(message: string, callback?: () => void): void;
  /** Shows an OK/Confirm popup. Callback receives whether OK was pressed. */
  showConfirm(message: string, callback?: (confirmed: boolean) => void): void;
  /**
   * Shows the QR scanner. Return a truthy value from the callback to close it.
   * `data` is `null` when the scanned payload is absent.
   */
  showScanQrPopup(params: ScanQrPopupParams, callback?: (data: string | null) => boolean | void): void;
  /** Closes the QR-scanner popup. */
  closeScanQrPopup(): void;
  /** Requests permission to send messages to the user. Callback receives the decision. */
  requestWriteAccess(callback?: (granted: boolean) => void): void;
  /**
   * Requests the user's phone number.
   * @remarks DOC/SDK DISCREPANCY: docs describe a raw string; the SDK passes a
   * `RequestedContact` object (raw string at `.response`). Never base login on phone.
   */
  requestContact(callback?: (shared: boolean, contactData: RequestedContact) => void): void;
  /** Signals the app is ready to display (hides the loading placeholder). */
  ready(): void;
  /** Expands to the maximum available height. */
  expand(): void;
  /** Closes the Web App. */
  close(options?: CloseOptions): void;
  /** Adds the Web App to the device home screen. Requires SDK >= 1.3. */
  addToHomeScreen(): void;
  /** Checks home-screen presence. Callback receives the status. Requires SDK >= 1.3. */
  checkHomeScreenStatus(callback?: (status: HomeScreenStatus) => void): void;
  /** Locks screen orientation. */
  lockOrientation(): void;
  /** Unlocks screen orientation. */
  unlockOrientation(): void;
  /** Exits fullscreen. Requires SDK >= 1.3. */
  exitFullscreen(): void;
  /** Requests fullscreen. Requires SDK >= 1.3. */
  requestFullscreen(): void;
  /**
   * Requests a file download. Requires SDK >= 1.4.
   * @remarks `callback(isDownloading)` is [SDK-only] (not on the docs site).
   */
  downloadFile(params: DownloadFileParams, callback?: (isDownloading: boolean) => void): void;
  /** Enables screenshot/recording prevention. */
  enableWindowSecure(): void;
  /** Disables screenshot/recording prevention. */
  disableWindowSecure(): void;
  /** Toggles audio between speaker and earpiece. Requires SDK >= 1.6. */
  requestToggleSpeaker(): void;
  /**
   * Invokes a custom server-side method.
   * @remarks [SDK-only] Present in `eitaa-web-app.js`; not on the docs site.
   * Callback receives `(error, result)`; either is `null` when absent.
   */
  invokeCustomMethod(
    method: string,
    params?: Record<string, unknown>,
    callback?: (error: string | null, result: unknown) => void
  ): void;
}
