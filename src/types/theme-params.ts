/**
 * Current Eitaa theme colors. Every field is optional and may be `undefined`
 * until the theme is applied. Each maps to a `--tg-theme-*` CSS variable.
 * @see {@link https://developer.eitaa.com/docs/Develop/JsSDK/theme-params}
 */
export interface ThemeParams {
  /** Background color (`#RRGGBB`). CSS: `--tg-theme-bg-color`. */
  bg_color?: string;
  /** Main text color. CSS: `--tg-theme-text-color`. */
  text_color?: string;
  /** Hint text color. CSS: `--tg-theme-hint-color`. */
  hint_color?: string;
  /** Link color. CSS: `--tg-theme-link-color`. */
  link_color?: string;
  /** Button color. CSS: `--tg-theme-button-color`. */
  button_color?: string;
  /** Button text color. CSS: `--tg-theme-button-text-color`. */
  button_text_color?: string;
  /** Secondary background color. CSS: `--tg-theme-secondary-bg-color`. */
  secondary_bg_color?: string;
  /** Header background color. CSS: `--tg-theme-header-bg-color`. */
  header_bg_color?: string;
  /** Accent text color. CSS: `--tg-theme-accent-text-color`. */
  accent_text_color?: string;
  /** Section background color (use with `secondary_bg_color`). CSS: `--tg-theme-section-bg-color`. */
  section_bg_color?: string;
  /** Section header text color. CSS: `--tg-theme-section-header-text-color`. */
  section_header_text_color?: string;
  /** Section separator color. CSS: `--tg-theme-section-separator-color`. */
  section_separator_color?: string;
  /** Subtitle text color. CSS: `--tg-theme-subtitle-text-color`. */
  subtitle_text_color?: string;
  /** Destructive-action text color. CSS: `--tg-theme-destructive-text-color`. */
  destructive_text_color?: string;
  /** Bottom bar background color. CSS: `--tg-theme-bottom-bar-bg-color`. */
  bottom_bar_bg_color?: string;
}
