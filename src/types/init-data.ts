/**
 * Represents a user object containing data about the current user.
 * @see {@link https://developer.eitaa.com/docs/Develop/JsSDK/ Eitaa WebApp SDK Docs}
 */
export interface WebAppUser {
  /**
   * A unique identifier for the user.
   * @remarks This number may have more than 32 significant bits. It has at most 52 significant bits,
   * so a 64-bit integer or double-precision float type is safe for storing this identifier.
   */
  id: number;

  /** User's first name. */
  first_name: string;

  /** User's last name (optional). */
  last_name?: string;

  /**
   * IETF language tag of the user's language.
   * @remarks Returned only in the `user` section.
   */
  language_code?: string;

  /** True, if this user allowed the bot/mini app to message them. */
  allows_write_to_pm?: true;
}

/**
 * Raw data transferred to the Mini App, convenient for data validation.
 * @see {@link https://developer.eitaa.com/docs/Develop/JsSDK/ Eitaa WebApp SDK Docs}
 */
export interface WebAppInitData {
  /** A unique identifier for the Web App session (optional). */
  query_id?: string;

  /** An object containing data about the current user (optional). */
  user?: WebAppUser;

  /**
   * Type of the chat from which the Mini App was opened.
   * @remarks Can be either "private", "group", or "channelOrSupergroup". Returned only for Mini Apps launched from direct links.
   */
  chat_type?: 'private' | 'group' | 'channelOrSupergroup';

  /**
   * A unique identifier for the chat where the Mini App was opened.
   * @remarks Returned only for Mini Apps launched from direct links.
   */
  chat_instance?: string;

  /** The value of the `start_param` parameter, also sent in the GET parameter `tgWebAppStartParam`. */
  start_param?: string;

  /** Unix time when the form was opened. */
  auth_date: number;

  /** A unique identifier that specifies which device and Eitaa account the user used to log into the app or Mini App. */
  device_id: string;

  /**
   * A hash of all passed parameters, which the app server can use to verify their validity.
   * @remarks **CRITICAL:** Data validation must ALWAYS be done on the server side!
   */
  hash: string;
}
