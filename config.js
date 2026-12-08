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
      title: "حقوق الإنسان .. في فكر العلامة الوائلي\nومناهضته للعنف ضد المرأة",
      subtitle: 'ندوة حوارية',
      deadline: '2026-12-10',
      status: 'auto',
      when: 'الساعة 3:00 من عصر يوم الخميس ١٠ . ١٢ . ٢٠٢٦',
      where: 'على حدائق وأروقة متحف الوائلي\nالكائن في مدينة الكاظمية',
      details: "... 《 دعوة حضور ندوة 》 ...\n\nتتشرف ؛\n{ مؤسسة الوائلي الفكرية }\nومركز الوائلي للفكر والحوار\n\nوبالتعاون مع :\n[ متحف العلامة الدكتور الوائلي ]\nقسم الشؤون الثقافية والسياحية\nفي أمانة بغداد\n\nبدعوتكم ؛ لحضور الندوة الموسومة :\n\n《 حقوق الإنسان .. في فكر العلامة الوائلي\nومناهضته للعنف ضد المرأة 》\n\nتزامناً مع حلول مناسبتي :\nاليوم العالمي لإعلان حقوق الإنسان\nوحملة الـ ١٦ يوماً\nلمناهضة العنف ضد المرأة\nفي الـ ١٠ من كانون الأول\n\nوالتي\nسيحاضر فيها كلٌّ من :\n\nالدكتور وائل الطائي\nسبط الشيخ الوائلي\nرئيس مركز الوائلي للفكر والحوار\n\nو\nالدكتورة يسرى العلاق\nمدير عام الدائرة الوطنية للمرأة العراقية في الأمانة العامة لمجلس الوزراء\n\nوييسر الندوة :\nالأكاديمية والإعلامية\nالدكتورة ندى العابدي\n\nوذلك في الساعة 3:00 من عصر يوم الخميس ١٠ . ١٢ . ٢٠٢٦\nعلى حدائق وأروقة متحف الوائلي\nالكائن في مدينة الكاظمية\nوالمبينة خريطته في موقع اللوكيشن\n👇🏻👇🏻👇🏻\nhttps://maps.app.goo.gl/MuXchdjGgAaxHcPz7?g_st=ac\n\nوينتظركم في الندوة :\n🔸️ معرض صوري على هامش الندوة\n🔸️ توزيع مطبوع للشيخ الوائلي\n🔸️ توزيع شهادات مشاركة للحضور\n🔸️ جولة ميدانية في أجنحة المتحف\n\nولتأكيد حضوركم\nيرجى تأكيد اسمكم في الرابط أدناه👇🏻\nhttps://sakran707.github.io/waeli/human-rights-2026\n\nبيت الوائلي ،، بيتكم جميعاً\n\n.. حضوركم ؛ تعزيز للحقوق ولإحقاقها ..\n\nوالدعوة .. عامة",
      codePrefix: 'WAELI',
      startsAt: '2026-12-10T15:00+03:00',
      certOccasion: 'تزامناً مع حلول مناسبتي :\nاليوم العالمي لإعلان حقوق الإنسان\nوحملة الـ ١٦ يوماً\nلمناهضة العنف ضد المرأة',
      mapUrl: 'https://maps.app.goo.gl/MuXchdjGgAaxHcPz7?g_st=ac'
    }
  ]
};
