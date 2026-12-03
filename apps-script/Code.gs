/**
 * Registration forms backend (Google Apps Script, bound to a Google Sheet).
 *
 * Sheets:
 *   "Forms"     one row per form
 *   "Settings"  key / value site settings (org name, logo, home link)
 *   "<slug>"    one responses sheet per form, created on first use
 *
 * Setup: see README.md. Run setup() once, then Deploy → Web app →
 * Execute as: Me → Who has access: Anyone.
 * Admin key: Project Settings → Script properties → ADMIN_KEY
 * (can be changed later from the admin page).
 */

const TZ = 'Asia/Baghdad';
const FORMS_SHEET = 'Forms';
const SETTINGS_SHEET = 'Settings';
const FORM_HEADERS = ['slug', 'title', 'subtitle', 'deadline', 'status', 'when', 'where', 'details', 'code_prefix', 'capacity'];
const RESP_HEADERS = ['Timestamp', 'Code', 'Full name', 'Workplace', 'Phone', 'Email', 'Checked in', 'Seq'];
const SETTING_KEYS = ['org_ar', 'org_en', 'logo_url', 'home_url'];
const C_TIME = 0, C_CODE = 1, C_NAME = 2, C_WORK = 3, C_PHONE = 4, C_EMAIL = 5, C_IN = 6, C_SEQ = 7;

// Seminar text as supplied by the client. Do not edit wording.
const SEED_FORM = [
  'human-rights-2026',
  'حقوق الإنسان في فكر العلامة الوائلي\nومناهضته للعنف ضد المرأة',
  'ندوة حوارية',
  '2026-12-10',
  'auto',
  'الساعة 3:00 من عصر يوم الخميس ١٠ . ١٢ . ٢٠٢٦',
  'على حدائق وأروقة متحف الوائلي\nالكائن في مدينة الكاظمية',
  [
    'بمناسبتي:',
    'اليوم العالمي لإعلان حقوق الانسان',
    'وحملة ال ١٦ يوم ',
    'لمناهضة العنف ضد المرأة',
    'في ال ١٠ من كانون الأول ',
    '',
    'تقيم مؤسسة الوائلي الفكرية',
    'وبتنظيم من متحف الشيخ الوائلي - قسم الشؤون الثقافية والسياحية في أمانة بغداد',
    '',
    'ندوة حوارية ',
    '',
    'يحاضر فيها كل من :',
    '',
    'أ. م. د. سعد العبدلي',
    'رئيس مفوضية حقوق الإنسان',
    'مستشار رئاسة الوزراء لحقوق الانسان',
    '',
    'م. د. يسرى العلاق',
    'مدير عام الدائرة الوطنية للمرأة ',
    'مستشارة الأمانة العامة لمجلس الوزراء لشؤون المرأة',
    '',
    'ويديرها :',
    'أ. م. د. وائل الطائي',
    'رئيس مركز الوائلي للحوار والفكر',
    '',
    'وذلك في الساعة 3:00 من عصر يوم الخميس ١٠ . ١٢ . ٢٠٢٦',
    'على حدائق وأروقة متحف الوائلي',
    'الكائن في مدينة الكاظمية',
    '',
    'والدعوة .. خاصة'
  ].join('\n'),
  'WAELI'
];

const SEED_SETTINGS = {
  org_ar: 'مؤسسة الوائلي الفكرية',
  org_en: 'Al-Waeli Intellectual Foundation',
  logo_url: '',
  home_url: ''
};

/** Run once from the Apps Script editor. Safe to run again. */
function setup() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(FORMS_SHEET);
  if (!sh) {
    sh = ss.insertSheet(FORMS_SHEET, 0);
    sh.appendRow(FORM_HEADERS);
    sh.setFrozenRows(1);
    sh.getRange(1, 1, 1, FORM_HEADERS.length).setFontWeight('bold');
    sh.getRange('D:D').setNumberFormat('@'); // keep deadline as yyyy-mm-dd text
    sh.appendRow(SEED_FORM);
  }
  settingsSheet_();
  responsesSheet_(SEED_FORM[0]);
}

// ---------- helpers ----------

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

function asciiDigits_(s) {
  return String(s == null ? '' : s)
    .replace(/[٠-٩]/g, (c) => String(c.charCodeAt(0) - 0x0660))
    .replace(/[۰-۹]/g, (c) => String(c.charCodeAt(0) - 0x06F0));
}

// Trim, cap length, and block spreadsheet formula injection.
function clean_(v, max) {
  return String(v == null ? '' : v).trim().slice(0, max).replace(/^[=+\-@\t\r]+/, '');
}

function normPhone_(v) {
  const s = asciiDigits_(v).replace(/[^\d+]/g, '');
  return (s.charAt(0) === '+' ? '+' + s.slice(1).replace(/\+/g, '') : s.replace(/\+/g, '')).slice(0, 20);
}

const validEmail_ = (s) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s);
const now_ = () => Utilities.formatDate(new Date(), TZ, 'yyyy-MM-dd HH:mm');

function isAdmin_(key) {
  const real = PropertiesService.getScriptProperties().getProperty('ADMIN_KEY');
  return !!real && String(key || '') === real;
}

function dateStr_(v) {
  if (v instanceof Date) return Utilities.formatDate(v, TZ, 'yyyy-MM-dd');
  return asciiDigits_(v).trim();
}

function withLock_(fn) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try { return fn(); } finally { lock.releaseLock(); }
}

// ---------- settings ----------

function settingsSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(SETTINGS_SHEET);
  if (!sh) {
    sh = ss.insertSheet(SETTINGS_SHEET);
    sh.appendRow(['key', 'value']);
    sh.setFrozenRows(1);
    sh.getRange(1, 1, 1, 2).setFontWeight('bold');
    SETTING_KEYS.forEach((k) => sh.appendRow([k, SEED_SETTINGS[k] || '']));
  }
  return sh;
}

function settings_() {
  const sh = settingsSheet_();
  const out = {};
  SETTING_KEYS.forEach((k) => { out[k] = ''; });
  if (sh.getLastRow() > 1) {
    sh.getRange(2, 1, sh.getLastRow() - 1, 2).getDisplayValues().forEach((r) => {
      if (SETTING_KEYS.indexOf(r[0]) > -1) out[r[0]] = r[1];
    });
  }
  return out;
}

function saveSettings_(s) {
  const sh = settingsSheet_();
  const n = sh.getLastRow() - 1;
  const keys = n > 0 ? sh.getRange(2, 1, n, 1).getDisplayValues().map((r) => r[0]) : [];
  SETTING_KEYS.forEach((k) => {
    if (!(k in s)) return;
    let v = clean_(s[k], 300);
    if ((k === 'logo_url' || k === 'home_url') && v && !/^https:\/\//i.test(v) && !/^assets\//.test(v)) v = '';
    const i = keys.indexOf(k);
    if (i > -1) sh.getRange(i + 2, 2).setValue(v);
    else sh.appendRow([k, v]);
  });
  return settings_();
}

// ---------- forms ----------

function formsSheet_() {
  const sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(FORMS_SHEET);
  if (!sh) throw new Error('Run setup() first.');
  return sh;
}

function formHead_(sh) {
  const head = sh.getRange(1, 1, 1, sh.getLastColumn()).getValues()[0].map(String);
  // Add any missing columns at the end.
  FORM_HEADERS.forEach((h) => {
    if (head.indexOf(h) === -1) { head.push(h); sh.getRange(1, head.length).setValue(h); }
  });
  return head;
}

function rowToForm_(r, head, today) {
  const g = (k) => { const i = head.indexOf(k); return i > -1 ? r[i] : ''; };
  const status = String(g('status') || 'auto').trim().toLowerCase();
  const deadline = dateStr_(g('deadline'));
  return {
    slug: String(g('slug')).trim(),
    title: String(g('title') || ''),
    subtitle: String(g('subtitle') || ''),
    deadline: deadline,
    status: ['open', 'closed', 'auto'].indexOf(status) > -1 ? status : 'auto',
    when: String(g('when') || ''),
    where: String(g('where') || ''),
    details: String(g('details') || ''),
    codePrefix: String(g('code_prefix') || '').trim() || 'REG',
    capacity: Math.max(0, parseInt(asciiDigits_(g('capacity')), 10) || 0),
    open: status === 'open' || (status !== 'closed' && (!deadline || today <= deadline))
  };
}

function forms_() {
  const sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(FORMS_SHEET);
  if (!sh || sh.getLastRow() < 2) return [];
  const head = formHead_(sh);
  const today = Utilities.formatDate(new Date(), TZ, 'yyyy-MM-dd');
  return sh.getRange(2, 1, sh.getLastRow() - 1, head.length).getValues()
    .map((r) => rowToForm_(r, head, today))
    .filter((f) => f.slug);
}

const findForm_ = (slug) => forms_().find((f) => f.slug === String(slug || '')) || null;

function publicForm_(f) {
  const sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(f.slug);
  const n = sh ? Math.max(0, sh.getLastRow() - 1) : 0;
  return { slug: f.slug, title: f.title, subtitle: f.subtitle, deadline: f.deadline, when: f.when, where: f.where, details: f.details, open: f.open, full: f.capacity > 0 && n >= f.capacity };
}

function saveForm_(f, isNew) {
  const slug = String(f.slug || '').trim();
  if (!/^[A-Za-z0-9][A-Za-z0-9-]{1,59}$/.test(slug) || [FORMS_SHEET, SETTINGS_SHEET].indexOf(slug) > -1) return { ok: false, error: 'bad_slug' };
  const title = clean_(f.title, 300);
  if (!title) return { ok: false, error: 'missing' };
  const deadline = asciiDigits_(f.deadline || '').trim();
  if (deadline && !/^\d{4}-\d{2}-\d{2}$/.test(deadline)) return { ok: false, error: 'bad_date' };
  const status = ['open', 'closed', 'auto'].indexOf(f.status) > -1 ? f.status : 'auto';
  const prefix = (String(f.codePrefix || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 12)) || 'REG';
  const values = {
    slug: slug,
    title: title,
    subtitle: clean_(f.subtitle, 200),
    deadline: deadline,
    status: status,
    when: clean_(f.when, 300),
    where: clean_(f.where, 300),
    details: clean_(f.details, 8000),
    code_prefix: prefix,
    capacity: Math.max(0, parseInt(asciiDigits_(f.capacity), 10) || 0) || ''
  };

  const sh = formsSheet_();
  const head = formHead_(sh);
  const n = sh.getLastRow() - 1;
  const slugs = n > 0 ? sh.getRange(2, head.indexOf('slug') + 1, n, 1).getDisplayValues().map((r) => r[0].trim()) : [];
  const i = slugs.indexOf(slug);
  if (isNew && i > -1) return { ok: false, error: 'slug_taken' };
  if (!isNew && i === -1) return { ok: false, error: 'no_form' };

  const row = head.map((h) => (h in values ? values[h] : ''));
  if (i > -1) {
    const existing = sh.getRange(i + 2, 1, 1, head.length).getValues()[0];
    head.forEach((h, c) => { if (!(h in values)) row[c] = existing[c]; });
    sh.getRange(i + 2, 1, 1, head.length).setValues([row]);
  } else {
    sh.appendRow(row);
  }
  sh.getRange(2, head.indexOf('deadline') + 1, Math.max(1, sh.getLastRow() - 1), 1).setNumberFormat('@');
  responsesSheet_(slug);
  return { ok: true, form: findForm_(slug) };
}

/** Removes the form row. The responses sheet is kept and renamed, never deleted. */
function deleteForm_(slug) {
  const sh = formsSheet_();
  const head = formHead_(sh);
  const n = sh.getLastRow() - 1;
  const slugs = n > 0 ? sh.getRange(2, head.indexOf('slug') + 1, n, 1).getDisplayValues().map((r) => r[0].trim()) : [];
  const i = slugs.indexOf(slug);
  if (i === -1) return { ok: false, error: 'no_form' };
  sh.deleteRow(i + 2);
  const resp = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(slug);
  if (resp) resp.setName(slug + ' (deleted ' + Utilities.formatDate(new Date(), TZ, 'yyyy-MM-dd HHmm') + ')');
  return { ok: true };
}

// ---------- registrations ----------

function responsesSheet_(slug) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(slug);
  if (!sh) {
    sh = ss.insertSheet(slug);
    sh.appendRow(RESP_HEADERS);
    sh.setFrozenRows(1);
    sh.getRange(1, 1, 1, RESP_HEADERS.length).setFontWeight('bold');
  } else if (sh.getLastColumn() < RESP_HEADERS.length) {
    sh.getRange(1, 1, 1, RESP_HEADERS.length).setValues([RESP_HEADERS]).setFontWeight('bold');
  }
  return sh;
}

function allRows_(sh) {
  const n = sh.getLastRow() - 1;
  return n > 0 ? sh.getRange(2, 1, n, RESP_HEADERS.length).getDisplayValues() : [];
}

// Sequence: stored per row (1, 2, 3…). Old rows without one use their row order.
const seqOf_ = (r, i) => parseInt(r[C_SEQ], 10) || (i + 1);

/** Registrations in sequence order, each with its rank and reserve flag. */
function regsOf_(form, rows) {
  return rows
    .map((r, i) => ({ time: r[C_TIME], code: r[C_CODE], name: r[C_NAME], work: r[C_WORK], phone: r[C_PHONE], email: r[C_EMAIL], checkedIn: r[C_IN] || '', seq: seqOf_(r, i) }))
    .sort((a, b) => a.seq - b.seq)
    .map((x, i) => Object.assign(x, { rank: i + 1, reserve: form.capacity > 0 && i + 1 > form.capacity }));
}

function regByCode_(form, sh, code) {
  return regsOf_(form, allRows_(sh)).find((x) => x.code === code) || null;
}

function newCode_(form, rows) {
  const used = new Set(rows.map((r) => r[C_CODE]));
  const year = Utilities.formatDate(new Date(), TZ, 'yyyy');
  let code;
  do { code = form.codePrefix + '-' + year + '-' + String(Math.floor(10000 + Math.random() * 90000)); } while (used.has(code));
  return code;
}

function readPerson_(d) {
  const p = {
    name: clean_(d.name, 120),
    work: clean_(d.work, 160),
    email: clean_(d.email, 160),
    phone: normPhone_(d.phone)
  };
  if (!p.name || !p.work || !validEmail_(p.email) || p.phone.replace(/\D/g, '').length < 7) return null;
  return p;
}

function addReg_(form, p) {
  const sh = responsesSheet_(form.slug);
  const rows = allRows_(sh);
  const regs = regsOf_(form, rows);
  const hit = regs.find((x) => x.phone === p.phone);
  if (hit) return { ok: true, duplicate: true, code: hit.code, name: hit.name, work: hit.work, seq: hit.seq, reserve: hit.reserve };
  const code = newCode_(form, rows);
  const seq = rows.reduce((m, r, i) => Math.max(m, seqOf_(r, i)), 0) + 1;
  const reserve = form.capacity > 0 && rows.length >= form.capacity;
  // Leading apostrophe keeps the phone as text (leading zeros, "+").
  sh.appendRow([now_(), code, p.name, p.work, "'" + p.phone, p.email, '', seq]);
  return { ok: true, code: code, name: p.name, work: p.work, seq: seq, reserve: reserve };
}

function rowIndexByCode_(sh, code) {
  const n = sh.getLastRow() - 1;
  if (n < 1) return -1;
  const codes = sh.getRange(2, C_CODE + 1, n, 1).getDisplayValues().map((r) => r[0]);
  const i = codes.indexOf(String(code || '').trim().toUpperCase());
  return i === -1 ? -1 : i + 2;
}

// ---------- endpoints ----------

/**
 * GET ?action=site            → { ok, settings, forms }
 * GET ?action=forms           → { ok, forms }
 * GET ?action=count&f=<slug>  → { ok, count }   (number only, no personal data)
 */
function doGet(e) {
  const p = (e && e.parameter) || {};
  const action = p.action || 'site';
  if (action === 'site') return json_({ ok: true, settings: settings_(), forms: forms_().map(publicForm_) });
  if (action === 'forms') return json_({ ok: true, forms: forms_().map(publicForm_) });
  if (action === 'count') {
    const f = findForm_(p.f);
    if (!f) return json_({ ok: false, error: 'no_form' });
    return json_({ ok: true, count: Math.max(0, responsesSheet_(f.slug).getLastRow() - 1) });
  }
  return json_({ ok: false, error: 'unknown_action' });
}

/**
 * POST body is text/plain JSON (avoids a CORS preflight).
 * Public:  { action: 'register', form, name, work, phone, email, website }
 * Admin (needs key): auth, forms.list, forms.save, forms.delete,
 *   regs.list, regs.add, regs.update, regs.delete, checkin,
 *   settings.save, key.change
 */
function doPost(e) {
  let d;
  try {
    d = JSON.parse((e && e.postData && e.postData.contents) || '{}');
  } catch (err) {
    return json_({ ok: false, error: 'bad_json' });
  }
  try {
    return json_(handle_(d));
  } catch (err) {
    return json_({ ok: false, error: 'server', message: String(err && err.message || err) });
  }
}

function handle_(d) {
  const action = String(d.action || '');

  if (action === 'register') {
    if (d.website) return { ok: true }; // honeypot
    const form = findForm_(d.form);
    if (!form) return { ok: false, error: 'no_form' };
    if (!form.open) return { ok: false, error: 'closed' };
    const p = readPerson_(d);
    if (!p) return { ok: false, error: 'missing' };
    return withLock_(() => addReg_(form, p));
  }

  if (!isAdmin_(d.key)) return { ok: false, error: 'bad_key' };

  switch (action) {
    case 'auth':
      return { ok: true };

    case 'forms.list':
      return {
        ok: true,
        forms: forms_().map((f) => {
          const regs = regsOf_(f, allRows_(responsesSheet_(f.slug)));
          return Object.assign({}, f, {
            registered: regs.length,
            attended: regs.filter((x) => x.checkedIn).length,
            reserve: regs.filter((x) => x.reserve).length
          });
        })
      };

    case 'forms.save':
      return withLock_(() => saveForm_(d.form || {}, !!d.isNew));

    case 'forms.delete':
      return withLock_(() => deleteForm_(String(d.slug || '')));

    case 'regs.list': {
      const form = findForm_(d.form);
      if (!form) return { ok: false, error: 'no_form' };
      return { ok: true, capacity: form.capacity, regs: regsOf_(form, allRows_(responsesSheet_(form.slug))) };
    }

    case 'regs.add': {
      const form = findForm_(d.form);
      if (!form) return { ok: false, error: 'no_form' };
      const p = readPerson_(d);
      if (!p) return { ok: false, error: 'missing' };
      return withLock_(() => addReg_(form, p)); // admin may add even when the form is closed
    }

    case 'regs.update': {
      const form = findForm_(d.form);
      if (!form) return { ok: false, error: 'no_form' };
      const p = readPerson_(d);
      if (!p) return { ok: false, error: 'missing' };
      return withLock_(() => {
        const sh = responsesSheet_(form.slug);
        const row = rowIndexByCode_(sh, d.code);
        if (row === -1) return { ok: false, error: 'not_found' };
        const dup = allRows_(sh).find((r, i) => r[C_PHONE] === p.phone && i + 2 !== row);
        if (dup) return { ok: false, error: 'phone_taken' };
        sh.getRange(row, C_NAME + 1, 1, 4).setValues([[p.name, p.work, "'" + p.phone, p.email]]);
        return { ok: true, reg: regByCode_(form, sh, String(d.code).trim().toUpperCase()) };
      });
    }

    case 'regs.delete': {
      const form = findForm_(d.form);
      if (!form) return { ok: false, error: 'no_form' };
      return withLock_(() => {
        const sh = responsesSheet_(form.slug);
        const row = rowIndexByCode_(sh, d.code);
        if (row === -1) return { ok: false, error: 'not_found' };
        sh.deleteRow(row);
        return { ok: true };
      });
    }

    case 'checkin': {
      const form = findForm_(d.form);
      if (!form) return { ok: false, error: 'no_form' };
      return withLock_(() => {
        const sh = responsesSheet_(form.slug);
        const row = rowIndexByCode_(sh, d.code);
        if (row === -1) return { ok: false, error: 'not_found' };
        const cell = sh.getRange(row, C_IN + 1);
        if (d.undo) { cell.setValue(''); }
        else {
          const prev = cell.getDisplayValue();
          const code = sh.getRange(row, C_CODE + 1).getDisplayValue();
          if (prev) return { ok: true, already: true, reg: regByCode_(form, sh, code) };
          cell.setValue("'" + now_());
        }
        return { ok: true, reg: regByCode_(form, sh, sh.getRange(row, C_CODE + 1).getDisplayValue()) };
      });
    }

    case 'settings.save':
      return withLock_(() => ({ ok: true, settings: saveSettings_(d.settings || {}) }));

    case 'key.change': {
      const k = String(d.newKey || '');
      if (k.length < 8) return { ok: false, error: 'weak_key' };
      PropertiesService.getScriptProperties().setProperty('ADMIN_KEY', k);
      return { ok: true };
    }
  }
  return { ok: false, error: 'unknown_action' };
}
