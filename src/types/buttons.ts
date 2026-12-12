/**
 * Parameters for `BottomButton.setParams`.
 * @see {@link https://developer.eitaa.com/docs/Develop/JsSDK/buttons}
 */
export interface BottomButtonParams {
  /** Button text (1–64 chars). Required to be non-empty when showing the button. */
  text?: string;
  /**
   * Button color (`#RRGGBB`).
   * @remarks SDK behavior: `false` or `null` resets it to the theme default.
   */
  color?: string | false | null;
  /** Button text color (`#RRGGBB`). `false`/`null` resets to the theme default (SDK). */
  text_color?: string | false | null;
  /** Whether the button is active (clickable). */
  is_active?: boolean;
  /** Whether the button is visible. Showing requires non-empty `text`. */
  is_visible?: boolean;
  /** Secondary-button position relative to the main button. Ignored for the main button. */
  position?: 'left' | 'right' | 'top' | 'bottom';
  /** Shine effect. Applies to the secondary button when both buttons are active. */
  has_shine_effect?: boolean;
}

/**
 * The main or secondary bottom button. All mutating methods return the instance
 * for chaining. There are NO `setColor`/`setTextColor` methods — use `setParams`.
 * @see {@link https://developer.eitaa.com/docs/Develop/JsSDK/buttons/#bottombutton}
 */
export interface BottomButton {
  /** Which button this is. Read-only. */
  readonly type: 'main' | 'secondary';
  /** Current text. Default: "Continue" (main) / "Cancel" (secondary). */
  text: string;
  /** Current color. Default: `themeParams.button_color` (main) / bottom bar color (secondary). */
  color: string;
  /** Current text color. Default: `themeParams.button_text_color` (main) / `button_color` (secondary). */
  textColor: string;
  /** Whether visible. Default: `false`. */
  isVisible: boolean;
  /** Whether active. Default: `true`. */
  isActive: boolean;
  /** Whether the shine effect is on. Default: `false`. Secondary button only. */
  hasShineEffect: boolean;
  /**
   * Secondary-button position. Default: `'left'`.
   * @remarks `undefined` on the MainButton — the SDK defines this only for the secondary button.
   */
  position?: 'left' | 'right' | 'top' | 'bottom';
  /** Whether a loading indicator is shown. Read-only. */
  readonly isProgressVisible: boolean;
  /** Sets the text. */
  setText(text: string): BottomButton;
  /** Registers a click handler (alias of `onEvent('mainButtonClicked'|'secondaryButtonClicked')`). */
  onClick(callback: () => void): BottomButton;
  /** Removes a previously registered click handler (same function reference). */
  offClick(callback: () => void): BottomButton;
  /** Shows the button. Showing the main button hides it from the attachment menu. */
  show(): BottomButton;
  /** Hides the button. */
  hide(): BottomButton;
  /** Enables (makes clickable) the button. */
  enable(): BottomButton;
  /** Disables (grays out) the button. */
  disable(): BottomButton;
  /** Shows a loading indicator. If `leaveActive` is not `true`, the button becomes inactive. */
  showProgress(leaveActive?: boolean): BottomButton;
  /** Hides the loading indicator. */
  hideProgress(): BottomButton;
  /** Sets multiple parameters at once. */
  setParams(params: BottomButtonParams): BottomButton;
}

/**
 * Back button in the Eitaa header.
 * @see {@link https://developer.eitaa.com/docs/Develop/JsSDK/buttons/#backbutton}
 * @remarks PUBLISHING REQUIREMENT: show it on inner pages, hide it on the home page
 * so device back navigation behaves correctly.
 */
export interface BackButton {
  /** Whether visible. Default: `false`. */
  isVisible: boolean;
  /** Registers a press handler (alias of `onEvent('backButtonClicked')`). */
  onClick(callback: () => void): BackButton;
  /** Removes a previously registered press handler. */
  offClick(callback: () => void): BackButton;
  /** Makes the button visible and active. */
  show(): BackButton;
  /** Hides the button. */
  hide(): BackButton;
}

/**
 * Settings item in the Web App context menu (three dots).
 * @see {@link https://developer.eitaa.com/docs/Develop/JsSDK/buttons/#settingsbutton}
 */
export interface SettingsButton {
  /** Whether the item is visible. Default: `false`. */
  isVisible: boolean;
  /** Registers a press handler (alias of `onEvent('settingsButtonClicked')`). */
  onClick(callback: () => void): SettingsButton;
  /** Removes a previously registered press handler. */
  offClick(callback: () => void): SettingsButton;
  /** Shows the settings item. */
  show(): SettingsButton;
  /** Hides the settings item. */
  hide(): SettingsButton;
}
