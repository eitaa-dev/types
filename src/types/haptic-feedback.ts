/** Impact styles. @see {@link https://developer.eitaa.com/docs/Develop/JsSDK/haptic-feedback} */
export type HapticImpactStyle = 'light' | 'medium' | 'heavy' | 'rigid' | 'soft';

/** Notification types. @see {@link https://developer.eitaa.com/docs/Develop/JsSDK/haptic-feedback} */
export type HapticNotificationType = 'error' | 'success' | 'warning';

/**
 * Haptic feedback controller. Methods return the instance for chaining.
 * Invalid style/type values make the SDK THROW.
 * @see {@link https://developer.eitaa.com/docs/Develop/JsSDK/haptic-feedback}
 */
export interface HapticFeedback {
  /** Plays an impact haptic. */
  impactOccurred(style: HapticImpactStyle): HapticFeedback;
  /** Plays a notification haptic (success/error/warning). */
  notificationOccurred(type: HapticNotificationType): HapticFeedback;
  /**
   * Plays a selection-change haptic.
   * @remarks Use ONLY when the selection changes (e.g. scrolling a picker),
   * NOT when the user makes or confirms a selection.
   */
  selectionChanged(): HapticFeedback;
}
