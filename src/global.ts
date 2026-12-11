import type { EitaaWebApp } from './index.js';

/**
 * Global augmentation for the Window object.
 * By importing this package, `window.Eitaa.WebApp` will be automatically typed.
 */
declare global {
  interface Window {
    /** The global Eitaa WebApp object, providing access to all Web App features. */
    Eitaa?: {
      WebApp: EitaaWebApp;
    };
  }
}

export {};
