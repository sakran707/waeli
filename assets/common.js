// Shared: language (AR/EN), site chrome, dates, backend calls, demo mode.

// Phones keep pages for ~10 minutes (GitHub Pages cache). On each visit, ask for
// version.json without the cache; if a newer version is out, refresh this page once.
(function () {
  try {
    const me = document.currentScript && document.currentScript.src;
    const mine = (/[?&]v=(\d+)/.exec(me || '') || [])[1];
    if (!mine) return;
    fetch(new URL('../version.json', me).href + '?t=' + Date.now(), { cache: 'no-store' })
      .then((r) => (r.ok ? r.json() : null))
      .then(async (d) => {
        if (!d || String(d.v) === mine) return;
        if (sessionStorage.getItem('updated-to') === String(d.v)) return; // tried already: don't loop
        sessionStorage.setItem('updated-to', String(d.v));
        try { await fetch(location.href, { cache: 'reload' }); } catch (e) { /* reload anyway */ }
        location.reload();
      })
      .catch(() => {});
  } catch (e) { /* never block the page */ }
})();
(function () {
  const C = window.SITE_CONFIG || { org: {}, demoForms: [] };
  // Online when the Supabase project is set in config.js; otherwise demo mode.
  const ONLINE = !!(C.supabaseUrl && C.supabaseKey);

  const T = {
    ar: {
      langBtn: 'English',
      admBar: 'أنت داخل بصفة مدير',
      admPanel: 'لوحة الإدارة',
      admRegs: 'المسجّلين',
      home: 'الرئيسية',
      forms: 'الندوات',
      formsSub: 'اختر الندوة وعبّئ بياناتك للتسجيل.',
      openForm: 'التسجيل في الندوة',
      open: 'مفتوح',
      closed: 'مغلق',
      deadline: 'آخر موعد:',
      noForms: 'لا توجد ندوات حالياً.',
      loading: 'جاري التحميل…',
      loadErr: 'تعذّر تحميل الصفحة. تحقّق من الاتصال وأعد المحاولة.',
      notFound: 'هذه الندوة غير موجودة.',
      name: 'الاسم الثلاثي',
      work: 'مكان العمل',
      phone: 'رقم الهاتف',
      email: 'البريد الالكتروني',
      requiredNote: 'الحقول المعلّمة بنجمة مطلوبة',
      submit: 'إرسال',
      sending: 'جاري الإرسال…',
      errName: 'يرجى كتابة الاسم الثلاثي.',
      errWork: 'يرجى كتابة مكان العمل.',
      errPhone: 'يرجى كتابة رقم هاتف صحيح.',
      errEmail: 'البريد الالكتروني غير صحيح.',
      errNet: 'تعذّر الإرسال. تحقّق من الاتصال وأعد المحاولة.',
      errServer: 'تعذّر الحفظ. أعد المحاولة بعد قليل.',
      closedTitle: 'التسجيل مغلق',
      closedBody: 'التسجيل في هذه الندوة مغلق ولم يعد يستقبل طلبات جديدة.',
      otherForms: 'عرض الندوات الأخرى',
      doneTitle: 'تم التسجيل',
      dupTitle: 'أنت مسجّل مسبقاً',
      doneSub: 'احتفظ بصورة لهذه البطاقة وأبرزها عند الدخول.',
      cardLabel: 'بطاقة حضور',
      reserveLabel: 'احتياط',
      seqLabel: 'التسلسل',
      reserveTitle: 'تم تسجيلك كاحتياط',
      reserveSub: 'اكتمل عدد المقاعد، وقد تكون ضمن الاحتياط لعدم كفاية المقاعد.',
      fullNotice: 'اكتمل عدد المقاعد، والتسجيل الآن ضمن الاحتياط لعدم كفاية المقاعد.',
      again: 'تسجيل شخص آخر',
      saveCard: 'حفظ البطاقة',
      getCert: 'شهادة المشاركة',
      certReady: 'شهادتك جاهزة',
      scanToVerify: 'امسح الرمز للتحقق من الشهادة',
      verifyTitle: 'التحقق من الشهادة',
      verifyOk: 'شهادة صحيحة',
      verifyOkSub: 'صادرة عن',
      verifyFor: 'لحضور ندوة',
      verifyAttended: 'سُجّل الحضور',
      verifyWhen: 'موعد الندوة',
      verifyBad: 'لم نعثر على شهادة بهذا الرمز.',
      verifyBadSub: 'تأكد من مسح الرمز المطبوع على الشهادة نفسها.',
      cdTitle: 'تبدأ الندوة بعد',
      cdLive: 'الندوة جارية الآن',
      cdDone: 'انتهت الندوة',
      postponed: 'مؤجلة',
      postNew: 'تأجّلت الندوة إلى الموعد الجديد أدناه.',
      postTba: 'تأجّلت الندوة إلى موعد يُعلن لاحقاً.',
      postWas: 'كانت مقرّرة في {d}.',
      cdDays: 'يوم', cdHours: 'ساعة', cdMinutes: 'دقيقة', cdSeconds: 'ثانية',
      openMap: 'فتح الخريطة',
      today: 'اليوم',
      certPage: 'شهادة المشاركة',
      certLead: 'أدخل رقم هاتفك ورمز بطاقتك لعرض شهادتك.',
      cardCode: 'رمز البطاقة',
      showCert: 'عرض الشهادة',
      downloadCert: 'تنزيل الشهادة',
      printCert: 'طباعة',
      certNotFound: 'رقم الهاتف أو رمز البطاقة غير صحيح.',
      certNotOpen: 'الشهادات غير متاحة بعد.',
      certNotAttended: 'تُمنح الشهادة لمن سُجّل حضوره في الندوة.',
      details: 'تفاصيل الندوة',
      demo: 'نسخة تجريبية: البيانات تُحفظ في هذا المتصفح فقط.',
      rights: 'جميع الحقوق محفوظة.',
      // Organizer
      adminTitle: 'لوحة المنظّم',
      pickForm: 'الندوة',
      qrTitle: 'رمز التسجيل',
      qrSub: 'اطبعه أو اعرضه على الشاشة عند باب القاعة.',
      copy: 'نسخ الرابط',
      copied: 'تم النسخ',
      openReg: 'فتح صفحة التسجيل',
      total: 'مسجّل لحد الآن',
      updated: 'آخر تحديث',
      refresh: 'تحديث',
      listTitle: 'قائمة المسجّلين',
      listSub: 'أدخل مفتاح الإدارة لعرض الأسماء.',
      key: 'مفتاح الإدارة',
      show: 'عرض القائمة',
      badKey: 'المفتاح غير صحيح.',
      search: 'بحث بالاسم أو الرمز أو الهاتف',
      csv: 'تنزيل CSV',
      print: 'طباعة التقرير',
      empty: 'لا توجد تسجيلات بعد.',
      noMatch: 'لا توجد نتائج.',
      colTime: 'الوقت',
      colCode: 'الرمز',
      reportFor: 'تقرير المسجّلين',
      reportDate: 'تاريخ التقرير'
    },
    en: {
      langBtn: 'العربية',
      admBar: 'Signed in as admin',
      admPanel: 'Admin panel',
      admRegs: 'Registrants',
      home: 'Home',
      forms: 'Seminars',
      formsSub: 'Pick a seminar and fill in your details to register.',
      openForm: 'Register',
      open: 'Open',
      closed: 'Closed',
      deadline: 'Deadline:',
      noForms: 'No seminars right now.',
      loading: 'Loading…',
      loadErr: 'Could not load the forms. Check your connection and refresh.',
      notFound: 'This seminar does not exist.',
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
      errEmail: 'This email address is not valid.',
      errNet: 'Your request did not go through. Check your connection and try again.',
      errServer: 'Saving failed. Please try again in a moment.',
      closedTitle: 'Registration is closed',
      closedBody: 'Registration for this seminar is closed.',
      otherForms: 'View other seminars',
      doneTitle: 'You are registered',
      dupTitle: 'You are already registered',
      doneSub: 'Keep a screenshot of this card and show it at the entrance.',
      cardLabel: 'Attendance card',
      reserveLabel: 'Reserve',
      seqLabel: 'No.',
      reserveTitle: 'You are registered as a reserve',
      reserveSub: 'All seats are taken, so you may be a reserve because there are not enough seats.',
      fullNotice: 'All seats are taken. New registrations are on the reserve list.',
      again: 'Register someone else',
      saveCard: 'Save card',
      getCert: 'Participation certificate',
      certReady: 'Your certificate is ready',
      scanToVerify: 'Scan to verify this certificate',
      verifyTitle: 'Certificate check',
      verifyOk: 'Valid certificate',
      verifyOkSub: 'Issued by',
      verifyFor: 'For attending',
      verifyAttended: 'Attendance recorded',
      verifyWhen: 'Seminar date',
      verifyBad: 'No certificate was found for this code.',
      verifyBadSub: 'Scan the code printed on the certificate itself.',
      cdTitle: 'The seminar starts in',
      cdLive: 'The seminar is on now',
      cdDone: 'The seminar has ended',
      postponed: 'Postponed',
      postNew: 'The seminar has been postponed to the new date below.',
      postTba: 'The seminar has been postponed to a date to be announced.',
      postWas: 'It was planned for {d}.',
      cdDays: 'days', cdHours: 'hours', cdMinutes: 'minutes', cdSeconds: 'seconds',
      openMap: 'Open map',
      today: 'Today',
      certPage: 'Participation certificate',
      certLead: 'Enter your phone number and card code to see your certificate.',
      cardCode: 'Card code',
      showCert: 'Show certificate',
      downloadCert: 'Download certificate',
      printCert: 'Print',
      certNotFound: 'The phone number or card code is not correct.',
      certNotOpen: 'Certificates are not available yet.',
      certNotAttended: 'Certificates are given to those whose attendance was recorded.',
      details: 'Seminar details',
      demo: 'Demo mode: entries are kept in this browser only until the Google Sheet is connected.',
      rights: 'All rights reserved.',
      adminTitle: 'Organizer panel',
      pickForm: 'Seminar',
      qrTitle: 'Registration code',
      qrSub: 'Print it or show it on a screen at the entrance.',
      copy: 'Copy link',
      copied: 'Copied',
      openReg: 'Open registration page',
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
  const orgName = () => (lang === 'en' ? (S.org_en || S.org_ar) : (S.org_ar || S.org_en)) || '';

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

  // ---- Event time ('2026-12-12T15:00+03:00', Baghdad local time) ----
  const DAYS = {
    ar: ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'],
    en: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
  };
  function eventParts(iso) {
    const m = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})/.exec(String(iso || ''));
    if (!m) return null;
    const [y, mo, d, h, mi] = m.slice(1).map(Number);
    const wd = new Date(Date.UTC(y, mo - 1, d)).getUTCDay();
    const h12 = ((h + 11) % 12) + 1;
    let period;
    if (lang === 'en') period = h < 12 ? 'AM' : 'PM';
    else period = h < 12 ? 'صباحاً' : h < 15 ? 'ظهراً' : h < 18 ? 'عصراً' : 'مساءً';
    return {
      day: DAYS[lang][wd],
      date: d + ' ' + MONTHS[lang][mo - 1] + ' ' + y,
      time: h12 + ':' + String(mi).padStart(2, '0') + ' ' + period
    };
  }
  const LIVE_MS = 3 * 3600 * 1000; // shown as "on now" for 3 hours after the start
  function countdown(iso) {
    const t = Date.parse(iso);
    if (isNaN(t)) return null;
    const ms = t - Date.now();
    if (ms <= -LIVE_MS) return { state: 'after' };
    if (ms <= 0) return { state: 'live' };
    const s = Math.floor(ms / 1000);
    return { state: 'before', ms: ms, d: Math.floor(s / 86400), h: Math.floor(s % 86400 / 3600), m: Math.floor(s % 3600 / 60), s: s % 60 };
  }
  // Short "in 5 days" with Arabic number agreement.
  function arCount(n, one, two, few, many) { return n === 1 ? one : n === 2 ? two : (n <= 10 ? n + ' ' + few : n + ' ' + many); }
  function relTime(iso) {
    const c = countdown(iso);
    if (!c) return '';
    if (c.state === 'live') return t('cdLive');
    if (c.state === 'after') return t('cdDone');
    const en = lang === 'en';
    if (c.d >= 1) return en ? 'in ' + c.d + (c.d === 1 ? ' day' : ' days') : 'بعد ' + arCount(c.d, 'يوم', 'يومين', 'أيام', 'يوماً');
    if (c.h >= 1) return en ? 'in ' + c.h + (c.h === 1 ? ' hour' : ' hours') : 'بعد ' + arCount(c.h, 'ساعة', 'ساعتين', 'ساعات', 'ساعة');
    const mm = Math.max(1, c.m);
    return en ? 'in ' + mm + (mm === 1 ? ' minute' : ' minutes') : 'بعد ' + arCount(mm, 'دقيقة', 'دقيقتين', 'دقائق', 'دقيقة');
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

  // ---- Site settings (from the Settings sheet; config.js gives defaults)
  const S = {
    org_ar: (C.org && C.org.ar) || '',
    org_en: (C.org && C.org.en) || '',
    logo_url: C.logo || '',
    home_url: C.homeUrl || ''
  };
  const safeUrl = (u) => (/^https:\/\//i.test(u || '') || /^assets\//.test(u || '') ? u : '');

  // ---- Demo backend (not online): mirrors supabase/schema.sql in this browser only.
  function todayBaghdad() {
    return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Baghdad', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
  }
  function nowBaghdad() {
    const p = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Baghdad', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hour12: false }).formatToParts(new Date());
    const g = (t) => (p.find((x) => x.type === t) || {}).value;
    return g('year') + '-' + g('month') + '-' + g('day') + ' ' + g('hour') + ':' + g('minute');
  }
  const jget = (k, d) => { try { const v = JSON.parse(store.get(k) || 'null'); return v == null ? d : v; } catch (e) { return d; } };
  const jset = (k, v) => store.set(k, JSON.stringify(v));
  const withOpen = (f) => {
    const st = (f.status || 'auto').toLowerCase();
    const capacity = Math.max(0, parseInt(f.capacity, 10) || 0);
    f = Object.assign({ selfToken: 'demo', certOpen: true, certTitle: 'شهادة مشاركة', certIntro: 'تمنح مؤسسة الوائلي الفكرية هذه الشهادة إلى',
      certBody: 'تقديراً لحضوركم ومشاركتكم الفاعلة في الندوة الموسومة\n«{العنوان}»', certSignerName: 'الدكتور وائل الطائي', certSignerTitle: 'رئيس مؤسسة الوائلي الفكرية',
      certOccasion: '', certClosing: 'مع خالص التقدير والاعتزاز، متمنين لكم دوام التوفيق والنجاح.' }, f);
    return Object.assign({}, f, { status: st, capacity: capacity, full: capacity > 0 && demoRows(f.slug).length >= capacity, open: st === 'open' || (st !== 'closed' && (!f.deadline || todayBaghdad() <= f.deadline)) });
  };
  const demoFormsRaw = () => jget('demo-forms', null) || (C.demoForms || []).map((f) => Object.assign({ status: 'auto' }, f));
  const demoForms = () => demoFormsRaw().map(withOpen);
  const demoSettings = () => Object.assign({}, S, jget('demo-settings', {}));
  const demoRows = (slug) => jget('demo-' + slug, []);
  const seqOf = (r, i) => parseInt(r[7], 10) || (i + 1);
  const regsOf = (form, rows) => rows
    .map((r, i) => ({ time: r[0], code: r[1], name: r[2], work: r[3], phone: r[4], email: r[5], checkedIn: r[6] || '', seq: seqOf(r, i) }))
    .sort((a, b) => a.seq - b.seq)
    .map((x, i) => Object.assign(x, { rank: i + 1, reserve: form.capacity > 0 && i + 1 > form.capacity }));
  const regOf = (form, rows, code) => regsOf(form, rows).find((x) => x.code === code);
  const validEmail = (e) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e || '');
  function person(p) {
    const o = { name: String(p.name || '').trim(), work: String(p.work || '').trim(), email: String(p.email || '').trim(), phone: normPhone(p.phone) };
    return o.name && o.work && (!o.email || validEmail(o.email)) && o.phone.replace(/\D/g, '').length >= 7 ? o : null;
  }
  function demoAdd(form, o) {
    const rows = demoRows(form.slug);
    const hit = regsOf(form, rows).find((x) => x.phone === o.phone);
    if (hit) return { ok: true, duplicate: true, code: hit.code, name: hit.name, work: hit.work, seq: hit.seq, reserve: hit.reserve };
    let code;
    do { code = (form.codePrefix || 'REG') + '-' + new Date().getFullYear() + '-' + Math.floor(10000 + Math.random() * 90000); }
    while (rows.some((r) => r[1] === code));
    const seq = rows.reduce((m, r, i) => Math.max(m, seqOf(r, i)), 0) + 1;
    const reserve = form.capacity > 0 && rows.length >= form.capacity;
    rows.push([nowBaghdad(), code, o.name, o.work, o.phone, o.email, '', seq]);
    jset('demo-' + form.slug, rows);
    return { ok: true, code: code, name: o.name, work: o.work, seq: seq, reserve: reserve };
  }
  function demoApi(p) {
    const forms = demoForms();
    const form = forms.find((f) => f.slug === p.form);
    if (p.action === 'register') {
      if (p.website) return { ok: true };
      if (!form) return { ok: false, error: 'no_form' };
      if (!form.open) return { ok: false, error: 'closed' };
      const o = person(p); if (!o) return { ok: false, error: 'missing' };
      return demoAdd(form, o);
    }
    if (p.action === 'cert') {
      const certOf = (f) => ({ title: f.certTitle, intro: f.certIntro, body: String(f.certBody).replace('{العنوان}', String(f.title).replace(/\s*\n\s*/g, ' ')), signerName: f.certSignerName, signerTitle: f.certSignerTitle, startsAt: f.startsAt || '', where: f.where || '', occasion: f.certOccasion || '', closing: f.certClosing || '' });
      if (p.preview) {
        const f = forms.find((x) => x.slug === p.preview);
        if (!p.key) return { ok: false, error: 'bad_key' };
        return f ? { ok: true, name: 'الاسم الثلاثي', code: (f.codePrefix || 'REG') + '-0000-00000', cert: certOf(f) } : { ok: false, error: 'no_form' };
      }
      const code = String(p.code || '').trim().toUpperCase(), phone = normPhone(p.phone);
      for (const f of forms) {
        const reg = regsOf(f, demoRows(f.slug)).find((x) => x.code === code && x.phone === phone);
        if (!reg) continue;
        if (!f.certOpen) return { ok: false, error: 'not_open' };
        if (!reg.checkedIn) return { ok: false, error: 'not_attended' };
        return { ok: true, name: reg.name, code: reg.code, verify: 'demo-' + reg.code, cert: certOf(f) };
      }
      return { ok: false, error: 'not_found' };
    }
    if (p.action === 'self') {
      if (!form || p.t !== (form.selfToken || 'demo')) return { ok: false, error: 'bad_token' };
      const at = Date.parse(form.startsAt);
      if (isNaN(at)) return { ok: false, error: 'no_time' };
      if (Date.now() < at - 3600e3) return { ok: false, error: 'early', opensAt: new Date(at - 3600e3 + 3 * 3600e3).toISOString().slice(0, 16) + '+03:00' };
      if (Date.now() > at + 3 * 3600e3) return { ok: false, error: 'ended' };
      const rows = demoRows(form.slug), code = String(p.code || '').trim().toUpperCase(), phone = normPhone(p.phone);
      const i = rows.findIndex((r) => r[1] === code && r[4] === phone);
      if (i === -1) return { ok: false, error: 'not_found' };
      const already = !!rows[i][6];
      if (!already) { rows[i][6] = nowBaghdad(); jset('demo-' + form.slug, rows); }
      return { ok: true, already: already, name: rows[i][2], code: code, checkedIn: rows[i][6], certOpen: form.certOpen !== false };
    }
    if (p.action === 'verify') {
      const code = String(p.token || '').replace(/^demo-/, '');
      for (const f of forms) {
        const reg = regsOf(f, demoRows(f.slug)).find((x) => x.code === code && x.checkedIn);
        if (reg) return { ok: true, name: reg.name, code: reg.code, title: String(f.title).replace(/\s*\n\s*/g, ' '), startsAt: f.startsAt || '', checkedIn: reg.checkedIn, org: S.org_ar };
      }
      return { ok: false, error: 'not_found' };
    }
    if (!p.key) return { ok: false, error: 'bad_key' };
    const rowsOf = (slug) => demoRows(slug);
    const idx = (rows) => rows.findIndex((r) => r[1] === String(p.code || '').trim().toUpperCase());
    switch (p.action) {
      case 'auth': return { ok: true };
      case 'forms.list':
        return { ok: true, forms: forms.map((f) => { const r = regsOf(f, rowsOf(f.slug)); return Object.assign({}, f, { registered: r.length, attended: r.filter((x) => x.checkedIn).length, reserve: r.filter((x) => x.reserve).length }); }) };
      case 'forms.save': {
        const f = p.form || {};
        if (!/^[A-Za-z0-9][A-Za-z0-9-]{1,59}$/.test(f.slug || '')) return { ok: false, error: 'bad_slug' };
        if (!String(f.title || '').trim()) return { ok: false, error: 'missing' };
        if (f.deadline && !/^\d{4}-\d{2}-\d{2}$/.test(f.deadline)) return { ok: false, error: 'bad_date' };
        const raw = demoFormsRaw();
        const i = raw.findIndex((x) => x.slug === f.slug);
        if (p.isNew && i > -1) return { ok: false, error: 'slug_taken' };
        if (!p.isNew && i === -1) return { ok: false, error: 'no_form' };
        const clean = { slug: f.slug, title: String(f.title).trim(), subtitle: f.subtitle || '', deadline: f.deadline || '', status: ['open', 'closed', 'auto'].includes(f.status) ? f.status : 'auto', when: f.when || '', where: f.where || '', details: f.details || '', codePrefix: (String(f.codePrefix || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 12)) || 'REG', capacity: Math.max(0, parseInt(f.capacity, 10) || 0),
          certOpen: !!f.certOpen, certTitle: f.certTitle, certIntro: f.certIntro, certBody: f.certBody, certSignerName: f.certSignerName || '', certSignerTitle: f.certSignerTitle, certOccasion: f.certOccasion || '', certClosing: f.certClosing || '',
          startsAt: /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}/.test(f.startsAt || '') ? f.startsAt.slice(0, 16) + '+03:00' : '', mapUrl: /^https:\/\//.test(f.mapUrl || '') ? f.mapUrl : '' };
        const prev = i > -1 ? raw[i] : {};
        clean.selfToken = prev.selfToken || 'demo';
        clean.postponed = 'postponed' in f ? f.postponed === true : !!prev.postponed;
        clean.postponedFrom = 'postponedFrom' in f ? (/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}/.test(f.postponedFrom || '') ? f.postponedFrom.slice(0, 16) + '+03:00' : '') : (prev.postponedFrom || '');
        Object.keys(clean).forEach((k) => { if (clean[k] === undefined) delete clean[k]; });
        if (i > -1) raw[i] = clean; else raw.push(clean);
        jset('demo-forms', raw);
        return { ok: true, form: withOpen(clean) };
      }
      case 'forms.delete': {
        const raw = demoFormsRaw().filter((x) => x.slug !== p.slug);
        jset('demo-forms', raw);
        return { ok: true };
      }
    }
    if (p.action === 'settings.save') { const s = Object.assign(demoSettings(), p.settings || {}); s.logo_url = safeUrl(s.logo_url); s.home_url = safeUrl(s.home_url); jset('demo-settings', s); return { ok: true, settings: s }; }
    if (p.action === 'key.change') return String(p.newKey || '').length < 8 ? { ok: false, error: 'weak_key' } : { ok: true };
    if (!form) return { ok: false, error: 'no_form' };
    const rows = rowsOf(form.slug);
    switch (p.action) {
      case 'regs.list': return { ok: true, capacity: form.capacity, regs: regsOf(form, rows) };
      case 'self.rotate': {
        const raw = demoFormsRaw(), j = raw.findIndex((x) => x.slug === form.slug);
        raw[j].selfToken = Math.random().toString(36).slice(2, 14);
        jset('demo-forms', raw); return { ok: true, selfToken: raw[j].selfToken };
      }
      case 'regs.add': { const o = person(p); return o ? demoAdd(form, o) : { ok: false, error: 'missing' }; }
      case 'regs.update': {
        const o = person(p); if (!o) return { ok: false, error: 'missing' };
        const i = idx(rows); if (i === -1) return { ok: false, error: 'not_found' };
        if (rows.some((r, j) => j !== i && r[4] === o.phone)) return { ok: false, error: 'phone_taken' };
        rows[i] = [rows[i][0], rows[i][1], o.name, o.work, o.phone, o.email, rows[i][6] || '', seqOf(rows[i], i)];
        jset('demo-' + form.slug, rows); return { ok: true, reg: regOf(form, rows, rows[i][1]) };
      }
      case 'regs.delete': {
        const i = idx(rows); if (i === -1) return { ok: false, error: 'not_found' };
        rows.splice(i, 1); jset('demo-' + form.slug, rows); return { ok: true };
      }
      case 'checkin': {
        const i = idx(rows); if (i === -1) return { ok: false, error: 'not_found' };
        if (p.undo) rows[i][6] = '';
        else if (rows[i][6]) return { ok: true, already: true, reg: regOf(form, rows, rows[i][1]) };
        else rows[i][6] = nowBaghdad();
        jset('demo-' + form.slug, rows); return { ok: true, reg: regOf(form, rows, rows[i][1]) };
      }
    }
    return { ok: false, error: 'unknown_action' };
  }

  const wait = (ms) => new Promise((r) => setTimeout(r, ms));

  // One call for everything: POST /rest/v1/rpc/api with { p: payload }.
  async function remote(payload) {
    const headers = { 'Content-Type': 'application/json', apikey: C.supabaseKey };
    if (/^eyJ/.test(C.supabaseKey)) headers.Authorization = 'Bearer ' + C.supabaseKey; // legacy anon key
    const res = await fetch(C.supabaseUrl.replace(/\/+$/, '') + '/rest/v1/rpc/api', {
      method: 'POST', headers: headers, body: JSON.stringify({ p: payload })
    });
    if (!res.ok) throw new Error('http_' + res.status);
    return res.json();
  }

  function applySettings(s) {
    if (!s) return;
    ['org_ar', 'org_en', 'logo_url', 'home_url'].forEach((k) => {
      if (s[k] == null) return;
      if (s[k] === '' && (k === 'org_ar' || k === 'logo_url')) return; // keep the config.js default
      S[k] = s[k];
    });
    chrome(true);
  }

  async function getSite() {
    if (!ONLINE) { await wait(150); applySettings(demoSettings()); return { settings: S, forms: demoForms() }; }
    const res = await remote({ action: 'site' });
    if (!res.ok) throw new Error(res.error || 'server');
    applySettings(res.settings);
    return { settings: S, forms: res.forms || [] };
  }
  const getForms = async () => (await getSite()).forms;

  // Google answers in about 3 s. Show what this device saw last time right away,
  // then replace it with fresh data when the sheet answers.
  function loadSite(onData, onError) {
    const cached = ONLINE ? jget('site-cache', null) : null;
    if (cached && Array.isArray(cached.forms)) { applySettings(cached.settings); onData(cached.forms, true); }
    getSite().then((d) => {
      if (ONLINE) jset('site-cache', { settings: Object.assign({}, d.settings), forms: d.forms });
      onData(d.forms, false);
    }).catch((e) => { if (!cached && onError) onError(e); });
  }

  async function getCount(slug) {
    if (!ONLINE) return { ok: true, count: demoRows(slug).length };
    return remote({ action: 'count', form: slug });
  }

  async function api(payload) {
    if (!ONLINE) { await wait(300); return demoApi(payload); }
    return remote(payload);
  }

  function drawQR(el, text, size) {
    el.textContent = '';
    if (typeof QRCode === 'undefined') { el.textContent = text; return; }
    new QRCode(el, { text: text, width: size, height: size, colorDark: '#0b2a4f', colorLight: '#ffffff', correctLevel: QRCode.CorrectLevel.M });
  }

  // ---- Site chrome (header + footer), filled from config.
  // Bar on the public pages of a device signed in to the admin panel: shows it and leads back.
  let pageForm = '';
  function adminBar() {
    let el = document.getElementById('adminBar');
    if (!store.get('admin-key') || document.body.classList.contains('admin')) { if (el) el.remove(); return; }
    if (!el) {
      el = document.createElement('div');
      el.id = 'adminBar';
      el.className = 'adminbar gutter no-print';
      el.innerHTML = '<div class="adminbar-in"><span class="who"></span><span class="links"><a id="admRegs" href="admin.html#regs"></a><a id="admPanel" class="main" href="admin.html#forms"></a></span></div>';
      el.querySelector('#admRegs').addEventListener('click', () => store.set('admin-form', pageForm));
      document.body.prepend(el);
    }
    el.querySelector('.who').textContent = t('admBar');
    el.querySelector('#admPanel').textContent = t('admPanel');
    el.querySelector('#admRegs').textContent = t('admRegs');
    el.querySelector('#admRegs').hidden = !pageForm;
  }
  // Pages about one seminar: the bar also links to its registrants.
  function setPageForm(slug) { pageForm = slug || ''; adminBar(); }
  window.addEventListener('pageshow', (e) => { if (e.persisted) adminBar(); });
  window.addEventListener('storage', (e) => { if (e.key === 'admin-key') adminBar(); });

  function chrome() {
    adminBar();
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
    }
    const img = document.getElementById('brandLogo');
    if (img) { const u = safeUrl(S.logo_url); if (u) { img.src = u === 'assets/logo.jpg' ? 'assets/logo-s.jpg' : u; img.hidden = false; } else img.hidden = true; }
    const link = document.getElementById('brandLink');
    if (link) link.href = './';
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
      const u = safeUrl(S.home_url);
      li.hidden = !u;
      const a = li.querySelector('a'); if (a && u) a.href = u;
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
    if (form.postponed) {
      const pp = document.createElement('span');
      pp.className = 'pill is-postponed';
      pp.textContent = t('postponed');
      wrap.appendChild(pp);
    }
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
    if (demo) demo.hidden = ONLINE;
    applyLang();
  });

  window.App = {
    setPageForm, t, setLang, get lang() { return lang; }, orgName, fmtDate, statusLine,
    eventParts, countdown, relTime, getSite, getForms, loadSite, nowBaghdad, getCount, api, settings: S, safeUrl, addStrings: (o) => { Object.keys(o).forEach((l) => Object.assign(T[l], o[l])); }, normPhone, asciiDigits, drawQR, store, isDemo: !ONLINE
  };
})();
