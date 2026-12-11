/** Style of the haptic impact. */
export type HapticImpactStyle = 'light' | 'medium' | 'heavy' | 'rigid' | 'soft';

/** Type of the haptic notification. */
export type HapticNotificationType = 'error' | 'success' | 'warning';

/** An object to control haptic feedback (vibration) on the device. */
export interface HapticFeedback {
  /**
   * Indicates that a physical impact has occurred. Eitaa will play appropriate haptics based on the style.
   * @param style - The style of the impact (e.g., 'light' for small UI elements, 'heavy' for large ones).
   * @returns The HapticFeedback instance for method chaining.
   */
  impactOccurred(style: HapticImpactStyle): HapticFeedback;

  /**
   * Indicates that a task or action has succeeded, failed, or produced a warning.
   * @param type - The type of notification ('error', 'success', or 'warning').
   * @returns The HapticFeedback instance for method chaining.
   */
  notificationOccurred(type: HapticNotificationType): HapticFeedback;

  /**
   * Indicates that the user has changed a selection.
   * @remarks Do NOT use this feedback when the user makes or confirms a selection; use it ONLY when the selection actively changes (e.g., scrolling through a picker).
   * @returns The HapticFeedback instance for method chaining.
   */
  selectionChanged(): HapticFeedback;
}
