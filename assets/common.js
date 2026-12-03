// Shared: language (AR/EN), site chrome, dates, backend calls, demo mode.
(function () {
  const C = window.SITE_CONFIG || { scriptUrl: '', org: {}, demoForms: [] };

  const T = {
    ar: {
      langBtn: 'English',
      home: 'الرئيسية',
      forms: 'نماذج التسجيل',
      formsSub: 'اختر النموذج المناسب وعبّئ بياناتك.',
      openForm: 'فتح النموذج',
      open: 'مفتوح',
      closed: 'مغلق',
      deadline: 'آخر موعد:',
      noForms: 'ماكو نماذج حالياً.',
      loadErr: 'ما كدرنا نحمّل النماذج. تأكد من الإنترنت وحدّث الصفحة.',
      notFound: 'هذا النموذج غير موجود.',
      name: 'الاسم الثلاثي',
      work: 'مكان العمل',
      phone: 'رقم الهاتف',
      email: 'البريد الالكتروني',
      requiredNote: 'الحقول المعلّمة بنجمة مطلوبة',
      submit: 'إرسال',
      sending: 'جاري الإرسال…',
      errName: 'اكتب الاسم الثلاثي.',
      errWork: 'اكتب مكان العمل.',
      errPhone: 'اكتب رقم هاتف صحيح.',
      errEmail: 'اكتب بريد الكتروني صحيح.',
      errNet: 'ما وصل الطلب. تأكد من الإنترنت وحاول مرة ثانية.',
      errServer: 'صار خطأ بالحفظ. حاول مرة ثانية بعد شوي.',
      closedTitle: 'التسجيل مغلق',
      closedBody: 'هذا النموذج مغلق ولم يعد يستقبل طلبات جديدة.',
      otherForms: 'عرض النماذج الأخرى',
      doneTitle: 'تم التسجيل',
      dupTitle: 'أنت مسجّل من قبل',
      doneSub: 'احتفظ بلقطة شاشة لهذه البطاقة وأبرزها عند الدخول.',
      cardLabel: 'بطاقة حضور',
      again: 'تسجيل شخص آخر',
      details: 'تفاصيل الندوة',
      demo: 'وضع تجريبي: البيانات تنحفظ بهذا المتصفح فقط لحد ما يتربط جدول Google.',
      rights: 'جميع الحقوق محفوظة.',
      // Organizer
      adminTitle: 'لوحة المنظّم',
      pickForm: 'النموذج',
      qrTitle: 'رمز التسجيل',
      qrSub: 'اطبعه أو اعرضه على الشاشة عند باب القاعة.',
      copy: 'نسخ الرابط',
      copied: 'تم النسخ',
      openReg: 'فتح النموذج',
      total: 'مسجّل لحد الآن',
      updated: 'آخر تحديث',
      refresh: 'تحديث',
      listTitle: 'قائمة المسجّلين',
      listSub: 'أدخل مفتاح المنظّم حتى تشوف الأسماء.',
      key: 'مفتاح المنظّم',
      show: 'عرض القائمة',
      badKey: 'المفتاح غير صحيح.',
      search: 'بحث بالاسم أو الرمز أو مكان العمل…',
      csv: 'تنزيل CSV',
      print: 'طباعة التقرير',
      empty: 'ماكو تسجيلات بعد.',
      noMatch: 'ماكو نتائج للبحث.',
      colTime: 'الوقت',
      colCode: 'الرمز',
      reportFor: 'تقرير المسجّلين',
      reportDate: 'تاريخ التقرير'
    },
    en: {
      langBtn: 'العربية',
      home: 'Home',
      forms: 'Registration forms',
      formsSub: 'Pick the form that fits and fill in your details.',
      openForm: 'Open form',
      open: 'Open',
      closed: 'Closed',
      deadline: 'Deadline:',
      noForms: 'No forms right now.',
      loadErr: 'Could not load the forms. Check your connection and refresh.',
      notFound: 'This form does not exist.',
      name: 'Full name',
      work: 'Workplace',
      phone: 'Phone number',
      email: 'Email',
      requiredNote: 'Fields marked with an asterisk are required',
      submit: 'Submit',
      sending: 'Sending…',
      errName: 'Enter your full name.',
      errWork: 'Enter your workplace.',
      errPhone: 'Enter a valid phone number.',
      errEmail: 'Enter a valid email address.',
      errNet: 'Your request did not go through. Check your connection and try again.',
      errServer: 'Saving failed. Please try again in a moment.',
      closedTitle: 'Registration is closed',
      closedBody: 'This form is closed and no longer accepts submissions.',
      otherForms: 'View other forms',
      doneTitle: 'You are registered',
      dupTitle: 'You are already registered',
      doneSub: 'Keep a screenshot of this card and show it at the entrance.',
      cardLabel: 'Attendance card',
      again: 'Register someone else',
      details: 'Seminar details',
      demo: 'Demo mode: entries are kept in this browser only until the Google Sheet is connected.',
      rights: 'All rights reserved.',
      adminTitle: 'Organizer panel',
      pickForm: 'Form',
      qrTitle: 'Registration code',
      qrSub: 'Print it or show it on a screen at the entrance.',
      copy: 'Copy link',
      copied: 'Copied',
      openReg: 'Open form',
      total: 'registered so far',
      updated: 'Last updated',
      refresh: 'Refresh',
      listTitle: 'Registrations',
      listSub: 'Enter the organizer key to see names.',
      key: 'Organizer key',
      show: 'Show list',
      badKey: 'Wrong key.',
      search: 'Search by name, code or workplace…',
      csv: 'Download CSV',
      print: 'Print report',
      empty: 'No registrations yet.',
      noMatch: 'No matches.',
      colTime: 'Time',
      colCode: 'Code',
      reportFor: 'Registrations report',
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
  const orgName = () => (C.org && (C.org[lang] || C.org.ar)) || '';

  const MONTHS = {
    ar: ['كانون الثاني', 'شباط', 'آذار', 'نيسان', 'أيار', 'حزيران', 'تموز', 'آب', 'أيلول', 'تشرين الأول', 'تشرين الثاني', 'كانون الأول'],
    en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
  };
  // 'yyyy-mm-dd' → '5 كانون الأول 2026' (same style as the reference forms)
  function fmtDate(s) {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(s || ''));
    if (!m) return s || '';
    return Number(m[3]) + ' ' + MONTHS[lang][Number(m[2]) - 1] + ' ' + m[1];
  }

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
  function todayBaghdad() {
    return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Baghdad', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
  }
  function demoForms() {
    const today = todayBaghdad();
    return (C.demoForms || []).map((f) => {
      const st = (f.status || 'auto').toLowerCase();
      return Object.assign({}, f, { open: st === 'open' || (st === 'auto' && (!f.deadline || today <= f.deadline)) });
    });
  }
  const demoRows = (slug) => { try { return JSON.parse(store.get('demo-' + slug) || '[]'); } catch (e) { return []; } };
  function demoApi(p) {
    const form = demoForms().find((f) => f.slug === p.form);
    if (!form) return { ok: false, error: 'no_form' };
    const rows = demoRows(form.slug);
    if (p.action === 'list') return { ok: true, count: rows.length, rows: rows };
    if (!form.open) return { ok: false, error: 'closed' };
    const phone = normPhone(p.phone);
    const hit = rows.find((r) => r[4] === phone);
    if (hit) return { ok: true, duplicate: true, code: hit[1], name: hit[2], work: hit[3] };
    let code;
    do { code = (form.codePrefix || 'REG') + '-' + new Date().getFullYear() + '-' + Math.floor(10000 + Math.random() * 90000); }
    while (rows.some((r) => r[1] === code));
    const now = new Date();
    rows.push([now.toLocaleDateString('en-GB') + ' ' + now.toLocaleTimeString('en-GB'), code, p.name, p.work, phone, p.email]);
    store.set('demo-' + form.slug, JSON.stringify(rows));
    return { ok: true, code: code, name: p.name, work: p.work };
  }

  const wait = (ms) => new Promise((r) => setTimeout(r, ms));

  async function getJSON(url) {
    const res = await fetch(url, { redirect: 'follow' });
    if (!res.ok) throw new Error('http_' + res.status);
    return res.json();
  }

  async function getForms() {
    if (!C.scriptUrl) { await wait(150); return demoForms(); }
    const res = await getJSON(C.scriptUrl + '?action=forms');
    if (!res.ok) throw new Error(res.error || 'server');
    return res.forms || [];
  }

  async function getCount(slug) {
    if (!C.scriptUrl) return { ok: true, count: demoRows(slug).length };
    return getJSON(C.scriptUrl + '?action=count&f=' + encodeURIComponent(slug));
  }

  async function api(payload) {
    if (!C.scriptUrl) { await wait(400); return demoApi(payload); }
    // text/plain body → simple request, no CORS preflight (Apps Script can't answer OPTIONS).
    const res = await fetch(C.scriptUrl, { method: 'POST', body: JSON.stringify(payload), redirect: 'follow' });
    if (!res.ok) throw new Error('http_' + res.status);
    return res.json();
  }

  function drawQR(el, text, size) {
    el.textContent = '';
    if (typeof QRCode === 'undefined') { el.textContent = text; return; }
    new QRCode(el, { text: text, width: size, height: size, colorDark: '#0b2a4f', colorLight: '#ffffff', correctLevel: QRCode.CorrectLevel.M });
  }

  // ---- Site chrome (header + footer), filled from config.
  function chrome() {
    const head = document.getElementById('siteHeader');
    if (head && !head.dataset.ready) {
      head.dataset.ready = '1';
      head.innerHTML =
        '<div class="bar">' +
        '  <a class="brandlink" id="brandLink"><img class="logo" id="brandLogo" alt="" hidden><span id="brandName"></span></a>' +
        '  <button type="button" class="langbtn" id="langBtn">' +
        '    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.8 3 2.8 15 0 18M12 3c-2.8 3-2.8 15 0 18"/></svg>' +
        '    <span id="langLabel"></span></button>' +
        '</div>';
      document.getElementById('langBtn').addEventListener('click', () => setLang(lang === 'ar' ? 'en' : 'ar'));
      if (C.logo) { const img = document.getElementById('brandLogo'); img.src = C.logo; img.hidden = false; }
    }
    const link = document.getElementById('brandLink');
    if (link) link.href = 'index.html';
    const bn = document.getElementById('brandName'); if (bn) bn.textContent = orgName();
    const ll = document.getElementById('langLabel'); if (ll) ll.textContent = t('langBtn');

    const foot = document.getElementById('siteFooter');
    if (foot) {
      foot.innerHTML = '<div class="foot-in"><strong></strong><p></p></div>';
      foot.querySelector('strong').textContent = orgName();
      foot.querySelector('p').textContent = '© ' + new Date().getFullYear() + ' ' + orgName() + '. ' + t('rights');
    }
    // Breadcrumb "Home": the organization's own site if set, else hidden.
    document.querySelectorAll('[data-home]').forEach((li) => {
      li.hidden = !C.homeUrl;
      const a = li.querySelector('a'); if (a && C.homeUrl) a.href = C.homeUrl;
    });
  }

  function applyLang() {
    const root = document.documentElement;
    root.lang = lang;
    root.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.querySelectorAll('[data-i18n]').forEach((el) => { el.textContent = t(el.dataset.i18n); });
    document.querySelectorAll('[data-i18n-ph]').forEach((el) => { el.placeholder = t(el.dataset.i18nPh); });
    chrome();
    document.dispatchEvent(new CustomEvent('langchange'));
  }

  function setLang(l) { lang = l; store.set('lang', l); applyLang(); }

  // Status chip + deadline line, same as the reference: [مفتوح] 📅 آخر موعد: 5 كانون الأول 2026
  function statusLine(form) {
    const wrap = document.createElement('div');
    wrap.className = 'status';
    const chip = document.createElement('span');
    chip.className = 'pill ' + (form.open ? 'is-open' : 'is-closed');
    chip.textContent = t(form.open ? 'open' : 'closed');
    wrap.appendChild(chip);
    if (form.deadline) {
      const d = document.createElement('span');
      d.className = 'deadline';
      d.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/></svg>';
      const lbl = document.createElement('span'); lbl.textContent = t('deadline');
      const val = document.createElement('b'); val.textContent = fmtDate(form.deadline);
      d.append(lbl, ' ', val);
      wrap.appendChild(d);
    }
    return wrap;
  }

  document.addEventListener('DOMContentLoaded', () => {
    const demo = document.getElementById('demoNote');
    if (demo) demo.hidden = !!C.scriptUrl;
    applyLang();
  });

  window.App = {
    t, setLang, get lang() { return lang; }, orgName, fmtDate, statusLine,
    getForms, getCount, api, normPhone, asciiDigits, drawQR, store, isDemo: !C.scriptUrl
  };
})();
