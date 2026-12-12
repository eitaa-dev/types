# Events

`app.onEvent(name, handler)` / `app.offEvent(name, sameHandler)`. In a non-arrow handler, `this` is WebApp.
Types: `WebAppEventType`, `WebAppEventMap`, `WebAppEventPayloads`.

## No payload (read state from WebApp)
| Event | Fires when |
| --- | --- |
| themeChanged | Theme changed |
| activated / deactivated | Focus gained / lost |
| safeAreaChanged / contentSafeAreaChanged | Insets changed |
| mainButtonClicked / backButtonClicked / settingsButtonClicked | Button pressed |
| secondaryButtonClicked | Button pressed (sdk) |
| scanQrPopupClosed | User closed QR scanner |
| fullscreenChanged | Fullscreen toggled |
| homeScreenAdded | Added to home screen |
| speakerChanged | Audio output switched (sdk) |
| biometricManagerUpdated | Biometric state changed (sdk) |
| accelerometerStarted / accelerometerStopped / accelerometerChanged | sdk |
| deviceOrientationStarted / deviceOrientationStopped / deviceOrientationChanged | sdk |
| gyroscopeStarted / gyroscopeStopped / gyroscopeChanged | sdk |

## With payload
| Event | Payload |
| --- | --- |
| viewportChanged | `{ isStateStable: boolean }` |
| popupClosed | `{ button_id: string \| null }` |
| qrTextReceived | `{ data: string \| null }` |
| writeAccessRequested | `{ status: 'allowed' \| 'cancelled' }` |
| contactRequested | `RequestedContact` |
| fullscreenFailed | `{ error: string }` |
| homeScreenChecked | `{ status: HomeScreenStatus }` |
| speakerFailed (sdk) | `{ error: string }` |
| fileDownloadRequested (sdk) | `{ status: 'downloading' \| 'cancelled' }` |
| biometricAuthRequested (sdk) | `{ isAuthenticated: true; biometricToken: string } \| { isAuthenticated: false }` |
| biometricTokenUpdated (sdk) | `{ isUpdated: boolean }` |
| accelerometerFailed / deviceOrientationFailed / gyroscopeFailed (sdk) | `{ error: string }` |
