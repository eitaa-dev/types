# @eitaa/webapp-types — Documentation

TypeScript type definitions for the Eitaa WebApp JsSDK (`window.Eitaa.WebApp`).
This package contains ONLY types. This documentation covers ONLY this module.

## What this module provides
- Global augmentation of `window.Eitaa.WebApp` (optional).
- Exported types for every WebApp property, method, event, and parameter object.

## Reading order (module docs only)
| File | Purpose |
| --- | --- |
| getting-started.md | Install the package and activate the types |
| api-reference.md | The `WebApp` object: all 30 properties and 33 methods |
| events.md | All events emitted by the SDK and their payloads |
| types-reference.md | Every exported type/interface with exact fields |
| ai-agents.md | Rules for AI agents consuming these docs |

## Nullability contract
- `?` = value may be ABSENT (undefined).
- `| null` = value is always passed but may be NULL (e.g. `buttonId: string | null`).
- `readonly` = getter-only in the SDK; assigning throws in strict mode.

## Scope
Framework integration (React, Next.js, Tailwind) and server-side security are NOT
part of this module and are intentionally not documented here. For those, see their
own official documentation.

## For AI agents
Read `ai-agents.md` before using these types. Do not invent members that are not in
api-reference / events / types-reference.