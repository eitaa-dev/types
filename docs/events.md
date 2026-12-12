# Events

Register with `onEvent`, remove with `offEvent` using the SAME function reference.
Inside a handler, `this === WebApp` (SDK: `callback.apply(WebApp, args)`); the types
encode this via `this: EitaaWebApp`. Arrow functions are assignable too.

## Documented events (18)
| Event | Payload |
| --- | --- |
| themeChanged | — |
| viewportChanged | `{ isStateStable: boolean }` |
| activated | — |
| deactivated | — |
| safeAreaChanged | — |
| contentSafeAreaChanged | — |
| mainButtonClicked | — |
| backButtonClicked | — |
| settingsButtonClicked | — |
| popupClosed | `{ button_id: string \| null }` |
| qrTextReceived | `{ data: string \| null }` |
| scanQrPopupClosed | — |
| writeAccessRequested | `{ status: 'allowed' \| 'cancelled' }` |
| contactRequested | `RequestedContact` |
| fullscreenChanged | — |
| fullscreenFailed | `{ error: string }` |
| homeScreenAdded | — |
| homeScreenChecked | `{ status: HomeScreenStatus }` |

## SDK-only events (verified in eitaa-web-app.js; not on the docs Events page)
- secondaryButtonClicked
- speakerChanged
- speakerFailed `{ error: string }`
- fileDownloadRequested `{ status: 'downloading' | 'cancelled' }`
- biometricManagerUpdated
- biometricAuthRequested (discriminated union, below)
- biometricTokenUpdated `{ isUpdated: boolean }`
- accelerometerStarted / accelerometerStopped / accelerometerChanged
- accelerometerFailed `{ error: string }`
- deviceOrientationStarted / deviceOrientationStopped / deviceOrientationChanged
- deviceOrientationFailed `{ error: string }`
- gyroscopeStarted / gyroscopeStopped / gyroscopeChanged
- gyroscopeFailed `{ error: string }`

`biometricAuthRequested` payload:
```ts
{ isAuthenticated: true; biometricToken: string } | { isAuthenticated: false }
```

## Patterns
```ts
const webApp = window.Eitaa?.WebApp;
if (!webApp) throw new Error('Open inside Eitaa.');

// Stable reference is REQUIRED for offEvent to work.
const onTheme = () => console.log(webApp.themeParams);
webApp.onEvent('themeChanged', onTheme);
// later:
webApp.offEvent('themeChanged', onTheme);

// `this` binding (function handler):
webApp.onEvent('viewportChanged', function ({ isStateStable }) {
  if (isStateStable) console.log(this.viewportStableHeight);
});

// Discriminated union narrowing:
webApp.onEvent('biometricAuthRequested', (p) => {
  if (p.isAuthenticated) console.log(p.biometricToken); // string
});
```

## Rules
- Do NOT pass an inline arrow to onEvent if you intend to offEvent it later — you
  cannot remove a different reference. See react.md for the stable-hook pattern.
- For theme / safe-area / viewport STYLING, prefer CSS variables (styling.md) over
  listening to these events and setting React state.
- `HomeScreenStatus = 'unsupported' | 'unknown' | 'added' | 'missed'`.