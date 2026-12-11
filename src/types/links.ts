/** Options for `openLink`. */
export interface OpenLinkOptions {
  /** Try to display the destination as an Instant View. */
  try_instant_view?: boolean;

  /** Try to open the link in the device's default external browser. */
  try_browser?: boolean;
}

/** Options for `openEitaaLink`. */
export interface OpenEitaaLinkOptions {
  /** Force opening the link via a request even if it could be handled inline. */
  force_request?: boolean;
}

/** Options for `close`. */
export interface CloseOptions {
  /** Return back to the previous activity after closing. */
  return_back?: boolean;
}

/** Parameters for `downloadFile`. */
export interface DownloadFileParams {
  /** HTTPS URL of the file to download. */
  url: string;

  /** Suggested file name (including extension). */
  file_name: string;
}
