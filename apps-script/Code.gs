/**
 * Seminar attendance backend (Google Apps Script, bound to a Google Sheet).
 *
 * Setup: see README.md. Deploy as Web app → Execute as: Me → Who has access: Anyone.
 * Set the organizer key once: Project Settings → Script properties → ADMIN_KEY.
 */

const SHEET_NAME = 'Attendance';
const HEADERS = ['Timestamp', 'Code', 'Full name', 'Organization', 'Job title', 'Phone', 'Email'];
const CODE_COL = 2;
const NAME_COL = 3;
const PHONE_COL = 6;
const CODE_PREFIX = 'SEM-' + new Date().getFullYear() + '-';

function sheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(SHEET_NAME);
  if (!sh) {
    sh = ss.insertSheet(SHEET_NAME);
    sh.appendRow(HEADERS);
    sh.setFrozenRows(1);
    sh.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
  }
  return sh;
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

// Arabic-Indic and Persian digits → ASCII digits.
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

function count_(sh) {
  return Math.max(0, sh.getLastRow() - 1);
}

function isAdmin_(key) {
  const real = PropertiesService.getScriptProperties().getProperty('ADMIN_KEY');
  return !!real && String(key || '') === real;
}

/** GET ?action=count → { ok, count } (public: the number only, no personal data). */
function doGet(e) {
  const action = (e && e.parameter && e.parameter.action) || 'count';
  if (action === 'count') return json_({ ok: true, count: count_(sheet_()) });
  return json_({ ok: false, error: 'unknown_action' });
}

/**
 * POST body (sent as text/plain JSON to avoid a CORS preflight):
 *   { action: 'register', name, org, job, phone, email, website }
 *   { action: 'list', key }
 */
function doPost(e) {
  let d;
  try {
    d = JSON.parse((e && e.postData && e.postData.contents) || '{}');
  } catch (err) {
    return json_({ ok: false, error: 'bad_json' });
  }

  if (d.action === 'list') {
    if (!isAdmin_(d.key)) return json_({ ok: false, error: 'bad_key' });
    const sh = sheet_();
    const n = count_(sh);
    const rows = n ? sh.getRange(2, 1, n, HEADERS.length).getDisplayValues() : [];
    return json_({ ok: true, count: n, headers: HEADERS, rows: rows });
  }

  // Honeypot field: real people never fill it.
  if (d.website) return json_({ ok: true });

  const name = clean_(d.name, 120);
  const org = clean_(d.org, 160);
  const job = clean_(d.job, 120);
  const email = clean_(d.email, 160);
  const phone = normPhone_(d.phone).slice(0, 20);
  if (!name || phone.replace(/\D/g, '').length < 7) {
    return json_({ ok: false, error: 'missing' });
  }

  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const sh = sheet_();
    const n = count_(sh);
    const all = n ? sh.getRange(2, 1, n, HEADERS.length).getDisplayValues() : [];
    const hit = all.find((r) => r[PHONE_COL - 1] === phone);
    if (hit) {
      return json_({ ok: true, duplicate: true, code: hit[CODE_COL - 1], name: hit[NAME_COL - 1], org: hit[3], count: n });
    }
    const used = new Set(all.map((r) => r[CODE_COL - 1]));
    let code;
    do {
      code = CODE_PREFIX + String(Math.floor(10000 + Math.random() * 90000));
    } while (used.has(code));
    // Leading apostrophe keeps the phone as text (leading zeros, "+").
    sh.appendRow([new Date(), code, name, org, job, "'" + phone, email]);
    return json_({ ok: true, code: code, name: name, org: org, count: n + 1 });
  } finally {
    lock.releaseLock();
  }
}
