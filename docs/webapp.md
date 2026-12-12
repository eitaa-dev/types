# WebApp (`window.Eitaa.WebApp`)

Types: `EitaaSDK` (`window.Eitaa`), `EitaaWebApp` (`window.Eitaa.WebApp`).

Tags: `1.x+` min version, `A` Android only, `sdk` undocumented, `ro` read-only.

## Properties
| Name | Type | Notes |
| --- | --- | --- |
| initData | string | ro. Signed query string; validate on server |
| initDataUnsafe | WebAppInitData | ro. Unverified; display only |
| version | string | ro. e.g. `"1.6"` |
| platform | string | ro |
| colorScheme | `'light' \| 'dark'` | ro. CSS `--tg-color-scheme` |
| themeParams | ThemeParams | ro |
| isExpanded | boolean | ro |
| isActive | boolean | ro. In focus |
| isFullscreen | boolean | ro |
| isSpeakerOn | boolean | ro, 1.6+ A. `false` = earpiece |
| isOrientationLocked | boolean | 1.3+ A |
| isWindowSecureEnabled | boolean | 1.5+ A. Blocks screenshot/recording |
| bottomBarColor | string | 1.3+ |
| headerColor | string | `#RRGGBB` |
| backgroundColor | string | `#RRGGBB` |
| isClosingConfirmationEnabled | boolean | |
| isVerticalSwipesEnabled | boolean | Swipe down closes/minimizes; header drag always does |
| viewportHeight | number | ro. Live; do not pin UI to it. CSS `--tg-viewport-height` |
| viewportStableHeight | number | ro. After animations. CSS `--tg-viewport-stable-height` |
| safeAreaInset | SafeAreaInset | ro, 1.3+ |
| contentSafeAreaInset | ContentSafeAreaInset | ro, 1.3+ |

## Objects (ro, see [objects.md](objects.md))
| Name | Type | Notes |
| --- | --- | --- |
| BackButton | BackButton | |
| MainButton | BottomButton | |
| SecondaryButton | BottomButton | 1.3+ |
| SettingsButton | SettingsButton | |
| HapticFeedback | HapticFeedback | |
| Accelerometer | Accelerometer | 1.3+ A |
| DeviceOrientation | DeviceOrientation | 1.3+ A |
| Gyroscope | Gyroscope | 1.3+ A |
| BiometricManager | BiometricManager | 1.6+ A |

## Methods
All return `void` unless shown. `?` = optional.

| Signature | Notes |
| --- | --- |
| `isVersionAtLeast(version: string): boolean` | |
| `ready()` | Hides loading placeholder; call once essential UI is ready |
| `expand()` | A. Maximum height |
| `close(options?: CloseOptions)` | options: sdk |
| `setHeaderColor(color: string)` | `#RRGGBB`, `bg_color`, `secondary_bg_color` |
| `setBackgroundColor(color: string)` | same values |
| `setBottomBarColor(color: string)` | 1.3+ |
| `enableClosingConfirmation()` / `disableClosingConfirmation()` | |
| `enableVerticalSwipes()` / `disableVerticalSwipes()` | A |
| `onEvent(eventType, eventHandler)` / `offEvent(eventType, eventHandler)` | [events.md](events.md) |
| `openLink(url: string, options?: OpenLinkOptions)` | External browser; user gesture only; required for payment gateways |
| `openEitaaLink(url: string, options?: OpenEitaaLinkOptions)` | Inside Eitaa; app stays open; options: sdk |
| `showPopup(params: PopupParams, cb?: (buttonId: string \| null) => void)` | `null` = no button pressed |
| `showAlert(message: string, cb?: () => void)` | |
| `showConfirm(message: string, cb?: (confirmed: boolean) => void)` | |
| `showScanQrPopup(params: ScanQrPopupParams, cb?: (data: string \| null) => boolean \| void)` | A. Return `true` to close |
| `closeScanQrPopup()` | A |
| `requestWriteAccess(cb?: (granted: boolean) => void)` | Permission to message user |
| `requestContact(cb?: (shared: boolean, contact: RequestedContact \| string) => void)` | Check `typeof contact`; signed data |
| `addToHomeScreen()` | 1.3+ A |
| `checkHomeScreenStatus(cb?: (status: HomeScreenStatus) => void)` | 1.3+ A |
| `lockOrientation()` / `unlockOrientation()` | 1.3+ A |
| `requestFullscreen()` / `exitFullscreen()` | 1.3+ |
| `downloadFile(params: DownloadFileParams, cb?: (isDownloading: boolean) => void)` | 1.4+ A. cb: sdk |
| `enableWindowSecure()` / `disableWindowSecure()` | 1.5+ A |
| `requestToggleSpeaker()` | 1.6+ A |
| `invokeCustomMethod(method: string, params?: Record<string, unknown>, cb?: (error: string \| null, result: unknown) => void)` | sdk |
