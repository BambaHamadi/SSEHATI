# تغليف تطبيق صحتي لمتجر التطبيقات

المجلد `www/` يحتوي على صفحة التطبيق `index.html`، وملف `capacitor.config.json` يحدد اسم التطبيق والمعرّف.

## المتطلبات
- Node.js 18 أو أحدث
- Android: Android Studio
- iOS: جهاز Mac مع Xcode وحساب Apple Developer (99 دولاراً سنوياً للنشر)

## الخطوات
1. ثبّت الحزم:
   ```
   npm install
   ```
2. أضف المنصات:
   ```
   npx cap add android
   npx cap add ios
   ```
3. زامن الملفات بعد أي تعديل على `www/`:
   ```
   npx cap sync
   ```
4. افتح المشروع في Android Studio أو Xcode:
   ```
   npx cap open android
   npx cap open ios
   ```
5. من Android Studio: Build > Generate Signed Bundle (AAB) لرفعه إلى Google Play.
6. من Xcode: Product > Archive ثم ارفعه عبر App Store Connect.

## قبل النشر
- غيّر `appId` في `capacitor.config.json` إلى معرّف خاص بك (مثلاً `com.شركتك.store`)، لأنه لا يمكن تغييره بعد النشر.
- الصور: إن كانت صور المنتجات على الإنترنت، ضع رابط مجلدها في `IMAGE_BASE` داخل `www/index.html`، أو تأكد أن كل منتج له `image_url`.
- الطلبات تُرسل عبر واتساب، ويفتح رابط واتساب خارج التطبيق كما هو متوقع.
- اختبر إنشاء طلب كامل على جهاز حقيقي قبل الرفع.
