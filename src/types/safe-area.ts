/** Safe area insets of the screen to prevent overlap with system elements (e.g., notches, status bars, navigation bars). */
export interface SafeAreaInset {
  /** Top padding in pixels. CSS: `var(--tg-safe-area-inset-top)` */
  top: number;

  /** Bottom padding in pixels. CSS: `var(--tg-safe-area-inset-bottom)` */
  bottom: number;

  /** Left padding in pixels. CSS: `var(--tg-safe-area-inset-left)` */
  left: number;

  /** Right padding in pixels. CSS: `var(--tg-safe-area-inset-right)` */
  right: number;
}

/** Safe area insets of the page content to prevent overlap with Eitaa's internal UI elements. */
export interface ContentSafeAreaInset {
  /** Top padding of the content area in pixels. CSS: `var(--tg-content-safe-area-inset-top)` */
  top: number;

  /** Bottom padding of the content area in pixels. CSS: `var(--tg-content-safe-area-inset-bottom)` */
  bottom: number;

  /** Left padding of the content area in pixels. CSS: `var(--tg-content-safe-area-inset-left)` */
  left: number;

  /** Right padding of the content area in pixels. CSS: `var(--tg-content-safe-area-inset-right)` */
  right: number;
}
