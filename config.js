// Site settings. Forms and registrations live in the Supabase database.
window.SITE_CONFIG = {
  // Supabase project (Project Settings → API). The publishable/anon key is meant to be public.
  // Leave both empty to run in demo mode (uses demoForms below, saves in this browser only).
  supabaseUrl: 'https://mpoijakbiigjlorltqup.supabase.co',
  supabaseKey: 'sb_publishable_juK48g3ZjHqbZ622oDAjNQ_rJbs0qha',

  org: { ar: 'مؤسسة الوائلي الفكرية', en: 'Al-Waely Intellectual Foundation' },
  homeUrl: '',          // the organization's main website; empty hides the "Home" crumb link
  logo: 'assets/logo.jpg', // used when no logo link is set in the admin settings

  // Demo only. Mirrors the seed form in supabase/schema.sql.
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
