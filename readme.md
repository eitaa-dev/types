<h1 align="center">🚀 @eitaa/webapp-types</h1>

<p align="center" dir="rtl">
  <b>تایپ‌های کامل، دقیق و فوق‌العاده سبک برای کیت توسعهٔ برنامک ایتا (JsSDK)</b><br>
  منطبق بر مستندات رسمی و سورس واقعیِ <code>eitaa-web-app.js</code>
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/@eitaa/webapp-types"><img src="https://img.shields.io/npm/v/@eitaa/webapp-types?color=blue" alt="npm version"></a>
  <a href="./LICENSE"><img src="https://img.shields.io/badge/license-MIT-green" alt="license"></a>
</p>

---

<div dir="rtl" align="right">

## 📖 دربارهٔ پکیج

این پکیج، تعریف تایپ‌های کاملِ `window.Eitaa.WebApp` را در اختیارتان می‌گذارد؛ یعنی همان شیئی که کیت توسعهٔ ایتا (JsSDK) در اختیار برنامک شما قرار می‌دهد.

تمام اعضا — تک‌تک پراپرتی‌ها، متدها و رویدادها — هم با **مستندات رسمی ایتا** و هم با **فایل واقعیِ `eitaa-web-app.js`** تطبیق داده شده‌اند. هرجا که مستندات و سورس با هم اختلاف داشتند، تایپ را مطابق رفتار واقعیِ SDK نوشته‌ایم و همان‌جا در JSDoc توضیح داده‌ایم. اعضایی که فقط در سورس هستند و در سایتِ مستندات نیامده‌اند، برچسب `[SDK-only]` دارند. هیچ عضو جعلی یا بازمانده از تلگرام هم در پکیج نیست.

### ✨ ویژگی‌ها

- 🎯 **تایپ‌دهی کامل:** ۳۰ پراپرتی، ۳۳ متد و ۳۵ رویداد، همگی با JSDoc و لینک به مستندات رسمی.
`readonly` هستند.
- 💎 **سبک و بدون هزینهٔ runtime:** فقط فایل‌های `.d.ts` به‌همراه یک stub خالی؛ چیزی به باندل شما اضافه نمی‌شود.
- 🌳 **ماژولار:** هر بخش را می‌توانید جداگانه ایمپورت کنید.
- ⚡ **سازگار با همهٔ باندلرها:** Vite، Webpack، Rollup، Turbopack و Bun.
- 🏷️ **نسخه‌ها مشخص است:** حداقل نسخهٔ SDK برای هر قابلیت در JSDoc آمده؛ مثلاً سنسورها `1.3`، دانلود فایل `1.4` و بیومتریک `1.6`.
- 🤖 **مستندات آماده:** پوشهٔ `docs/` همراه خودِ پکیج منتشر می‌شود.

</div>

---

<div dir="rtl" align="right">

## 📦 نصب

این پکیج فقط شامل تایپ است؛ پس به‌عنوان وابستگیِ توسعه نصب می‌شود. با هر کدام از مدیرهای بسته که کار می‌کنید:

</div>

```bash
# npm
npm add -D @eitaa/webapp-types

# yarn
yarn add -D @eitaa/webapp-types

# pnpm
pnpm add -D @eitaa/webapp-types

# bun
bun add -D @eitaa/webapp-types
```

---

<div dir="rtl" align="right">

## ⚙️ پیکربندی اولیه

### ۱. تنظیم `tsconfig.json`

برای اینکه همه‌چیز درست کار کند، این گزینه‌ها را در `tsconfig.json` داشته باشید. فقط حواستان باشد که `moduleResolution: "bundler"` حتماً به `module: "ESNext"` (یا `"preserve"`) نیاز دارد؛ بدون آن، خودِ TypeScript خطا می‌دهد.

</div>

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

<div dir="rtl" align="right">

### ۲. فعال‌سازی تایپ‌های سراسری

ساده‌ترین راه این است که خط زیر را به یک فایل محیطی مثل `vite-env.d.ts` یا `global.d.ts` اضافه کنید:

</div>

```ts
/// <reference types="@eitaa/webapp-types" />
```

<div dir="rtl" align="right">

یا اگر ترجیح می‌دهید داخل خودِ فایل‌ها ایمپورت کنید، هر دو شکل زیر کار می‌کنند. شکل اول کاملاً در زمان کامپایل حذف می‌شود؛ شکل دوم هم به‌لطف فایل JS خالی‌ای که پکیج منتشر می‌کند، در باندلر به خطای resolve نمی‌خورد:

</div>

```ts
// Fully erased at compile time — zero runtime cost:
import type {} from '@eitaa/webapp-types';

// Side-effect import — also safe, thanks to the shipped empty stub:
import '@eitaa/webapp-types';
```

<div dir="rtl" align="right">

> 🔔 **یک نکتهٔ مهم:** `window.Eitaa` اختیاری تایپ شده، چون فقط داخل محیط ایتا وجود دارد. پس همیشه قبل از استفاده وجودش را بررسی کنید. در همهٔ مثال‌های پایین این گارد را می‌بینید.

</div>

---

<div dir="rtl" align="right">

## 🚀 نحوهٔ استفاده

### ۱. استفادهٔ سراسری (پیشنهادی)

به‌محض ایمپورت، تایپ‌های سراسری فعال می‌شوند و نیازی به انتساب دستیِ تایپ نیست:

</div>

```ts
import '@eitaa/webapp-types';

const webApp = window.Eitaa?.WebApp;
if (!webApp) throw new Error('This mini app must run inside Eitaa.');

webApp.ready();
webApp.expand();
console.log(webApp.initDataUnsafe.user?.first_name);
webApp.MainButton.setText('تایید').show();
```

<div dir="rtl" align="right">

### ۲. ایمپورت ماژولار

اگر فقط به بخش خاصی نیاز دارید، همان را ایمپورت کنید. چون `window.Eitaa` اختیاری است، حاصلِ دسترسیِ مستقیم می‌تواند `undefined` باشد؛ پس یا تایپ متغیر را با `| undefined` بنویسید یا اول گارد بگذارید:

</div>

```ts
import type { WebAppInitData, WebAppUser, RequestedContact } from '@eitaa/webapp-types/types/init-data';
import type { BottomButton, BackButton } from '@eitaa/webapp-types/types/buttons';
import type { ThemeParams } from '@eitaa/webapp-types/types/theme-params';
import type { WebAppEventMap, HomeScreenStatus } from '@eitaa/webapp-types/types/events';

const myButton: BottomButton | undefined = window.Eitaa?.WebApp.MainButton;
const theme: ThemeParams | undefined = window.Eitaa?.WebApp.themeParams;
```

---

<div dir="rtl" align="right">

## 📝 نمونه‌کدهای کاربردی

### مثال ۱: راه‌اندازی اولیهٔ برنامک

اول به ایتا اعلام کنید که برنامک آمادهٔ نمایش است، بعد تم را بخوانید و برنامک را تمام‌ارتفاع کنید:

</div>

```ts
import '@eitaa/webapp-types';

const webApp = window.Eitaa?.WebApp;
if (!webApp) throw new Error('This mini app must run inside Eitaa.');

webApp.ready();
const { themeParams, colorScheme } = webApp;
console.log(`Scheme: ${colorScheme} | bg: ${themeParams.bg_color}`);
webApp.expand();
```

<div dir="rtl" align="right">

### مثال ۲: پیکربندی دکمه‌ها

رنگ دکمه را با `setParams` تنظیم کنید. متدهایی به نام `setColor` یا `setTextColor` اصلاً وجود ندارند:

</div>

```ts
import '@eitaa/webapp-types';

const webApp = window.Eitaa?.WebApp;
if (!webApp) throw new Error('This mini app must run inside Eitaa.');

const mainBtn = webApp.MainButton;
mainBtn.setText('ارسال اطلاعات').setParams({ color: '#007AFF', text_color: '#FFFFFF' }).enable().show();

const onClick = () => {
  mainBtn.showProgress();
  setTimeout(() => {
    mainBtn.hideProgress();
    webApp.showAlert('داده‌ها با موفقیت ارسال شدند!');
    webApp.close();
  }, 2000);
};
mainBtn.onClick(onClick);

const backBtn = webApp.BackButton;
backBtn.show();
backBtn.onClick(() => window.history.back());
```

<div dir="rtl" align="right">

### مثال ۳: گوش دادن به رویدادها

چند رویداد پرکاربرد. دقت کنید که در `popupClosed` مقدارِ `button_id` می‌تواند `null` باشد:

</div>

```ts
import '@eitaa/webapp-types';

const webApp = window.Eitaa?.WebApp;
if (!webApp) throw new Error('This mini app must run inside Eitaa.');

webApp.onEvent('themeChanged', () => console.log('Scheme:', webApp.colorScheme));

webApp.onEvent('viewportChanged', ({ isStateStable }) => {
  if (isStateStable) console.log('Stable height:', webApp.viewportStableHeight);
});

webApp.onEvent('safeAreaChanged', () => console.log('Safe area:', webApp.safeAreaInset));

webApp.onEvent('popupClosed', ({ button_id }) => {
  // button_id is string | null
  console.log('Pressed button:', button_id);
});
```

<div dir="rtl" align="right">

### مثال ۴: نمایش پاپ‌آپ

اگر کاربر هیچ دکمه‌ای را نزند، `buttonId` برابر `null` است؛ پس حتماً بررسی‌اش کنید:

</div>

```ts
import '@eitaa/webapp-types';

const webApp = window.Eitaa?.WebApp;
if (!webApp) throw new Error('This mini app must run inside Eitaa.');

webApp.showPopup(
  {
    title: 'تایید عملیات',
    message: 'آیا مطمئن هستید که می‌خواهید این عملیات را انجام دهید؟',
    buttons: [
      { id: 'confirm', type: 'default', text: 'تایید' },
      { id: 'cancel', type: 'cancel' },
    ],
  },
  (buttonId) => {
    // buttonId is null when no button was pressed
    console.log(buttonId === 'confirm' ? 'Confirmed' : 'Cancelled');
  }
);

webApp.showConfirm('آیا می‌خواهید ادامه دهید؟', (confirmed) => {
  if (confirmed) console.log('OK pressed');
});
```

<div dir="rtl" align="right">

### مثال ۵: باز کردن لینک و دانلود فایل

درگاه پرداخت را حتماً خارج از ایتا و در پاسخ به کلیکِ کاربر باز کنید. برای دانلود فایل هم یک callback دارید:

</div>

```ts
import '@eitaa/webapp-types';

const webApp = window.Eitaa?.WebApp;
if (!webApp) throw new Error('This mini app must run inside Eitaa.');

// Payment gateway MUST open outside Eitaa, in response to a user click:
webApp.openLink('https://example.com/payment', { try_browser: true });

webApp.openEitaaLink('https://eitaa.com/channel_name');

webApp.downloadFile({ url: 'https://example.com/file.pdf', file_name: 'document.pdf' }, (isDownloading) => {
  console.log(isDownloading ? 'Downloading…' : 'Cancelled');
});
```

<div dir="rtl" align="right">

### مثال ۶: استفاده از سنسورها

مقادیر سنسورها تا اولین خواندن `null` هستند؛ موقع خواندن حواستان باشد:

</div>

```ts
import '@eitaa/webapp-types';

const webApp = window.Eitaa?.WebApp;
if (!webApp) throw new Error('This mini app must run inside Eitaa.');

const acc = webApp.Accelerometer;
acc.start({ refresh_rate: 100 }, (success) => {
  if (success) console.log(`X: ${acc.x ?? 0}, Y: ${acc.y ?? 0}, Z: ${acc.z ?? 0}`);
});

webApp.Gyroscope.start({ refresh_rate: 50 });
webApp.DeviceOrientation.start({ need_absolute: true });
```

<div dir="rtl" align="right">

### مثال ۷: بازخورد لمسی

سه نوع بازخورد لمسی داریم. اگر مقدار نامعتبر بدهید، SDK خطا می‌دهد:

</div>

```ts
import '@eitaa/webapp-types';

const haptic = window.Eitaa?.WebApp.HapticFeedback;
haptic?.impactOccurred('medium');
haptic?.notificationOccurred('success');
haptic?.selectionChanged();
```

<div dir="rtl" align="right">

### مثال ۸: احراز هویت بیومتریک

نکتهٔ ظریف اینجاست: callbackِ `init` هیچ آرگومانی ندارد؛ وضعیت را از خودِ شیء بخوانید. توکن هم در صورت شکست `null` است:

</div>

```ts
import '@eitaa/webapp-types';

const webApp = window.Eitaa?.WebApp;
if (!webApp) throw new Error('This mini app must run inside Eitaa.');

const bio = webApp.BiometricManager;
bio.init(() => {
  // The init callback receives NO arguments — read state from the object:
  if (!bio.isBiometricAvailable) return;

  bio.requestAccess({ reason: 'برای ورود امن به حساب کاربری' }, (granted) => {
    if (!granted) return;

    bio.authenticate({ reason: 'لطفاً هویت خود را تایید کنید' }, (isAuthenticated, token) => {
      // token is string | null
      if (isAuthenticated && token) bio.updateBiometricToken(token);
    });
  });
});
```

---

<div dir="rtl" align="right">

## 📂 ساختار ماژولار پکیج

هر بخش را می‌توانید جداگانه ایمپورت کنید:

| مسیر ایمپورت | محتوا |
| --- | --- |
| `@eitaa/webapp-types` | همهٔ تایپ‌ها + افزایش سراسریِ `window` |
| `@eitaa/webapp-types/types/init-data` | `WebAppInitData`، `WebAppUser`، `RequestedContact` |
| `@eitaa/webapp-types/types/theme-params` | `ThemeParams` (۱۵ کلید رنگ) |
| `@eitaa/webapp-types/types/buttons` | `BottomButton`، `BackButton`، `SettingsButton`، `BottomButtonParams` |
| `@eitaa/webapp-types/types/popups` | `PopupParams`، `PopupButton`، `ScanQrPopupParams` |
| `@eitaa/webapp-types/types/safe-area` | `SafeAreaInset`، `ContentSafeAreaInset` |
| `@eitaa/webapp-types/types/sensors` | `Accelerometer`، `Gyroscope`، `DeviceOrientation` + پارامترها |
| `@eitaa/webapp-types/types/haptic-feedback` | `HapticFeedback`، `HapticImpactStyle`، `HapticNotificationType` |
| `@eitaa/webapp-types/types/biometric` | `BiometricManager` + پارامترها |
| `@eitaa/webapp-types/types/links` | `OpenLinkOptions`، `OpenEitaaLinkOptions`، `CloseOptions`، `DownloadFileParams` |
| `@eitaa/webapp-types/types/events` | `WebAppEventMap`، `WebAppEventType`، `HomeScreenStatus` |

</div>

---

<div dir="rtl" align="right">

## 📚 مستندات

مستندات کامل این پکیج — انگلیسی، دقیق و مناسب — در پوشهٔ [`docs/`](./docs/README.md) است و همراه پکیج منتشر می‌شود؛ یعنی بعد از نصب، مسیر `node_modules/@eitaa/webapp-types/docs/` را در دسترس دارید.

برای جزئیات رفتار هر متد، به مستندات رسمی ایتا هم سر بزنید:

- 📚 [کیت توسعهٔ ایتا (JsSDK)](https://developer.eitaa.com/docs/Develop/JsSDK/)
- 🗂️ [رویدادها](https://developer.eitaa.com/docs/Develop/JsSDK/events)
- 🔐 [احراز هویت با hash](https://developer.eitaa.com/docs/Develop/AuthorizationViaHash)
- 📋 [الزامات انتشار](https://developer.eitaa.com/docs/PublishingRequirements)

</div>

---

<div dir="rtl" align="right">

## 🤖 استفاده با AI Agent (مهم)

اگر با agentهایی مثل Claude Code یا Cursor کار می‌کنید، یک کار مهم را فراموش نکنید: به agent بگویید به‌جای تکیه بر دانش قبلی‌اش، مستندات همین پکیج را بخواند. برای این کار، در `CLAUDE.md` یا `AGENTS.md` یا `.cursorrules` پروژه‌تان این بخش را اضافه کنید:

</div>

```md
## Eitaa WebApp
Before writing any Eitaa WebApp code, READ these files:
- node_modules/@eitaa/webapp-types/docs/README.md
- node_modules/@eitaa/webapp-types/docs/ai-agents.md
- node_modules/@eitaa/webapp-types/docs/api-reference.md
Do NOT rely on prior or Telegram knowledge; the Eitaa API differs.
Verify against the latest official docs: https://developer.eitaa.com/docs/Develop/JsSDK/
```

<div dir="rtl" align="right">

چرا این‌قدر تأکید داریم؟ چون API ایتا با تلگرام فرق دارد و مدل‌ها معمولاً چیزهایی را پیشنهاد می‌دهند که اصلاً در ایتا وجود ندارد؛ مثل `setColor` یا `readTextFromClipboard`. با این ارجاع، agent به‌جای حدس زدن، مستندات دقیق و به‌روز را می‌خواند.

</div>

---

<div dir="rtl" align="right">

## ⚠️ هشدارهای امنیتی

- 🔐 **اعتبارسنجی `initData` فقط در سرور:** مقدار `initData` را خام به سرور بفرستید و همان‌جا اعتبارسنجی کنید. الگوریتم کامل به‌همراه نمونهٔ Node.js در `docs/security.md` آمده است.
- 🚫 **به `initDataUnsafe` اعتماد نکنید:** این شیء فقط برای نمایش اولیه است، نه تصمیم‌های امنیتی.
- 👤 **ورود فقط با Init Data:** شماره تلفن یا Contact Data جایگزینِ لاگین نیست؛ دریافت شماره هم فقط در صورت نیاز واقعی مجاز است.
- 💳 **درگاه پرداخت خارج از ایتا:** حتماً با `openLink(..., { try_browser: true })` و در پاسخ به کلیک کاربر باز شود.

</div>

```ts
// Display-only. NEVER use this for authentication:
const userId = window.Eitaa?.WebApp.initDataUnsafe.user?.id;
```

---

<div dir="rtl" align="right">

## 👨‍💻 نویسنده

<div dir="ltr" align="left">

- GitHub: [@AliGhorbaniHMD](https://github.com/AliGhorbaniHMD)

</div>

**⭐ اگر این پکیج به کارتان آمد، لطفاً در GitHub به آن ستاره بدهید! ⭐**

</div>
