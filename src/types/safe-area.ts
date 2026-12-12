/**
 * Screen safe-area insets (px) to avoid system UI (notch, status/nav bars).
 * @see {@link https://developer.eitaa.com/docs/Develop/JsSDK/safe-area/#safeareainset}
 */
export interface SafeAreaInset {
  /** Top inset. CSS: `--tg-safe-area-inset-top`. */
  top: number;
  /** Bottom inset. CSS: `--tg-safe-area-inset-bottom`. */
  bottom: number;
  /** Left inset. CSS: `--tg-safe-area-inset-left`. */
  left: number;
  /** Right inset. CSS: `--tg-safe-area-inset-right`. */
  right: number;
}

/**
 * Content safe-area insets (px) to avoid Eitaa's own UI chrome.
 * @see {@link https://developer.eitaa.com/docs/Develop/JsSDK/safe-area/#contentsafeareainset}
 */
export interface ContentSafeAreaInset {
  /** Top inset. CSS: `--tg-content-safe-area-inset-top`. */
  top: number;
  /** Bottom inset. CSS: `--tg-content-safe-area-inset-bottom`. */
  bottom: number;
  /** Left inset. CSS: `--tg-content-safe-area-inset-left`. */
  left: number;
  /** Right inset. CSS: `--tg-content-safe-area-inset-right`. */
  right: number;
}
