// Site settings. Forms themselves live in the "Forms" sheet of the Google Sheet.
window.SITE_CONFIG = {
  // Web app URL from Apps Script (Deploy → Web app, ends with /exec).
  // Leave empty to run in demo mode (uses demoForms below, saves in this browser only).
  scriptUrl: 'https://script.google.com/macros/s/AKfycbwIVt0FtOGNAemn8L8xn0IEfF8JJW77Ssd3yChinZc1i-I5TQzOgdKMCf35-WLSqgAiSQ/exec',

  org: { ar: 'مؤسسة الوائلي الفكرية', en: 'Al-Waeli Intellectual Foundation' },
  homeUrl: '',          // the organization's main website; empty hides the "Home" crumb link
  logo: '',             // e.g. 'assets/logo.png'; empty shows the name only

  // Demo only. Mirrors SEED_FORM in apps-script/Code.gs.
  demoForms: [
    {
      slug: 'human-rights-2026',
      title: 'حقوق الإنسان في فكر العلامة الوائلي\nومناهضته للعنف ضد المرأة',
      subtitle: 'ندوة حوارية',
      deadline: '2026-12-10',
      status: 'auto',
      when: 'الساعة 3:00 من عصر يوم الخميس ١٠ . ١٢ . ٢٠٢٦',
      where: 'على حدائق وأروقة متحف الوائلي\nالكائن في مدينة الكاظمية',
      details: [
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
      codePrefix: 'WAELI'
    }
  ]
};
