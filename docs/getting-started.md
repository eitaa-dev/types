# Getting Started

## 1. Install
```bash
npm add -D @eitaa/webapp-types
```

## 2. tsconfig
```json
{
  "compilerOptions": {
    "module": "ESNext",
    "moduleResolution": "bundler",
    "lib": ["DOM", "ESNext"],
    "strict": true
  }
}
```
`moduleResolution: "bundler"` REQUIRES `module: "ESNext"` or `"preserve"`.

## 3. Activate the global types
In an ambient file (`vite-env.d.ts` / `global.d.ts`):
```ts
/// <reference types="@eitaa/webapp-types" />
```
Or per file (erased at compile time, zero runtime cost):
```ts
import type {} from '@eitaa/webapp-types';
```
A side-effect import also works (the package ships an empty stub + `default` export):
```ts
import '@eitaa/webapp-types';
```

## 4. Guard `window.Eitaa`
`window.Eitaa` is optional. It exists only after the official `eitaa-web-app.js`
script has loaded inside the Eitaa client, and is undefined during SSR.
```ts
const webApp = window.Eitaa?.WebApp;
if (!webApp) {
  // Not inside Eitaa (or the script has not loaded). Handle gracefully.
}
```

## 5. Module imports
Import any type from the package root or a subpath:
```ts
import type { EitaaWebApp, WebAppInitData } from '@eitaa/webapp-types';
import type { BottomButton } from '@eitaa/webapp-types/types/buttons';
import type { WebAppEventMap } from '@eitaa/webapp-types/types/events';
```

## Note
This package does not load the SDK script and contains no runtime code. Loading the
script, hosting headers, and framework setup are outside this module's scope.