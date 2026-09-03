// Patient-facing Arabic translations for OncoSein
// Focus on patient education, consent, and basic information

export const arTranslations = {
  app: {
    title: 'كاشف الصدر',
    subtitle: 'دليل الرعاية السريرية الاستشارية',
  },
  patient: {
    age: 'العمر',
    sex: 'الجنس',
    female: 'أنثى',
    male: 'ذكر',
    history: 'التاريخ الطبي',
    familyHistory: 'تاريخ عائلي',
  },
  assessment: {
    title: 'التقييم الاكلينيكي',
    stage: 'المرحلة',
    subtype: 'النوع الجزيئي',
    grade: 'الدرجة',
    nodes: 'الغدد الليمفاوية',
    her2: 'حالة HER2',
    brca: 'اختبار BRCA',
  },
  subtypes: {
    luminal_a: 'لومينال A',
    luminal_b: 'لومينال B',
    her2: 'HER2 الموجب',
    triple_negative: 'ثلاثي السلبي',
  },
  treatment: {
    surgery: 'الجراحة',
    chemotherapy: 'الكيمياوي',
    radiotherapy: 'العلاج الإشعاعي',
    hormone: 'العلاج الهرموني',
    targeted: 'العلاج الموجه',
    immunotherapy: 'العلاج المناعي',
  },
  education: {
    whatIsBreastCancer: 'ما هو سرطان الثدي؟',
    breastCancerDesc: 'سرطان الثدي هو نمو غير طبيعي ينمو في خلايا الثدي. يمكن أن يبدأ في قنات الحليب أو قناوات الحلب اللمفاوية.',
    earlyDetection: 'الكشف المبكر',
    earlyDetectionDesc: 'الكشف المبكر يزيد من فرص الشفاء. الفحص الذاتي هو أفضل طريقة للكشف.',
    screening: 'الفحص الشاخصي',
    screeningDesc: 'يوصى بالفحص الشاخصي بالأشعة السنوي الماموغرافي البداية من عمر 40 سنة.',
    treatmentOptions: 'خيارات العلاج',
    treatmentDesc: 'يتوقف علاج سرطان الثدي على المرحلة والنوع الجزيئي. قد يشمل الجراحة، الكيمياوي، العلاج الإشعاعي، والعلاج الهرموني.',
    sideEffects: 'الآثار الجانبية',
    sideEffectsDesc: 'قد تحدث العلاجات آثاراً جانبية. يتم التحكم في الآثار الشائعة بالتعاون مع الفريق الطبي.',
    followUp: 'المتابعة بعد العلاج',
    followUpDesc: 'المتابعة بعد العلاج ضرورية للكشف عن التكرار أو النقل. تتضمن فحصات دورية والتصوير الشاخص.',
    support: 'الدعم النفسي',
    supportDesc: 'الدعم النفسي والاجتماعي مهم جداً. يوجد فرق دعم ومراكز تثعيف المريضات.',
  },
  disclaimer: {
    title: 'إخلاء مسؤولية',
    body: 'هذا التطبيق هو أداة مساعدة للقرارات الطبية. لا يستبدل التشخيص الطبي. يجب مناقشة جميع القرارات العلاجية مع الفريق الطبي.',
  },
  common: {
    save: 'حفظ',
    cancel: 'إلغاء',
    next: 'التالي',
    back: 'السابق',
    close: 'إغلاق',
    print: 'طباعة',
    share: 'مشاركة',
    search: 'بحث',
    loading: 'جاري التحميل...',
    error: 'خطأ',
    success: 'نجاح',
    warning: 'تحذير',
    info: 'معلومات',
  },
};

export type ArTranslationKey = keyof typeof arTranslations;
