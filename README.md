# نماذج التسجيل — مؤسسة الوائلي الفكرية

## الروابط

| لمن | الرابط |
|---|---|
| الحضور (ورمز QR) | https://sakran707.github.io/waeli/human-rights-2026 |
| قائمة النماذج | https://sakran707.github.io/waeli/ |
| الإدارة | https://sakran707.github.io/waeli/admin |
| قاعدة البيانات | https://supabase.com/dashboard/project/mpoijakbiigjlorltqup |
| الكود | https://github.com/sakran707/waeli |

أي نموذج جديد رابطه يصير `https://sakran707.github.io/waeli/<اسم-النموذج>`، وتلكاه بلوحة الإدارة ← النماذج ← «الرابط والرمز».

## شنو يسوي الموقع

- الحاضر يملي النموذج (الاسم الثلاثي، مكان العمل، الهاتف، البريد) وتطلع له بطاقة حضور بتسلسله ورمز خاص وQR.
- نفس رقم الهاتف ما يتسجل مرتين.
- إذا حددت عدد مقاعد، اللي يسجل بعد اكتمال العدد ينحسب احتياط وتطلع له رسالة بهذا.
- النموذج يتسكّر تلقائياً بعد يوم آخر موعد.

## لوحة الإدارة

الدخول بمفتاح الإدارة مرة وحدة على كل جهاز، ويبقى لحد ما تضغط «خروج».

- **النماذج:** الأرقام (مسجّل، المتبقي، احتياط، حضر)، نموذج جديد، تعديل، حذف، الرابط ورمز QR للطباعة.
- **المسجّلين:** بحث وتصفية، إضافة شخص يدوياً، تعديل، حذف، تأشير حضور، تنزيل CSV، طباعة تقرير.
- **الحضور بالباب:** مسح بطاقة الحاضر بالكاميرا أو كتابة الرمز، والنتيجة فورية.
- **الإعدادات:** اسم الجهة، الشعار، رابط الموقع الرئيسي، تغيير مفتاح الإدارة.

حذف نموذج يشيله من الموقع بس، وتسجيلاته تبقى بقاعدة البيانات.

## الملفات

| الملف | شنو يسوي |
|---|---|
| `index.html` | قائمة النماذج |
| `form.html` | صفحة النموذج والبطاقة (المصدر) |
| `404.html`، `human-rights-2026.html` | نسخ من `form.html` حتى تشتغل الروابط القصيرة |
| `admin.html` | لوحة الإدارة |
| `config.js` | رابط Supabase ومفتاحه العام |
| `supabase/schema.sql` | الجداول ودالة `api` |
| `tools/sync-form-pages.sh` | ينسخ `form.html` للملفات اللي فوك |

## ملاحظات للتعديل

- بعد أي تعديل على `form.html` شغّل: `tools/sync-form-pages.sh human-rights-2026`
- بعد أي تعديل على ملفات `assets` أو `config.js`، زيد رقم النسخة (`?v=18` ← `?v=19`) بكل ملفات HTML.
- إذا `supabaseUrl` فارغ بـ `config.js`، الموقع يشتغل بوضع تجريبي ويحفظ بالمتصفح بس.

## إعداد Supabase من الصفر (إذا احتجت مشروع جديد)

1. مشروع جديد على supabase.com (المنطقة Europe).
2. **SQL Editor**: الصق `supabase/schema.sql` و **Run**.
3. مفتاح الإدارة (بدّل الكلمة):

   ```sql
   insert into public.admin_secret (id, key_hash)
   values (1, extensions.crypt('اكتب-مفتاحك-هنا', extensions.gen_salt('bf')))
   on conflict (id) do update set key_hash = excluded.key_hash;
   ```

4. **Project Settings → API Keys**: انسخ Project URL و Publishable key لـ `config.js`. لا تحط **secret / service_role** بالموقع.

تصفير التسجيلات (قبل نشر الرابط فقط):

```sql
delete from public.registrations;
update public.forms set next_seq = 1;
```
