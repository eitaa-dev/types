/** Parameters for configuring a BottomButton. */
export interface BottomButtonParams {
  /** Button text. */
  text?: string;

  /** Button color in `#RRGGBB` format. */
  color?: string;

  /** Button text color in `#RRGGBB` format. */
  text_color?: string;

  /** Whether the button is active (clickable). */
  is_active?: boolean;

  /** Whether the button is visible. */
  is_visible?: boolean;

  /** Position of the secondary button relative to the main button. */
  position?: 'left' | 'right' | 'top' | 'bottom';

  /** Whether the button has a shine effect (only for secondary button when both are active). */
  has_shine_effect?: boolean;
}

/** An object controlling the main or secondary button displayed at the bottom of the Mini App. */
export interface BottomButton {
  /** Button type. Can be 'main' or 'secondary'. */
  type: 'main' | 'secondary';

  /** Current button text. */
  text: string;

  /** Current button color. */
  color: string;

  /** Current button text color. */
  textColor: string;

  /** Whether the button is currently visible. */
  isVisible: boolean;

  /** Whether the button is currently active. */
  isActive: boolean;

  /** Whether the button has a shine effect. */
  hasShineEffect: boolean;

  /** Position of the secondary button. */
  position: 'left' | 'right' | 'top' | 'bottom';

  /** Readonly. Indicates whether the button is currently showing a loading indicator. */
  readonly isProgressVisible: boolean;

  /** Sets the button text. @returns The BottomButton instance for method chaining. */
  setText(text: string): BottomButton;

  /** Registers a click event handler. @returns The BottomButton instance for method chaining. */
  onClick(callback: () => void): BottomButton;

  /** Removes a previously registered click event handler. @returns The BottomButton instance for method chaining. */
  offClick(callback: () => void): BottomButton;

  /** Makes the button visible. @returns The BottomButton instance for method chaining. */
  show(): BottomButton;

  /** Hides the button. @returns The BottomButton instance for method chaining. */
  hide(): BottomButton;

  /** Makes the button active (clickable). @returns The BottomButton instance for method chaining. */
  enable(): BottomButton;

  /** Makes the button inactive (grayed out, not clickable). @returns The BottomButton instance for method chaining. */
  disable(): BottomButton;

  /**
   * Shows a loading indicator on the button.
   * @param leaveActive - If true, the button remains active while loading. Otherwise, it becomes disabled.
   * @returns The BottomButton instance for method chaining.
   */
  showProgress(leaveActive?: boolean): BottomButton;

  /** Hides the loading indicator. @returns The BottomButton instance for method chaining. */
  hideProgress(): BottomButton;

  /**
   * Sets multiple button parameters at once.
   * @returns The BottomButton instance for method chaining.
   */
  setParams(params: BottomButtonParams): BottomButton;
}

/** An object to control the back button displayed in the Eitaa UI header. */
export interface BackButton {
  /** Whether the button is currently visible. Defaults to false. */
  isVisible: boolean;

  /** Registers a press event handler. @returns The BackButton instance for method chaining. */
  onClick(callback: () => void): BackButton;

  /** Removes a previously registered press event handler. @returns The BackButton instance for method chaining. */
  offClick(callback: () => void): BackButton;

  /** Makes the button visible and active. @returns The BackButton instance for method chaining. */
  show(): BackButton;

  /** Hides the button. @returns The BackButton instance for method chaining. */
  hide(): BackButton;
}

/** An object to control the settings item in the Mini App's context menu (three dots). */
export interface SettingsButton {
  /** Whether the context menu item is currently visible. Defaults to false. */
  isVisible: boolean;

  /** Registers a press event handler for the settings item. @returns The SettingsButton instance for method chaining. */
  onClick(callback: () => void): SettingsButton;

  /** Removes a previously registered press event handler. @returns The SettingsButton instance for method chaining. */
  offClick(callback: () => void): SettingsButton;

  /** Makes the settings item visible in the context menu. @returns The SettingsButton instance for method chaining. */
  show(): SettingsButton;

  /** Hides the settings item in the context menu. @returns The SettingsButton instance for method chaining. */
  hide(): SettingsButton;
}
