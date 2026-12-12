# AI Agent Guide (MANDATORY)

## Rules
1. This package is TYPES ONLY for the Eitaa WebApp JsSDK. It has no runtime code.
2. Trust ONLY these files. Do NOT invent members that are not listed here:
   - node_modules/@eitaa/webapp-types/docs/api-reference.md  (WebApp properties/methods)
   - node_modules/@eitaa/webapp-types/docs/events.md          (events + payloads)
   - node_modules/@eitaa/webapp-types/docs/types-reference.md (exported types)
   - node_modules/@eitaa/webapp-types/docs/getting-started.md (install/activate)
3. Do not answer from training knowledge about Telegram or other SDKs. Eitaa differs.
4. Respect nullability and readonly exactly as typed. Guard `window.Eitaa`.

## Known hallucination traps (do NOT exist in this module)
- `MainButton.setColor` / `setTextColor` → use `setParams({ color, text_color })`.
- `readTextFromClipboard` / `clipboardTextReceived` → do not exist.
- `openInvoice` / invoice events → do not exist.
- `requestContact` 2nd arg is a `RequestedContact` OBJECT, not a string.
- `BiometricManager.init` callback takes NO arguments.
- `showPopup` buttonId is `string | null`; sensor x/y/z are `null` until first reading.
- Many WebApp properties are READ-ONLY; do not assign to them.

## Out of scope
React, Next.js, Tailwind, and server-side validation are NOT part of this module.
Do not add them to these docs or infer them from this package.

## Checklist before finishing
- [ ] Only members present in api-reference / events / types-reference are used.
- [ ] Nullability handled (buttonId/data/token); readonly respected.
- [ ] window.Eitaa guarded; no SSR access.