# @eitaa/webapp-types docs

Types for `window.Eitaa.WebApp` (Eitaa WebApp JsSDK). Types only, no runtime code.

Read only what you need:

| File | Content |
| --- | --- |
| [webapp.md](webapp.md) | `WebApp` properties and methods |
| [objects.md](objects.md) | Init data, buttons, popups, theme, sensors, biometrics, haptics |
| [events.md](events.md) | Events and payloads |

## Setup
```bash
npm add -D @eitaa/webapp-types
```
```ts
/// <reference types="@eitaa/webapp-types" />
```
Load the SDK in `<head>` before other scripts. Never copy or self-host it.
```html
<script src="https://developer.eitaa.com/eitaa-web-app.js"></script>
```

## Rules
- Never use a member that is not listed in these docs.
- Guard `window.Eitaa`. SDK features work only inside Eitaa, not in a normal browser.
- `1.x+` = minimum SDK version: check `isVersionAtLeast`. `A` = Android only: provide a fallback.
- `sdk` = not in the official docs; may change.
- Validate `initData` and contact data on the server. Never trust `initDataUnsafe`. The validation algorithm is not covered here; do not guess it.
- Never log in by phone number. Request it only if truly needed.
- Remove handlers with the same function reference.

## Example
```ts
const app = window.Eitaa?.WebApp;
if (app) {
  const onMain = () => app.showAlert('OK', () => app.close());
  app.MainButton.setText('Send').show().onClick(onMain);
  app.ready();
  // teardown: app.MainButton.offClick(onMain).hide();
}
```
