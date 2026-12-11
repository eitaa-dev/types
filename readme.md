<div dir="rtl" align="right">
<div align="center">

<div dir="ltr" align="center">

# 🚀 @eitaa/webapp-types

</div>

**تایپ‌های کامل، دقیق و فوق‌العاده سبک برای کیت توسعه برنامک در پیام‌رسان ایتا — منطبق بر مستندات رسمی**

نصب • نحوه استفاده • مستندات • نمونه‌ها

</div>

## 📖 درباره پکیج

این پکیج شامل تعاریف تایپ (Type Definitions) کامل و منطبق بر مستندات رسمی برای **کیت توسعه برنامک در پیام‌رسان ایتا (JsSDK)** است.

### ✨ ویژگی‌ها

- 🎯 **تایپ‌دهی کامل**: دسترسی به IntelliSense، بررسی خطای تایپی و مستندات درون‌کدی (JSDoc) برای **تک‌تک پراپرتی‌ها و متدها**
- 🗂️ **پوشش کامل رویدادها**: تمام ۱۸ رویداد مستندشده + رویدادهای تأییدشده در SDK (با برچسب مشخص)
- 💎 **فوق‌العاده سبک**: فقط فایل‌های `.d.ts` خالص (حجم کمتر از ۵۰ کیلوبایت)
- 🌳 **ساختار Tree-Shakeable**: ساختار ماژولار برای ایمپورت جداگانه هر بخش
- ⚡ **سازگار با همه باندلرها**: Webpack، Turbopack، Vite، Rollup و Bun
- 🎨 **تجربه توسعه‌دهنده عالی (DX)**: فعال‌سازی خودکار `window.Eitaa` با یک ایمپورت ساده
- 📚 **مستندات غنی**: JSDoc کامل با لینک مستقیم به مستندات رسمی ایتا

## 📦 نصب

این پکیج فقط شامل تایپ‌ها است و به عنوان **وابستگی توسعه (Development Dependency)** نصب می‌شود:

### با npm
<div dir="ltr" align="left">

```bash
npm add -D @eitaa/webapp-types
```
</div>

### با yarn
<div dir="ltr" align="left">

```bash
yarn add -D @eitaa/webapp-types
```
</div>

### با pnpm
<div dir="ltr" align="left">

```bash
pnpm add -D @eitaa/webapp-types
```
</div>

### با bun
<div dir="ltr" align="left">

```bash
bun add -D @eitaa/webapp-types
```
</div>

## ⚙️ تنظیمات اولیه

### ۱. اطمینان از تنظیمات `tsconfig.json`

برای عملکرد صحیح، مطمئن شوید که در فایل `tsconfig.json` شما گزینه‌های زیر فعال باشند:

<div dir="ltr" align="left">

```json
{
  "compilerOptions": {
    "moduleResolution": "bundler",
    "lib": ["DOM", "ESNext"]
  }
}
```
</div>

### ۲. فعال‌سازی تایپ‌های سراسری

فقط کافیست این خط را به فایل محیطی پروژه خود (مانند `vite-env.d.ts`، `global.d.ts` یا `src/types.d.ts`) اضافه کنید:

<div dir="ltr" align="left">

```typescript
/// <reference types="@eitaa/webapp-types" />
```
</div>

یا به سادگی در هر فایل TypeScript:

<div dir="ltr" align="left">

```typescript
import '@eitaa/webapp-types';
```
</div>

اکنون در هر جای پروژه، وقتی تایپ می‌کنید `window.Eitaa`، ادیتور شما به‌صورت خودکار تمام متدها، پراپرتی‌ها و توضیحات JSDoc آن‌ها را به شما نمایش می‌دهد.

> نکته: `window.Eitaa` اختیاری (`optional`) تایپ شده است، چون فقط داخل محیط ایتا وجود دارد. برای دسترسی امن، ابتدا وجود آن را بررسی کنید (نمونه‌ها را ببینید).

## 🚀 نحوه استفاده

### ۱. استفاده سراسری (پیشنهادی)

به‌محض ایمپورت کردن پکیج، تایپ‌های سراسری فعال می‌شوند و نیازی به انتساب دستی تایپ نیست:

<div dir="ltr" align="left">

```typescript
import '@eitaa/webapp-types';

const user = window.Eitaa?.WebApp.initDataUnsafe.user;
console.log(user?.first_name);

window.Eitaa?.WebApp.MainButton.setText('تایید').show();
```
</div>

### ۲. ایمپورت ماژولار (Tree-Shakeable)

اگر فقط به بخش خاصی از تایپ‌ها نیاز دارید، می‌توانید آن‌ها را به‌صورت جداگانه ایمپورت کنید تا باندلر (Webpack/Turbopack) فقط فایل‌های مورد نیاز را پردازش کند:

<div dir="ltr" align="left">

```typescript
import type { WebAppInitData, WebAppUser } from '@eitaa/webapp-types/types/init-data';
import type { BottomButton, BackButton } from '@eitaa/webapp-types/types/buttons';
import type { ThemeParams } from '@eitaa/webapp-types/types/theme-params';
import type { PopupParams } from '@eitaa/webapp-types/types/popups';
import type { HapticFeedback } from '@eitaa/webapp-types/types/haptic-feedback';
import type { BiometricManager } from '@eitaa/webapp-types/types/biometric';

// استفاده در کد (چون window.Eitaa اختیاری است، تایپ نتیجه | undefined است)
const myButton: BottomButton | undefined = window.Eitaa?.WebApp.MainButton;
const theme: ThemeParams | undefined = window.Eitaa?.WebApp.themeParams;
```
</div>

## 📝 نمونه کد کاربردی

### مثال ۱: راه‌اندازی اولیه برنامک

<div dir="ltr" align="left">

```typescript
import '@eitaa/webapp-types';

const webApp = window.Eitaa?.WebApp;
if (!webApp) {
  throw new Error('برنامک باید داخل پیام‌رسان ایتا اجرا شود.');
}

// ۱. اعلام آماده‌سازی برنامک (مخفی کردن لودینگ)
webApp.ready();

// ۲. تنظیم تم برنامک بر اساس تم ایتا
const { themeParams, colorScheme } = webApp;
console.log(`تم فعلی: ${colorScheme}`);
console.log(`رنگ پس‌زمینه: ${themeParams.bg_color}`);

// ۳. گسترش برنامک به حداکثر ارتفاع
webApp.expand();
```
</div>

### مثال ۲: پیکربندی دکمه‌ها

<div dir="ltr" align="left">

```typescript
import '@eitaa/webapp-types';

const webApp = window.Eitaa?.WebApp;
if (!webApp) {
  throw new Error('برنامک باید داخل پیام‌رسان ایتا اجرا شود.');
}

// پیکربندی دکمه اصلی (رنگ‌ها از طریق setParams تنظیم می‌شوند)
const mainBtn = webApp.MainButton;
mainBtn
  .setText('ارسال اطلاعات')
  .setParams({ color: '#007AFF', text_color: '#FFFFFF' })
  .enable()
  .show();

// ثبت رویداد کلیک
mainBtn.onClick(() => {
  // نمایش لودینگ
  mainBtn.showProgress();

  // شبیه‌سازی ارسال داده
  setTimeout(() => {
    mainBtn.hideProgress();
    webApp.showAlert('داده‌ها با موفقیت ارسال شدند!');
    webApp.close();
  }, 2000);
});

// پیکربندی دکمه بازگشت
const backBtn = webApp.BackButton;
backBtn.show();
backBtn.onClick(() => {
  console.log('دکمه بازگشت فشرده شد');
});
```
</div>

### مثال ۳: گوش دادن به رویدادها

<div dir="ltr" align="left">

```typescript
import '@eitaa/webapp-types';

// گوش دادن به تغییر تم
window.Eitaa?.WebApp.onEvent('themeChanged', () => {
  console.log('تم تغییر کرد:', window.Eitaa?.WebApp.colorScheme);
});

// گوش دادن به تغییر viewport
window.Eitaa?.WebApp.onEvent('viewportChanged', ({ isStateStable }) => {
  if (isStateStable) {
    console.log('ارتفاع پایدار:', window.Eitaa?.WebApp.viewportStableHeight);
  }
});

// گوش دادن به کلیک دکمه اصلی
window.Eitaa?.WebApp.onEvent('mainButtonClicked', () => {
  console.log('دکمه اصلی کلیک شد');
});

// گوش دادن به تغییر ناحیه امن
window.Eitaa?.WebApp.onEvent('safeAreaChanged', () => {
  console.log('ناحیه امن جدید:', window.Eitaa?.WebApp.safeAreaInset);
});
```
</div>

### مثال ۴: نمایش پاپ‌آپ‌ها

<div dir="ltr" align="left">

```typescript
import '@eitaa/webapp-types';

// نمایش پاپ‌آپ با چند دکمه
window.Eitaa?.WebApp.showPopup({
  title: 'تایید عملیات',
  message: 'آیا مطمئن هستید که می‌خواهید این عملیات را انجام دهید؟',
  buttons: [
    { id: 'confirm', type: 'default', text: 'تایید' },
    { id: 'cancel', type: 'cancel' }
  ]
}, (buttonId) => {
  // اگر هیچ دکمه‌ای فشرده نشود، buttonId برابر null است
  if (buttonId === 'confirm') {
    console.log('کاربر تایید کرد');
  } else {
    console.log('کاربر لغو کرد');
  }
});

// نمایش هشدار ساده
window.Eitaa?.WebApp.showAlert('عملیات با موفقیت انجام شد!');

// نمایش تایید ساده
window.Eitaa?.WebApp.showConfirm('آیا می‌خواهید ادامه دهید؟', (confirmed) => {
  if (confirmed) {
    console.log('کاربر OK را فشار داد');
  }
});
```
</div>

### مثال ۵: باز کردن لینک و دانلود فایل

<div dir="ltr" align="left">

```typescript
import '@eitaa/webapp-types';

// باز کردن لینک خارجی در مرورگر (الزامی برای درگاه پرداخت)
window.Eitaa?.WebApp.openLink('https://example.com/payment', {
  try_browser: true
});

// باز کردن لینک ایتا داخل برنامه
window.Eitaa?.WebApp.openEitaaLink('https://eitaa.com/channel_name');

// دانلود فایل
window.Eitaa?.WebApp.downloadFile({
  url: 'https://example.com/file.pdf',
  file_name: 'document.pdf'
});
```
</div>

### مثال ۶: استفاده از سنسورها

<div dir="ltr" align="left">

```typescript
import '@eitaa/webapp-types';

const webApp = window.Eitaa?.WebApp;
if (!webApp) {
  throw new Error('برنامک باید داخل پیام‌رسان ایتا اجرا شود.');
}

// استفاده از شتاب‌سنج
const accelerometer = webApp.Accelerometer;
accelerometer.start({ refresh_rate: 100 }, (success) => {
  if (success) {
    console.log('شتاب‌سنج فعال شد');
    console.log(`X: ${accelerometer.x}, Y: ${accelerometer.y}, Z: ${accelerometer.z}`);
  }
});

// استفاده از ژیروسکوپ
const gyroscope = webApp.Gyroscope;
gyroscope.start({ refresh_rate: 50 });

// استفاده از جهت‌گیری دستگاه
const orientation = webApp.DeviceOrientation;
orientation.start({ need_absolute: true });
console.log(`Alpha: ${orientation.alpha}, Beta: ${orientation.beta}, Gamma: ${orientation.gamma}`);
```
</div>

### مثال ۷: بازخورد لمسی (Haptic Feedback)

<div dir="ltr" align="left">

```typescript
import '@eitaa/webapp-types';

// بازخورد ضربه
window.Eitaa?.WebApp.HapticFeedback.impactOccurred('medium');

// بازخورد اعلان (موفقیت/خطا/هشدار)
window.Eitaa?.WebApp.HapticFeedback.notificationOccurred('success');

// بازخورد تغییر انتخاب
window.Eitaa?.WebApp.HapticFeedback.selectionChanged();
```
</div>

### مثال ۸: احراز هویت بیومتریک

<div dir="ltr" align="left">

```typescript
import '@eitaa/webapp-types';

const webApp = window.Eitaa?.WebApp;
if (!webApp) {
  throw new Error('برنامک باید داخل پیام‌رسان ایتا اجرا شود.');
}

const biometric = webApp.BiometricManager;

// مقداردهی اولیه
biometric.init((success) => {
  if (success && biometric.isBiometricAvailable) {
    // درخواست دسترسی
    biometric.requestAccess({ reason: 'برای ورود امن به حساب کاربری' }, (granted) => {
      if (granted) {
        // احراز هویت
        biometric.authenticate({ reason: 'لطفاً هویت خود را تایید کنید' }, (isAuthenticated, token) => {
          if (isAuthenticated && token) {
            console.log('احراز هویت موفقیت‌آمیز بود');

            // ذخیره توکن برای استفاده‌های بعدی
            biometric.updateBiometricToken(token);
          }
        });
      }
    });
  }
});
```
</div>

## 📂 ساختار ماژولار پکیج

برای بهینه‌سازی و Tree-Shaking، می‌توانید هر بخش را جداگانه ایمپورت کنید:

| مسیر ایمپورت | محتوا |
| --- | --- |
| `@eitaa/webapp-types` | همه تایپ‌ها + افزایش سراسری `window` |
| `@eitaa/webapp-types/types/init-data` | `WebAppInitData`, `WebAppUser`, `RequestedContact` |
| `@eitaa/webapp-types/types/theme-params` | `ThemeParams` |
| `@eitaa/webapp-types/types/buttons` | `BottomButton`, `BackButton`, `SettingsButton`, `BottomButtonParams` |
| `@eitaa/webapp-types/types/popups` | `PopupParams`, `PopupButton`, `ScanQrPopupParams` |
| `@eitaa/webapp-types/types/safe-area` | `SafeAreaInset`, `ContentSafeAreaInset` |
| `@eitaa/webapp-types/types/sensors` | `Accelerometer`, `Gyroscope`, `DeviceOrientation` |
| `@eitaa/webapp-types/types/haptic-feedback` | `HapticFeedback` |
| `@eitaa/webapp-types/types/biometric` | `BiometricManager` و پارامترهای مرتبط |
| `@eitaa/webapp-types/types/links` | `OpenLinkOptions`, `DownloadFileParams` |
| `@eitaa/webapp-types/types/events` | `WebAppEventType`, `WebAppEventMap`, `HomeScreenStatus` |

## 🔗 مستندات رسمی

برای مطالعه جزئیات بیشتر درباره رفتار هر متد و ویژگی، به مستندات رسمی ایتا مراجعه کنید:

- 📚 [مستندات کیت توسعه ایتا (JsSDK)](https://developer.eitaa.com/docs/Develop/JsSDK/)
- 🧾 [داده‌های اولیه (Init Data)](https://developer.eitaa.com/docs/Develop/JsSDK/init-data)
- 🎨 [پارامترهای تم (ThemeParams)](https://developer.eitaa.com/docs/Develop/JsSDK/theme-params)
- 🔘 [دکمه‌ها (Buttons)](https://developer.eitaa.com/docs/Develop/JsSDK/buttons)
- 💬 [پاپ‌آپ‌ها (Popups)](https://developer.eitaa.com/docs/Develop/JsSDK/popups)
- 📐 [ناحیه امن صفحه (Safe Area)](https://developer.eitaa.com/docs/Develop/JsSDK/safe-area)
- 📱 [سنسورها (Sensors)](https://developer.eitaa.com/docs/Develop/JsSDK/sensors)
- 📳 [بازخورد لمسی (Haptic Feedback)](https://developer.eitaa.com/docs/Develop/JsSDK/haptic-feedback)
- 🔐 [احراز هویت بیومتریک (Biometric Manager)](https://developer.eitaa.com/docs/Develop/JsSDK/biometric-manager)
- 🗂️ [رویدادهای در دسترس (Events)](https://developer.eitaa.com/docs/Develop/JsSDK/events)
- 🔗 [باز کردن لینک و دانلود فایل](https://developer.eitaa.com/docs/Develop/JsSDK/open-link-and-download)

## ⚠️ هشدار امنیتی مهم

### اعتبارسنجی initData

مقدار `initData` فقط باید در **سمت سرور (Backend)** اعتبارسنجی شود. هرگز به `initDataUnsafe` در سمت کلاینت برای احراز هویت اعتماد نکنید، زیرا این داده‌ها قابل دستکاری هستند.

<div dir="ltr" align="left">

```typescript
const userId = window.Eitaa?.WebApp.initDataUnsafe.user?.id;
```
</div>

### باز کردن درگاه پرداخت

درگاه پرداخت باید حتماً با متد `openLink()` و **خارج از محیط ایتا** باز شود:

<div dir="ltr" align="left">

```typescript
window.Eitaa?.WebApp.openLink('https://payment-gateway.com/pay', {
  try_browser: true
});
```
</div>

## 👨‍💻 نویسنده

<div dir="ltr" align="left">

- GitHub: [@AliGhorbaniHMD](https://github.com/AliGhorbaniHMD)

</div>

<div align="center">

**⭐ اگر این پکیج برای شما مفید بود، لطفاً در GitHub به من ستاره بدهید! ⭐**

</div>
</div>
