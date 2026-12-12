/**
 * Options for `openLink`.
 * @see {@link https://developer.eitaa.com/docs/Develop/JsSDK/open-link-and-download/#openlinkoptions}
 */
export interface OpenLinkOptions {
  /** Try to open the destination as an Instant View. */
  try_instant_view?: boolean;
  /** Try to open in the device's default external browser. Requires SDK >= 1.3. */
  try_browser?: boolean;
}

/**
 * Options for `openEitaaLink`.
 * @remarks [SDK-only] Present in `eitaa-web-app.js`; not listed on the docs site.
 */
export interface OpenEitaaLinkOptions {
  /** Force opening via a request even if it could be handled inline. */
  force_request?: boolean;
}

/**
 * Options for `close`.
 * @remarks [SDK-only] Present in `eitaa-web-app.js`; not listed on the docs site.
 */
export interface CloseOptions {
  /** Return to the previous activity after closing. */
  return_back?: boolean;
}

/**
 * File-download request parameters.
 * @see {@link https://developer.eitaa.com/docs/Develop/JsSDK/open-link-and-download/#downloadfileparams}
 */
export interface DownloadFileParams {
  /** HTTPS URL of the file. REQUIRED. */
  url: string;
  /** Suggested file name (with extension). REQUIRED. */
  file_name: string;
}
