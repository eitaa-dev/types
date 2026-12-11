/**
 * Union type of all supported Web App event types.
 * Useful for restricting string literals to only valid event names.
 */
export type WebAppEventType =
  | 'themeChanged'
  | 'viewportChanged'
  | 'mainButtonClicked'
  | 'secondaryButtonClicked'
  | 'backButtonClicked'
  | 'settingsButtonClicked'
  | 'popupClosed'
  | 'qrTextReceived'
  | 'clipboardTextReceived'
  | 'writeAccessRequested'
  | 'contactRequested'
  | 'biometricManagerUpdated'
  | 'biometricAuthRequested';

/**
 * Mapping of Web App event types to their respective handler signatures.
 * This interface ensures strict type safety when using `onEvent` and `offEvent` methods.
 * @see {@link https://developer.eitaa.com/docs/Develop/JsSDK/ Eitaa WebApp SDK Docs}
 */
export interface WebAppEventMap {
  /** Fired when the theme settings are changed in the Eitaa app. Read new settings from `themeParams`. */
  themeChanged: () => void;

  /**
   * Fired when the viewport height is changed.
   * @param params - An object containing `isStateStable`, which is `true` if the viewport height has reached its stable state after animations or gestures.
   */
  viewportChanged: (params: { isStateStable: boolean }) => void;

  /** Fired when the main button is pressed. */
  mainButtonClicked: () => void;

  /** Fired when the secondary button is pressed. */
  secondaryButtonClicked: () => void;

  /** Fired when the back button is pressed. */
  backButtonClicked: () => void;

  /** Fired when the settings button in the context menu is pressed. */
  settingsButtonClicked: () => void;

  /**
   * Fired when a native popup is closed.
   * @param params - An object containing the `button_id` of the pressed button, if any was pressed.
   */
  popupClosed: (params: { button_id?: string }) => void;

  /**
   * Fired when the QR code scanner reads a text.
   * @param params - An object containing the `data` read from the QR code.
   */
  qrTextReceived: (params: { data: string }) => void;

  /**
   * Fired when clipboard text is received (after calling `readTextFromClipboard`).
   * @param params - An object containing the `data` read from the clipboard.
   */
  clipboardTextReceived: (params: { data: string }) => void;

  /**
   * Fired when the write access request is finished.
   * @param params - An object containing the `status` of the request ('allowed' or 'cancelled').
   */
  writeAccessRequested: (params: { status: 'allowed' | 'cancelled' }) => void;

  /**
   * Fired when the contact request is finished.
   * @param params - An object containing the `status` of the request ('sent' or 'cancelled').
   */
  contactRequested: (params: { status: 'sent' | 'cancelled' }) => void;

  /** Fired when the BiometricManager object is updated (e.g., when access is granted, or a token is saved/removed). */
  biometricManagerUpdated: () => void;

  /**
   * Fired when the biometric authentication request is finished.
   * @param params - An object containing `isAuthenticated` (boolean) and optionally the `biometricToken` (string) if authentication was successful.
   */
  biometricAuthRequested: (params: { isAuthenticated: boolean; biometricToken?: string }) => void;
}
