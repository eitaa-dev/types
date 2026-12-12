# WebApp API Reference (`window.Eitaa.WebApp`)

30 properties, 33 methods. `R` = read-only (getter-only / non-writable reference).

## Properties
| Property | Type | R | Notes |
| --- | --- | --- | --- |
| initData | string | R | Raw signed string. Validate server-side. |
| initDataUnsafe | WebAppInitData | R | UNSAFE. Display only. |
| version | string | R | e.g. "1.6"; "0.0" outside Eitaa. |
| platform | string | R | "android" / "ios" / "web" / "unknown". |
| colorScheme | 'light' \| 'dark' | R | CSS `--tg-color-scheme`. |
| themeParams | ThemeParams | R | 15 optional color keys. |
| isExpanded | boolean | R | |
| isActive | boolean | R | In focus. |
| isFullscreen | boolean | R | |
| isSpeakerOn | boolean | R | true = speaker, false = earpiece. |
| isOrientationLocked | boolean | | |
| isWindowSecureEnabled | boolean | | Default true. |
| bottomBarColor | string | | |
| SecondaryButton | BottomButton | R | |
| safeAreaInset | SafeAreaInset | R | |
| contentSafeAreaInset | ContentSafeAreaInset | R | |
| viewportHeight | number | R | Prefer stable height for pinning UI. |
| viewportStableHeight | number | R | |
| headerColor | string | | |
| backgroundColor | string | | |
| isClosingConfirmationEnabled | boolean | | Default false. |
| isVerticalSwipesEnabled | boolean | | SDK disables swipes on load. |
| BackButton | BackButton | R | |
| MainButton | BottomButton | R | |
| SettingsButton | SettingsButton | R | |
| HapticFeedback | HapticFeedback | R | |
| Accelerometer | Accelerometer | R | >= 1.3 |
| DeviceOrientation | DeviceOrientation | R | >= 1.3 |
| Gyroscope | Gyroscope | R | >= 1.3 |
| BiometricManager | BiometricManager | R | Android, >= 1.6 |

## Methods (exact signatures)
```ts
isVersionAtLeast(version: string): boolean
setHeaderColor(color: string): void            // #RRGGBB | 'bg_color' | 'secondary_bg_color'
setBackgroundColor(color: string): void
setBottomBarColor(color: string): void
enableClosingConfirmation(): void
disableClosingConfirmation(): void
enableVerticalSwipes(): void
disableVerticalSwipes(): void
onEvent<K extends WebAppEventType>(eventType: K, handler: WebAppEventMap[K]): void
offEvent<K extends WebAppEventType>(eventType: K, handler: WebAppEventMap[K]): void
openLink(url: string, options?: OpenLinkOptions): void           // user gesture only
openEitaaLink(url: string, options?: OpenEitaaLinkOptions): void // host must be eitaa.com
showPopup(params: PopupParams, callback?: (buttonId: string | null) => void): void
showAlert(message: string, callback?: () => void): void
showConfirm(message: string, callback?: (confirmed: boolean) => void): void
showScanQrPopup(params: ScanQrPopupParams, callback?: (data: string | null) => boolean | void): void
closeScanQrPopup(): void
requestWriteAccess(callback?: (granted: boolean) => void): void
requestContact(callback?: (shared: boolean, contactData: RequestedContact) => void): void
ready(): void
expand(): void
close(options?: CloseOptions): void
addToHomeScreen(): void                                           // >= 1.3
checkHomeScreenStatus(callback?: (status: HomeScreenStatus) => void): void // >= 1.3
lockOrientation(): void
unlockOrientation(): void
exitFullscreen(): void                                            // >= 1.3
requestFullscreen(): void                                         // >= 1.3
downloadFile(params: DownloadFileParams, callback?: (isDownloading: boolean) => void): void // >= 1.4
enableWindowSecure(): void
disableWindowSecure(): void
requestToggleSpeaker(): void                                      // >= 1.6
invokeCustomMethod(method: string, params?: Record<string, unknown>,
  callback?: (error: string | null, result: unknown) => void): void // [SDK-only]
```

## Usage examples
```ts
const webApp = window.Eitaa?.WebApp;
if (!webApp) throw new Error('Open inside Eitaa.');

// Colors (keywords allowed for header/background)
webApp.setHeaderColor('bg_color');
webApp.setBackgroundColor('#ffffff');
webApp.setBottomBarColor('#007AFF');

// Closing confirmation + swipes
webApp.enableClosingConfirmation();
webApp.enableVerticalSwipes();

// Lifecycle
webApp.ready();
webApp.expand();

// Fullscreen / orientation / home screen (version-gated)
if (webApp.isVersionAtLeast('1.3')) {
  webApp.requestFullscreen();
  webApp.lockOrientation();
  webApp.addToHomeScreen();
  webApp.checkHomeScreenStatus((status) => console.log(status)); // HomeScreenStatus
}

// Speaker (>= 1.6)
if (webApp.isVersionAtLeast('1.6')) webApp.requestToggleSpeaker();

// Screenshot/recording prevention
webApp.enableWindowSecure();

// Links (openLink requires a user gesture)
webApp.openLink('https://example.com', { try_browser: true });
webApp.openEitaaLink('https://eitaa.com/channel');

// Popups
webApp.showAlert('Done');
webApp.showConfirm('Continue?', (ok) => console.log(ok));
webApp.showPopup({ message: 'Pick', buttons: [{ id: 'a', type: 'default', text: 'A' }] },
  (id) => console.log(id)); // string | null

// QR
webApp.showScanQrPopup({ text: 'Scan' }, (data) => {
  if (!data) return;
  handle(data);
  return true; // truthy closes the scanner
});

// Write access / contact
webApp.requestWriteAccess((granted) => console.log(granted));
webApp.requestContact((shared, contact) => {
  // contact is a RequestedContact OBJECT; raw signed string at contact.response
  if (shared && contact.response) sendToServer(contact.response);
});

// Download (>= 1.4)
webApp.downloadFile({ url: 'https://x/f.pdf', file_name: 'f.pdf' }, (downloading) => {});

// Custom method [SDK-only]
webApp.invokeCustomMethod('getBalance', { currency: 'IRR' }, (error, result) => {
  if (error) return console.error(error);
  console.log(result); // unknown — narrow before use
});

// Close
webApp.close();
```

## Critical nullability facts (verified in SDK)
- `showPopup` callback: `buttonId` is `null` when no button was pressed.
- `showScanQrPopup` callback: `data` is `null` when absent; return truthy to close.
- `requestContact` callback: second arg is a `RequestedContact` OBJECT (not a string).
  The raw signed string is at `.response`. (Docs site says "string" — runtime differs.)
- `BiometricManager.authenticate` callback: `token` is `string | null`.
- `BiometricManager.init` callback: receives NO arguments.
- `invokeCustomMethod` callback: `error` and `result` are each `null` when absent.

## Throws (SDK validation)
- openLink / openEitaaLink: non-http(s) protocol; openEitaaLink host != eitaa.com.
- downloadFile: missing url/file_name, non-https url, or a download popup already open.
- showPopup / showScanQrPopup: invalid params or a popup already open.
- Haptics: invalid style/type. Biometrics: reason > 128 chars, token > 1024 chars.
- Unsupported version for gated methods.