// Shared helpers: language (AR/EN), backend calls, demo mode.
(function () {
  const C = window.SEMINAR_CONFIG || { scriptUrl: '', seminar: {} };

  const T = {
    ar: {
      langBtn: 'English',
      brand: 'تسجيل الحضور',
      formTitle: 'سجّل حضورك',
      formSub: 'املأ بياناتك مرة وحدة. تطلع لك بطاقة حضور برمز خاص بيك.',
      name: 'الاسم الكامل',
      namePh: 'مثال: أحمد علي حسن',
      org: 'جهة العمل',
      orgPh: 'الجامعة، الوزارة، الشركة…',
      job: 'العنوان الوظيفي',
      jobPh: 'مثال: مهندس، أستاذ مساعد',
      phone: 'رقم الهاتف',
      phoneHint: 'نستخدمه حتى ما يتكرر تسجيلك.',
      email: 'البريد الإلكتروني',
      optional: '(اختياري)',
      submit: 'سجّل الحضور',
      sending: 'جاري التسجيل…',
      errName: 'اكتب اسمك الكامل.',
      errPhone: 'اكتب رقم هاتف صحيح (٧ أرقام على الأقل).',
      errEmail: 'البريد الإلكتروني غير صحيح.',
      errNet: 'ما وصل التسجيل. تأكد من الإنترنت وحاول مرة ثانية.',
      errServer: 'صار خطأ بالحفظ. حاول مرة ثانية بعد شوي.',
      doneTitle: 'تم تسجيل حضورك',
      dupTitle: 'أنت مسجّل من قبل',
      doneSub: 'احتفظ بلقطة شاشة لهذه البطاقة.',
      cardLabel: 'بطاقة حضور',
      again: 'تسجيل شخص آخر',
      demo: 'وضع تجريبي: البيانات تنحفظ بهذا المتصفح فقط لحد ما يتربط جدول Google.',
      // Organizer
      adminTitle: 'لوحة المنظّم',
      qrTitle: 'رمز التسجيل',
      qrSub: 'اطبعه أو اعرضه على الشاشة عند باب القاعة.',
      copy: 'نسخ الرابط',
      copied: 'تم النسخ',
      open: 'فتح صفحة التسجيل',
      total: 'مسجّل لحد الآن',
      updated: 'آخر تحديث',
      refresh: 'تحديث',
      listTitle: 'قائمة الحضور',
      listSub: 'أدخل مفتاح المنظّم حتى تشوف الأسماء.',
      key: 'مفتاح المنظّم',
      show: 'عرض القائمة',
      badKey: 'المفتاح غير صحيح.',
      search: 'بحث بالاسم أو الرمز أو الجهة…',
      csv: 'تنزيل CSV',
      print: 'طباعة التقرير',
      empty: 'ماكو تسجيلات بعد.',
      noMatch: 'ماكو نتائج للبحث.',
      colTime: 'الوقت',
      colCode: 'الرمز',
      colName: 'الاسم',
      colOrg: 'جهة العمل',
      colJob: 'العنوان الوظيفي',
      colPhone: 'الهاتف',
      colEmail: 'البريد',
      reportFor: 'تقرير الحضور',
      reportDate: 'تاريخ التقرير'
    },
    en: {
      langBtn: 'العربية',
      brand: 'Attendance',
      formTitle: 'Register your attendance',
      formSub: 'Fill in your details once. You will get an attendance card with your own code.',
      name: 'Full name',
      namePh: 'e.g. Ahmed Ali Hassan',
      org: 'Organization',
      orgPh: 'University, ministry, company…',
      job: 'Job title',
      jobPh: 'e.g. Engineer, Assistant Professor',
      phone: 'Phone number',
      phoneHint: 'Used so you are not registered twice.',
      email: 'Email',
      optional: '(optional)',
      submit: 'Register',
      sending: 'Registering…',
      errName: 'Enter your full name.',
      errPhone: 'Enter a valid phone number (at least 7 digits).',
      errEmail: 'This email address is not valid.',
      errNet: 'Registration did not go through. Check your connection and try again.',
      errServer: 'Saving failed. Please try again in a moment.',
      doneTitle: 'You are registered',
      dupTitle: 'You are already registered',
      doneSub: 'Keep a screenshot of this card.',
      cardLabel: 'Attendance card',
      again: 'Register someone else',
      demo: 'Demo mode: entries are kept in this browser only until the Google Sheet is connected.',
      adminTitle: 'Organizer panel',
      qrTitle: 'Registration code',
      qrSub: 'Print it or show it on a screen at the hall entrance.',
      copy: 'Copy link',
      copied: 'Copied',
      open: 'Open registration page',
      total: 'registered so far',
      updated: 'Last updated',
      refresh: 'Refresh',
      listTitle: 'Attendance list',
      listSub: 'Enter the organizer key to see names.',
      key: 'Organizer key',
      show: 'Show list',
      badKey: 'Wrong key.',
      search: 'Search by name, code or organization…',
      csv: 'Download CSV',
      print: 'Print report',
      empty: 'No registrations yet.',
      noMatch: 'No matches.',
      colTime: 'Time',
      colCode: 'Code',
      colName: 'Name',
      colOrg: 'Organization',
      colJob: 'Job title',
      colPhone: 'Phone',
      colEmail: 'Email',
      reportFor: 'Attendance report',
      reportDate: 'Report date'
    }
  };

  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* ignore */ } },
    del(k) { try { localStorage.removeItem(k); } catch (e) { /* ignore */ } }
  };

  let lang = store.get('lang') === 'en' ? 'en' : 'ar';
  const t = (k) => (T[lang] && T[lang][k]) || T.ar[k] || k;
  const sem = (k) => { const v = C.seminar && C.seminar[k]; return v ? (v[lang] || v.ar || '') : ''; };

  function applyLang() {
    const root = document.documentElement;
    root.lang = lang;
    root.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.querySelectorAll('[data-i18n]').forEach((el) => { el.textContent = t(el.dataset.i18n); });
    document.querySelectorAll('[data-i18n-ph]').forEach((el) => { el.placeholder = t(el.dataset.i18nPh); });
    document.querySelectorAll('[data-sem]').forEach((el) => {
      const v = sem(el.dataset.sem);
      el.textContent = v;
      const chip = el.closest('.chip');
      if (chip) chip.hidden = !v;
    });
    const page = document.body.dataset.page;
    document.title = (page === 'admin' ? t('adminTitle') : t('brand')) + ' · ' + sem('title');
    document.dispatchEvent(new CustomEvent('langchange'));
  }

  function setLang(l) { lang = l; store.set('lang', l); applyLang(); }

  function asciiDigits(s) {
    return String(s || '')
      .replace(/[٠-٩]/g, (c) => String(c.charCodeAt(0) - 0x0660))
      .replace(/[۰-۹]/g, (c) => String(c.charCodeAt(0) - 0x06F0));
  }
  const normPhone = (v) => {
    const s = asciiDigits(v).replace(/[^\d+]/g, '');
    return s.charAt(0) === '+' ? '+' + s.slice(1).replace(/\+/g, '') : s.replace(/\+/g, '');
  };

  // ---- Demo backend (no scriptUrl): mirrors apps-script/Code.gs in this browser only.
  const DEMO_KEY = 'demo-rows';
  const demoRows = () => { try { return JSON.parse(store.get(DEMO_KEY) || '[]'); } catch (e) { return []; } };
  function demoApi(p) {
    const rows = demoRows();
    if (p.action === 'list') {
      return { ok: true, count: rows.length, rows: rows };
    }
    const phone = normPhone(p.phone);
    const hit = rows.find((r) => r[5] === phone);
    if (hit) return { ok: true, duplicate: true, code: hit[1], name: hit[2], org: hit[3], count: rows.length };
    let code;
    do { code = 'SEM-' + new Date().getFullYear() + '-' + Math.floor(10000 + Math.random() * 90000); }
    while (rows.some((r) => r[1] === code));
    const now = new Date();
    const stamp = now.toLocaleDateString('en-GB') + ' ' + now.toLocaleTimeString('en-GB');
    rows.push([stamp, code, p.name.trim(), (p.org || '').trim(), (p.job || '').trim(), phone, (p.email || '').trim()]);
    store.set(DEMO_KEY, JSON.stringify(rows));
    return { ok: true, code: code, name: p.name.trim(), org: (p.org || '').trim(), count: rows.length };
  }

  async function api(payload) {
    if (!C.scriptUrl) {
      await new Promise((r) => setTimeout(r, 400));
      return demoApi(payload);
    }
    // text/plain body → simple request, no CORS preflight (Apps Script can't answer OPTIONS).
    const res = await fetch(C.scriptUrl, { method: 'POST', body: JSON.stringify(payload), redirect: 'follow' });
    if (!res.ok) throw new Error('http_' + res.status);
    return res.json();
  }

  async function getCount() {
    if (!C.scriptUrl) return { ok: true, count: demoRows().length };
    const res = await fetch(C.scriptUrl + '?action=count', { redirect: 'follow' });
    if (!res.ok) throw new Error('http_' + res.status);
    return res.json();
  }

  // QR rendered into `el` (qrcodejs global loaded by the page).
  function drawQR(el, text, size) {
    el.textContent = '';
    if (typeof QRCode === 'undefined') { el.textContent = text; return; }
    new QRCode(el, { text: text, width: size, height: size, colorDark: '#0b1a1c', colorLight: '#ffffff', correctLevel: QRCode.CorrectLevel.M });
  }

  document.addEventListener('DOMContentLoaded', () => {
    const btn = document.getElementById('langBtn');
    if (btn) btn.addEventListener('click', () => setLang(lang === 'ar' ? 'en' : 'ar'));
    const demo = document.getElementById('demoNote');
    if (demo) demo.hidden = !!C.scriptUrl;
    applyLang();
  });

  window.App = { t, sem, setLang, get lang() { return lang; }, api, getCount, normPhone, asciiDigits, drawQR, store, isDemo: !C.scriptUrl };
})();
