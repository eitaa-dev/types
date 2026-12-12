# Objects and parameter types

`?` = may be absent. Invalid popup, haptic or biometric values may throw.

## Init data
```ts
WebAppInitData {
  query_id?: string; user?: WebAppUser;
  chat_type?: 'private' | 'group' | 'channelOrSupergroup'; // direct links only
  chat_instance?: string;        // direct links only
  start_param?: string;          // also GET tgWebAppStartParam
  auth_date: number | string;    // Unix seconds; use Number()
  device_id: string; hash: string;
}
WebAppUser {
  id: number;                    // up to 52 bits; never int32
  first_name: string; last_name?: string; language_code?: string;
  allows_write_to_pm?: true;
}
RequestedContact {
  status: 'sent' | 'cancelled';
  response?: string;             // signed; validate on server
  responseUnsafe?: Record<string, unknown>;
}
```

## Buttons
Methods are chainable. `cb` = `() => void`.
```ts
BottomButton {
  readonly type: 'main' | 'secondary';
  text: string; color: string; textColor: string;
  isVisible: boolean; isActive: boolean; hasShineEffect: boolean;
  position?: 'left' | 'right' | 'top' | 'bottom'; // undefined on MainButton
  readonly isProgressVisible: boolean;
  setText(text); onClick(cb); offClick(cb); show(); hide(); enable(); disable();
  showProgress(leaveActive?: boolean); hideProgress(); setParams(params: BottomButtonParams);
}
BottomButtonParams {             // no setColor/setTextColor: use setParams
  text?: string;                 // 1-64
  color?: string | false | null; text_color?: string | false | null; // false/null = theme default
  is_active?: boolean; is_visible?: boolean; has_shine_effect?: boolean;
  position?: 'left' | 'right' | 'top' | 'bottom'; // secondary only
}
BackButton { isVisible: boolean; onClick(cb); offClick(cb); show(); hide(); }
SettingsButton { isVisible: boolean; onClick(cb); offClick(cb); show(); hide(); }
```
Show BackButton on inner pages, hide it on the home page.

## Popups and links
```ts
PopupParams { title?: string /* 0-64 */; message: string /* 1-256 */; buttons?: PopupButton[] /* 1-3, default close */ }
PopupButton {
  id?: string;                   // 0-64
  type?: 'default' | 'ok' | 'close' | 'cancel' | 'destructive';
  text?: string;                 // 0-64; required for default/destructive
}
ScanQrPopupParams { text?: string /* 0-64 */ }
OpenLinkOptions { try_instant_view?: boolean; try_browser?: boolean /* 1.3+ */ }
OpenEitaaLinkOptions { force_request?: boolean }  // sdk
CloseOptions { return_back?: boolean }            // sdk
DownloadFileParams { url: string /* HTTPS */; file_name: string }
type HomeScreenStatus = 'unsupported' | 'unknown' | 'added' | 'missed';
```

## Theme and safe area
`ThemeParams`: all optional `#RRGGBB` strings; CSS `--tg-theme-<key with dashes>`.

`bg_color text_color hint_color link_color button_color button_text_color secondary_bg_color header_bg_color accent_text_color section_bg_color section_header_text_color section_separator_color subtitle_text_color destructive_text_color bottom_bar_bg_color`

`SafeAreaInset`, `ContentSafeAreaInset`: `{ top, bottom, left, right }: number` (px). CSS `--tg-safe-area-inset-<side>`, `--tg-content-safe-area-inset-<side>`.

## Haptics
```ts
impactOccurred(style: 'light' | 'medium' | 'heavy' | 'rigid' | 'soft')
notificationOccurred(type: 'error' | 'success' | 'warning')
selectionChanged()               // only while selection changes, not on confirm
```
Types: `HapticImpactStyle`, `HapticNotificationType`. Chainable.

## Sensors (1.3+, Android)
All have `isStarted: boolean`, `start(params?, cb?: (success: boolean) => void)`, `stop(cb?)`.

| Object | Readings (`number \| null`) | Start params |
| --- | --- | --- |
| Accelerometer | x, y, z (m/s²) | refresh_rate? |
| Gyroscope | x, y, z (rad/s) | refresh_rate? |
| DeviceOrientation | alpha, beta, gamma (rad); also `absolute: boolean` | refresh_rate?, need_absolute? |

Param types: `AccelerometerStartParams`, `GyroscopeStartParams`, `DeviceOrientationStartParams`.

`refresh_rate`: ms, 20-1000, default 1000. Readings are `null` until data arrives: read them in `*Changed` events, not in the `start` callback. Always `stop` when done. Check `absolute` even if requested.

## Biometrics (1.6+, Android)
```ts
BiometricManager {
  isInited, isBiometricAvailable, isAccessRequested, isAccessGranted, isBiometricTokenSaved: boolean;
  biometricType: 'unknown' | 'finger' | 'face';   // sdk
  deviceId: string;
  init(cb?: () => void);         // no arguments; read state from the object
  requestAccess(params: { reason?: string }, cb?: (granted: boolean) => void);
  authenticate(params: { reason?: string }, cb?: (ok: boolean, token: string | null) => void);
  updateBiometricToken(token: string, cb?: (success: boolean) => void); // max 1024; '' deletes
  openSettings();                // user gesture only
}
```
Param types: `BiometricRequestAccessParams`, `BiometricAuthenticateParams`. `reason`: 0-128 chars. Call `init` first. Chainable.
