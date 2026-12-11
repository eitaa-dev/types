/** Represents a button configuration for a native popup. */
export interface PopupButton {
  /**
   * Button identifier (0-64 characters).
   * @remarks This ID will be returned in the callback and the `popupClosed` event when the button is pressed.
   */
  id?: string;

  /**
   * Button type. Defaults to 'default'.
   * - `default`: A button with the default style.
   * - `ok`: A button with the localized "OK" text.
   * - `close`: A button with the localized "Close" text.
   * - `cancel`: A button with the localized "Cancel" text.
   * - `destructive`: A button with a style indicating a destructive action (e.g., "Delete").
   */
  type?: 'default' | 'ok' | 'close' | 'cancel' | 'destructive';

  /**
   * Text displayed on the button (0-64 characters).
   * @remarks Required if the `type` is 'default' or 'destructive'. Irrelevant for other types.
   */
  text?: string;
}

/** Parameters for showing a native popup window. */
export interface PopupParams {
  /** Text to be displayed in the window title (0-64 characters). */
  title?: string;

  /**
   * Message to be displayed in the window body (1-256 characters).
   * @remarks This field is required.
   */
  message: string;

  /**
   * List of buttons to be displayed in the popup (1 to 3 buttons).
   * @remarks Defaults to `[{"type": "close"}]` if not provided.
   */
  buttons?: PopupButton[];
}

/** Parameters for showing a native QR code scanning popup. */
export interface ScanQrPopupParams {
  /** Text to be displayed under the 'Scan QR' title (0-64 characters). */
  text?: string;
}
