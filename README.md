# FIT PRO — موقع مدرب لياقة بدنية

موقع هبوط (Landing Page) فاخر بالعربية RTL لمدرب لياقة — بدون باكند، الحجز عبر واتساب.

## التشغيل

```bash
cd fitness-coach
npm install
ng serve --open
```

يفتح المتصفح على `http://localhost:4200`

## استبدال الصور بصورك الحقيقية

انسخ صورك إلى `src/assets/images/` بنفس الأسماء — راجع `src/assets/images/README.md`.

مثال: استبدل `coach/coach-main.jpg` بصورة الكابتن الحقيقية.

## إعداد رقم واتساب

عدّل الرقم في:

`src/app/services/whatsapp.service.ts`

```typescript
export const WHATSAPP_NUMBER = '2010123456789';
```

استخدم صيغة الدولة بدون `+` أو مسافات (مثال مصر: `2010xxxxxxxx`).

## التقنيات

- Angular 17 (Standalone)
- HTML5 / CSS3 / JavaScript
- jQuery (FAQ accordion + scroll reveal)
- Font Awesome 6
- صور محلية في `src/assets/images/` (مدرب + عملاء قبل/بعد + معرض)
- فيديو الهيرو من Pexels (يتطلب إنترنت)

## الأقسام

1. Hero (فيديو + عدادات + كتابة متحركة)
2. نبذة عن المدرب
3. الأسعار (شهري / 3 أشهر / VIP)
4. نتائج العملاء (قبل/بعد + شهادات + معرض)
5. الخدمات
6. لماذا أنا
7. FAQ
8. نموذج حجز → واتساب
9. Footer + زر واتساب عائم

## بناء للإنتاج

```bash
ng build
```

المخرجات في `dist/fitness-coach`
