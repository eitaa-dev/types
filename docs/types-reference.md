# Exported Types Reference

Every type this module exports. Field optionality is exact.

## init-data
```ts
interface WebAppUser {
  id: number;                    // may exceed 32 bits; a JS number is safe
  first_name: string;
  last_name?: string;
  language_code?: string;
  allows_write_to_pm?: true;
}

interface WebAppInitData {
  query_id?: string;
  user?: WebAppUser;
  chat_type?: 'private' | 'group' | 'channelOrSupergroup';
  chat_instance?: string;
  start_param?: string;
  auth_date: number;             // docs: Integer; runtime may be a numeric string
  device_id: string;
  hash: string;
}

// DOC/SDK discrepancy: requestContact's 2nd callback arg is this OBJECT, not a string.
interface RequestedContact {
  status: 'sent' | 'cancelled';
  response?: string;             // raw signed string (validate server-side)
  responseUnsafe?: Record<string, unknown>;  // display-only, never for auth
}
```

## theme-params
```ts
interface ThemeParams {
  bg_color?: string; text_color?: string; hint_color?: string; link_color?: string;
  button_color?: string; button_text_color?: string; secondary_bg_color?: string;
  header_bg_color?: string; accent_text_color?: string; section_bg_color?: string;
  section_header_text_color?: string; section_separator_color?: string;
  subtitle_text_color?: string; destructive_text_color?: string; bottom_bar_bg_color?: string;
}
```

## buttons
```ts
interface BottomButtonParams {
  text?: string;                       // 1–64
  color?: string | false | null;       // false/null resets to theme default
  text_color?: string | false | null;
  is_active?: boolean;
  is_visible?: boolean;
  position?: 'left' | 'right' | 'top' | 'bottom';  // secondary only
  has_shine_effect?: boolean;
}

interface BottomButton {
  readonly type: 'main' | 'secondary';
  text: string; color: string; textColor: string;
  isVisible: boolean; isActive: boolean; hasShineEffect: boolean;
  position?: 'left' | 'right' | 'top' | 'bottom';  // undefined on MainButton
  readonly isProgressVisible: boolean;
  setText(text: string): BottomButton;
  onClick(callback: () => void): BottomButton;
  offClick(callback: () => void): BottomButton;
  show(): BottomButton; hide(): BottomButton;
  enable(): BottomButton; disable(): BottomButton;
  showProgress(leaveActive?: boolean): BottomButton;
  hideProgress(): BottomButton;
  setParams(params: BottomButtonParams): BottomButton;
}

interface BackButton {
  isVisible: boolean;
  onClick(callback: () => void): BackButton;
  offClick(callback: () => void): BackButton;
  show(): BackButton; hide(): BackButton;
}

interface SettingsButton {
  isVisible: boolean;
  onClick(callback: () => void): SettingsButton;
  offClick(callback: () => void): SettingsButton;
  show(): SettingsButton; hide(): SettingsButton;
}
```

## popups
```ts
interface PopupButton {
  id?: string;                                        // 0–64, default ''
  type?: 'default' | 'ok' | 'close' | 'cancel' | 'destructive';  // default 'default'
  text?: string;                                      // 0–64, required for default/destructive
}
interface PopupParams {
  title?: string;      // 0–64
  message: string;     // 1–256, required
  buttons?: PopupButton[];  // 1–3, default [{ type: 'close' }]
}
interface ScanQrPopupParams { text?: string; }  // 0–64
```

## safe-area
```ts
interface SafeAreaInset        { top: number; bottom: number; left: number; right: number; }
interface ContentSafeAreaInset { top: number; bottom: number; left: number; right: number; }
```

## sensors
```ts
interface AccelerometerStartParams   { refresh_rate?: number; }        // 20–1000, default 1000
interface DeviceOrientationStartParams { refresh_rate?: number; need_absolute?: boolean; }
interface GyroscopeStartParams       { refresh_rate?: number; }

interface Accelerometer {
  isStarted: boolean;
  x: number | null; y: number | null; z: number | null;  // null until first reading
  start(params?: AccelerometerStartParams, callback?: (success: boolean) => void): Accelerometer;
  stop(callback?: (success: boolean) => void): Accelerometer;
}
interface DeviceOrientation {
  isStarted: boolean; absolute: boolean;
  alpha: number | null; beta: number | null; gamma: number | null;
  start(params?: DeviceOrientationStartParams, callback?: (success: boolean) => void): DeviceOrientation;
  stop(callback?: (success: boolean) => void): DeviceOrientation;
}
interface Gyroscope {
  isStarted: boolean;
  x: number | null; y: number | null; z: number | null;
  start(params?: GyroscopeStartParams, callback?: (success: boolean) => void): Gyroscope;
  stop(callback?: (success: boolean) => void): Gyroscope;
}
```

## haptic-feedback
```ts
type HapticImpactStyle = 'light' | 'medium' | 'heavy' | 'rigid' | 'soft';
type HapticNotificationType = 'error' | 'success' | 'warning';
interface HapticFeedback {
  impactOccurred(style: HapticImpactStyle): HapticFeedback;
  notificationOccurred(type: HapticNotificationType): HapticFeedback;
  selectionChanged(): HapticFeedback;
}
```

## biometric
```ts
interface BiometricRequestAccessParams { reason?: string; }   // 0–128
interface BiometricAuthenticateParams  { reason?: string; }   // 0–128

// Android only, SDK >= 1.6. init callback receives NO arguments.
interface BiometricManager {
  isInited: boolean; isBiometricAvailable: boolean;
  biometricType: 'unknown' | 'finger' | 'face';   // [SDK-only]
  isAccessRequested: boolean; isAccessGranted: boolean;
  isBiometricTokenSaved: boolean; deviceId: string;
  init(callback?: () => void): BiometricManager;
  requestAccess(params: BiometricRequestAccessParams, callback?: (granted: boolean) => void): BiometricManager;
  authenticate(params: BiometricAuthenticateParams,
    callback?: (isAuthenticated: boolean, token: string | null) => void): BiometricManager;
  updateBiometricToken(token: string, callback?: (success: boolean) => void): BiometricManager;
  openSettings(): BiometricManager;
}
```

## links
```ts
interface OpenLinkOptions { try_instant_view?: boolean; try_browser?: boolean; }
interface OpenEitaaLinkOptions { force_request?: boolean; }  // [SDK-only]
interface CloseOptions { return_back?: boolean; }            // [SDK-only]
interface DownloadFileParams { url: string; file_name: string; }
```

## events
```ts
type HomeScreenStatus = 'unsupported' | 'unknown' | 'added' | 'missed';
type WebAppEventType = keyof WebAppEventMap;
// See events.md for the full WebAppEventMap and payloads.
```

## root
```ts
interface EitaaSDK { WebApp: EitaaWebApp; }   // window.Eitaa
// EitaaWebApp: see api-reference.md (30 properties, 33 methods)
```