import type { EitaaSDK } from './index.js';

/**
 * Global augmentation for the `Window` object.
 * Importing this package types `window.Eitaa.WebApp` everywhere.
 *
 * `Eitaa` is OPTIONAL: it exists only when the official `eitaa-web-app.js`
 * script has loaded inside the Eitaa client. Always guard before use.
 */
declare global {
  interface Window {
    /** The Eitaa JsSDK namespace. `undefined` outside the Eitaa environment. */
    Eitaa?: EitaaSDK;
  }
}

export {};
