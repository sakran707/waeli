// Admin page: login, forms, registrations, door check-in, settings.
(function () {
  App.addStrings({
    ar: {
      a_title: 'لوحة الإدارة',
      a_login: 'دخول',
      a_logout: 'خروج',
      a_demo: 'نسخة تجريبية: أي مفتاح يفتح اللوحة، والتغييرات تُحفظ في هذا المتصفح فقط.',
      a_tabForms: 'الندوات',
      a_tabRegs: 'المسجّلين',
      a_tabDoor: 'الحضور بالباب',
      a_tabSettings: 'الإعدادات',
      a_newForm: 'ندوة جديدة',
      a_editForm: 'تعديل الندوة',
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
      a_certBodyHint: '{العنوان} يتبدّل بعنوان الندوة.',
      a_certSignerName: 'اسم الموقّع',
      a_certOccasion: 'المناسبة (اختياري)',
      a_certClosing: 'عبارة الختام',
      a_certSignerTitle: 'منصب الموقّع',
      a_certPreview: 'معاينة الشهادة',
      a_save: 'حفظ',
      a_saved: 'تم الحفظ',
      a_cancel: 'إلغاء',
      a_close: 'إغلاق',
      a_deleteForm: 'حذف الندوة',
      a_confirmDelete: 'اضغط مرة أخرى للتأكيد',
      a_formDeleted: 'تم حذف الندوة، وبقيت بيانات المسجّلين محفوظة.',
      a_edit: 'تعديل',
      a_regsBtn: 'المسجّلين',
      a_qr: 'الرابط والرمز',
      a_qrDownload: 'تنزيل الرمز',
      a_noFormsAdmin: 'لا توجد ندوات بعد.',
      a_registered: 'مسجّل',
      a_attended: 'حضر',
      a_absent: 'لم يحضر',
      a_all: 'الكل',
      a_viewTable: 'جدول',
      a_waAll: 'واتساب للكل',
      a_kRemind: 'تذكير',
      a_kPost: 'تأجيل',
      a_kCert: 'شهادة',
      a_whoRemind: 'تذكير بالموعد إلى {n} من المؤكَّدة مقاعدهم ولم يحضروا بعد.',
      a_whoPost: 'إشعار بالتأجيل إلى {n} من المؤكَّدة مقاعدهم.',
      a_whoCert: 'رابط الشهادة إلى {n} ممّن حضروا.',
      a_whoBad: '({n} بدون رقم صالح للواتساب)',
      a_w1: 'إرسال واحداً واحداً',
      a_w1Hint: 'الرسالة جاهزة باسم كل شخص. اضغط «إرسال»، ثم أرسلها من واتساب وارجع هنا؛ سيظهر الشخص التالي.',
      a_pos: '{i} من {n}',
      a_sendTo: 'إرسال إلى {name}',
      a_sentTag: 'أُرسلت سابقاً',
      a_prev: 'السابق',
      a_skip: 'تخطّي',
      a_restart: 'البدء من جديد',
      a_allSent: 'تم الإرسال إلى الجميع ({n}).',
      a_noneToSend: 'لا يوجد أحد لهذه الرسالة.',
      a_w2: 'قائمة بث',
      a_w2s1: 'نزّل ملف جهات الاتصال وافتحه في الموبايل لحفظ الأرقام.',
      a_w2s2: 'في واتساب: المحادثات ← قوائم البث ← قائمة جديدة، واختر المسجّلين.',
      a_w2s3: 'انسخ نص الرسالة من هنا وأرسله مرة واحدة إلى القائمة.',
      a_w2Warn: 'تصل رسالة البث فقط لمن حفظ رقمك عنده، وتكون بدون اسم الشخص ورمز بطاقته.',
      a_vcf: 'تنزيل جهات الاتصال ({n})',
      a_copyMsg: 'نسخ نص الرسالة',
      wa_hiAll: 'السلام عليكم،',
      a_copyFail: 'تعذّر النسخ من هذا المتصفح.',
      a_viewCards: 'بطاقات',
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
      a_inNone: 'الرمز غير مسجّل في هذه الندوة',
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
      a_welcome: 'أهلاً وسهلاً، دكتور وائل',
      a_welcomeNote: 'هذه لوحة الإدارة الخاصة بحضرتكم، والاطلاع عليها والتعديل فيها متاحان لحضرتكم فقط.',
      a_archive: 'الندوات المنتهية',
      a_attQr: 'باركود الحضور',
      a_attQrTitle: 'باركود الحضور الذاتي',
      a_attNote: 'اطبعه وعلّقه في القاعة: يمسحه الحاضر بموبايله ويؤكّد حضوره بنفسه. يعمل من {from} حتى {to}، والحضور من الباب يبقى كما هو.',
      a_attNoTime: 'حدّد موعد الندوة أولاً، فالباركود يعمل من ساعة قبلها حتى نهايتها.',
      a_poster: 'تنزيل الملصق للطباعة',
      a_rotate: 'تغيير الباركود',
      a_rotated: 'تغيّر الباركود، والملصق القديم لم يعد يعمل. اطبع الملصق الجديد.',
      p_scan: 'امسح الرمز لتسجيل حضورك',
      p_sub: 'بكاميرا الموبايل، ثم اضغط «تأكيد حضوري»',
      p_time: 'يعمل من ساعة قبل الندوة حتى نهايتها',
      a_tLeft: 'باقي {d}',
      a_tLive: 'منعقدة الآن منذ {d}',
      a_tEnded: 'انتهت منذ {d}',
      a_tTba: 'مؤجلة إلى موعد يُعلن لاحقاً',
      a_tSoon: 'تبدأ الآن',
      a_postpone: 'تأجيل',
      a_postTitle: 'تأجيل الندوة',
      a_newDate: 'الموعد الجديد',
      a_newWhen: 'الوقت كما يظهر على البطاقة',
      a_postToNew: 'تأجيل إلى الموعد الجديد',
      a_postTba: 'تأجيل إلى موعد يُعلن لاحقاً',
      a_unpost: 'إلغاء التأجيل',
      a_back: 'رجوع',
      a_postponedOk: 'تم التأجيل. أبلغ المسجّلين بزر واتساب من قائمة المسجّلين.',
      a_unpostOk: 'أُلغي التأجيل',
      a_postHint: 'نص الإعلان لا يتغيّر تلقائياً؛ إذا ذُكر فيه الموعد القديم فعدّله من «تعديل».',
      e_need_date: 'اختر الموعد الجديد.',
      wa_post: 'نود إعلامكم بتأجيل «{title}».',
      wa_postNew: 'الموعد الجديد: {v}',
      wa_postTba: 'سيُعلن عن الموعد الجديد لاحقاً.',
      a_askOpen: 'التسجيل مغلق. هل تود فتح التسجيل على هذه الندوة؟',
      a_askOpenPast: 'انتهى آخر موعد للتسجيل ({d}). هل تود فتح التسجيل رغم ذلك؟',
      a_yesOpen: 'نعم، افتح التسجيل',
      a_no: 'لا',
      a_opened: 'تم فتح التسجيل',
      a_askClose: 'التسجيل مفتوح. هل تود إيقاف التسجيل على هذه الندوة؟',
      a_yesClose: 'نعم، أوقف التسجيل',
      a_closedNow: 'تم إيقاف التسجيل',
      a_wa: 'واتساب',
      a_certShare: 'الشهادة',
      a_certShareNow: 'مشاركة الآن',
      a_certMaking: 'جارٍ التحضير…',
      a_certSaved: 'نُزّلت صورة الشهادة. أرسلها من واتساب على الحاسوب.',
      a_promoted: 'انتقل من الاحتياط إلى المقاعد المؤكدة:',
      a_tellWa: 'إبلاغ {name} بواتساب',
      a_doorLabel: 'رمز البطاقة أو الاسم أو الهاتف',
      a_pct: 'نسبة الحضور',
      a_summary: 'ملخص الندوة',
      a_topWork: 'جهات العمل',
      a_arrivals: 'توقيت الوصول',
      a_noArrivals: 'لم يُسجَّل حضور بعد.',
      a_xlsx: 'تنزيل Excel',
      wa_hi: 'السلام عليكم {name}،',
      wa_remind: 'نذكّركم بموعد «{title}»',
      wa_when: 'الموعد: {v}',
      wa_where: 'المكان: {v}',
      wa_map: 'الموقع على الخريطة: {v}',
      wa_code: 'رمز بطاقة الحضور: {v}',
      wa_thanks: 'شكراً لحضوركم «{title}».',
      wa_cert: 'شهادة المشاركة جاهزة على الرابط الآتي، ويُطلب عند فتحها رقم الهاتف المسجّل:',
      wa_promo: 'يسرّنا إبلاغكم بتأكيد مقعدكم في «{title}».',
      e_bad_key: 'المفتاح غير صحيح.',
      e_slug_taken: 'هذا الرابط مستخدم لندوة أخرى.',
      e_missing: 'يرجى ملء الحقول المطلوبة بشكل صحيح.',
      e_bad_date: 'تاريخ آخر موعد غير صحيح.',
      e_phone_taken: 'رقم الهاتف مسجّل لشخص آخر في هذه الندوة.',
      e_not_found: 'التسجيل غير موجود. أعد تحميل الصفحة.',
      e_no_form: 'الندوة غير موجودة. أعد تحميل الصفحة.',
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
      a_tabForms: 'Seminars',
      a_tabRegs: 'Registrations',
      a_tabDoor: 'Door check-in',
      a_tabSettings: 'Settings',
      a_newForm: 'New seminar',
      a_editForm: 'Edit seminar',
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
      a_certBodyHint: '{العنوان} is replaced with the seminar title.',
      a_certSignerName: 'Signer name',
      a_certOccasion: 'Occasion (optional)',
      a_certClosing: 'Closing line',
      a_certSignerTitle: 'Signer title',
      a_certPreview: 'Preview certificate',
      a_save: 'Save',
      a_saved: 'Saved',
      a_cancel: 'Cancel',
      a_close: 'Close',
      a_deleteForm: 'Delete seminar',
      a_confirmDelete: 'Click again to confirm',
      a_formDeleted: 'Seminar deleted. Its registrations are kept.',
      a_edit: 'Edit',
      a_regsBtn: 'Registrations',
      a_qr: 'Link & QR',
      a_qrDownload: 'Download QR',
      a_noFormsAdmin: 'No seminars yet.',
      a_registered: 'Registered',
      a_attended: 'Attended',
      a_absent: 'Not attended',
      a_all: 'All',
      a_viewTable: 'Table',
      a_waAll: 'WhatsApp everyone',
      a_kRemind: 'Reminder',
      a_kPost: 'Postponed',
      a_kCert: 'Certificate',
      a_whoRemind: 'A reminder to {n} people with a confirmed seat who have not checked in yet.',
      a_whoPost: 'A postponement notice to {n} people with a confirmed seat.',
      a_whoCert: 'The certificate link to {n} people who attended.',
      a_whoBad: '({n} without a valid WhatsApp number)',
      a_w1: 'Send one by one',
      a_w1Hint: 'Each message is ready with the person’s name. Tap “Send”, send it in WhatsApp, then come back here for the next person.',
      a_pos: '{i} of {n}',
      a_sendTo: 'Send to {name}',
      a_sentTag: 'Sent before',
      a_prev: 'Previous',
      a_skip: 'Skip',
      a_restart: 'Start over',
      a_allSent: 'Sent to everyone ({n}).',
      a_noneToSend: 'Nobody to send this message to.',
      a_w2: 'Broadcast list',
      a_w2s1: 'Download the contacts file and open it on your phone to save the numbers.',
      a_w2s2: 'In WhatsApp: Chats → Broadcast lists → New list, and pick the registrants.',
      a_w2s3: 'Copy the message text from here and send it once to the list.',
      a_w2Warn: 'A broadcast only reaches people who have saved your number, and it has no name or card code.',
      a_vcf: 'Download contacts ({n})',
      a_copyMsg: 'Copy message text',
      wa_hiAll: 'Hello,',
      a_copyFail: 'Copying did not work in this browser.',
      a_viewCards: 'Cards',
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
      a_inNone: 'This code is not registered for this seminar',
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
      a_welcome: 'Welcome, Dr. Wael',
      a_welcomeNote: 'This is your administration panel. Only you can view and edit it.',
      a_archive: 'Past events',
      a_attQr: 'Check-in QR',
      a_attQrTitle: 'Self check-in QR',
      a_attNote: 'Print it and post it in the hall: attendees scan it with their phones and confirm their own attendance. It works from {from} until {to}; door check-in still works.',
      a_attNoTime: 'Set the seminar time first: the code works from an hour before it until it ends.',
      a_poster: 'Download poster to print',
      a_rotate: 'Change the QR',
      a_rotated: 'The QR changed and the old poster no longer works. Print the new one.',
      p_scan: 'Scan to check in',
      p_sub: 'With your phone camera, then tap “Confirm my attendance”',
      p_time: 'Works from an hour before the seminar until it ends',
      a_tLeft: '{d} to go',
      a_tLive: 'On now, for {d}',
      a_tEnded: 'Ended {d} ago',
      a_tTba: 'Postponed, date to be announced',
      a_tSoon: 'Starting now',
      a_postpone: 'Postpone',
      a_postTitle: 'Postpone the event',
      a_newDate: 'New date',
      a_newWhen: 'Time as shown on the card',
      a_postToNew: 'Postpone to the new date',
      a_postTba: 'Postpone, date to be announced',
      a_unpost: 'Cancel postponement',
      a_back: 'Back',
      a_postponedOk: 'Postponed. Tell registrants with the WhatsApp button in Registrations.',
      a_unpostOk: 'Postponement cancelled',
      a_postHint: 'The announcement text does not change by itself; if it mentions the old date, fix it in Edit.',
      e_need_date: 'Choose the new date.',
      wa_post: 'We would like to let you know that “{title}” has been postponed.',
      wa_postNew: 'New date: {v}',
      wa_postTba: 'The new date will be announced later.',
      a_askOpen: 'Registration is closed. Open registration for this event?',
      a_askOpenPast: 'The registration deadline ({d}) has passed. Open registration anyway?',
      a_yesOpen: 'Yes, open registration',
      a_no: 'No',
      a_opened: 'Registration opened',
      a_askClose: 'Registration is open. Stop registration for this event?',
      a_yesClose: 'Yes, stop registration',
      a_closedNow: 'Registration stopped',
      a_wa: 'WhatsApp',
      a_certShare: 'Certificate',
      a_certShareNow: 'Share now',
      a_certMaking: 'Preparing…',
      a_certSaved: 'The certificate image was downloaded. Send it from WhatsApp on the computer.',
      a_promoted: 'Moved from reserve to a confirmed seat:',
      a_tellWa: 'Tell {name} on WhatsApp',
      a_doorLabel: 'Card code, name or phone',
      a_pct: 'Attendance rate',
      a_summary: 'Event summary',
      a_topWork: 'Workplaces',
      a_arrivals: 'Arrival times',
      a_noArrivals: 'No check-ins yet.',
      a_xlsx: 'Download Excel',
      wa_hi: 'Hello {name},',
      wa_remind: 'A reminder of “{title}”',
      wa_when: 'When: {v}',
      wa_where: 'Where: {v}',
      wa_map: 'Map: {v}',
      wa_code: 'Attendance card code: {v}',
      wa_thanks: 'Thank you for attending “{title}”.',
      wa_cert: 'Your participation certificate is ready at this link. It asks for the phone number you registered with:',
      wa_promo: 'We are pleased to confirm your seat at “{title}”.',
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
  let regsView = App.store.get('regs-view') === 'cards' ? 'cards' : 'table';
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
    const items = [['a_registered', reg, 'blue', cap ? t('a_of') + ' ' + cap : '']];
    if (cap) {
      items.push(['a_left', Math.max(0, cap - reg), reg >= cap ? 'err' : 'teal', '']);
      items.push(['reserveLabel', f.reserve || 0, f.reserve ? 'warn' : '', '']);
    }
    items.push(['a_attended', f.attended || 0, 'ok', '']);
    box.style.gridTemplateColumns = 'repeat(' + items.length + ', minmax(0, 1fr))';
    items.forEach(([label, num, cls, note]) => {
      const d = document.createElement('div');
      d.className = 'tile' + (cls ? ' ' + cls : '');
      const n = document.createElement('span'); n.className = 'num'; n.textContent = num;
      const l = document.createElement('span'); l.textContent = t(label);
      d.append(n, l);
      if (note) { const sm = document.createElement('small'); sm.textContent = note; d.appendChild(sm); }
      box.appendChild(d);
    });
    return box;
  }

  function renderForms() {
    $('formsList').hidden = editing !== null;
    $('formEditor').hidden = editing === null;
    const ul = $('formsUl'), aul = $('archiveUl');
    ul.textContent = '';
    aul.textContent = '';
    const past = forms.filter(ended);
    $('archiveBox').hidden = !past.length;
    $('archiveN').textContent = past.length;
    if (!forms.length) {
      const li = document.createElement('li');
      li.className = 'muted';
      li.textContent = t('a_noFormsAdmin');
      ul.appendChild(li);
      return;
    }
    forms.forEach((f) => {
      const li = document.createElement('li');
      li.className = 'fcard ' + (f.open ? 'is-open' : 'is-closed');
      const h = document.createElement('h3'); h.textContent = f.title;
      li.appendChild(h);
      if (f.subtitle) { const s = document.createElement('p'); s.className = 'sub'; s.textContent = f.subtitle; li.appendChild(s); }
      const meta = document.createElement('div'); meta.className = 'meta';
      meta.appendChild(App.statusLine(f));
      const tc = timeChip(f);
      if (tc) meta.appendChild(tc);
      li.appendChild(meta);
      li.appendChild(statTiles(f, true));
      const row = document.createElement('div'); row.className = 'row';
      const mk = (label, fn, cls) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'btn sm' + (cls ? ' ' + cls : ''); b.textContent = t(label); b.addEventListener('click', fn); return b; };
      row.append(
        mk('a_edit', () => openEditor(f.slug)),
        mk('a_regsBtn', () => { regsSlug = f.slug; ss.set('admin-form', f.slug); location.hash = 'regs'; }),
        mk('a_qr', () => openQR(f)),
        mk('a_attQr', () => openAttendQR(f), 'tint-green')
      );
      if (!ended(f)) row.append(mk('a_postpone', () => askPostpone(f, li), 'post-btn'));
      li.appendChild(row);
      // Tapping a card (not one of its buttons) asks whether to open or stop registration.
      if (!ended(f)) {
        li.classList.add('tappable');
        li.addEventListener('click', (e) => { if (!e.target.closest('button, a, .ask')) askToggle(f, li); });
      }
      (ended(f) ? aul : ul).appendChild(li);
    });
  }

  // ---- How long until / since the event ----
  const LIVE_MS = 3 * 3600 * 1000; // treated as running for 3 hours after the start
  function dur(ms) {
    const m = Math.max(1, Math.floor(ms / 60000)), d = Math.floor(m / 1440), h = Math.floor(m % 1440 / 60), mi = m % 60;
    const en = App.lang === 'en';
    const ar = (n, one, two, few, many) => (n === 1 ? one : n === 2 ? two : n + ' ' + (n <= 10 ? few : many));
    const D = (n) => (en ? n + (n === 1 ? ' day' : ' days') : ar(n, 'يوم', 'يومين', 'أيام', 'يوماً'));
    const H = (n) => (en ? n + (n === 1 ? ' hour' : ' hours') : ar(n, 'ساعة', 'ساعتين', 'ساعات', 'ساعة'));
    const M = (n) => (en ? n + (n === 1 ? ' minute' : ' minutes') : ar(n, 'دقيقة', 'دقيقتين', 'دقائق', 'دقيقة'));
    const and = en ? ' and ' : ' و';
    if (d) return D(d) + (h ? and + H(h) : '');
    if (h) return H(h) + (mi ? and + M(mi) : '');
    return M(mi);
  }
  function timeInfo(f) {
    const at = Date.parse(f.startsAt);
    if (isNaN(at)) return f.postponed ? { cls: 'tba', text: t('a_tTba') } : null;
    const ms = at - Date.now();
    if (ms > 60000) return { cls: 'before', text: fill('a_tLeft', { d: dur(ms) }) };
    if (ms > 0) return { cls: 'live', text: t('a_tSoon') };
    if (-ms < LIVE_MS) return { cls: 'live', text: fill('a_tLive', { d: dur(-ms) }) };
    return { cls: 'after', text: fill('a_tEnded', { d: dur(-ms - LIVE_MS) }) };
  }
  function timeChip(f) {
    const i = timeInfo(f);
    if (!i) return null;
    const el = document.createElement('span');
    el.className = 'tchip ' + i.cls;
    el.dataset.slug = f.slug;
    el.textContent = i.text;
    return el;
  }
  // Keep the chips current while the list is on screen.
  setInterval(() => {
    if (document.hidden || $('tab-forms').hidden) return;
    document.querySelectorAll('.tchip').forEach((el) => {
      const f = forms.find((x) => x.slug === el.dataset.slug);
      const i = f && timeInfo(f);
      if (i) { el.className = 'tchip ' + i.cls; el.textContent = i.text; }
    });
  }, 30000);

  // ---- Postpone ----
  const fmtWhen = (iso) => { const p = App.eventParts(iso); return p ? p.day + ' ' + p.date + (App.lang === 'en' ? ', ' : '، ') + p.time : ''; };
  function askPostpone(f, li) {
    const open = li.querySelector('.ask');
    if (open) open.remove();
    const box = document.createElement('div');
    box.className = 'ask postpone';
    const h = document.createElement('p'); h.textContent = t('a_postTitle');
    const mkField = (id, label, input) => {
      const w = document.createElement('div'); w.className = 'field';
      const l = document.createElement('label'); l.htmlFor = id; l.textContent = t(label);
      input.id = id; w.append(l, input); return w;
    };
    const dt = document.createElement('input'); dt.type = 'datetime-local'; dt.className = 'ltr';
    dt.value = (f.startsAt || '').slice(0, 16);
    const wh = document.createElement('input'); wh.maxLength = 300; wh.value = f.when || '';
    // Suggest the card time from the new date; the admin can still edit it.
    dt.addEventListener('change', () => { const v = fmtWhen(dt.value); if (v) wh.value = v; });
    const err = document.createElement('p'); err.className = 'notice err'; err.hidden = true;
    const hint = document.createElement('p'); hint.className = 'hint'; hint.textContent = t('a_postHint');
    const btns = document.createElement('div'); btns.className = 'post-actions';
    const b = (label, cls, fn) => { const x = document.createElement('button'); x.type = 'button'; x.className = 'btn sm ' + cls; x.textContent = t(label); x.addEventListener('click', fn); return x; };
    const save = async (patch, msg, btn) => {
      err.hidden = true;
      box.querySelectorAll('button').forEach((x) => { x.disabled = true; });
      try {
        await call('forms.save', { form: Object.assign({}, f, patch), isNew: false });
        await loadForms();
        renderForms();
        toast(t(msg));
      } catch (e) { showErr(err, e); box.querySelectorAll('button').forEach((x) => { x.disabled = false; }); }
    };
    // Keep the very first date when an event is postponed more than once.
    const from = f.postponed ? (f.postponedFrom || '') : (f.startsAt || '');
    btns.append(
      b('a_postToNew', 'post-go', (e) => {
        if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(dt.value)) { showErr(err, t('e_need_date')); dt.focus(); return; }
        // A deadline that ran up to the old event day moves to the new event day.
        const oldDay = (f.startsAt || '').slice(0, 10), newDay = dt.value.slice(0, 10);
        const deadline = f.deadline && oldDay && f.deadline >= oldDay && f.deadline < newDay ? newDay : f.deadline;
        save({ startsAt: dt.value, when: wh.value.trim(), deadline: deadline, postponed: true, postponedFrom: from }, 'a_postponedOk');
      }),
      b('a_postTba', 'post-tba', () => save({ startsAt: '', when: '', postponed: true, postponedFrom: from }, 'a_postponedOk')),
      ...(f.postponed ? [b('a_unpost', '', () => save({ postponed: false, postponedFrom: '' }, 'a_unpostOk'))] : []),
      b('a_back', '', () => box.remove())
    );
    box.append(h, mkField('pp-date-' + f.slug, 'a_newDate', dt), mkField('pp-when-' + f.slug, 'a_newWhen', wh), hint, err, btns);
    li.insertBefore(box, li.firstChild);
    dt.focus();
  }

  function askToggle(f, li) {
    if (li.querySelector('.ask')) return;
    const opening = !f.open;
    const past = !!f.deadline && f.deadline < App.nowBaghdad().slice(0, 10);
    const box = document.createElement('div');
    box.className = 'ask' + (opening ? '' : ' stop');
    box.setAttribute('role', 'alertdialog');
    const p = document.createElement('p');
    p.textContent = !opening ? t('a_askClose') : past ? fill('a_askOpenPast', { d: f.deadline.split('-').reverse().join('/') }) : t('a_askOpen');
    const row = document.createElement('div'); row.className = 'row';
    const yes = document.createElement('button'); yes.type = 'button'; yes.className = 'btn sm ' + (opening ? 'open-btn' : 'stop-btn'); yes.textContent = t(opening ? 'a_yesOpen' : 'a_yesClose');
    const no = document.createElement('button'); no.type = 'button'; no.className = 'btn sm'; no.textContent = t('a_no');
    no.addEventListener('click', () => box.remove());
    yes.addEventListener('click', async () => {
      yes.disabled = no.disabled = true;
      try {
        // 'open' stays open past the deadline; 'auto' follows it.
        const status = opening ? (past ? 'open' : 'auto') : 'closed';
        await call('forms.save', { form: Object.assign({}, f, { status: status }), isNew: false });
        await loadForms();
        renderForms();
        toast(t(opening ? 'a_opened' : 'a_closedNow'));
      } catch (err) { toast(errMsg(err)); yes.disabled = no.disabled = false; }
    });
    row.append(yes, no);
    box.append(p, row);
    li.insertBefore(box, li.firstChild);
    yes.focus();
  }

  // A form whose event is over: started more than 12 hours ago, or (with no start time) past its deadline.
  function ended(f) {
    if (f.startsAt) { const ts = Date.parse(f.startsAt); return !isNaN(ts) && Date.now() - ts > 12 * 3600 * 1000; }
    return !!f.deadline && f.deadline < App.nowBaghdad().slice(0, 10);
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
      status: segVal($('fe-status')) === 'closed' ? 'closed' : ((forms.find((x) => x.slug === editing) || {}).status === 'open' ? 'open' : 'auto'),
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

  // QR panel: the registration link, or the self check-in code posted at the venue.
  let qrSlug = '', qrUrl = '', qrMode = 'reg';
  function showQR(f, url, mode) {
    qrSlug = f.slug; qrUrl = url; qrMode = mode;
    $('qrTitle').textContent = (mode === 'att' ? t('a_attQrTitle') + ' · ' : '') + oneLine(f.title);
    $('qrLink').textContent = url;
    $('qrOpen').href = url;
    $('qrOpen').hidden = mode === 'att';
    $('attRow').hidden = mode !== 'att';
    App.drawQR($('qrBox'), url, 240);
    $('qrPanel').hidden = false;
    $('qrPanel').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  function openQR(f) {
    $('qrNote').hidden = true;
    showQR(f, formUrl(f.slug), 'reg');
  }
  const attendUrl = (f) => siteUrl('attend?f=' + encodeURIComponent(f.slug) + '&t=' + encodeURIComponent(f.selfToken || ''));
  function openAttendQR(f) {
    const at = Date.parse(f.startsAt);
    const note = $('qrNote');
    if (isNaN(at)) note.textContent = t('a_attNoTime');
    else {
      const iso = (ms) => new Date(ms + 3 * 3600e3).toISOString().slice(0, 16) + '+03:00'; // Baghdad time
      const a = App.eventParts(iso(at - 3600e3)), b = App.eventParts(iso(at + 3 * 3600e3));
      note.textContent = fill('a_attNote', { from: a.day + ' ' + a.time, to: b.time });
    }
    note.hidden = false;
    showQR(f, attendUrl(f), 'att');
  }
  armed($('qrRotate'), async () => {
    const f = forms.find((x) => x.slug === qrSlug);
    if (!f) return;
    $('qrRotate').disabled = true;
    try {
      const res = await call('self.rotate', { form: f.slug });
      f.selfToken = res.selfToken;
      openAttendQR(f);
      toast(t('a_rotated'));
    } catch (err) { toast(errMsg(err)); }
    finally { $('qrRotate').disabled = false; }
  });

  // A4 poster with the check-in code, drawn here so it prints the same everywhere.
  $('qrPoster').addEventListener('click', async () => {
    const f = forms.find((x) => x.slug === qrSlug);
    if (!f) return;
    const tmp = document.createElement('div');
    App.drawQR(tmp, qrUrl, 760); // full size for print
    const qr = tmp.querySelector('canvas');
    if (!qr) return;
    try { await document.fonts.ready; } catch (e) { /* draw with what we have */ }
    const W = 1240, H = 1754, c = document.createElement('canvas');
    c.width = W; c.height = H;
    const x = c.getContext('2d');
    const NAVY = '#0b2a4f', GOLD = '#c19a3f', KUFI = '"Noto Kufi Arabic", "Readex Pro", sans-serif';
    x.fillStyle = '#fff'; x.fillRect(0, 0, W, H);
    x.fillStyle = NAVY; x.fillRect(0, 0, W, 230);
    x.fillStyle = GOLD; x.fillRect(0, 230, W, 8);
    x.direction = 'rtl'; x.textAlign = 'center'; x.textBaseline = 'middle';
    x.fillStyle = '#fff'; x.font = '700 54px ' + KUFI;
    x.fillText(App.orgName(), W / 2, 118);
    const wrap = (text, font, maxW) => {
      x.font = font;
      const out = [];
      String(text).split(/\n/).forEach((para) => {
        let line = '';
        para.split(/\s+/).forEach((w) => { const tryL = line ? line + ' ' + w : w; if (x.measureText(tryL).width > maxW && line) { out.push(line); line = w; } else line = tryL; });
        if (line) out.push(line);
      });
      return out;
    };
    let y = 330;
    x.fillStyle = NAVY;
    wrap(f.title, '700 50px ' + KUFI, W - 180).forEach((l) => { x.font = '700 50px ' + KUFI; x.fillText(l, W / 2, y); y += 78; });
    y += 30;
    x.fillStyle = '#1f7a4a'; x.font = '700 64px ' + KUFI; x.fillText(t('p_scan'), W / 2, y); y += 70;
    x.fillStyle = '#5d6876'; x.font = '500 34px ' + KUFI; x.fillText(t('p_sub'), W / 2, y); y += 60;
    const size = Math.min(760, H - y - 230);
    const qx = (W - size) / 2;
    x.fillStyle = '#fff'; x.strokeStyle = GOLD; x.lineWidth = 6;
    x.beginPath(); x.roundRect(qx - 40, y, size + 80, size + 80, 36); x.fill(); x.stroke();
    x.imageSmoothingEnabled = false;
    x.drawImage(qr, qx, y + 40, size, size);
    y += size + 80 + 70;
    x.fillStyle = NAVY; x.font = '600 34px ' + KUFI; x.fillText(t('p_time'), W / 2, y);
    const ev = App.eventParts(f.startsAt);
    if (ev) { x.fillStyle = '#5d6876'; x.font = '500 32px ' + KUFI; x.fillText(ev.day + ' ' + ev.date + (App.lang === 'en' ? ', ' : '، ') + ev.time, W / 2, y + 56); }
    x.fillStyle = GOLD; x.fillRect(0, H - 24, W, 24);
    const a = document.createElement('a');
    a.href = c.toDataURL('image/png');
    a.download = 'attendance-qr-' + f.slug + '.png';
    document.body.appendChild(a); a.click(); a.remove();
  });
  $('qrClose').addEventListener('click', () => { $('qrPanel').hidden = true; });
  $('qrCopy').addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(qrUrl); toast(t('copied')); }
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
    a.download = (qrMode === 'att' ? 'attendance-qr-' : 'qr-') + qrSlug + '.png';
    document.body.appendChild(a); a.click(); a.remove();
  });

  // ---------- WhatsApp ----------
  // International number for wa.me: Iraqi 07xxxxxxxxx becomes 9647xxxxxxxxx.
  function waNumber(phone) {
    let d = App.asciiDigits(phone).replace(/\D/g, '');
    if (d.startsWith('00')) d = d.slice(2);
    else if (/^07\d{9}$/.test(d)) d = '964' + d.slice(1);
    else if (/^7\d{9}$/.test(d)) d = '964' + d;
    return d.length >= 10 ? d : '';
  }
  const fill = (k, o) => t(k).replace(/\{(\w+)\}/g, (m, x) => (o[x] != null ? o[x] : m));
  const siteUrl = (path) => new URL(path, new URL('./', location.href)).href;

  // kind: 'remind' before the event, 'cert' after attending, 'promo' when a reserve gets a seat.
  function waText(r, f, kind) {
    const title = oneLine(f ? f.title : '');
    // r null: one text for everyone (broadcast list), without name or card code.
    const lines = [r ? fill('wa_hi', { name: r.name }) : t('wa_hiAll'), ''];
    if (kind === 'cert') {
      lines.push(fill('wa_thanks', { title: title }), fill('wa_cert', {}), siteUrl(r ? 'certificate?code=' + encodeURIComponent(r.code) : 'certificate'));
    } else if (kind === 'postpone') {
      lines.push(fill('wa_post', { title: title }));
      const ev = f && App.eventParts(f.startsAt);
      lines.push(ev ? fill('wa_postNew', { v: ev.day + ' ' + ev.date + '، ' + ev.time }) : t('wa_postTba'));
      if (ev && f.where) lines.push(fill('wa_where', { v: oneLine(f.where) }));
      if (r) lines.push(fill('wa_code', { v: r.code }));
    } else {
      lines.push(fill(kind === 'promo' ? 'wa_promo' : 'wa_remind', { title: title }));
      const ev = f && App.eventParts(f.startsAt);
      if (ev) lines.push(fill('wa_when', { v: ev.day + ' ' + ev.date + '، ' + ev.time }));
      else if (f && f.when) lines.push(fill('wa_when', { v: oneLine(f.when) }));
      if (f && f.where) lines.push(fill('wa_where', { v: oneLine(f.where) }));
      if (f && f.mapUrl) lines.push(fill('wa_map', { v: f.mapUrl }));
      if (r) lines.push(fill('wa_code', { v: r.code }));
    }
    lines.push('', App.orgName());
    return lines.join('\n');
  }
  function waLink(r, kind, label) {
    const n = waNumber(r.phone);
    if (!n) return null;
    const f = forms.find((x) => x.slug === regsSlug);
    const a = document.createElement('a');
    a.className = 'btn sm wa';
    a.target = '_blank';
    a.rel = 'noopener';
    a.href = 'https://wa.me/' + n + '?text=' + encodeURIComponent(waText(r, f, kind || (r.checkedIn ? 'cert' : f && f.postponed ? 'postpone' : 'remind')));
    a.textContent = label || t('a_wa');
    return a;
  }

  // Certificate as an image: drawn here, then the phone's share sheet (pick WhatsApp, then the person).
  // Ready images are kept, so the second tap shares straight away (phones only share right after a tap).
  const certFiles = new Map();
  const isPhone = () => /Android|iPhone|iPad|iPod/i.test(navigator.userAgent) || (navigator.maxTouchPoints > 1 && /Macintosh/.test(navigator.userAgent));
  async function shareCert(file, btn) {
    if (isPhone() && navigator.canShare && navigator.canShare({ files: [file] })) {
      try { await navigator.share({ files: [file] }); btn.textContent = t('a_certShare'); return; }
      catch (e) {
        if (e && e.name === 'AbortError') { btn.textContent = t('a_certShare'); return; }
        if (e && e.name === 'NotAllowedError') { btn.textContent = t('a_certShareNow'); return; } // needs a fresh tap
      }
    }
    const a = document.createElement('a');
    a.href = URL.createObjectURL(file); a.download = file.name;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 3000);
    btn.textContent = t('a_certShare');
    toast(t('a_certSaved'));
  }
  function certShareBtn(r) {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'btn sm cert-share'; b.textContent = t('a_certShare');
    b.addEventListener('click', async () => {
      const ready = certFiles.get(r.code);
      if (ready) { shareCert(ready, b); return; }
      b.disabled = true; b.textContent = t('a_certMaking');
      try {
        const res = await App.api({ action: 'cert', code: r.code, phone: r.phone });
        if (!res || !res.ok) {
          const m = { not_open: 'certNotOpen', not_attended: 'certNotAttended', not_found: 'certNotFound' };
          toast(t(m[res && res.error] || 'errServer'));
          b.textContent = t('a_certShare');
          return;
        }
        const cv = await window.CertDraw.draw(res);
        const blob = await new Promise((ok) => cv.toBlob(ok, 'image/png'));
        const file = new File([blob], 'certificate-' + res.code + '.png', { type: 'image/png' });
        certFiles.set(r.code, file);
        await shareCert(file, b);
      } catch (e) {
        toast(t(e instanceof TypeError ? 'errNet' : 'errServer'));
        b.textContent = t('a_certShare');
      } finally {
        b.disabled = false;
      }
    });
    return b;
  }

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
    setSeg($('regsView'), regsView);
    if (!$('waPanel').hidden) { if (waFor !== regsSlug) $('waPanel').hidden = true; else renderWa(); }
    $('regsWrap').classList.toggle('cards', regsView === 'cards');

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
      tr.className = r.checkedIn ? 'is-in' : r.reserve ? 'is-reserve' : '';
      const tdSeq = document.createElement('td'); tdSeq.textContent = r.seq; tdSeq.className = 'ltr c-seq';
      const tdSeat = document.createElement('td'); tdSeat.className = 'c-seat';
      const seat = document.createElement('span'); seat.className = 'seat' + (r.reserve ? ' reserve' : '');
      seat.textContent = t(r.reserve ? 'reserveLabel' : 'a_confirmed');
      tdSeat.appendChild(seat);
      tr.appendChild(tdSeq);
      if (hasCap) tr.appendChild(tdSeat);
      [[r.name, 'c-name'], [r.work, 'c-work'], [r.phone, 'ltr c-phone'], [r.code, 'ltr c-code']].forEach(([v, cls]) => {
        const td = document.createElement('td');
        td.textContent = v || '';
        td.className = cls;
        tr.appendChild(td);
      });
      const tdIn = document.createElement('td'); tdIn.className = 'c-in';
      const pill = document.createElement('button');
      pill.type = 'button';
      pill.className = 'in-pill no-print-btn' + (r.checkedIn ? ' yes' : '');
      pill.textContent = r.checkedIn ? t('a_attended') + ' ' + r.checkedIn.slice(11) : t('a_markIn');
      pill.title = r.checkedIn || '';
      pill.addEventListener('click', () => toggleIn(r, pill));
      tdIn.appendChild(pill);
      tr.appendChild(tdIn);
      const tdAct = document.createElement('td');
      tdAct.className = 'no-print c-act';
      const row = document.createElement('div'); row.className = 'row';
      const ed = document.createElement('button'); ed.type = 'button'; ed.className = 'btn sm'; ed.textContent = t('a_edit');
      ed.addEventListener('click', () => openRegEditor(r));
      const del = document.createElement('button'); del.type = 'button'; del.className = 'btn sm danger'; del.dataset.i18n = 'a_delete'; del.textContent = t('a_delete');
      armed(del, () => deleteReg(r));
      const wa = r.reserve && !r.checkedIn ? null : waLink(r); // no reminder to someone without a seat
      if (wa) row.append(wa);
      if (r.checkedIn) row.append(certShareBtn(r));
      row.append(ed, del);
      tdAct.appendChild(row);
      tr.appendChild(tdAct);
      tb.appendChild(tr);
    });
    renderSummary();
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
    const wasReserve = new Set(regs.filter((x) => x.reserve).map((x) => x.code));
    try {
      await call('regs.delete', { form: regsSlug, code: r.code });
      await loadRegs(); // ranks shift: the first reserve may now have a seat
      toast(t('a_regDeleted'));
      showPromoted(regs.filter((x) => wasReserve.has(x.code) && !x.reserve));
    } catch (err) { toast(errMsg(err)); }
  }

  function showPromoted(list) {
    const box = $('promoNote');
    box.hidden = !list.length;
    if (!list.length) return;
    $('promoText').textContent = t('a_promoted') + ' ' + list.map((x) => x.name).join('، ');
    const btns = $('promoBtns');
    btns.textContent = '';
    list.forEach((x) => { const a = waLink(x, 'promo', fill('a_tellWa', { name: x.name })); if (a) btns.appendChild(a); });
  }

  $('regsForm').addEventListener('change', (e) => { regsSlug = e.target.value; ss.set('admin-form', regsSlug); $('doorForm').value = regsSlug; closeRegEditor(); $('promoNote').hidden = true; $('sumPanel').hidden = true; loadRegs(); });
  $('regsSearch').addEventListener('input', renderRegs);
  // Table by default; cards if the admin picks them (remembered on this device).
  $('regsView').addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    regsView = b.dataset.v;
    App.store.set('regs-view', regsView);
    renderRegs();
  });
  $('regsFilter').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) { filter = b.dataset.v; renderRegs(); } });

  // ---------- summary ----------
  function renderSummary() {
    if ($('sumPanel').hidden) return;
    const f = forms.find((x) => x.slug === regsSlug) || {};
    const n = regs.length, att = regs.filter((r) => r.checkedIn).length;
    const confirmed = regs.filter((r) => !r.reserve).length;
    const pct = n ? Math.round(att * 100 / n) : 0;
    const items = [['a_registered', n, 'blue'], ['a_attended', att, 'ok'], ['a_absent', n - att, 'err'], ['a_pct', pct + '%', 'teal']];
    if (f.capacity) items.splice(1, 0, ['reserveLabel', n - confirmed, n > confirmed ? 'warn' : '']);
    const box = $('sumTiles');
    box.textContent = '';
    items.forEach(([label, num, cls]) => {
      const d = document.createElement('div'); d.className = 'tile' + (cls ? ' ' + cls : '');
      const s1 = document.createElement('span'); s1.className = 'num'; s1.textContent = num;
      const s2 = document.createElement('span'); s2.textContent = t(label);
      d.append(s1, s2); box.appendChild(d);
    });

    // Workplaces: same name written with different spacing counts once.
    const groups = new Map();
    regs.forEach((r) => {
      const k = String(r.work || '').trim().replace(/\s+/g, ' ').replace(/[أإآ]/g, 'ا').replace(/ة$/, 'ه').toLowerCase();
      if (!k) return;
      const g = groups.get(k) || { name: String(r.work).trim(), reg: 0, att: 0 };
      g.reg++; if (r.checkedIn) g.att++;
      groups.set(k, g);
    });
    const tb = $('sumWork');
    tb.textContent = '';
    [...groups.values()].sort((a, b) => b.att - a.att || b.reg - a.reg).slice(0, 15).forEach((g) => {
      const tr = document.createElement('tr');
      [g.name, g.reg, g.att].forEach((v) => { const td = document.createElement('td'); td.textContent = v; tr.appendChild(td); });
      tb.appendChild(tr);
    });

    // Arrivals in 15-minute slots.
    const slots = new Map();
    regs.forEach((r) => {
      const m = /(\d{2}):(\d{2})$/.exec(r.checkedIn || '');
      if (!m) return;
      const k = m[1] + ':' + String(Math.floor(+m[2] / 15) * 15).padStart(2, '0');
      slots.set(k, (slots.get(k) || 0) + 1);
    });
    const keys = [...slots.keys()].sort();
    const max = Math.max(1, ...slots.values());
    const ul = $('sumBars');
    ul.textContent = '';
    keys.forEach((k) => {
      const li = document.createElement('li');
      const tm = document.createElement('time'); tm.textContent = k;
      const bar = document.createElement('div'); bar.className = 'meter';
      const fillEl = document.createElement('span'); fillEl.style.width = (slots.get(k) * 100 / max) + '%';
      bar.appendChild(fillEl);
      const b = document.createElement('b'); b.textContent = slots.get(k);
      li.append(tm, bar, b);
      ul.appendChild(li);
    });
    $('sumBarsEmpty').hidden = keys.length > 0;
  }
  $('sumBtn').addEventListener('click', () => {
    const p = $('sumPanel');
    p.hidden = !p.hidden;
    renderSummary();
    if (!p.hidden) p.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
  $('sumClose').addEventListener('click', () => { $('sumPanel').hidden = true; });

  // ---------- WhatsApp to everyone: one by one, or a contacts file for a broadcast list ----------
  let waKind = '', waIdx = 0, waFor = '';
  const waForm = () => forms.find((x) => x.slug === regsSlug);
  const waSentKey = () => 'wa-sent-' + regsSlug + '-' + waKind;
  const waSent = () => { try { return new Set(JSON.parse(App.store.get(waSentKey()) || '[]')); } catch (e) { return new Set(); } };
  function waAudience() {
    const seated = regs.filter((r) => !r.reserve || r.checkedIn);
    if (waKind === 'cert') return regs.filter((r) => r.checkedIn);
    if (waKind === 'postpone') return seated;
    return seated.filter((r) => !r.checkedIn);
  }
  function waDefaultKind() {
    const f = waForm();
    if (regs.some((r) => r.checkedIn)) return 'cert';
    return f && f.postponed ? 'postpone' : 'remind';
  }
  function renderWa() {
    const f = waForm();
    $('waKind').querySelector('[data-v="postpone"]').hidden = !(f && f.postponed);
    if (waKind === 'postpone' && !(f && f.postponed)) waKind = 'remind';
    setSeg($('waKind'), waKind);
    const all = waAudience();
    const list = all.filter((r) => waNumber(r.phone));
    const bad = all.length - list.length;
    $('waWho').textContent = fill({ remind: 'a_whoRemind', postpone: 'a_whoPost', cert: 'a_whoCert' }[waKind], { n: list.length }) + (bad ? ' ' + fill('a_whoBad', { n: bad }) : '');
    $('waVcf').textContent = fill('a_vcf', { n: list.length });
    $('waVcf').disabled = !list.length;
    const sent = waSent();
    if (waIdx >= list.length) waIdx = list.length;
    const done = !list.length || waIdx >= list.length;
    $('waStep').hidden = done;
    $('waDone').hidden = !done;
    $('waReset').hidden = !sent.size && !waIdx;
    if (done) {
      $('waDoneT').textContent = list.length ? fill('a_allSent', { n: list.length }) : t('a_noneToSend');
      return;
    }
    const r = list[waIdx];
    $('waPos').textContent = fill('a_pos', { i: waIdx + 1, n: list.length });
    $('waBar').style.width = (waIdx * 100 / list.length) + '%';
    $('waName').textContent = r.name;
    $('waPhone').textContent = r.phone + (sent.has(r.code) ? ' · ' + t('a_sentTag') : '');
    $('waSend').href = 'https://wa.me/' + waNumber(r.phone) + '?text=' + encodeURIComponent(waText(r, f, waKind));
    $('waSend').textContent = fill('a_sendTo', { name: r.name.split(/\s+/)[0] });
    $('waPrev').disabled = waIdx === 0;
  }
  // Start at the first person not sent yet.
  function waStart() {
    const sent = waSent();
    const list = waAudience().filter((r) => waNumber(r.phone));
    const i = list.findIndex((r) => !sent.has(r.code));
    waIdx = i === -1 ? list.length : i;
    renderWa();
  }
  $('waAllBtn').addEventListener('click', () => {
    const p = $('waPanel');
    p.hidden = !p.hidden;
    if (p.hidden) return;
    waFor = regsSlug;
    waKind = waDefaultKind();
    waStart();
    p.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
  $('waClose').addEventListener('click', () => { $('waPanel').hidden = true; });
  $('waKind').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) { waKind = b.dataset.v; waStart(); } });
  $('waSend').addEventListener('click', () => {
    const list = waAudience().filter((r) => waNumber(r.phone));
    const r = list[waIdx];
    if (!r) return;
    const sent = waSent(); sent.add(r.code);
    App.store.set(waSentKey(), JSON.stringify([...sent]));
    setTimeout(() => { waIdx++; renderWa(); }, 400); // WhatsApp opens first, the next person waits here
  });
  $('waSkip').addEventListener('click', () => { waIdx++; renderWa(); });
  $('waPrev').addEventListener('click', () => { if (waIdx > 0) { waIdx--; renderWa(); } });
  $('waReset').addEventListener('click', () => { App.store.del(waSentKey()); waIdx = 0; renderWa(); });

  $('waVcf').addEventListener('click', () => {
    const f = waForm();
    const esc = (s) => String(s || '').replace(/[\\,;]/g, (m) => '\\' + m).replace(/\n/g, ' ');
    const cards = waAudience().filter((r) => waNumber(r.phone)).map((r) => [
      'BEGIN:VCARD', 'VERSION:3.0', 'FN:' + esc(r.name), 'N:;' + esc(r.name) + ';;;',
      'TEL;TYPE=CELL:+' + waNumber(r.phone), r.work ? 'ORG:' + esc(r.work) : '', 'NOTE:' + esc(r.code), 'END:VCARD'
    ].filter(Boolean).join('\r\n'));
    const blob = new Blob([cards.join('\r\n') + '\r\n'], { type: 'text/vcard;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'contacts-' + (f ? f.slug : 'list') + '.vcf';
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  });
  $('waCopy').addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(waText(null, waForm(), waKind)); toast(t('copied')); }
    catch (e) { toast(t('a_copyFail')); }
  });

  // ---------- Excel (.xlsx built here: a stored zip of a few XML files) ----------
  const CRC = (() => { const tb = new Uint32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; tb[n] = c >>> 0; } return tb; })();
  function crc32(b) { let c = 0xFFFFFFFF; for (let i = 0; i < b.length; i++) c = CRC[(c ^ b[i]) & 0xFF] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; }
  function zip(files) {
    const enc = new TextEncoder(), parts = [], dir = [];
    let off = 0;
    const d = new Date();
    const dosT = (d.getHours() << 11) | (d.getMinutes() << 5) | (d.getSeconds() >> 1);
    const dosD = ((d.getFullYear() - 1980) << 9) | ((d.getMonth() + 1) << 5) | d.getDate();
    files.forEach(([name, text]) => {
      const nm = enc.encode(name), data = enc.encode(text), crc = crc32(data);
      const h = new DataView(new ArrayBuffer(30));
      [[0, 0x04034b50, 4], [4, 20, 2], [6, 0x0800, 2], [8, 0, 2], [10, dosT, 2], [12, dosD, 2], [14, crc, 4], [18, data.length, 4], [22, data.length, 4], [26, nm.length, 2], [28, 0, 2]]
        .forEach(([o, v, n]) => (n === 4 ? h.setUint32(o, v, true) : h.setUint16(o, v, true)));
      const c = new DataView(new ArrayBuffer(46));
      [[0, 0x02014b50, 4], [4, 20, 2], [6, 20, 2], [8, 0x0800, 2], [10, 0, 2], [12, dosT, 2], [14, dosD, 2], [16, crc, 4], [20, data.length, 4], [24, data.length, 4], [28, nm.length, 2], [30, 0, 2], [32, 0, 2], [34, 0, 2], [36, 0, 2], [38, 0, 4], [42, off, 4]]
        .forEach(([o, v, n]) => (n === 4 ? c.setUint32(o, v, true) : c.setUint16(o, v, true)));
      parts.push(h, nm, data);
      dir.push(c, nm);
      off += 30 + nm.length + data.length;
    });
    const size = dir.reduce((s, x) => s + x.byteLength, 0);
    const e = new DataView(new ArrayBuffer(22));
    [[0, 0x06054b50, 4], [4, 0, 2], [6, 0, 2], [8, files.length, 2], [10, files.length, 2], [12, size, 4], [16, off, 4], [20, 0, 2]]
      .forEach(([o, v, n]) => (n === 4 ? e.setUint32(o, v, true) : e.setUint16(o, v, true)));
    return new Blob(parts.concat(dir, [e]), { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
  }
  const xmlEsc = (v) => String(v).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '');
  function xlsx(rows, widths, rtl) {
    const col = (i) => (i >= 26 ? String.fromCharCode(64 + Math.floor(i / 26)) : '') + String.fromCharCode(65 + (i % 26));
    const sheetRows = rows.map((r, ri) => '<row r="' + (ri + 1) + '">' + r.map((v, ci) => {
      const ref = col(ci) + (ri + 1), st = ri === 0 ? ' s="1"' : '';
      if (typeof v === 'number') return '<c r="' + ref + '"' + st + '><v>' + v + '</v></c>';
      return '<c r="' + ref + '" t="inlineStr"' + st + '><is><t xml:space="preserve">' + xmlEsc(v == null ? '' : v) + '</t></is></c>';
    }).join('') + '</row>').join('');
    const ns = 'xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"';
    const rel = 'http://schemas.openxmlformats.org/officeDocument/2006/relationships';
    return zip([
      ['[Content_Types].xml', '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/></Types>'],
      ['_rels/.rels', '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="' + rel + '/officeDocument" Target="xl/workbook.xml"/></Relationships>'],
      ['xl/workbook.xml', '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><workbook ' + ns + ' xmlns:r="' + rel + '"><sheets><sheet name="Sheet1" sheetId="1" r:id="rId1"/></sheets></workbook>'],
      ['xl/_rels/workbook.xml.rels', '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="' + rel + '/worksheet" Target="worksheets/sheet1.xml"/><Relationship Id="rId2" Type="' + rel + '/styles" Target="styles.xml"/></Relationships>'],
      ['xl/styles.xml', '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><styleSheet ' + ns + '><fonts count="2"><font><sz val="11"/><name val="Arial"/></font><font><b/><sz val="11"/><name val="Arial"/></font></fonts><fills count="2"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill></fills><borders count="1"><border/></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="2"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/><xf numFmtId="0" fontId="1" fillId="0" borderId="0" xfId="0" applyFont="1"/></cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>'],
      ['xl/worksheets/sheet1.xml', '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><worksheet ' + ns + '><sheetViews><sheetView workbookViewId="0"' + (rtl ? ' rightToLeft="1"' : '') + '><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews><cols>' +
        widths.map((w, i) => '<col min="' + (i + 1) + '" max="' + (i + 1) + '" width="' + w + '" customWidth="1"/>').join('') + '</cols><sheetData>' + sheetRows + '</sheetData></worksheet>']
    ]);
  }
  $('xlsxBtn').addEventListener('click', () => {
    const head = [t('a_seq'), t('a_seatStatus'), t('colCode'), t('name'), t('work'), t('phone'), t('email'), t('colTime'), t('a_attendance')];
    const rows = [head].concat(regs.map((r) => [Number(r.seq) || '', t(r.reserve ? 'reserveLabel' : 'a_confirmed'), r.code, r.name, r.work, r.phone, r.email, r.time, r.checkedIn]));
    const a = document.createElement('a');
    a.href = URL.createObjectURL(xlsx(rows, [8, 10, 20, 28, 28, 16, 26, 18, 18], App.lang === 'ar'));
    a.download = regsSlug + '-' + new Date().toISOString().slice(0, 10) + '.xlsx';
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
    const n = regs.length, att = regs.filter((r) => r.checkedIn).length;
    const pct = n ? Math.round(att * 100 / n) : 0;
    $('doorReg').textContent = n;
    $('doorIn').textContent = att;
    $('doorPct').textContent = pct + '%';
    $('doorBar').style.width = pct + '%';
    renderHits();
  }

  // Door search: a name, phone or part of a code lists matches to check in with one tap.
  const looksLikeCode = (v) => /^[A-Z]+-\d{4}-\d+$/.test(v);
  function doorMatches() {
    const raw = App.asciiDigits($('door-code').value).trim();
    if (raw.length < 2 || looksLikeCode(raw.toUpperCase())) return [];
    const q = raw.toLowerCase(), qd = raw.replace(/\D/g, '');
    return regs.filter((r) => String(r.name || '').toLowerCase().includes(q) || String(r.code || '').toLowerCase().includes(q) ||
      (qd.length >= 4 && String(r.phone || '').replace(/\D/g, '').includes(qd))).slice(0, 8);
  }
  function renderHits() {
    const ul = $('doorHits');
    const list = doorMatches();
    ul.textContent = '';
    ul.hidden = !list.length;
    list.forEach((r) => {
      const li = document.createElement('li');
      const who = document.createElement('div'); who.className = 'who';
      const b = document.createElement('b'); b.textContent = r.name;
      const sm = document.createElement('small'); sm.textContent = [r.work, r.code].filter(Boolean).join(' · ');
      who.append(b, sm);
      li.appendChild(who);
      if (r.checkedIn) {
        const tag = document.createElement('span'); tag.className = 'done-tag'; tag.textContent = t('a_attended') + ' ' + r.checkedIn.slice(11);
        li.appendChild(tag);
      } else {
        const go = document.createElement('button'); go.type = 'button'; go.className = 'btn sm dark'; go.textContent = t('a_checkin');
        go.addEventListener('click', () => { $('door-code').value = ''; checkin(r.code); renderHits(); $('door-code').focus(); });
        li.appendChild(go);
      }
      ul.appendChild(li);
    });
  }
  $('door-code').addEventListener('input', renderHits);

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
    let v = $('door-code').value;
    const code = App.asciiDigits(v).trim().toUpperCase();
    if (!regs.some((r) => r.code === code) && !looksLikeCode(code)) {
      // A name or phone: check in only when it points to one person; otherwise the list stays to pick from.
      const list = doorMatches();
      if (list.length !== 1) { renderHits(); return; }
      v = list[0].code;
    }
    $('door-code').value = '';
    checkin(v);
    renderHits();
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
    $('door-code').value = '';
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
