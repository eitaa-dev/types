/**
 * A native popup button.
 * @see {@link https://developer.eitaa.com/docs/Develop/JsSDK/popups/#popupbutton}
 */
export interface PopupButton {
  /** Identifier (0–64 chars), default `''`. Returned in the callback and `popupClosed`. */
  id?: string;
  /** Button style, default `'default'`. */
  type?: 'default' | 'ok' | 'close' | 'cancel' | 'destructive';
  /** Text (0–64 chars). REQUIRED for `'default'` and `'destructive'`; ignored otherwise. */
  text?: string;
}

/**
 * Native popup configuration. Invalid values make the SDK throw.
 * @see {@link https://developer.eitaa.com/docs/Develop/JsSDK/popups/#popupparams}
 */
export interface PopupParams {
  /** Title (0–64 chars). */
  title?: string;
  /** Message body (1–256 chars). REQUIRED. */
  message: string;
  /** 1–3 buttons. Default: `[{ type: 'close' }]`. */
  buttons?: PopupButton[];
}

/**
 * QR-scanner popup configuration.
 * @see {@link https://developer.eitaa.com/docs/Develop/JsSDK/popups/#scanqrpopupparams}
 */
export interface ScanQrPopupParams {
  /** Text under the "Scan QR" title (0–64 chars). */
  text?: string;
}
