/**
 * Contains the current theme settings of the Eitaa app.
 * The Mini App can adjust its UI to match the user's Eitaa theme in real-time.
 * @see {@link https://developer.eitaa.com/docs/Develop/JsSDK/theme-params Eitaa ThemeParams Docs}
 */
export interface ThemeParams {
  /** Background color in `#RRGGBB` format. CSS: `var(--tg-theme-bg-color)` */
  bg_color?: string;

  /** Main text color in `#RRGGBB` format. CSS: `var(--tg-theme-text-color)` */
  text_color?: string;

  /** Hint text color in `#RRGGBB` format. CSS: `var(--tg-theme-hint-color)` */
  hint_color?: string;

  /** Link color in `#RRGGBB` format. CSS: `var(--tg-theme-link-color)` */
  link_color?: string;

  /** Button color in `#RRGGBB` format. CSS: `var(--tg-theme-button-color)` */
  button_color?: string;

  /** Button text color in `#RRGGBB` format. CSS: `var(--tg-theme-button-text-color)` */
  button_text_color?: string;

  /** Secondary background color in `#RRGGBB` format. CSS: `var(--tg-theme-secondary-bg-color)` */
  secondary_bg_color?: string;

  /** Header background color in `#RRGGBB` format. CSS: `var(--tg-theme-header-bg-color)` */
  header_bg_color?: string;

  /** Bottom bar background color in `#RRGGBB` format. CSS: `var(--tg-theme-bottom-bar-bg-color)` */
  bottom_bar_bg_color?: string;
}
