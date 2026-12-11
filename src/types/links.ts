/** Options for opening a link via `openLink`. */
export interface OpenLinkOptions {
  /** If possible, tries to display the link destination as an Instant View. */
  try_instant_view?: boolean;

  /**
   * If true, tries to open the link in the device's default external browser.
   * @remarks Otherwise, the default client behavior is applied.
   */
  try_browser?: boolean;
}

/** Parameters for requesting a file download. */
export interface DownloadFileParams {
  /** HTTPS URL of the file to download. */
  url: string;

  /** Suggested name for the downloaded file (including extension). */
  file_name: string;
}
