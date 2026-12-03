/**
 * Registration forms backend (Google Apps Script, bound to a Google Sheet).
 *
 * Sheets:
 *   "Forms"        one row per form (edit here to add / close forms)
 *   "<slug>"       one responses sheet per form, created on first use
 *
 * Setup: see README.md. Run setup() once, then Deploy → Web app →
 * Execute as: Me → Who has access: Anyone.
 * Organizer key: Project Settings → Script properties → ADMIN_KEY.
 */

const TZ = 'Asia/Baghdad';
const FORMS_SHEET = 'Forms';
const FORM_HEADERS = ['slug', 'title', 'subtitle', 'deadline', 'status', 'when', 'where', 'details', 'code_prefix'];
const RESP_HEADERS = ['Timestamp', 'Code', 'Full name', 'Workplace', 'Phone', 'Email'];
const PHONE_COL = 5;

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

/** Run once from the Apps Script editor. */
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
  responsesSheet_(SEED_FORM[0]);
}

// ---------- helpers ----------

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

function asciiDigits_(s) {
  return String(s || '')
    .replace(/[٠-٩]/g, (c) => String(c.charCodeAt(0) - 0x0660))
    .replace(/[۰-۹]/g, (c) => String(c.charCodeAt(0) - 0x06F0));
}

// Trim, cap length, and block spreadsheet formula injection.
function clean_(v, max) {
  return String(v || '').trim().slice(0, max).replace(/^[=+\-@\t\r]+/, '');
}

function normPhone_(v) {
  const s = asciiDigits_(v).replace(/[^\d+]/g, '');
  return s.charAt(0) === '+' ? '+' + s.slice(1).replace(/\+/g, '') : s.replace(/\+/g, '');
}

function isAdmin_(key) {
  const real = PropertiesService.getScriptProperties().getProperty('ADMIN_KEY');
  return !!real && String(key || '') === real;
}

function dateStr_(v) {
  if (v instanceof Date) return Utilities.formatDate(v, TZ, 'yyyy-MM-dd');
  return asciiDigits_(v).trim();
}

/** All forms from the "Forms" sheet, with computed `open`. */
function forms_() {
  const sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(FORMS_SHEET);
  if (!sh || sh.getLastRow() < 2) return [];
  const today = Utilities.formatDate(new Date(), TZ, 'yyyy-MM-dd');
  const head = sh.getRange(1, 1, 1, sh.getLastColumn()).getValues()[0].map(String);
  const idx = (k) => head.indexOf(k);
  return sh.getRange(2, 1, sh.getLastRow() - 1, head.length).getValues()
    .filter((r) => String(r[idx('slug')]).trim())
    .map((r) => {
      const status = String(r[idx('status')] || 'auto').trim().toLowerCase();
      const deadline = dateStr_(r[idx('deadline')]);
      const open = status === 'open' || (status === 'auto' && (!deadline || today <= deadline));
      return {
        slug: String(r[idx('slug')]).trim(),
        title: String(r[idx('title')] || ''),
        subtitle: String(r[idx('subtitle')] || ''),
        deadline: deadline,
        when: idx('when') > -1 ? String(r[idx('when')] || '') : '',
        where: idx('where') > -1 ? String(r[idx('where')] || '') : '',
        details: idx('details') > -1 ? String(r[idx('details')] || '') : '',
        codePrefix: (idx('code_prefix') > -1 && String(r[idx('code_prefix')]).trim()) || 'REG',
        open: open
      };
    });
}

function findForm_(slug) {
  return forms_().find((f) => f.slug === String(slug || '')) || null;
}

function responsesSheet_(slug) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(slug);
  if (!sh) {
    sh = ss.insertSheet(slug);
    sh.appendRow(RESP_HEADERS);
    sh.setFrozenRows(1);
    sh.getRange(1, 1, 1, RESP_HEADERS.length).setFontWeight('bold');
  }
  return sh;
}

const count_ = (sh) => Math.max(0, sh.getLastRow() - 1);
const publicForm_ = (f) => ({ slug: f.slug, title: f.title, subtitle: f.subtitle, deadline: f.deadline, when: f.when, where: f.where, details: f.details, open: f.open });

// ---------- endpoints ----------

/**
 * GET ?action=forms           → { ok, forms }
 * GET ?action=count&f=<slug>  → { ok, count }   (number only, no personal data)
 */
function doGet(e) {
  const p = (e && e.parameter) || {};
  const action = p.action || 'forms';
  if (action === 'forms') return json_({ ok: true, forms: forms_().map(publicForm_) });
  if (action === 'count') {
    const f = findForm_(p.f);
    if (!f) return json_({ ok: false, error: 'no_form' });
    return json_({ ok: true, count: count_(responsesSheet_(f.slug)) });
  }
  return json_({ ok: false, error: 'unknown_action' });
}

/**
 * POST body (text/plain JSON, avoids a CORS preflight):
 *   { action: 'register', form, name, work, phone, email, website }
 *   { action: 'list', form, key }
 */
function doPost(e) {
  let d;
  try {
    d = JSON.parse((e && e.postData && e.postData.contents) || '{}');
  } catch (err) {
    return json_({ ok: false, error: 'bad_json' });
  }

  const form = findForm_(d.form);
  if (!form) return json_({ ok: false, error: 'no_form' });

  if (d.action === 'list') {
    if (!isAdmin_(d.key)) return json_({ ok: false, error: 'bad_key' });
    const sh = responsesSheet_(form.slug);
    const n = count_(sh);
    const rows = n ? sh.getRange(2, 1, n, RESP_HEADERS.length).getDisplayValues() : [];
    return json_({ ok: true, count: n, headers: RESP_HEADERS, rows: rows });
  }

  if (d.website) return json_({ ok: true }); // honeypot
  if (!form.open) return json_({ ok: false, error: 'closed' });

  const name = clean_(d.name, 120);
  const work = clean_(d.work, 160);
  const email = clean_(d.email, 160);
  const phone = normPhone_(d.phone).slice(0, 20);
  if (!name || !work || !email || phone.replace(/\D/g, '').length < 7) {
    return json_({ ok: false, error: 'missing' });
  }

  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const sh = responsesSheet_(form.slug);
    const n = count_(sh);
    const all = n ? sh.getRange(2, 1, n, RESP_HEADERS.length).getDisplayValues() : [];
    const hit = all.find((r) => r[PHONE_COL - 1] === phone);
    if (hit) {
      return json_({ ok: true, duplicate: true, code: hit[1], name: hit[2], work: hit[3] });
    }
    const used = new Set(all.map((r) => r[1]));
    const year = Utilities.formatDate(new Date(), TZ, 'yyyy');
    let code;
    do {
      code = form.codePrefix + '-' + year + '-' + String(Math.floor(10000 + Math.random() * 90000));
    } while (used.has(code));
    // Leading apostrophe keeps the phone as text (leading zeros, "+").
    sh.appendRow([new Date(), code, name, work, "'" + phone, email]);
    return json_({ ok: true, code: code, name: name, work: work });
  } finally {
    lock.releaseLock();
  }
}
