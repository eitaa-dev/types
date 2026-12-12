/**
 * Data about the current user.
 * @see {@link https://developer.eitaa.com/docs/Develop/JsSDK/init-data/#webappuser}
 */
export interface WebAppUser {
  /**
   * Unique user identifier.
   * @remarks May exceed 32 significant bits but has at most 52, so a JS `number`
   * (double) is safe. Do NOT use 32-bit integer types for this value.
   */
  id: number;
  /** User's first name. */
  first_name: string;
  /** User's last name. Absent if not set. */
  last_name?: string;
  /** IETF language tag of the user's language (e.g. "fa"). Returned only in `user`. */
  language_code?: string;
  /** Present and `true` only if the user allowed the program to message them. */
  allows_write_to_pm?: true;
}

/**
 * Parsed, UNSIGNED init data. Convenience object for initial rendering only.
 * @see {@link https://developer.eitaa.com/docs/Develop/JsSDK/init-data/#webappuser}
 * @remarks SECURITY: never trust this object for authentication or authorization.
 * Validate the raw `initData` string on your SERVER (see docs/security.md).
 */
export interface WebAppInitData {
  /** Unique identifier for the Web App session. */
  query_id?: string;
  /** Current user data. */
  user?: WebAppUser;
  /**
   * Chat type the Web App was opened from.
   * @remarks Returned only for Web Apps launched from direct links.
   */
  chat_type?: 'private' | 'group' | 'channelOrSupergroup';
  /** Unique identifier of the chat the Web App was opened from (direct links only). */
  chat_instance?: string;
  /** Value of `start_param`, also sent as the GET parameter `tgWebAppStartParam`. */
  start_param?: string;
  /**
   * Unix time (seconds) when the form was opened.
   * @remarks Docs define this as an Integer. The SDK parses query-string values as
   * strings unless they are JSON, so at runtime this may arrive as a numeric STRING.
   * Coerce with `Number(auth_date)` before arithmetic/strict comparison.
   */
  auth_date: number;
  /** Identifies the device + Eitaa account used to open the app. */
  device_id: string;
  /** Signature of all passed parameters. Validate it server-side. */
  hash: string;
}

/**
 * Contact payload delivered by `requestContact` and the `contactRequested` event.
 * @see {@link https://developer.eitaa.com/docs/Develop/JsSDK/init-data}
 * @remarks DOC/SDK DISCREPANCY: the docs site describes the second `requestContact`
 * callback argument as a raw string; the actual SDK passes THIS object. The raw
 * signed string the docs refer to is available at `.response`.
 * SECURITY: never trust `responseUnsafe`; validate `response` server-side like `initData`.
 */
export interface RequestedContact {
  /** `'sent'` if the user shared the contact, `'cancelled'` otherwise. */
  status: 'sent' | 'cancelled';
  /** Raw signed contact data (query-string with a hash). Present only when shared. */
  response?: string;
  /** Parsed, UNSAFE version of `response`. Display only; never for auth. */
  responseUnsafe?: Record<string, unknown>;
}
