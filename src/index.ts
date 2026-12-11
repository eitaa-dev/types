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
 * Main Eitaa WebApp interface.
 * Matches the real eitaa-web-app.js API (30 properties, 33 methods) and the official docs.
 */
export interface EitaaWebApp {
  /** Raw init data string. Validate on the server! */
  initData: string;

  /** Parsed init data. Do NOT trust for auth; validate `initData` server-side. */
  initDataUnsafe: WebAppInitData;

  /** SDK version available in the user's Eitaa app. */
  version: string;

  /** Platform of the user's Eitaa app. */
  platform: string;

  /** Current color scheme. CSS: `var(--tg-color-scheme)`. */
  colorScheme: 'light' | 'dark';

  /** Current theme settings. */
  themeParams: ThemeParams;

  /** Whether the Web App is expanded to max height. */
  isExpanded: boolean;

  /** Whether the Web App is active (in focus). */
  isActive: boolean;

  /** Whether the Web App is in fullscreen mode. */
  isFullscreen: boolean;

  /** Whether audio plays through the speaker (true) or earpiece (false). */
  isSpeakerOn: boolean;

  /** Whether screen rotation lock is active. */
  isOrientationLocked: boolean;

  /** Whether screenshot/screen-recording prevention is active. */
  isWindowSecureEnabled: boolean;

  /** Current bottom bar color. */
  bottomBarColor: string;

  /** Secondary button at the bottom of the Web App. */
  SecondaryButton: BottomButton;

  /** Screen safe area insets. */
  safeAreaInset: SafeAreaInset;

  /** Content safe area insets. */
  contentSafeAreaInset: ContentSafeAreaInset;

  /** Current visible height. CSS: `var(--tg-viewport-height)`. Prefer `viewportStableHeight` for pinning UI. */
  viewportHeight: number;

  /** Stable visible height. CSS: `var(--tg-viewport-stable-height)`. */
  viewportStableHeight: number;

  /** Current header color (`#RRGGBB`). */
  headerColor: string;

  /** Current background color (`#RRGGBB`). */
  backgroundColor: string;

  /** Whether a closing confirmation prompt is shown. */
  isClosingConfirmationEnabled: boolean;

  /** Whether vertical swipes to close/minimize are enabled. */
  isVerticalSwipesEnabled: boolean;

  /** Back button in the Eitaa header. */
  BackButton: BackButton;

  /** Main button at the bottom of the Web App. */
  MainButton: BottomButton;

  /** Settings item in the context menu. */
  SettingsButton: SettingsButton;

  /** Haptic feedback controller. */
  HapticFeedback: HapticFeedback;

  /** Accelerometer controller. */
  Accelerometer: Accelerometer;

  /** Device orientation controller. */
  DeviceOrientation: DeviceOrientation;

  /** Gyroscope controller. */
  Gyroscope: Gyroscope;

  /** Biometric authentication manager. */
  BiometricManager: BiometricManager;

  /** True if the user's SDK version is >= the given version. */
  isVersionAtLeast(version: string): boolean;

  /** Set header color (`#RRGGBB`, or `bg_color` / `secondary_bg_color`). */
  setHeaderColor(color: string): void;

  /** Set background color (`#RRGGBB`, or `bg_color` / `secondary_bg_color`). */
  setBackgroundColor(color: string): void;

  /** Set bottom bar color (`#RRGGBB`, or `bg_color` / `secondary_bg_color` / `bottom_bar_bg_color`). */
  setBottomBarColor(color: string): void;

  /** Enable closing confirmation. */
  enableClosingConfirmation(): void;

  /** Disable closing confirmation. */
  disableClosingConfirmation(): void;

  /** Enable vertical swipes to close/minimize. */
  enableVerticalSwipes(): void;

  /** Disable vertical swipes to close/minimize. */
  disableVerticalSwipes(): void;

  /** Set an event handler. */
  onEvent<K extends WebAppEventType>(eventType: K, eventHandler: WebAppEventMap[K]): void;

  /** Remove a previously set event handler. */
  offEvent<K extends WebAppEventType>(eventType: K, eventHandler: WebAppEventMap[K]): void;

  /** Open a link in an external browser (required for payment gateways). User-interaction only. */
  openLink(url: string, options?: OpenLinkOptions): void;

  /** Open an Eitaa link inside the Eitaa app. */
  openEitaaLink(url: string, options?: OpenEitaaLinkOptions): void;

  /** Show a native popup. Callback receives the pressed button id, or null. */
  showPopup(params: PopupParams, callback?: (buttonId: string | null) => void): void;

  /** Show a simple alert with a "Close" button. */
  showAlert(message: string, callback?: () => void): void;

  /** Show a confirm popup with "OK"/"Cancel". Callback receives a boolean. */
  showConfirm(message: string, callback?: (confirmed: boolean) => void): void;

  /** Show a QR scanner popup. Return true from the callback to close it. */
  showScanQrPopup(params: ScanQrPopupParams, callback?: (data: string) => boolean | void): void;

  /** Close the QR scanner popup. */
  closeScanQrPopup(): void;

  /** Request permission to send messages to the user. */
  requestWriteAccess(callback?: (granted: boolean) => void): void;

  /**
   * Request the user's phone number.
   * @remarks Docs describe the 2nd callback arg as a raw string; the SDK passes a
   * `RequestedContact` object whose `response` holds that string. Both are covered.
   * Do NOT base login on phone number.
   */
  requestContact(callback?: (shared: boolean, contactData?: string | RequestedContact) => void): void;

  /** Inform Eitaa the Web App is ready to be displayed. */
  ready(): void;

  /** Expand to the maximum available height. */
  expand(): void;

  /** Close the Web App. */
  close(options?: CloseOptions): void;

  /** Add the Web App to the device home screen. */
  addToHomeScreen(): void;

  /** Check whether the Web App exists on the home screen. */
  checkHomeScreenStatus(callback?: (status: HomeScreenStatus) => void): void;

  /** Enable screen rotation lock. */
  lockOrientation(): void;

  /** Disable screen rotation lock. */
  unlockOrientation(): void;

  /** Exit fullscreen mode. */
  exitFullscreen(): void;

  /** Request fullscreen mode. */
  requestFullscreen(): void;

  /** Request a file download. Callback receives whether downloading started. */
  downloadFile(params: DownloadFileParams, callback?: (isDownloading: boolean) => void): void;

  /** Enable screenshot/screen-recording prevention. */
  enableWindowSecure(): void;

  /** Disable screenshot/screen-recording prevention. */
  disableWindowSecure(): void;

  /** Toggle audio between speaker and earpiece. */
  requestToggleSpeaker(): void;

  /** Invoke a custom server-side method. Callback receives (error, result). */
  invokeCustomMethod(method: string, params?: Record<string, unknown>, callback?: (error: string | null, result: unknown) => void): void;
}
