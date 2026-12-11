import './global.js';

import type { WebAppInitData } from './types/init-data.js';
import type { ThemeParams } from './types/theme-params.js';
import type { BottomButton, BackButton, SettingsButton } from './types/buttons.js';
import type { SafeAreaInset, ContentSafeAreaInset } from './types/safe-area.js';
import type { HapticFeedback } from './types/haptic-feedback.js';
import type { Accelerometer, DeviceOrientation, Gyroscope } from './types/sensors.js';
import type { BiometricManager } from './types/biometric.js';
import type { PopupParams, ScanQrPopupParams } from './types/popups.js';
import type { OpenLinkOptions, DownloadFileParams } from './types/links.js';
import type { WebAppEventType, WebAppEventMap } from './types/events.js';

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
 * Provides access to all Mini App features, properties, and methods.
 * @see {@link https://developer.eitaa.com/docs/Develop/JsSDK/ Eitaa WebApp SDK Docs}
 */
export interface EitaaWebApp {
  /**
   * A raw string of data transferred to the Mini App, suitable for data validation.
   * @remarks **CRITICAL:** Data validation must ALWAYS be done on the server side!
   */
  initData: string;

  /**
   * An object with parsed input data transferred to the Mini App.
   * @remarks **WARNING:** Data in this field should NOT be trusted. You should only use `initData` data on the server and only after cryptographic validation.
   */
  initDataUnsafe: WebAppInitData;

  /** The version of the Web App SDK available in the user's Eitaa app. */
  version: string;

  /** The platform of the user's Eitaa app (e.g., 'android', 'ios', 'web'). */
  platform: string;

  /** The color scheme currently used in the Eitaa app. Also available in CSS as `var(--tg-color-scheme)`. */
  colorScheme: 'light' | 'dark';

  /** An object containing the current theme settings used in the Eitaa app. */
  themeParams: ThemeParams;

  /** If True, the Mini App is expanded to the maximum available height. If False, it occupies part of the screen. */
  isExpanded: boolean;

  /** Indicates whether the Mini App is currently active (in focus). */
  isActive: boolean;

  /** Indicates whether the Mini App is in fullscreen mode. */
  isFullscreen: boolean;

  /** Indicates whether audio in the Mini App is playing through the speaker (true) or earpiece (false). */
  isSpeakerOn: boolean;

  /** Indicates whether screen rotation lock is active. */
  isOrientationLocked: boolean;

  /** Indicates whether preventing screenshots or screen recording is active. */
  isWindowSecureEnabled: boolean;

  /** The current color of the bottom bar of the Mini App. */
  bottomBarColor: string;

  /** An object controlling the secondary button displayed at the bottom of the Mini App. */
  SecondaryButton: BottomButton;

  /** An object related to safe area insets of the screen to prevent overlap with system elements. */
  safeAreaInset: SafeAreaInset;

  /** An object related to safe area insets of the page content to prevent overlap with UI elements. */
  contentSafeAreaInset: ContentSafeAreaInset;

  /**
   * The current height of the visible area of the Mini App. Also available in CSS as `var(--tg-viewport-height)`.
   * @remarks The refresh rate of this value is not sufficient to smoothly follow the bottom edge of the window. Use `viewportStableHeight` for pinning UI elements to the bottom.
   */
  viewportHeight: number;

  /**
   * The height of the visible area of the Mini App in its last stable state. Also available in CSS as `var(--tg-viewport-stable-height)`.
   * @remarks Unlike `viewportHeight`, this value does not change with user gestures or during animations.
   */
  viewportStableHeight: number;

  /** The current header color in `#RRGGBB` format. */
  headerColor: string;

  /** The current background color in `#RRGGBB` format. */
  backgroundColor: string;

  /** If True, a confirmation prompt is shown when the user tries to close the Mini App. */
  isClosingConfirmationEnabled: boolean;

  /** If True, vertical swipes to close or minimize the Mini App are enabled. */
  isVerticalSwipesEnabled: boolean;

  /** An object to control the back button displayed in the Eitaa UI header. */
  BackButton: BackButton;

  /** An object to control the main button displayed at the bottom of the Mini App. */
  MainButton: BottomButton;

  /** An object to control the settings item in the Mini App's context menu. */
  SettingsButton: SettingsButton;

  /** An object to control haptic feedback. */
  HapticFeedback: HapticFeedback;

  /** An object to control the accelerometer. */
  Accelerometer: Accelerometer;

  /** An object to control device orientation. */
  DeviceOrientation: DeviceOrientation;

  /** An object to control the gyroscope. */
  Gyroscope: Gyroscope;

  /** An object to manage biometric authentication. */
  BiometricManager: BiometricManager;

  /**
   * Returns True if the version of the Eitaa Web App SDK in the user's app is greater than or equal to the version passed.
   * @param version - The version string to compare against (e.g., "1.6.0").
   */
  isVersionAtLeast(version: string): boolean;

  /**
   * Sets the app header color.
   * @param color - Color in `#RRGGBB` format. You can also use the keywords `bg_color` and `secondary_bg_color`.
   */
  setHeaderColor(color: string): void;

  /**
   * Sets the Mini App background color.
   * @param color - Color in `#RRGGBB` format. You can also use the keywords `bg_color` and `secondary_bg_color`.
   */
  setBackgroundColor(color: string): void;

  /** Sets the bottom bar color. */
  setBottomBarColor(color: string): void;

  /** Enables closing confirmation when the user tries to close the Mini App. */
  enableClosingConfirmation(): void;

  /** Disables closing confirmation when the user tries to close the Mini App. */
  disableClosingConfirmation(): void;

  /** Enables vertical swipes to close or minimize the Mini App. */
  enableVerticalSwipes(): void;

  /** Disables vertical swipes to close or minimize the Mini App. */
  disableVerticalSwipes(): void;

  /**
   * Sets the app event handler.
   * @param eventType - The type of event to listen for.
   * @param eventHandler - The callback function to execute when the event occurs.
   */
  onEvent<K extends WebAppEventType>(eventType: K, eventHandler: WebAppEventMap[K]): void;

  /**
   * Removes a previously set event handler.
   * @param eventType - The type of event to stop listening for.
   * @param eventHandler - The callback function to remove.
   */
  offEvent<K extends WebAppEventType>(eventType: K, eventHandler: WebAppEventMap[K]): void;

  /**
   * Opens a link in an external browser. The Mini App will not be closed.
   * @param url - The URL to open.
   * @param options - Optional settings for opening the link.
   * @remarks This method can ONLY be called in response to user interaction (e.g., a click). Payment gateways MUST be opened with this method outside the Eitaa environment.
   */
  openLink(url: string, options?: OpenLinkOptions): void;

  /**
   * Opens an Eitaa link inside the Eitaa app. The Mini App will not be closed.
   * @param url - The Eitaa link to open.
   */
  openEitaaLink(url: string): void;

  /**
   * Shows a native popup.
   * @param params - The popup configuration parameters.
   * @param callback - Optional callback fired when the popup is closed, receiving the pressed button's ID.
   */
  showPopup(params: PopupParams, callback?: (buttonId?: string) => void): void;

  /**
   * Shows a message in a simple alert with a "Close" button.
   * @param message - The message to display.
   * @param callback - Optional callback fired when the alert is closed.
   */
  showAlert(message: string, callback?: () => void): void;

  /**
   * Shows a message in a simple confirmation popup with "OK" and "Cancel" buttons.
   * @param message - The message to display.
   * @param callback - Optional callback fired when the popup is closed, receiving a boolean indicating if "OK" was pressed.
   */
  showConfirm(message: string, callback?: (confirmed: boolean) => void): void;

  /**
   * Shows a native popup for scanning a QR code.
   * @param params - The QR popup configuration parameters.
   * @param callback - Optional callback fired when a QR code is read. Returning `true` closes the popup.
   */
  showScanQrPopup(params: ScanQrPopupParams, callback?: (data: string) => boolean): void;

  /** Closes the native QR code scanning popup. */
  closeScanQrPopup(): void;

  /**
   * Shows a native popup requesting permission for the app to send messages to the user.
   * @param callback - Optional callback fired when the request is finished, receiving a boolean indicating if access was granted.
   */
  requestWriteAccess(callback?: (granted: boolean) => void): void;

  /**
   * Shows a native popup requesting the user's phone number.
   * @param callback - Optional callback fired when the request is finished. First arg is boolean (shared or not), second arg is the contact data string with hash.
   * @remarks User login should NOT be based on phone number. Receiving a phone number is only allowed if there is a real need.
   */
  requestContact(callback?: (shared: boolean, contactData?: string) => void): void;

  /**
   * Informs the Eitaa app that the Mini App is ready to be displayed.
   * @remarks After calling this, the loading placeholder is hidden and the Mini App is shown. Call this after preload authentication and when essential UI elements are loaded.
   */
  ready(): void;

  /** Expands the Mini App to the maximum available height. */
  expand(): void;

  /** Closes the Mini App. */
  close(): void;

  /** Adds the Mini App to the device's home screen. */
  addToHomeScreen(): void;

  /**
   * Checks the existence of the Mini App on the home screen.
   * @param callback - Optional callback receiving the status string.
   */
  checkHomeScreenStatus(callback?: (status: string) => void): void;

  /** Enables screen rotation lock. */
  lockOrientation(): void;

  /** Disables screen rotation lock. */
  unlockOrientation(): void;

  /** Exits fullscreen mode. */
  exitFullscreen(): void;

  /** Requests fullscreen mode. */
  requestFullscreen(): void;

  /**
   * Shows a file download request.
   * @param params - The download configuration parameters.
   */
  downloadFile(params: DownloadFileParams): void;

  /** Enables the feature that prevents taking screenshots and screen recording. */
  enableWindowSecure(): void;

  /** Disables the feature that prevents taking screenshots and screen recording. */
  disableWindowSecure(): void;

  /** Toggles audio playback in the Mini App between speaker and earpiece. */
  requestToggleSpeaker(): void;
}
