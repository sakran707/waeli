// Admin page: login, forms, registrations, door check-in, settings.
(function () {
  App.addStrings({
    ar: {
      a_title: 'لوحة الإدارة',
      a_login: 'دخول',
      a_logout: 'خروج',
      a_demo: 'نسخة تجريبية: أي مفتاح يفتح اللوحة، والتغييرات تُحفظ في هذا المتصفح فقط.',
      a_tabForms: 'النماذج',
      a_tabRegs: 'المسجّلين',
      a_tabDoor: 'الحضور بالباب',
      a_tabSettings: 'الإعدادات',
      a_newForm: 'نموذج جديد',
      a_editForm: 'تعديل النموذج',
      a_fTitle: 'العنوان',
      a_fSubtitle: 'وصف مختصر',
      a_fDeadline: 'آخر موعد',
      a_fStatus: 'التسجيل',
      a_fWhen: 'الوقت',
      a_fWhere: 'المكان',
      a_fCapacity: 'عدد المقاعد',
      a_fStartsAt: 'موعد الندوة (تاريخ ووقت بغداد)',
      a_fMapUrl: 'رابط الخريطة',
      a_left: 'المتبقي',
      a_confirmed: 'مؤكد',
      a_seq: 'التسلسل',
      a_seatStatus: 'المقعد',
      a_noLimit: 'بدون حد',
      a_of: 'من',
      a_fDetails: 'تفاصيل الإعلان',
      a_certTitle: 'شهادة المشاركة',
      a_certOn: 'متاحة',
      a_certOff: 'غير متاحة',
      a_certHeading: 'عنوان الشهادة',
      a_certIntro: 'النص قبل الاسم',
      a_certBody: 'النص بعد الاسم',
      a_certBodyHint: '{العنوان} يتبدّل بعنوان النموذج.',
      a_certSignerName: 'اسم الموقّع',
      a_certOccasion: 'المناسبة (اختياري)',
      a_certClosing: 'عبارة الختام',
      a_certSignerTitle: 'منصب الموقّع',
      a_certPreview: 'معاينة الشهادة',
      a_save: 'حفظ',
      a_saved: 'تم الحفظ',
      a_cancel: 'إلغاء',
      a_close: 'إغلاق',
      a_deleteForm: 'حذف النموذج',
      a_confirmDelete: 'اضغط مرة أخرى للتأكيد',
      a_formDeleted: 'تم حذف النموذج، وبقيت بيانات المسجّلين محفوظة في الجدول.',
      a_edit: 'تعديل',
      a_regsBtn: 'المسجّلين',
      a_qr: 'الرابط والرمز',
      a_qrDownload: 'تنزيل الرمز',
      a_noFormsAdmin: 'لا توجد نماذج بعد.',
      a_registered: 'مسجّل',
      a_attended: 'حضر',
      a_absent: 'لم يحضر',
      a_all: 'الكل',
      a_addReg: 'إضافة شخص',
      a_addRegTitle: 'إضافة شخص يدوياً',
      a_editReg: 'تعديل بيانات المسجّل',
      a_delete: 'حذف',
      a_regDeleted: 'تم حذف التسجيل',
      a_attendance: 'الحضور',
      a_markIn: 'تأشير حضور',
      a_cardCode: 'رمز البطاقة',
      a_checkin: 'تسجيل حضور',
      a_camStart: 'تشغيل الكاميرا',
      a_camStop: 'إيقاف الكاميرا',
      a_camErr: 'تعذّر تشغيل الكاميرا. اسمح للموقع باستخدامها أو اكتب الرمز يدوياً.',
      a_inOk: 'تم تسجيل الحضور',
      a_inAlready: 'مسجّل حضوره مسبقاً',
      a_inNone: 'الرمز غير مسجّل في هذا النموذج',
      a_inAt: 'وقت الحضور',
      a_undo: 'تراجع',
      a_checking: 'جاري التحقق…',
      a_notSaved: 'لم يُحفظ الحضور، أدخل الرمز مرة أخرى.',
      a_undone: 'تم إلغاء الحضور',
      a_recent: 'آخر الواصلين',
      a_noRecent: 'لم يصل أحد بعد.',
      a_site: 'بيانات الموقع',
      a_orgAr: 'اسم الجهة (عربي)',
      a_orgEn: 'اسم الجهة (إنكليزي)',
      a_logo: 'رابط الشعار',
      a_home: 'رابط الموقع الرئيسي',
      a_keyTitle: 'تغيير مفتاح الإدارة',
      a_keyNew: 'المفتاح الجديد',
      a_keyNew2: 'تأكيد المفتاح',
      a_keySave: 'تغيير المفتاح',
      a_keyChanged: 'تم تغيير المفتاح',
      e_bad_key: 'المفتاح غير صحيح.',
      e_slug_taken: 'هذا الرابط مستخدم لنموذج آخر.',
      e_missing: 'يرجى ملء الحقول المطلوبة بشكل صحيح.',
      e_bad_date: 'تاريخ آخر موعد غير صحيح.',
      e_phone_taken: 'رقم الهاتف مسجّل لشخص آخر في هذا النموذج.',
      e_not_found: 'التسجيل غير موجود. أعد تحميل الصفحة.',
      e_no_form: 'النموذج غير موجود. أعد تحميل الصفحة.',
      e_weak_key: 'يجب أن يتكوّن المفتاح من ٨ أحرف على الأقل.',
      e_key_mismatch: 'المفتاحان غير متطابقين.',
      e_net: 'تعذّر الاتصال. تحقّق من الإنترنت.',
      e_server: 'حدث خطأ. أعد المحاولة.'
    },
    en: {
      a_title: 'Admin panel',
      a_login: 'Sign in',
      a_logout: 'Sign out',
      a_demo: 'Demo mode: any key opens the panel, and changes are kept in this browser only.',
      a_tabForms: 'Forms',
      a_tabRegs: 'Registrations',
      a_tabDoor: 'Door check-in',
      a_tabSettings: 'Settings',
      a_newForm: 'New form',
      a_editForm: 'Edit form',
      a_fTitle: 'Title',
      a_fSubtitle: 'Short description',
      a_fDeadline: 'Deadline',
      a_fStatus: 'Registration',
      a_fWhen: 'Time',
      a_fWhere: 'Place',
      a_fCapacity: 'Seats',
      a_fStartsAt: 'Event start (Baghdad date and time)',
      a_fMapUrl: 'Map link',
      a_left: 'Left',
      a_confirmed: 'Confirmed',
      a_seq: 'No.',
      a_seatStatus: 'Seat',
      a_noLimit: 'No limit',
      a_of: 'of',
      a_fDetails: 'Announcement details',
      a_certTitle: 'Participation certificate',
      a_certOn: 'Available',
      a_certOff: 'Not available',
      a_certHeading: 'Certificate title',
      a_certIntro: 'Text before the name',
      a_certBody: 'Text after the name',
      a_certBodyHint: '{العنوان} is replaced with the form title.',
      a_certSignerName: 'Signer name',
      a_certOccasion: 'Occasion (optional)',
      a_certClosing: 'Closing line',
      a_certSignerTitle: 'Signer title',
      a_certPreview: 'Preview certificate',
      a_save: 'Save',
      a_saved: 'Saved',
      a_cancel: 'Cancel',
      a_close: 'Close',
      a_deleteForm: 'Delete form',
      a_confirmDelete: 'Click again to confirm',
      a_formDeleted: 'Form deleted. Its registrations sheet is kept in the spreadsheet.',
      a_edit: 'Edit',
      a_regsBtn: 'Registrations',
      a_qr: 'Link & QR',
      a_qrDownload: 'Download QR',
      a_noFormsAdmin: 'No forms yet. Create one with “New form”.',
      a_registered: 'Registered',
      a_attended: 'Attended',
      a_absent: 'Not attended',
      a_all: 'All',
      a_addReg: 'Add person',
      a_addRegTitle: 'Add a person manually',
      a_editReg: 'Edit registration',
      a_delete: 'Delete',
      a_regDeleted: 'Registration deleted',
      a_attendance: 'Attendance',
      a_markIn: 'Mark attended',
      a_cardCode: 'Card code',
      a_checkin: 'Check in',
      a_camStart: 'Start camera',
      a_camStop: 'Stop camera',
      a_camErr: 'The camera did not start. Allow camera access, or type the code.',
      a_inOk: 'Checked in',
      a_inAlready: 'Already checked in',
      a_inNone: 'This code is not in this form',
      a_inAt: 'Checked in at',
      a_undo: 'Undo',
      a_checking: 'Checking…',
      a_notSaved: 'Check-in was not saved. Enter the code again.',
      a_undone: 'Check-in removed',
      a_recent: 'Latest arrivals',
      a_noRecent: 'Nobody yet.',
      a_site: 'Site details',
      a_orgAr: 'Organization name (Arabic)',
      a_orgEn: 'Organization name (English)',
      a_logo: 'Logo URL',
      a_home: 'Main website URL',
      a_keyTitle: 'Change admin key',
      a_keyNew: 'New key',
      a_keyNew2: 'Type it again',
      a_keySave: 'Change key',
      a_keyChanged: 'Key changed',
      e_bad_key: 'Wrong key.',
      e_slug_taken: 'This short link is already used by another form.',
      e_missing: 'Fill in the required fields correctly.',
      e_bad_date: 'The deadline date is not valid.',
      e_phone_taken: 'This phone number is already registered by someone else in this form.',
      e_not_found: 'This registration no longer exists. Refresh.',
      e_no_form: 'This form no longer exists. Refresh.',
      e_weak_key: 'The key must be at least 8 characters.',
      e_key_mismatch: 'The two keys do not match.',
      e_net: 'The request did not go through. Check your connection.',
      e_server: 'Something went wrong. Try again.'
    }
  });

  const $ = (id) => document.getElementById(id);
  const t = App.t;
  // Kept on this device until "Sign out", so the admin signs in once.
  const ss = App.store;

  let key = ss.get('admin-key') || '';
  let forms = [];
  let regs = [];
  let regsSlug = ss.get('admin-form') || '';
  let filter = 'all';
  let editing = null;      // form slug being edited, or '' for new
  let editingReg = null;   // reg code being edited, or '' for new
  let lastCheckin = null;  // {slug, code} for undo
  const recent = [];

  // ---------- helpers ----------
  const errMsg = (e) => {
    const code = (e && e.message) || 'server';
    if (e instanceof TypeError) return t('e_net');
    const k = 'e_' + code;
    return t(k) === k ? t('e_server') : t(k);
  };

  async function call(action, payload) {
    const res = await App.api(Object.assign({ action: action, key: key }, payload || {}));
    if (!res || !res.ok) {
      const code = (res && res.error) || 'server';
      if (code === 'bad_key' && action !== 'auth') logout(true);
      throw new Error(code);
    }
    return res;
  }

  function showErr(el, e) { el.textContent = typeof e === 'string' ? e : errMsg(e); el.hidden = false; }

  let toastTimer;
  function toast(msg) {
    const el = $('toast');
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { el.hidden = true; }, 2600);
  }

  function busy(btn, on) { btn.disabled = on; }

  // Two-step destructive buttons: first click arms, second click runs.
  function armed(btn, run) {
    btn.addEventListener('click', () => {
      if (btn.classList.contains('armed')) {
        btn.classList.remove('armed');
        btn.textContent = t(btn.dataset.i18n || 'a_delete');
        run();
        return;
      }
      btn.classList.add('armed');
      btn.textContent = t('a_confirmDelete');
      setTimeout(() => {
        if (btn.classList.contains('armed')) { btn.classList.remove('armed'); btn.textContent = t(btn.dataset.i18n || 'a_delete'); }
      }, 4000);
    });
  }

  function setSeg(el, v) {
    el.querySelectorAll('button').forEach((b) => b.setAttribute('aria-checked', String(b.dataset.v === v)));
  }
  const segVal = (el) => (el.querySelector('[aria-checked="true"]') || {}).dataset?.v;

  const formUrl = (slug) => new URL(encodeURIComponent(slug), new URL('./', location.href)).href;
  const oneLine = (s) => String(s || '').replace(/\s*\n\s*/g, ' ');

  // ---------- auth ----------
  function showApp(on) {
    $('loginView').hidden = on;
    $('appView').hidden = !on;
    $('logoutBtn').hidden = !on;
  }

  function logout(expired) {
    key = '';
    ss.del('admin-key');
    stopCam();
    showApp(false);
    if (expired) showErr($('loginErr'), t('e_bad_key'));
    $('f-key').focus();
  }

  $('loginForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    $('loginErr').hidden = true;
    key = $('f-key').value;
    if (!key) { showErr($('loginErr'), t('e_bad_key')); return; }
    busy($('loginBtn'), true);
    try {
      await loadForms(); // also checks the key: one round trip instead of two
      ss.set('admin-key', key);
      $('f-key').value = '';
      showApp(true);
      route();
    } catch (err) {
      key = '';
      showErr($('loginErr'), err);
    } finally {
      busy($('loginBtn'), false);
    }
  });
  $('logoutBtn').addEventListener('click', () => logout(false));

  // ---------- tabs ----------
  const TABS = ['forms', 'regs', 'door', 'settings'];
  function route() {
    if (!key) return;
    let tab = (location.hash || '').slice(1);
    if (!TABS.includes(tab)) tab = 'forms';
    TABS.forEach((x) => { $('tab-' + x).hidden = x !== tab; });
    document.querySelectorAll('#tabs a').forEach((a) => {
      if (a.dataset.tab === tab) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    if (tab !== 'door') stopCam();
    if (tab === 'forms') renderForms();
    if (tab === 'regs') loadRegs();
    if (tab === 'door') loadDoor();
    if (tab === 'settings') fillSettings();
  }
  window.addEventListener('hashchange', route);

  // ---------- forms ----------
  async function loadForms() {
    const res = await call('forms.list');
    forms = res.forms || [];
    if (!forms.some((f) => f.slug === regsSlug)) regsSlug = forms[0] ? forms[0].slug : '';
    fillPickers();
  }

  function fillPickers() {
    ['regsForm', 'doorForm'].forEach((id) => {
      const sel = $(id);
      sel.textContent = '';
      forms.forEach((f) => {
        const o = document.createElement('option');
        o.value = f.slug;
        o.textContent = oneLine(f.title) + ' (' + t(f.open ? 'open' : 'closed') + ')';
        sel.appendChild(o);
      });
      sel.value = regsSlug;
    });
  }

  // Numbers block: registered / seats / left / reserve / attended.
  function statTiles(f, mini) {
    const box = document.createElement('div');
    box.className = mini ? 'mini' : 'tiles five';
    const cap = f.capacity || 0;
    const reg = f.registered || 0;
    const items = [['a_registered', reg, '', cap ? t('a_of') + ' ' + cap : '']];
    if (cap) {
      items.push(['a_left', Math.max(0, cap - reg), reg >= cap ? 'warn' : '', '']);
      items.push(['reserveLabel', f.reserve || 0, f.reserve ? 'warn' : '', '']);
    }
    items.push(['a_attended', f.attended || 0, 'ok', '']);
    box.style.gridTemplateColumns = 'repeat(' + items.length + ', minmax(0, 1fr))';
    items.forEach(([label, num, cls, note]) => {
      const d = document.createElement('div');
      d.className = 'tile' + (cls ? ' ' + cls : '');
      const n = document.createElement('span'); n.className = 'num'; n.textContent = num;
      const l = document.createElement('span'); l.textContent = t(label) + (note ? ' ' + note : '');
      d.append(n, l);
      box.appendChild(d);
    });
    return box;
  }

  function renderForms() {
    $('formsList').hidden = editing !== null;
    $('formEditor').hidden = editing === null;
    const ul = $('formsUl');
    ul.textContent = '';
    if (!forms.length) {
      const li = document.createElement('li');
      li.className = 'muted';
      li.textContent = t('a_noFormsAdmin');
      ul.appendChild(li);
      return;
    }
    forms.forEach((f) => {
      const li = document.createElement('li');
      const h = document.createElement('h3'); h.textContent = f.title;
      li.appendChild(h);
      if (f.subtitle) { const s = document.createElement('p'); s.className = 'sub'; s.textContent = f.subtitle; li.appendChild(s); }
      const meta = document.createElement('div'); meta.className = 'meta';
      meta.appendChild(App.statusLine(f));
      li.appendChild(meta);
      li.appendChild(statTiles(f, true));
      const row = document.createElement('div'); row.className = 'row';
      const mk = (label, fn, cls) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'btn sm' + (cls ? ' ' + cls : ''); b.textContent = t(label); b.addEventListener('click', fn); return b; };
      row.append(
        mk('a_edit', () => openEditor(f.slug)),
        mk('a_regsBtn', () => { regsSlug = f.slug; ss.set('admin-form', f.slug); location.hash = 'regs'; }),
        mk('a_qr', () => openQR(f))
      );
      li.appendChild(row);
      ul.appendChild(li);
    });
  }

  function openEditor(slug) {
    editing = slug;
    $('qrPanel').hidden = true;
    const f = forms.find((x) => x.slug === slug) || { status: 'auto', codePrefix: '' };
    $('feTitle').textContent = t(slug ? 'a_editForm' : 'a_newForm');
    $('fe-title').value = f.title || '';
    $('fe-subtitle').value = f.subtitle || '';
    $('fe-deadline').value = f.deadline || '';
    setSeg($('fe-status'), f.status === 'closed' ? 'closed' : 'auto');
    $('fe-when').value = f.when || '';
    $('fe-where').value = f.where || '';
    $('fe-details').value = f.details || '';
    $('fe-capacity').value = f.capacity ? f.capacity : '';
    $('fe-startsAt').value = (f.startsAt || '').slice(0, 16);
    $('fe-mapUrl').value = f.mapUrl || '';
    setSeg($('fe-certOpen'), f.certOpen === false ? '0' : '1'); // on unless turned off
    $('fe-certTitle').value = f.certTitle || 'شهادة مشاركة';
    $('fe-certIntro').value = f.certIntro || 'تمنح مؤسسة الوائلي الفكرية هذه الشهادة إلى';
    $('fe-certBody').value = f.certBody || 'تقديراً لحضوركم ومشاركتكم الفاعلة في الندوة الموسومة\n«{العنوان}»';
    $('fe-certOccasion').value = f.certOccasion || '';
    $('fe-certClosing').value = slug ? (f.certClosing || '') : 'مع خالص التقدير والاعتزاز، متمنين لكم دوام التوفيق والنجاح.';
    $('fe-certSignerName').value = slug ? (f.certSignerName || '') : 'الدكتور وائل الطائي';
    $('fe-certSignerTitle').value = f.certSignerTitle || 'رئيس مؤسسة الوائلي الفكرية';
    $('fe-certPreview').hidden = !slug;
    if (slug) $('fe-certPreview').href = new URL('certificate?preview=' + encodeURIComponent(slug), new URL('./', location.href)).href;
    $('feDelete').hidden = !slug;
    $('feErr').hidden = true;
    renderForms();
    $('fe-title').focus();
  }

  function closeEditor() { editing = null; renderForms(); }

  // Link name for a new form, e.g. f-20261204-k3x
  function newSlug() {
    const d = new Date();
    const pad = (n) => String(n).padStart(2, '0');
    return 'f-' + d.getFullYear() + pad(d.getMonth() + 1) + pad(d.getDate()) + '-' + Math.random().toString(36).slice(2, 5);
  }

  $('newFormBtn').addEventListener('click', () => openEditor(''));
  $('feCancel').addEventListener('click', closeEditor);
  $('fe-status').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) setSeg($('fe-status'), b.dataset.v); });
  $('fe-certOpen').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) setSeg($('fe-certOpen'), b.dataset.v); });

  $('feForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    $('feErr').hidden = true;
    const isNew = !editing;
    const form = {
      slug: editing || newSlug(),
      title: $('fe-title').value.trim(),
      subtitle: $('fe-subtitle').value.trim(),
      deadline: $('fe-deadline').value,
      status: segVal($('fe-status')) || 'auto',
      when: $('fe-when').value.trim(),
      where: $('fe-where').value.trim(),
      details: $('fe-details').value,
      codePrefix: (forms.find((x) => x.slug === editing) || {}).codePrefix || 'REG',
      capacity: $('fe-capacity').value.trim(),
      startsAt: $('fe-startsAt').value,
      mapUrl: $('fe-mapUrl').value.trim(),
      certOpen: segVal($('fe-certOpen')) === '1',
      certTitle: $('fe-certTitle').value.trim(),
      certIntro: $('fe-certIntro').value.trim(),
      certBody: $('fe-certBody').value.trim(),
      certSignerName: $('fe-certSignerName').value.trim(),
      certSignerTitle: $('fe-certSignerTitle').value.trim(),
      certOccasion: $('fe-certOccasion').value.trim(),
      certClosing: $('fe-certClosing').value.trim()
    };
    if (!form.title) { showErr($('feErr'), t('e_missing')); $('fe-title').focus(); return; }
    busy($('feSave'), true);
    try {
      await call('forms.save', { form: form, isNew: isNew });
      await loadForms();
      editing = null;
      renderForms();
      toast(t('a_saved'));
    } catch (err) {
      showErr($('feErr'), err);
    } finally {
      busy($('feSave'), false);
    }
  });

  armed($('feDelete'), async () => {
    const slug = editing;
    if (!slug) return;
    busy($('feDelete'), true);
    try {
      await call('forms.delete', { slug: slug });
      await loadForms();
      editing = null;
      renderForms();
      toast(t('a_formDeleted'));
    } catch (err) {
      showErr($('feErr'), err);
    } finally {
      busy($('feDelete'), false);
    }
  });

  // QR panel
  let qrSlug = '';
  function openQR(f) {
    qrSlug = f.slug;
    const url = formUrl(f.slug);
    $('qrTitle').textContent = oneLine(f.title);
    $('qrLink').textContent = url;
    $('qrOpen').href = url;
    App.drawQR($('qrBox'), url, 240);
    $('qrPanel').hidden = false;
    $('qrPanel').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  $('qrClose').addEventListener('click', () => { $('qrPanel').hidden = true; });
  $('qrCopy').addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(formUrl(qrSlug)); toast(t('copied')); }
    catch (e) { const r = document.createRange(); r.selectNodeContents($('qrLink')); const s = getSelection(); s.removeAllRanges(); s.addRange(r); }
  });
  $('qrDownload').addEventListener('click', () => {
    const canvas = $('qrBox').querySelector('canvas');
    if (!canvas) return;
    // Add a white margin so printers and scanners read it well.
    const pad = 32, out = document.createElement('canvas');
    out.width = canvas.width + pad * 2; out.height = canvas.height + pad * 2;
    const ctx = out.getContext('2d');
    ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, out.width, out.height);
    ctx.drawImage(canvas, pad, pad);
    const a = document.createElement('a');
    a.href = out.toDataURL('image/png');
    a.download = 'qr-' + qrSlug + '.png';
    document.body.appendChild(a); a.click(); a.remove();
  });

  // ---------- registrations ----------
  async function loadRegs() {
    if (!regsSlug) { regs = []; renderRegs(); return; }
    $('regsForm').value = regsSlug;
    try {
      const res = await call('regs.list', { form: regsSlug });
      regs = res.regs || [];
    } catch (err) { regs = []; toast(errMsg(err)); }
    renderRegs();
  }

  function renderRegs() {
    const f = forms.find((x) => x.slug === regsSlug);
    if (f) { f.registered = regs.length; f.attended = regs.filter((x) => x.checkedIn).length; f.reserve = regs.filter((x) => x.reserve).length; }
    const tiles = $('regsTiles');
    tiles.replaceWith(Object.assign(statTiles(f || { registered: regs.length, attended: 0, reserve: 0, capacity: 0 }, false), { id: 'regsTiles' }));
    $('repOrg').textContent = App.orgName();
    $('repTitle').textContent = f ? f.title : '';
    const hasCap = !!(f && f.capacity);
    if (!hasCap && filter === 'reserve') filter = 'all';
    $('regsFilter').querySelector('[data-v="reserve"]').hidden = !hasCap;
    setSeg($('regsFilter'), filter);

    // Columns: number, [seat], name, workplace, phone, code, attendance, actions
    const head = $('regsHead');
    head.textContent = '';
    [['a_seq'], hasCap ? ['a_seatStatus'] : null, ['name'], ['work'], ['phone'], ['colCode'], ['a_attendance'], ['', 'no-print']]
      .filter(Boolean).forEach(([k, cls]) => { const th = document.createElement('th'); th.textContent = k ? t(k) : ''; if (cls) th.className = cls; head.appendChild(th); });

    const q = App.asciiDigits($('regsSearch').value).trim().toLowerCase();
    const tb = $('regsBody');
    tb.textContent = '';
    let shown = 0;
    regs.forEach((r, i) => {
      if (filter === 'in' && !r.checkedIn) return;
      if (filter === 'out' && r.checkedIn) return;
      if (filter === 'reserve' && !r.reserve) return;
      if (q && ![r.code, r.name, r.work, r.phone, r.email].join(' ').toLowerCase().includes(q)) return;
      shown++;
      const tr = document.createElement('tr');
      const tdSeq = document.createElement('td'); tdSeq.textContent = r.seq; tdSeq.className = 'ltr';
      const tdSeat = document.createElement('td');
      const seat = document.createElement('span'); seat.className = 'seat' + (r.reserve ? ' reserve' : '');
      seat.textContent = t(r.reserve ? 'reserveLabel' : 'a_confirmed');
      tdSeat.appendChild(seat);
      tr.appendChild(tdSeq);
      if (hasCap) tr.appendChild(tdSeat);
      [[r.name], [r.work], [r.phone, 'ltr'], [r.code, 'ltr']].forEach(([v, cls]) => {
        const td = document.createElement('td');
        td.textContent = v || '';
        if (cls) td.className = cls;
        tr.appendChild(td);
      });
      const tdIn = document.createElement('td');
      const pill = document.createElement('button');
      pill.type = 'button';
      pill.className = 'in-pill no-print-btn' + (r.checkedIn ? ' yes' : '');
      pill.textContent = r.checkedIn ? t('a_attended') + ' ' + r.checkedIn.slice(11) : t('a_markIn');
      pill.title = r.checkedIn || '';
      pill.addEventListener('click', () => toggleIn(r, pill));
      tdIn.appendChild(pill);
      tr.appendChild(tdIn);
      const tdAct = document.createElement('td');
      tdAct.className = 'no-print';
      const row = document.createElement('div'); row.className = 'row';
      const ed = document.createElement('button'); ed.type = 'button'; ed.className = 'btn sm'; ed.textContent = t('a_edit');
      ed.addEventListener('click', () => openRegEditor(r));
      const del = document.createElement('button'); del.type = 'button'; del.className = 'btn sm danger'; del.dataset.i18n = 'a_delete'; del.textContent = t('a_delete');
      armed(del, () => deleteReg(r));
      row.append(ed, del);
      tdAct.appendChild(row);
      tr.appendChild(tdAct);
      tb.appendChild(tr);
    });
    $('regsEmpty').hidden = shown > 0;
    $('regsEmpty').textContent = t(regs.length ? 'noMatch' : 'empty');
  }

  async function toggleIn(r, btn) {
    btn.disabled = true;
    try {
      const res = await call('checkin', { form: regsSlug, code: r.code, undo: !!r.checkedIn });
      Object.assign(r, res.reg);
      bumpCounts();
      renderRegs();
    } catch (err) { toast(errMsg(err)); btn.disabled = false; }
  }

  function bumpCounts() {
    const f = forms.find((x) => x.slug === regsSlug);
    if (f) { f.registered = regs.length; f.attended = regs.filter((x) => x.checkedIn).length; }
  }

  function openRegEditor(r) {
    editingReg = r ? r.code : '';
    $('reTitle').textContent = r ? t('a_editReg') + ' · ' + r.code : t('a_addRegTitle');
    $('re-name').value = r ? r.name : '';
    $('re-work').value = r ? r.work : '';
    $('re-phone').value = r ? r.phone : '';
    $('re-email').value = r ? r.email : '';
    $('reErr').hidden = true;
    $('regEditor').hidden = false;
    $('regEditor').scrollIntoView({ behavior: 'smooth', block: 'start' });
    $('re-name').focus();
  }
  function closeRegEditor() { editingReg = null; $('regEditor').hidden = true; }

  $('addRegBtn').addEventListener('click', () => openRegEditor(null));
  $('reCancel').addEventListener('click', closeRegEditor);
  $('reForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    $('reErr').hidden = true;
    const p = { form: regsSlug, name: $('re-name').value.trim(), work: $('re-work').value.trim(), phone: App.normPhone($('re-phone').value), email: $('re-email').value.trim() };
    busy($('reSave'), true);
    try {
      if (editingReg) {
        const res = await call('regs.update', Object.assign(p, { code: editingReg }));
        const i = regs.findIndex((x) => x.code === editingReg);
        if (i > -1) regs[i] = res.reg;
      } else {
        const res = await call('regs.add', p);
        if (res.duplicate) { showErr($('reErr'), t('e_phone_taken') + ' (' + res.code + ')'); return; }
        await loadRegs();
      }
      closeRegEditor();
      bumpCounts();
      renderRegs();
      toast(t('a_saved'));
    } catch (err) {
      showErr($('reErr'), err);
    } finally {
      busy($('reSave'), false);
    }
  });

  async function deleteReg(r) {
    try {
      await call('regs.delete', { form: regsSlug, code: r.code });
      await loadRegs(); // ranks shift: the first reserve may now have a seat
      toast(t('a_regDeleted'));
    } catch (err) { toast(errMsg(err)); }
  }

  $('regsForm').addEventListener('change', (e) => { regsSlug = e.target.value; ss.set('admin-form', regsSlug); $('doorForm').value = regsSlug; closeRegEditor(); loadRegs(); });
  $('regsSearch').addEventListener('input', renderRegs);
  $('regsFilter').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) { filter = b.dataset.v; renderRegs(); } });

  function csvCell(v) {
    let s = String(v == null ? '' : v);
    if (/^[=+\-@]/.test(s)) s = "'" + s;
    return '"' + s.replace(/"/g, '""') + '"';
  }
  $('csvBtn').addEventListener('click', () => {
    const head = [t('a_seq'), t('a_seatStatus'), t('colCode'), t('name'), t('work'), t('phone'), t('email'), t('colTime'), t('a_attendance')];
    const lines = [head].concat(regs.map((r) => [r.seq, t(r.reserve ? 'reserveLabel' : 'a_confirmed'), r.code, r.name, r.work, r.phone, r.email, r.time, r.checkedIn]));
    const csv = '﻿' + lines.map((l) => l.map(csvCell).join(',')).join('\r\n');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
    a.download = regsSlug + '-' + new Date().toISOString().slice(0, 10) + '.csv';
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  });
  $('printBtn').addEventListener('click', () => {
    $('repDate').textContent = new Date().toLocaleString(App.lang === 'ar' ? 'ar-IQ' : 'en-GB');
    window.print();
  });

  // ---------- door check-in ----------
  async function loadDoor() {
    $('doorForm').value = regsSlug;
    try {
      const res = await call('regs.list', { form: regsSlug });
      regs = res.regs || [];
    } catch (err) { toast(errMsg(err)); }
    doorCounts();
    renderRecent();
    $('door-code').focus();
  }

  // Pick up people who register while the door is open.
  setInterval(async () => {
    if (document.hidden || $('tab-door').hidden || !key || inFlight.size) return;
    try {
      const res = await call('regs.list', { form: regsSlug });
      const pending = new Map(regs.filter((r) => r.checkedIn).map((r) => [r.code, r.checkedIn]));
      regs = (res.regs || []).map((r) => (pending.has(r.code) && !r.checkedIn ? Object.assign(r, { checkedIn: pending.get(r.code) }) : r));
      doorCounts();
    } catch (e) { /* keep the list we have */ }
  }, 30000);

  function doorCounts() {
    $('doorReg').textContent = regs.length;
    $('doorIn').textContent = regs.filter((r) => r.checkedIn).length;
  }

  const ICONS = {
    ok: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
    warn: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><path d="M12 7v6M12 17h.01"/></svg>',
    wait: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><circle cx="12" cy="12" r="8" stroke-dasharray="30 20"/></svg>',
    bad: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" aria-hidden="true"><path d="M7 7l10 10M17 7L7 17"/></svg>'
  };

  function showResult(kind, title, reg) {
    const box = $('doorResult');
    box.className = 'result ' + kind;
    $('drIcon').innerHTML = ICONS[kind];
    $('drTitle').textContent = title;
    $('drName').textContent = reg ? reg.name : '';
    $('drName').hidden = !reg;
    $('drMeta').textContent = reg ? [t('a_seq') + ' ' + reg.seq, reg.reserve ? t('reserveLabel') : '', reg.work, reg.code, reg.checkedIn ? t('a_inAt') + ': ' + reg.checkedIn.slice(11) : ''].filter(Boolean).join(' · ') : '';
    $('drMeta').hidden = !reg;
    $('drUndo').hidden = kind !== 'ok';
    box.hidden = false;
    // Restart the pop animation.
    box.style.animation = 'none'; void box.offsetWidth; box.style.animation = '';
  }

  // Door check-in is instant: the list of registrations is already on this device,
  // so the result shows at once and the sheet is updated in the background.
  const inFlight = new Set();
  async function checkin(raw) {
    const code = App.asciiDigits(raw).trim().toUpperCase();
    if (!code || inFlight.has(code)) return;
    const slug = regsSlug;
    const local = regs.find((r) => r.code === code);

    if (local && local.checkedIn) { showResult('warn', t('a_inAlready'), local); return; }

    if (local) {
      local.checkedIn = App.nowBaghdad();
      showResult('ok', t('a_inOk'), local);
      lastCheckin = { slug: slug, code: code };
      recent.unshift({ name: local.name, at: local.checkedIn, code: code });
      recent.splice(10);
      beep();
      bumpCounts(); doorCounts(); renderRecent();
    } else {
      showResult('wait', t('a_checking'), null);
    }

    inFlight.add(code);
    try {
      const res = await call('checkin', { form: slug, code: code });
      if (slug !== regsSlug) return;
      const i = regs.findIndex((r) => r.code === res.reg.code);
      if (i > -1) regs[i] = res.reg; else regs.push(res.reg);
      if (!local) {
        // Registered after this list was loaded.
        if (res.already) showResult('warn', t('a_inAlready'), res.reg);
        else {
          showResult('ok', t('a_inOk'), res.reg);
          lastCheckin = { slug: slug, code: code };
          recent.unshift({ name: res.reg.name, at: res.reg.checkedIn, code: code });
          recent.splice(10);
          beep();
        }
      }
      bumpCounts(); doorCounts(); renderRecent();
    } catch (err) {
      if (local) { local.checkedIn = ''; const ri = recent.findIndex((r) => r.code === code); if (ri > -1) recent.splice(ri, 1); bumpCounts(); doorCounts(); renderRecent(); }
      if (err.message === 'not_found') showResult('bad', t('a_inNone'), null);
      else showResult('bad', t('a_notSaved') + ' ' + errMsg(err), local || null);
    } finally {
      inFlight.delete(code);
    }
  }

  function renderRecent() {
    const ul = $('recent');
    ul.textContent = '';
    recent.forEach((r) => {
      const li = document.createElement('li');
      const n = document.createElement('span'); n.textContent = r.name;
      const tm = document.createElement('time'); tm.textContent = (r.at || '').slice(11);
      li.append(n, tm);
      ul.appendChild(li);
    });
    $('recentEmpty').hidden = recent.length > 0;
  }

  $('doorFormCode').addEventListener('submit', (e) => {
    e.preventDefault();
    const v = $('door-code').value;
    $('door-code').value = '';
    checkin(v);
    $('door-code').focus();
  });

  $('drUndo').addEventListener('click', async () => {
    if (!lastCheckin) return;
    try {
      const res = await call('checkin', { form: lastCheckin.slug, code: lastCheckin.code, undo: true });
      const i = regs.findIndex((r) => r.code === res.reg.code);
      if (i > -1) regs[i] = res.reg;
      const ri = recent.findIndex((r) => r.code === lastCheckin.code);
      if (ri > -1) recent.splice(ri, 1);
      lastCheckin = null;
      $('doorResult').hidden = true;
      bumpCounts();
      doorCounts();
      renderRecent();
      toast(t('a_undone'));
    } catch (err) { toast(errMsg(err)); }
  });

  $('doorForm').addEventListener('change', (e) => {
    regsSlug = e.target.value;
    ss.set('admin-form', regsSlug);
    $('regsForm').value = regsSlug;
    recent.length = 0;
    lastCheckin = null;
    $('doorResult').hidden = true;
    loadDoor();
  });

  // Short confirmation beep (only after a user gesture has unlocked audio).
  let audioCtx;
  function beep() {
    try {
      audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
      const o = audioCtx.createOscillator(), g = audioCtx.createGain();
      o.frequency.value = 880; g.gain.value = 0.08;
      o.connect(g); g.connect(audioCtx.destination);
      o.start(); o.stop(audioCtx.currentTime + 0.12);
    } catch (e) { /* ignore */ }
  }

  // Camera scanning with jsQR (loaded on first use).
  let stream = null, raf = 0, lastScan = { code: '', at: 0 };
  function loadJsQR() {
    if (window.jsQR) return Promise.resolve();
    return new Promise((resolve, reject) => {
      const s = document.createElement('script');
      s.src = 'https://cdn.jsdelivr.net/npm/jsqr@1.4.0/dist/jsQR.js';
      s.onload = resolve; s.onerror = reject;
      document.head.appendChild(s);
    });
  }

  async function startCam() {
    $('camErr').hidden = true;
    try {
      await loadJsQR();
      stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' }, audio: false });
      const v = $('camVideo');
      v.srcObject = stream;
      await v.play();
      $('camWrap').hidden = false;
      $('camBtn').textContent = t('a_camStop');
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d', { willReadFrequently: true });
      const tick = () => {
        if (!stream) return;
        if (v.readyState === v.HAVE_ENOUGH_DATA) {
          const w = v.videoWidth, h = v.videoHeight;
          const scale = Math.min(1, 640 / Math.max(w, h));
          canvas.width = Math.round(w * scale); canvas.height = Math.round(h * scale);
          ctx.drawImage(v, 0, 0, canvas.width, canvas.height);
          const img = ctx.getImageData(0, 0, canvas.width, canvas.height);
          const hit = window.jsQR(img.data, img.width, img.height, { inversionAttempts: 'dontInvert' });
          if (hit && hit.data) {
            const now = Date.now();
            if (hit.data !== lastScan.code || now - lastScan.at > 4000) {
              lastScan = { code: hit.data, at: now };
              checkin(hit.data);
            }
          }
        }
        raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    } catch (e) {
      stopCam();
      showErr($('camErr'), t('a_camErr'));
    }
  }

  function stopCam() {
    cancelAnimationFrame(raf);
    if (stream) stream.getTracks().forEach((tr) => tr.stop());
    stream = null;
    const v = $('camVideo'); if (v) v.srcObject = null;
    $('camWrap').hidden = true;
    $('camBtn').textContent = t('a_camStart');
  }

  $('camBtn').addEventListener('click', () => { if (stream) stopCam(); else startCam(); });
  document.addEventListener('visibilitychange', () => { if (document.hidden) stopCam(); });

  // ---------- settings ----------
  function fillSettings() {
    const s = App.settings;
    $('st-org-ar').value = s.org_ar || '';
    $('st-org-en').value = s.org_en || '';
    $('st-logo').value = s.logo_url || '';
    $('st-home').value = s.home_url || '';
    $('stErr').hidden = true;
    $('kErr').hidden = true;
  }

  $('stForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    $('stErr').hidden = true;
    const settings = { org_ar: $('st-org-ar').value.trim(), org_en: $('st-org-en').value.trim(), logo_url: $('st-logo').value.trim(), home_url: $('st-home').value.trim() };
    for (const k of ['logo_url', 'home_url']) {
      if (settings[k] && !App.safeUrl(settings[k])) { showErr($('stErr'), 'https://…'); return; }
    }
    busy($('stSave'), true);
    try {
      const res = await call('settings.save', { settings: settings });
      Object.assign(App.settings, res.settings);
      App.setLang(App.lang); // re-render header/footer with the new name and logo
      toast(t('a_saved'));
    } catch (err) { showErr($('stErr'), err); }
    finally { busy($('stSave'), false); }
  });

  $('keyForm2').addEventListener('submit', async (e) => {
    e.preventDefault();
    $('kErr').hidden = true;
    const a = $('k-new').value, b = $('k-new2').value;
    if (a.length < 8) { showErr($('kErr'), t('e_weak_key')); return; }
    if (a !== b) { showErr($('kErr'), t('e_key_mismatch')); return; }
    busy($('kSave'), true);
    try {
      await call('key.change', { newKey: a });
      key = a;
      ss.set('admin-key', key);
      $('k-new').value = ''; $('k-new2').value = '';
      toast(t('a_keyChanged'));
    } catch (err) { showErr($('kErr'), err); }
    finally { busy($('kSave'), false); }
  });

  // ---------- language + boot ----------
  document.addEventListener('langchange', () => {
    document.title = t('a_title') + ' | ' + App.orgName();
    if (!key || $('appView').hidden) return;
    fillPickers();
    if (!$('tab-forms').hidden) renderForms();
    if (!$('tab-regs').hidden) renderRegs();
    $('camBtn').textContent = t(stream ? 'a_camStop' : 'a_camStart');
    if ($('feTitle').textContent) $('feTitle').textContent = t(editing ? 'a_editForm' : 'a_newForm');
  });

  (async function boot() {
    App.loadSite(() => {}, () => {}); // header name/logo; not needed to start
    if (!key) { showApp(false); $('f-key').focus(); return; }
    try {
      await loadForms();
      showApp(true);
      route();
    } catch (err) {
      logout(err.message === 'bad_key');
      if (err.message !== 'bad_key') showErr($('loginErr'), err);
    }
  })();
})();
