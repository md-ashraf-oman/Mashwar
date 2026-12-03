# بيئة تطبيق مشوار — MASHWAR-004

المسار: `C:\Users\admin\Desktop\Mashwar\apps\mobile`.

نقطة البداية: `App.tsx`. التقنية المعتمدة: Expo SDK 58 وReact Native مع TypeScript. هذه تهيئة بيئة وشاشة ترحيب عربية؛ لا توجد بعد حسابات أو تحديات أو GPS أو نشر في المتاجر.

## التشغيل

من جذر المستودع شغّل `npm run mobile` لبدء Expo. عند إعداد جهاز جديد، انتقل إلى apps/mobile وشغّل `npm ci` أولًا. استخدم Expo Go متوافقًا على الهاتف، أو محاكي Android مجهزًا. بناء iOS محليًا يحتاج macOS؛ لم تُنشأ حسابات مدفوعة أو عمليات بناء سحابية هنا.

## التحقق

من الجذر: `npm run mobile:lint` و`npm run mobile:typecheck`. من apps/mobile: `npx expo install --check` لفحص توافق الحزم، و`npx expo export --platform android` لفحص حزمة JavaScript. نجاح التصدير لا يعني بناء APK/IPA أو اختبار هاتف فعلي.

الإصدارات المباشرة مثبتة، وpackage-lock.json يحفظ التبعيات. فحص npm الأولي أظهر ثلاث نتائج متوسطة في سلسلة minimatch التابعة لـ Expo fingerprint، وصفر عالية/حرجة. لا تستخدم audit fix --force لخفض SDK تلقائيًا. مراجعة التحديث المتوافق في MASHWAR-006 قبل الإصدار؛ لا يوجد إعفاء من مراجعة الثغرات.

المراجع: https://docs.expo.dev/versions/v58.0.0/ وhttps://docs.expo.dev/guides/using-eslint/ .
