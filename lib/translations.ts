import type { Lang } from "./i18n";
import type { ContactValidationMessages } from "./contact-form";
import { defaultContactValidationMessages } from "./contact-form";
import {
  personal as enPersonal,
  skills as enSkills,
  experience as enExperience,
  projects as enProjects,
  education as enEducation,
  certifications as enCertifications,
  navSections as enNav,
  type SkillGroup,
  type Experience,
  type Project,
  type Education,
  type Certification,
  type CertificationCategory,
} from "./content";

type Personal = { [K in keyof typeof enPersonal]: typeof enPersonal[K] extends string ? string : typeof enPersonal[K] };
type NavSection = { id: string; label: string };

export type UI = {
  about: { eyebrow: string; title: string };
  experience: { eyebrow: string; title: string };
  projects: {
    eyebrow: string;
    title: string;
    desc: string;
    filters: { all: string; published: string; enterprise: string };
    inspect: string;
    close: string;
    highlightsLabel: string;
    architectureLabel: string;
    storeLinksLabel: string;
    internalApp: string;
    copyLink: string;
    linkCopied: string;
  };
  education: { eyebrow: string; title: string };
  certifications: {
    eyebrow: string;
    title: string;
    desc: string;
    issued: string;
    credentialId: string;
    skills: string;
    categories: Record<CertificationCategory, string>;
    allFilter: string;
    showAll: string;
    showLess: string;
    copied: string;
    copyId: string;
  };
  contact: {
    eyebrow: string;
    title: string;
    desc: string;
    sendMessage: string;
    sendMessageDesc: string;
    fields: { name: string; email: string; subject: string; message: string };
    placeholders: { name: string; email: string; subject: string; message: string };
    send: string;
    sending: string;
    sent: string;
    sentDesc: string;
    sendAnother: string;
    sendError: string;
    directEmailPrompt: string;
    emailCopied: string;
    validation: ContactValidationMessages;
    fieldsReady: string;
    minCharsHint: string;
    verified: string;
  };
  resumeModal: { title: string; download: string; openTab: string; close: string };
  palette: {
    open: string; label: string; placeholder: string; empty: string;
    previewResume: string; copyEmail: string; emailCopied: string;
    groups: { sections: string; projects: string; actions: string; preferences: string };
    hints: { navigate: string; select: string; close: string };
  };
  theme: { label: string; system: string; light: string; dark: string };
  footer: { privacy: string; terms: string; backToTop: string };
  notFound: { title: string; desc: string; home: string; contact: string };
  nav: { resume: string; downloadResume: string };
  hero: {
    viewProjects: string;
    resume: string;
    sayHello: string;
  };
  about_spec: {
    base: string; focus: string; experience: string;
    platforms: string; status: string; available: string;
    focusVal: string; expVal: string; platformsVal: string;
  };
  featured: string;
};

export type Translations = {
  personal: Personal;
  skills: SkillGroup[];
  experience: Experience[];
  projects: Project[];
  education: Education[];
  certifications: Certification[];
  navSections: NavSection[];
  ui: UI;
};

const ar: Translations = {
  personal: {
    ...enPersonal,
    location: "دبي، الإمارات",
    title: "مطوّر تطبيقات الجوال",
    subtitle: "Flutter و Dart · Android و iOS",
    tagline:
      "أطوّر تطبيقات Flutter إنتاجية لنظامي iOS وAndroid — من ترحيل تطبيق أصلي خلال 30 يوماً عبر 3 دول إلى إطلاقات تجاوزت 10 آلاف تحميل في اليابان والإمارات.",
    bio: "أكثر من 3 سنوات في بناء تطبيقات جوال عالية الأداء باستخدام Flutter وDart. خبرة قوية في المعمارية النظيفة وإدارة الحالة وأتمتة CI/CD وتكامل الـ APIs الآمنة وتحسين الأداء. سجل حافل بتطبيقات خالية من الأعطال وجاهزة للإنتاج مع أوقات تحميل سريعة ونشر فعّال. خبرة في العمل ضمن فرق متعددة، وبناء أنظمة في الوقت الفعلي، وإطلاق تطبيقات على Google Play وApp Store.",
  },

  skills: [
    { group: "اللغات والأطر", items: ["Flutter", "Dart", "Android", "iOS"] },
    { group: "إدارة الحالة", items: ["BLoC", "GetX", "Provider", "Riverpod"] },
    { group: "المعمارية", items: ["Clean Architecture", "MVVM", "MVC", "SOLID Principles"] },
    {
      group: "قواعد البيانات والـ APIs",
      items: ["Firebase", "Firestore", "Hive", "REST APIs", "Swagger", "Postman"],
    },
    {
      group: "التكاملات",
      items: ["Google Maps", "Stripe", "Payment Gateways", "Branch.io", "AppsFlyer", "Bugsnag", "OpenStreet"],
    },
    {
      group: "CI/CD والأدوات",
      items: [
        "CI/CD", "Shorebird", "Codemagic", "Git", "GitHub", "GitLab", "Bitbucket",
        "App Store Connect", "Google Play Console", "Android Studio", "VS Code", "Xcode",
      ],
    },
    {
      group: "الذكاء الاصطناعي",
      items: ["Claude Code", "OpenAI Codex", "Open Code", "Antigravity", "Ollama"],
    },
  ],

  experience: [
    {
      company: "Marhaba Group of Companies | Marhaba Auctions",
      location: "دبي، الإمارات · حضوري",
      role: "مطوّر Flutter | سير عمل ذكاء اصطناعي",
      duration: "مارس 2026 - الحاضر",
      description: [
        "قاد ترحيل تطبيق Android (Kotlin) وiOS (Swift) إلى Flutter لشركة M1 Shipping، منصة لوجستية للمركبات تعمل في الإمارات وعُمان والعراق، مع تسليم المشروع كاملًا في 30 يومًا.",
        "صمّم وطبّق معمارية نظيفة قابلة للتوسع عبر طبقات العرض والمجال والبيانات، لتطبيق غني بالميزات بنيات ثنائية النكهة للإمارات والعراق من قاعدة كود واحدة.",
        "نفّذ المصادقة الكاملة وتتبع الشحنات والمركبات وسير عمل المالية ومنطق الأسعار والشروط وتدفق بيع السيارة مع بحث VIN وقوائم قابلة للمشاركة.",
        "طبّق الترقيم والبحث والفرز والتصفية عبر الوحدات، مع هويات تطبيقية وأصول ومنطق أعمال خاص بكل سوق.",
        "أرسى أساسًا متينًا باستخدام BLoC وDio وGetIt وgo_router مع مصادقة قائمة على الرمز وتبديل البيئات ومعالجة منظمة للأخطاء وتعريب ARB للعربية والكردية والباشتو والفارسية والجورجية والإنجليزية مع دعم RTL/LTR كامل.",
        "قاد سير عمل مُعزَّزًا بالذكاء الاصطناعي باستخدام Claude Code وتحليل متعدد الوكلاء وتوليد Codex ونماذج Ollama السحابية لتسريع التسليم وتحسين جودة الكود.",
        "تولّى التخطيط وتصميم الأنظمة والمعمارية والتنفيذ لضمان قابلية التوسع والصيانة عبر أسواق متعددة.",
      ],
    },
    {
      company: "JIITAK Inc",
      location: "فوكوكا، اليابان",
      role: "مطوّر Flutter",
      duration: "يناير 2024 - أكتوبر 2025",
      description: [
        "طوّر تطبيقات Flutter عالية الأداء لعملاء يابانيين بمعدل 99% جلسات خالية من الأعطال وأوقات تحميل أسرع بنسبة 40% عبر تحسين الكود والأصول.",
        "طبّق تحديثات OTA عبر Shorebird، محققًا انخفاضًا بنسبة 95% في وقت تسليم الإصدارات.",
        "قاد تطوير نظام فحص عقاري بزاوية 360°، مما حسّن دقة التقارير بنسبة 45% وقلّص وقت حل النزاعات بنسبة 30%.",
        "أعاد بناء تطبيق إنتاجي قديم من الصفر باستخدام أفضل ممارسات Flutter الحديثة، محققًا استقرارًا بنسبة 99%.",
        "دمج إشعارات Push وAppsFlyer وBranch.io والروابط العميقة لتعزيز التتبع وتفاعل المستخدم.",
        "حافظ على معمارية كود نظيفة ومعيارية (MVC، MVVM، Clean Architecture)، مما قلّص تكرار الكود وحسّن سرعة التطوير بنسبة 30%.",
        "نشر تطبيقات على Play Store وApp Store بنسبة قبول 100% في كل إصدار.",
      ],
    },
    {
      company: "Norq Technologies",
      location: "كوتشي، كيرالا",
      role: "مطوّر Flutter",
      duration: "سبتمبر 2023 - ديسمبر 2023",
      description: [
        "طوّر منصة تتبع مركبات في الوقت الفعلي لعميل قطري باستخدام Flutter وSocket.io وGoogle Maps، مع تحديثات موقع فورية بدقة دون الثانية وتصور المسارات وتحديد النطاقات الجغرافية وإعادة تشغيل سجل الرحلات.",
        "حسّن منطق تحديث الموقع وبث البيانات، مما رفع دقة التتبع وكفاءة مراقبة الأسطول بنسبة 40%.",
        "طبّق معمارية معيارية، مما قلّص طلبات API بنسبة 25% وحسّن عرض الخريطة.",
        "تعاون مع فرق الخادم لتصميم تدفقات أحداث socket قابلة للتوسع وضمان موثوقية النظام تحت الحمل الزائد.",
      ],
    },
    {
      company: "Brototype",
      location: "تريفاندروم، كيرالا",
      role: "متدرب تطوير Flutter",
      duration: "يوليو 2022 - فبراير 2023",
      description: [
        "أكمل برنامجًا مكثفًا لمدة 6 أشهر في تطوير Flutter مع خبرة عملية في مشاريع فعلية.",
        "اكتسب مهارات عملية قوية في تطوير تطبيقات الجوال وتنفيذ واجهات المستخدم وتكامل REST APIs.",
        "تعاون مع المرشدين والزملاء لتصحيح المشكلات المعقدة وتحسين أداء التطبيق عبر مشاريع متعددة.",
      ],
    },
  ],

  projects: [
    {
      title: "M1 Shipping",
      slug: "m1-shipping",
      summary:
        "منصة لوجستية للمركبات في الإمارات وعُمان والعراق - تم ترحيلها من Android/iOS الأصلي إلى Flutter في 30 يومًا. بنيات ثنائية النكهة، دعم كامل RTL/LTR، 6 لغات.",
      description: [
        "قاد ترحيل تطبيق Android (Kotlin) وiOS (Swift) كاملًا إلى Flutter في 30 يومًا، مسلّمًا منصة لوجستية للمركبات غنية بالميزات عبر الإمارات وعُمان والعراق.",
        "صمّم بنيات ثنائية النكهة للإمارات/العراق من قاعدة كود واحدة باستخدام معمارية نظيفة عبر طبقات العرض والمجال والبيانات.",
        "سلّم تتبع الشحنات والمركبات وسير عمل المالية ومنطق الأسعار والشروط وتدفق بيع السيارة مع بحث VIN وقوائم قابلة للمشاركة.",
        "بنى تعريبًا كاملًا RTL/LTR بالعربية والكردية والباشتو والفارسية والجورجية والإنجليزية باستخدام ملفات ARB.",
        "طبّق BLoC وDio وGetIt وgo_router مع مصادقة قائمة على الرمز وتبديل البيئات ومعالجة منظمة للأخطاء.",
      ],
      tags: ["Flutter", "Clean Architecture", "Multi-flavor", "RTL/LTR", "BLoC"],
      accent: "cyan",
      highlights: ["30-day delivery", "UAE · Oman · Iraq", "6 languages"],
      links: {
        playStore: "https://play.google.com/store/apps/details?id=com.m1shipping.android&hl=en_US",
        appStore: "https://apps.apple.com/ae/app/m1-shipping/id6505103589",
      },
    },
    {
      title: "Okinawa Navi",
      slug: "okinawa-navi",
      summary:
        "تطبيق معلومات منطقة أوكيناوا مع آخر الأخبار وتنبيهات الطقس وتحديثات الفعاليات وتوصيات المطاعم. أكثر من 10,000 تحميل على Android.",
      description: [
        "طوّر تطبيق معلومات إقليمي لأوكيناوا باليابان يتضمن آخر الأخبار وتنبيهات الطقس وتحديثات الفعاليات وتوصيات المطاعم.",
        "طبّق WebView داخل التطبيق لتحميل المقالات الخارجية ومقاطع الفيديو والمحتوى المحلي بسلاسة.",
        "دمج خريطة أمطار تفاعلية لمساعدة المستخدمين على تتبع هطول الأمطار الحية وأنماط الطقس.",
        "نُشر على Play Store وApp Store محققًا تبنّيًا قويًا بأكثر من 10,000 تحميل على Android.",
      ],
      tags: ["Flutter", "WebView", "Maps", "Push Notifications"],
      accent: "teal",
      highlights: ["10,000+ Android downloads"],
      links: {
        playStore: "https://play.google.com/store/apps/details?id=com.proalliance.okinavi&hl=en_US",
        appStore: "https://apps.apple.com/jp/app/%E6%B2%96%E7%B8%84%E3%83%8A%E3%83%93/id1623775334",
      },
    },
    {
      title: "Look Meal",
      slug: "look-meal",
      summary:"تطبيق بحث عن التغذية والطعام - بحث السعرات الحرارية والمكونات والمنتجات المعبأة، مع تصفية متقدمة وتجميعات طعام مخصصة. أكثر من 10,000 تحميل.",
      description: [
        "أنشأ تطبيق بحث تغذية متعدد المنصات يتيح للمستخدمين البحث عن السعرات الحرارية والمعلومات الغذائية للأطباق والمكونات والمنتجات المعبأة مع فرز وتصفية متقدمة.",
        "طبّق مكافآت جمع الطوابع والمشاركة الاجتماعية داخل التطبيق وتجميعات الطعام المخصصة.",
        "نُشر على Play Store وApp Store بأكثر من 10,000 تحميل في اليابان.",
      ],
      highlights: ["أكثر من 10,000 تحميل"],
      tags: ["Flutter", "REST APIs", "Search", "Gamification"],
      accent: "sky",
      links: {
        playStore: "https://play.google.com/store/apps/details?id=com.allright.lookmeal&hl=en_US",
        appStore: "https://apps.apple.com/jp/app/%E3%83%AB%E3%83%83%E3%82%AF%E3%83%9F%E3%83%BC%E3%83%AB-%E3%82%AB%E3%83%AD%E3%83%AA%E3%83%BC-%E6%A0%84%E9%A4%8A%E7%B4%A0-pfc-%E3%83%80%E3%82%A4%E3%82%A8%E3%83%83%E3%83%88-%E5%A4%96%E9%A3%9F/id6478847606",
      },
    },
    {
      title: "Tabeh GPS",
      slug: "tabeh-gps",
      summary:
        "تتبع مركبات ذكي وآمن في الوقت الفعلي مع GPS بدقة دون الثانية وتحديد جغرافي وتنبيهات وقود وإعادة تشغيل الرحلات. يستخدمه مديرو الأساطيل في المملكة العربية السعودية.",
      description: [
        "طوّر تطبيق تتبع مركبات في الوقت الفعلي باستخدام Flutter، مع تحديثات GPS دقيقة وإعادة تشغيل سجل الرحلات وتنبيهات الوقود ومراقبة النطاقات الجغرافية.",
        "طبّق ميزات سجل المسار وإعادة تشغيل الرحلات لمساعدة المستخدمين على مراجعة الرحلات السابقة بتفاصيل دقيقة.",
        "أضاف مراقبة الوقود مع تنبيهات آلية للانخفاضات المفاجئة وأنماط الاستهلاك غير الطبيعية.",
        "بنى إشعارات فورية لحالة الاشتعال والتسارع الزائد وانتهاكات النطاق الجغرافي.",
        "دمج تحديد النطاقات الجغرافية ومناطق الأمان، مما يتيح للمستخدمين وضع حدود افتراضية وتلقي تنبيهات آلية.",
        "أضاف تحليلات متقدمة لسلوك السائق وأداء المركبة وكفاءة الرحلة.",
        "نُشر على Play Store وApp Store مع تبنٍّ متزايد بين مديري الأساطيل في المملكة العربية السعودية.",
      ],
      tags: ["Flutter", "Socket.io", "Google Maps", "Geofencing", "Analytics"],
      accent: "cyan",
      links: {
        playStore: "https://play.google.com/store/apps/details?id=com.tabehgps.app&hl=en_US",
        appStore: "https://apps.apple.com/us/app/tabeh-gps/id6736398833",
      },
    },
    {
      title: "Rental Anshin Kun",
      slug: "rental-anshin-kun",
      summary:
        "نظام تقارير أضرار بزاوية 360° - تطبيقا السكان والمفتشين المترابطان مع مشاهدات بانورامية ورفع مدمج بـ QR لإدارة العقارات اليابانية.",
      description: [
        "بنى نظامًا متكاملًا من تطبيقَي السكان والمفتشين لتقارير أضرار العقارات المركزية في اليابان.",
        "طبّق مشاهدات بانورامية بزاوية 360° تتيح للمستخدمين تحديد مواقع الأضرار بدقة.",
        "بنى رفع صور مدمجًا بـ QR لضمان شفافية وتتبع الأدلة.",
        "مكّن المفتشين من التحقق من الأضرار التي أبلغ عنها السكان أو إضافة نتائج جديدة ضمن النظام نفسه.",
        "بسّط التواصل وحسّن دقة التقارير عبر فرق إدارة عقارية متعددة.",
      ],
      tags: ["Flutter", "360° View", "QR", "Multi-app System"],
      accent: "sky",
    },
    {
      title: "M1 Cam",
      slug: "m1-cam",
      summary:
        "تطبيق التقاط ميداني لمستودعات M1 Shipping - تسجيل الدخول، البحث عن Lot أو VIN أو Container، التقاط الوسائط، إدارة المستندات، حفظ GPS، وإكمال مهام التحميل.",
      description: [
        "بنى تدفق التقاط Flutter لموظفي المستودعات مع مصادقة عبر M1 reports API واستعادة العمل من جلسة محلية محفوظة.",
        "دعم مسارات Lot No. وVIN وContainer مع التقاط الصورة الرئيسية وصور المركبة والأضرار والتحميل والتفريغ.",
        "نفّذ رفع مستندات الشحن والفواتير وB/L والمستندات الأخرى مع تقييد اختيار الملفات المحلي إلى PDF وDOCX.",
        "أضاف التقاط موقع GPS، إجراءات إكمال التحميل لمسارات الحاويات المدعومة، واجهة حالة عدم الاتصال، وتسجيل خروج يمسح الجلسة.",
      ],
      tags: ["Flutter", "Media Capture", "Documents", "GPS", "Connectivity"],
      accent: "teal",
      highlights: ["Warehouse workflow", "Lot · VIN · Container", "PDF/DOCX uploads"],
    },
    {
      title: "M1 Yard",
      slug: "m1-yard",
      summary:
        "تطبيق عمليات جوال لسير العمل داخل الساحة المحددة - تحقق من تصاريح البوابة، مسح VIN، حركة المركبات، تحديث GPS، تصفح المخزون، وتدقيق المخزون.",
      description: [
        "بنى تطبيق عمليات Flutter بمعمارية Clean Architecture حسب الميزات، وإدارة حالة BLoC، وتدفقات API موثقة، وتخزين محلي مقيّد بالساحة.",
        "نفّذ استعادة الجلسة، اختيار الساحة، مسح VIN عبر QR/barcode، البحث عن المركبة، تسجيل الحركة، قراءة/حفظ موقع GPS، والتحقق من تصاريح بوابة M1.",
        "سلّم لوحات مخزون، أعدادًا حسب العميل، بحث مركبات خادميًا مؤجلًا، سجلات مركبات كاملة، عروض وسائط مخزنة، وتكبيرًا بملء الشاشة.",
        "أضاف بدء/متابعة التدقيق النشط، إدخال VIN يدويًا أو بالمسح، عدادات الموجود/المفقود/الإضافي، إكمال التدقيق، تنزيل تقرير Excel، وتحديث رمز منسق عند 401.",
      ],
      tags: ["Flutter", "Clean Architecture", "BLoC", "Barcode", "Stock Audits"],
      accent: "cyan",
      highlights: ["Yard operations", "VIN scanning", "Excel audit reports"],
    },
  ],

  education: [
    {
      degree: "بكالوريوس هندسة في علوم الحاسب",
      institution: "Rohini College of Engineering & Technology, Kanyakumari (Anna University)",
      duration: "2017 - 2021",
    },
    {
      degree: "الثانوية العليا - تخصص علوم",
      institution: "S.N English Medium School",
      duration: "2015 - 2017",
    },
    {
      degree: "شهادة إتمام المرحلة الثانوية (S.S.L.C)",
      institution: "Boys Higher Secondary School",
      duration: "2015",
    },
  ],

  certifications: enCertifications,

  navSections: [
    { id: "home", label: "الرئيسية" },
    { id: "projects", label: "المشاريع" },
    { id: "experience", label: "الخبرات" },
    { id: "about", label: "عن" },
    { id: "education", label: "التعليم" },
    { id: "certifications", label: "الشهادات" },
    { id: "contact", label: "تواصل" },
  ],

  ui: {
    about: { eyebrow: "عن", title: "مهندس يُنجز." },
    experience: { eyebrow: "الخبرات", title: "حيث بنيت." },
    projects: {
      eyebrow: "المشاريع",
      title: "منتجات مُطلقة.",
      desc: "7 تطبيقات في الإنتاج. تعمل في الإمارات واليابان والمملكة العربية السعودية وأكثر.",
      filters: { all: "الكل", published: "منشورة", enterprise: "للشركات" },
      inspect: "معاينة",
      close: "إغلاق",
      highlightsLabel: "أبرز النقاط",
      architectureLabel: "البنية",
      storeLinksLabel: "روابط المتاجر",
      internalApp: "تطبيق داخلي",
      copyLink: "نسخ الرابط",
      linkCopied: "تم نسخ الرابط",
    },
    education: { eyebrow: "التعليم", title: "السجل الأكاديمي." },
    certifications: {
      eyebrow: "الشهادات",
      title: "الشهادات.",
      desc: "شهادات في الذكاء الاصطناعي وسير عمل الوكلاء وFlutter وعلوم الحاسب تدعم العمل المنتج.",
      allFilter: "الكل",
      showAll: "عرض الكل",
      showLess: "عرض أقل",
      copied: "تم النسخ",
      copyId: "نسخ المعرّف",
      issued: "تاريخ الإصدار",
      credentialId: "معرّف الشهادة",
      skills: "المهارات",
      categories: {
        "ai-agentic": "الذكاء الاصطناعي والوكلاء",
        "mobile-cs": "الجوال وعلوم الحاسب",
      },
    },
    contact: {
      eyebrow: "تواصل",
      title: "لنتحدث.",
      desc: "متاح للأدوار والمشاريع المستقلة والتحدث عن المنتجات.",
      sendMessage: "أرسل رسالة",
      sendMessageDesc: "شارك السياق والجدول الزمني أو تفاصيل الدور وسأرد بالخطوة التالية.",
      fields: { name: "الاسم", email: "البريد الإلكتروني", subject: "الموضوع", message: "الرسالة" },
      placeholders: {
        name: "أسوين سوباش...",
        email: "you@example.com...",
        subject: "استفسار عن مشروع...",
        message: "أخبرني المزيد...",
      },
      send: "إرسال الرسالة",
      sending: "جارٍ الإرسال...",
      sent: "تم الإرسال.",
      sentDesc: "شكرًا على تواصلك. سأرد عليك قريبًا.",
      sendAnother: "إرسال رسالة أخرى",
      sendError: "تعذر إرسال رسالتك. يرجى المحاولة مرة أخرى.",
      directEmailPrompt: "تفضّل البريد الإلكتروني؟",
      emailCopied: "تم النسخ",
      validation: {
        nameRequired: "يرجى إدخال اسمك.",
        nameMin: "يجب أن يتكون الاسم من حرفين على الأقل.",
        nameMax: "يجب ألا يتجاوز الاسم 120 حرفاً.",
        emailRequired: "يرجى إدخال بريدك الإلكتروني.",
        emailInvalid: "أدخل بريداً إلكترونياً صالحاً (مثل name@domain.com).",
        emailMax: "عنوان البريد الإلكتروني طويل جداً.",
        subjectRequired: "يرجى كتابة موضوع مختصر.",
        subjectMin: "يجب أن يتكون الموضوع من 3 أحرف على الأقل.",
        subjectMax: "يجب ألا يتجاوز الموضوع 200 حرف.",
        messageRequired: "يرجى كتابة رسالتك.",
        messageMin: "أضف 10 أحرف على الأقل لتوضيح التفاصيل.",
        messageMax: "يجب ألا تتجاوز الرسالة 4,000 حرف.",
        captchaRequired: "يرجى إكمال التحقق الأمني قبل الإرسال.",
      },
      fieldsReady: "جاهز",
      minCharsHint: "الحد الأدنى 10",
      verified: "تم التحقق",
    },
    theme: { label: "المظهر", system: "مظهر النظام", light: "المظهر الفاتح", dark: "المظهر الداكن" },
    footer: { privacy: "الخصوصية", terms: "الشروط", backToTop: "العودة للأعلى" },
    notFound: { title: "الصفحة غير موجودة.", desc: "هذا المسار غير موجود على الموقع. عد للرئيسية أو افتح نموذج التواصل.", home: "الرئيسية", contact: "تواصل" },
    resumeModal: { title: "معاينة السيرة الذاتية", download: "تحميل PDF", openTab: "فتح في تبويب جديد", close: "إغلاق المعاينة" },
    palette: { open: "فتح لوحة الأوامر", label: "لوحة الأوامر", placeholder: "انتقل إلى قسم أو مشروع أو مظهر أو لغة…", empty: "لا توجد نتائج مطابقة.", previewResume: "معاينة وتحميل السيرة الذاتية", copyEmail: "نسخ البريد الإلكتروني", emailCopied: "تم نسخ البريد", groups: { sections: "الأقسام", projects: "المشاريع", actions: "إجراءات سريعة", preferences: "التفضيلات" }, hints: { navigate: "تنقّل", select: "اختيار", close: "إغلاق" } },
    nav: { resume: "السيرة الذاتية", downloadResume: "تحميل السيرة الذاتية" },
    hero: {
      viewProjects: "عرض المشاريع",
      resume: "السيرة الذاتية",
      sayHello: "مرحبًا",
    },
    about_spec: {
      base: "القاعدة",
      focus: "التركيز",
      experience: "الخبرة",
      platforms: "المنصات",
      status: "الحالة",
      available: "متاح",
      focusVal: "Flutter · Dart",
      expVal: "+3 سنوات",
      platformsVal: "Android · iOS",
    },
    featured: "مميز",
  },
};

const enUI: UI = {
  about: { eyebrow: "About", title: "Engineer who ships." },
  experience: { eyebrow: "Experience", title: "Where I've built." },
  projects: {
    eyebrow: "Projects",
    title: "Shipped products.",
    desc: "7 production apps. Live across UAE, Japan, Saudi Arabia, and beyond.",
    filters: { all: "All", published: "Published", enterprise: "Enterprise" },
    inspect: "Inspect",
    close: "Close",
    highlightsLabel: "Highlights",
    architectureLabel: "Architecture",
    storeLinksLabel: "Store links",
    internalApp: "Internal app",
    copyLink: "Copy link",
    linkCopied: "Link copied",
  },
  education: { eyebrow: "Education", title: "Academic record." },
  certifications: {
    eyebrow: "Certifications",
    title: "Certifications.",
    desc: "AI, agentic workflow, Flutter, and computer-science credentials that back the shipped work.",
    allFilter: "All",
    showAll: "Show all",
    showLess: "Show less",
    copied: "Copied",
    copyId: "Copy ID",
    issued: "Issued",
    credentialId: "Credential ID",
    skills: "Skills",
    categories: {
      "ai-agentic": "AI & Agentic",
      "mobile-cs": "Mobile & Computer Science",
    },
  },
  contact: {
    eyebrow: "Contact",
    title: "Let's talk.",
    desc: "Open to roles, freelance builds, and product conversations.",
    sendMessage: "Send a Message",
    sendMessageDesc: "Share the context, timeline, or role details and I'll reply with the next step.",
    fields: { name: "Name", email: "Email", subject: "Subject", message: "Message" },
    placeholders: {
      name: "Aswin Subhash…",
      email: "you@example.com…",
      subject: "Project inquiry…",
      message: "Tell me more…",
    },
    send: "Send Message",
    sending: "Sending…",
    sent: "Message sent.",
    sentDesc: "Thanks for reaching out. I'll get back to you shortly.",
    sendAnother: "Send another message",
    sendError: "Could not send your message. Please try again.",
    directEmailPrompt: "Prefer email?",
    emailCopied: "Copied",
    validation: defaultContactValidationMessages,
    fieldsReady: "ready",
    minCharsHint: "min 10",
    verified: "Verified",
  },
  theme: { label: "Theme", system: "System theme", light: "Light theme", dark: "Dark theme" },
  footer: { privacy: "Privacy", terms: "Terms", backToTop: "Back to top" },
  notFound: { title: "Route not found.", desc: "This path does not exist on this site. Head home or open the contact form.", home: "Home", contact: "Contact" },
  resumeModal: { title: "Resume Preview", download: "Download PDF", openTab: "Open in new tab", close: "Close preview" },
  palette: { open: "Open command palette", label: "Command palette", placeholder: "Jump to section, project, theme, or language…", empty: "No matching commands.", previewResume: "Preview & Download Resume", copyEmail: "Copy email address", emailCopied: "Email copied", groups: { sections: "Sections", projects: "Projects", actions: "Quick Actions", preferences: "Preferences" }, hints: { navigate: "navigate", select: "select", close: "close" } },
  nav: { resume: "Resume", downloadResume: "Download Resume" },
  hero: {
    viewProjects: "View Projects",
    resume: "Resume",
    sayHello: "Say Hello",
  },
  about_spec: {
    base: "base",
    focus: "focus",
    experience: "experience",
    platforms: "platforms",
    status: "status",
    available: "Available",
    focusVal: "Flutter · Dart",
    expVal: "3+ years",
    platformsVal: "Android · iOS",
  },
  featured: "Featured",
};

const en: Translations = {
  personal: enPersonal,
  skills: enSkills,
  experience: enExperience,
  projects: enProjects,
  education: enEducation,
  certifications: enCertifications,
  navSections: enNav as unknown as NavSection[],
  ui: enUI,
};

const ja: Translations = {
  personal: {
    ...enPersonal,
    location: "ドバイ、UAE",
    title: "モバイルアプリ開発者",
    subtitle: "Flutter · Dart · Android & iOS",
    tagline:
      "iOS・Android向けの本番Flutterアプリを開発。3カ国向けネイティブアプリの30日間移行から、日本・UAEで1万DL超のコンシューマーアプリまで手がけています。",
    bio: "3年以上、FlutterとDartで高性能モバイルアプリを開発してきました。クリーンアーキテクチャ、状態管理、CI/CDオートメーション、セキュアなAPI統合、パフォーマンス最適化に豊富な経験を持ちます。クラッシュフリーでプロダクション対応のアプリ、高速な読み込み、効率的なデプロイを実現してきた確かな実績があります。チームでの協力、リアルタイムシステムの構築、Google PlayおよびApp Storeへのアプリリリース経験があります。",
  },

  skills: [
    { group: "言語・フレームワーク", items: ["Flutter", "Dart", "Android", "iOS"] },
    { group: "状態管理", items: ["BLoC", "GetX", "Provider", "Riverpod"] },
    { group: "アーキテクチャ", items: ["Clean Architecture", "MVVM", "MVC", "SOLID Principles"] },
    {
      group: "データベース・API",
      items: ["Firebase", "Firestore", "Hive", "REST APIs", "Swagger", "Postman"],
    },
    {
      group: "インテグレーション",
      items: ["Google Maps", "Stripe", "Payment Gateways", "Branch.io", "AppsFlyer", "Bugsnag", "OpenStreet"],
    },
    {
      group: "CI/CDツール",
      items: [
        "CI/CD", "Shorebird", "Codemagic", "Git", "GitHub", "GitLab", "Bitbucket",
        "App Store Connect", "Google Play Console", "Android Studio", "VS Code", "Xcode",
      ],
    },
    {
      group: "AI・エージェント",
      items: ["Claude Code", "OpenAI Codex", "Open Code", "Antigravity", "Ollama"],
    },
  ],

  experience: [
    {
      company: "Marhaba Group of Companies | Marhaba Auctions",
      location: "ドバイ、UAE · 出社",
      role: "Flutterエンジニア | AIワークフロー",
      duration: "2026年3月 - 現在",
      description: [
        "M1 ShippingのAndroid（Kotlin）・iOS（Swift）アプリをFlutterに完全移行。UAE・オマーン・イラクで稼働する車両物流プラットフォームを30日で納品。",
        "クリーンアーキテクチャ（Presentation/Domain/Data層）を採用し、単一コードベースからUAE/イラク向けデュアルフレーバーアーキテクチャを設計・実装。",
        "貨物・車両追跡、財務ワークフロー、価格条件ロジック、VIN検索付き車両販売フロー、共有可能なリストを完全に実装。",
        "ARBファイルによるアラビア語・クルド語・パシュトー語・ペルシャ語・ジョージア語・英語の完全RTL/LTRローカライゼーションを構築。",
        "BLoC・Dio・GetIt・go_routerをトークンベース認証・環境切り替え・構造化エラーハンドリングとともに実装。",
        "Claude Code・マルチエージェント分析・Codex生成・OllamaローカルモデルによるAI強化ワークフローを主導し、納品速度とコード品質を向上。",
        "複数市場にわたるスケーラビリティと保守性を確保するため、計画・システム設計・アーキテクチャ・実装を担当。",
      ],
    },
    {
      company: "JIITAK Inc",
      location: "福岡、日本",
      role: "Flutterエンジニア",
      duration: "2024年1月 - 2025年10月",
      description: [
        "日本企業クライアント向けに高性能Flutterアプリを開発。クラッシュフリーセッション率99%を達成し、コード・アセット最適化で読み込み速度を40%改善。",
        "Shorebirdを用いたOTAアップデートを実装し、リリース配信時間を95%削減。",
        "360度視点を活用した不動産検査システムの開発を主導。レポート精度を45%向上させ、紛争解決時間を30%短縮。",
        "レガシーな本番アプリを最新のFlutterベストプラクティスでゼロから再構築し、安定率99%を達成。",
        "プッシュ通知・AppsFlyer・Branch.io・ディープリンクを統合し、トラッキングとユーザーエンゲージメントを強化。",
        "クリーンでモジュール化されたコードアーキテクチャ（MVC・MVVM・クリーンアーキテクチャ）を維持し、コード重複を削減、開発速度を30%向上。",
        "Play StoreおよびApp Storeへのリリースを全件100%承認率で実施。",
      ],
    },
    {
      company: "Norq Technologies",
      location: "コーチ、ケーララ州",
      role: "Flutterエンジニア",
      duration: "2023年9月 - 2023年12月",
      description: [
        "カタールのクライアント向けにFlutter・Socket.io・Google Mapsを使用したリアルタイム車両追跡プラットフォームを開発。サブ秒精度の位置情報更新、ルート可視化、ジオフェンシング、運行履歴再生を実装。",
        "位置情報更新ロジックとデータストリーミングを最適化し、追跡精度とフリート監視効率を40%向上。",
        "モジュール化されたアーキテクチャを実装し、APIリクエストを25%削減、マップレンダリングを改善。",
        "サーバーチームと協力してスケーラブルなsocketイベントフローを設計し、高負荷時のシステム信頼性を確保。",
      ],
    },
    {
      company: "Brototype",
      location: "トリバンドラム、ケーララ州",
      role: "Flutter開発インターン",
      duration: "2022年7月 - 2023年2月",
      description: [
        "実プロジェクトの実務経験を積む6ヶ月の集中的なFlutter開発プログラムを修了。",
        "モバイルアプリ開発・UI実装・REST API統合の実践的スキルを習得。",
        "メンターおよびチームメンバーと協力し、複数プロジェクトにわたる複雑な問題のデバッグとアプリパフォーマンスの改善を実施。",
      ],
    },
  ],

  projects: [
    {
      title: "M1 Shipping",
      slug: "m1-shipping",
      summary:
        "UAE・オマーン・イラク向け車両物流プラットフォーム - Android/iOSネイティブから30日でFlutterに移行。デュアルフレーバー、完全RTL/LTR対応、6言語サポート。",
      description: [
        "Android（Kotlin）・iOS（Swift）アプリを30日でFlutterに完全移行し、UAE・オマーン・イラクをカバーする機能豊富な車両物流プラットフォームを納品。",
        "単一コードベースからクリーンアーキテクチャ（Presentation/Domain/Data層）でUAE/イラク向けデュアルフレーバーアーキテクチャを設計。",
        "貨物・車両追跡、財務ワークフロー、価格条件ロジック、VIN検索付き車両販売フロー、共有可能なリストを実装。",
        "ARBファイルによるアラビア語・クルド語・パシュトー語・ペルシャ語・ジョージア語・英語の完全RTL/LTRローカライゼーションを構築。",
        "BLoC・Dio・GetIt・go_routerをトークンベース認証・環境切り替え・構造化エラーハンドリングとともに実装。",
      ],
      tags: ["Flutter", "Clean Architecture", "Multi-flavor", "RTL/LTR", "BLoC"],
      accent: "cyan",
      highlights: ["30日で納品", "UAE · オマーン · イラク", "6言語対応"],
      links: {
        playStore: "https://play.google.com/store/apps/details?id=com.m1shipping.android&hl=en_US",
        appStore: "https://apps.apple.com/ae/app/m1-shipping/id6505103589",
      },
    },
    {
      title: "Okinawa Navi",
      slug: "okinawa-navi",
      summary:
        "沖縄地域情報アプリ - 最新ニュース、天気アラート、イベント情報、レストラン情報を提供。Androidで1万ダウンロード以上。",
      description: [
        "沖縄向けの地域情報アプリを開発。最新ニュース、天気アラート、イベント情報、レストラン情報を提供。",
        "外部記事・動画・地域コンテンツをシームレスに読み込むアプリ内WebViewを実装。",
        "ユーザーがリアルタイムの降水量と天気パターンを確認できるインタラクティブな雨雲レーダーを統合。",
        "Play StoreおよびApp Storeに配信し、Androidで1万ダウンロード以上を達成。",
      ],
      tags: ["Flutter", "WebView", "Maps", "Push Notifications"],
      accent: "teal",
      highlights: ["Android 1万DL以上"],
      links: {
        playStore: "https://play.google.com/store/apps/details?id=com.proalliance.okinavi&hl=en_US",
        appStore: "https://apps.apple.com/jp/app/%E6%B2%96%E7%B8%84%E3%83%8A%E3%83%93/id1623775334",
      },
    },
    {
      title: "Look Meal",
      slug: "look-meal",
      summary:"栄養・食品検索アプリ - カロリー・食材・パッケージ食品の検索、高度なフィルタリング、カスタム食品コレクション機能を提供。1万ダウンロード以上。",
      description: [
        "料理・食材・パッケージ食品のカロリーと栄養情報を高度な並び替え・フィルタリングで検索できるクロスプラットフォーム栄養検索アプリを開発。",
        "スタンプラリー報酬・アプリ内ソーシャルシェア・カスタム食品コレクション機能を実装。",
        "Play StoreおよびApp Storeに配信し、日本で1万ダウンロード以上を達成。",
      ],
      highlights: ["1万DL以上"],
      tags: ["Flutter", "REST APIs", "Search", "Gamification"],
      accent: "sky",
      links: {
        playStore: "https://play.google.com/store/apps/details?id=com.allright.lookmeal&hl=en_US",
        appStore: "https://apps.apple.com/jp/app/%E3%83%AB%E3%83%83%E3%82%AF%E3%83%9F%E3%83%BC%E3%83%AB-%E3%82%AB%E3%83%AD%E3%83%AA%E3%83%BC-%E6%A0%84%E9%A4%8A%E7%B4%A0-pfc-%E3%83%80%E3%82%A4%E3%82%A8%E3%83%83%E3%83%88-%E5%A4%96%E9%A3%9F/id6478847606",
      },
    },
    {
      title: "Tabeh GPS",
      slug: "tabeh-gps",
      summary:
        "スマートかつセキュアなリアルタイム車両追跡 - サブ秒GPS精度、ジオフェンシング、燃料アラート、運行履歴再生。サウジアラビアのフリート管理者に利用されています。",
      description: [
        "Flutterを使ったリアルタイム車両追跡アプリを開発。精密なGPS更新、運行履歴再生、燃料アラート、ジオフェンシング監視を実装。",
        "ルート履歴・運行履歴再生機能を実装し、ユーザーが詳細なデータで過去の運行を確認できるように。",
        "急激な燃料低下や異常消費パターンへの自動アラート付き燃料監視機能を追加。",
        "エンジン起動・急加速・ジオフェンス違反へのリアルタイム通知を構築。",
        "ジオフェンシングとセーフゾーンを統合し、ユーザーが仮想境界を設定して自動アラートを受信できるように。",
        "ドライバー行動・車両パフォーマンス・運行効率の高度なアナリティクスを追加。",
        "Play StoreおよびApp Storeに配信し、サウジアラビアのフリート管理者の間で導入が拡大中。",
      ],
      tags: ["Flutter", "Socket.io", "Google Maps", "Geofencing", "Analytics"],
      accent: "cyan",
      links: {
        playStore: "https://play.google.com/store/apps/details?id=com.tabehgps.app&hl=en_US",
        appStore: "https://apps.apple.com/us/app/tabeh-gps/id6736398833",
      },
    },
    {
      title: "Rental Anshin Kun",
      slug: "rental-anshin-kun",
      summary:
        "360度損傷報告システム - 入居者・検査員向け連携アプリ、パノラマビュー、QRコード付き統合写真アップロードで日本の不動産管理をサポート。",
      description: [
        "日本の不動産損傷報告を集中管理する入居者・検査員連携アプリを構築。",
        "ユーザーが損傷箇所を正確に特定できる360度パノラマビューを実装。",
        "証拠の透明性とトレーサビリティを確保するQRコード付き統合写真アップロードを構築。",
        "検査員が入居者の報告を確認・承認したり、同システム内で新たな調査結果を追加できるように。",
        "複数の不動産管理チームにわたるコミュニケーションを効率化し、レポート精度を向上。",
      ],
      tags: ["Flutter", "360° View", "QR", "Multi-app System"],
      accent: "sky",
    },
    {
      title: "M1 Cam",
      slug: "m1-cam",
      summary:
        "M1 Shipping倉庫向けキャプチャアプリ - ログイン、Lot・VIN・Container検索、メディア撮影、書類管理、GPS保存、積込完了までを一つのモバイルフローで実行。",
      description: [
        "M1 reports APIによる認証とローカル保存セッションからの復帰に対応した、倉庫スタッフ向けFlutterキャプチャフローを構築。",
        "Lot No.・VIN・Containerワークフローに対応し、メイン画像、車両画像、損傷画像、積込画像、荷下ろし画像の撮影を実装。",
        "出荷書類、請求書、B/L、その他書類のアップロードを実装し、ローカルファイル選択をPDFとDOCXに制限。",
        "GPS位置情報の記録、対応コンテナワークフローの積込完了処理、オフライン状態UI、セッションを消去するログアウトを追加。",
      ],
      tags: ["Flutter", "Media Capture", "Documents", "GPS", "Connectivity"],
      accent: "teal",
      highlights: ["Warehouse workflow", "Lot · VIN · Container", "PDF/DOCX uploads"],
    },
    {
      title: "M1 Yard",
      slug: "m1-yard",
      summary:
        "選択したヤード内の業務向けモバイル運用アプリ - ゲートパス確認、VINスキャン、車両移動、GPS位置更新、在庫閲覧、在庫監査に対応。",
      description: [
        "機能ファーストのClean Architecture、BLoC状態管理、認証付きAPIフロー、ヤード単位のローカル永続化を備えたFlutter運用アプリを構築。",
        "セッション復元、ヤード選択、VINのQR/バーコードスキャン、車両検索、移動記録、GPS位置の読み取り・保存、M1ゲートパス確認を実装。",
        "在庫ダッシュボード、顧客別台数、デバウンス付きサーバー検索、詳細車両レコード、キャッシュ画像カルーセル、フルスクリーンズームを提供。",
        "監査の開始/継続、手入力またはスキャンによるVIN監査、発見/不足/余剰台数、監査完了、Excelレポートダウンロード、401時の協調トークン更新を追加。",
      ],
      tags: ["Flutter", "Clean Architecture", "BLoC", "Barcode", "Stock Audits"],
      accent: "cyan",
      highlights: ["Yard operations", "VIN scanning", "Excel audit reports"],
    },
  ],

  education: [
    {
      degree: "コンピュータサイエンス工学 学士",
      institution: "Rohini College of Engineering & Technology, Kanyakumari (Anna University)",
      duration: "2017 - 2021",
    },
    {
      degree: "高校卒業 - 理系",
      institution: "S.N English Medium School",
      duration: "2015 - 2017",
    },
    {
      degree: "中学卒業証書 (S.S.L.C)",
      institution: "Boys Higher Secondary School",
      duration: "2015",
    },
  ],

  certifications: enCertifications,

  navSections: [
    { id: "home", label: "ホーム" },
    { id: "projects", label: "プロジェクト" },
    { id: "experience", label: "経歴" },
    { id: "about", label: "概要" },
    { id: "education", label: "学歴" },
    { id: "certifications", label: "認定資格" },
    { id: "contact", label: "連絡先" },
  ],

  ui: {
    about: { eyebrow: "概要", title: "作るエンジニア。" },
    experience: { eyebrow: "経歴", title: "積み上げた場所。" },
    projects: {
      eyebrow: "プロジェクト",
      title: "リリース済みプロダクト。",
      desc: "7つの本番アプリ。UAE・日本・サウジアラビアなどで稼働中。",
      filters: { all: "すべて", published: "公開済み", enterprise: "エンタープライズ" },
      inspect: "詳細",
      close: "閉じる",
      highlightsLabel: "ハイライト",
      architectureLabel: "アーキテクチャ",
      storeLinksLabel: "ストアリンク",
      internalApp: "社内アプリ",
      copyLink: "リンクをコピー",
      linkCopied: "コピーしました",
    },
    education: { eyebrow: "学歴", title: "学歴記録。" },
    certifications: {
      eyebrow: "認定資格",
      title: "認定資格。",
      desc: "AI、エージェントワークフロー、Flutter、コンピュータサイエンスの実務を裏付ける資格です。",
      allFilter: "すべて",
      showAll: "すべて表示",
      showLess: "表示を減らす",
      copied: "コピーしました",
      copyId: "IDをコピー",
      issued: "発行",
      credentialId: "認定ID",
      skills: "スキル",
      categories: {
        "ai-agentic": "AI・エージェント",
        "mobile-cs": "モバイル・コンピュータサイエンス",
      },
    },
    contact: {
      eyebrow: "連絡先",
      title: "話しましょう。",
      desc: "役職、フリーランス、プロダクトの話し合いを歓迎します。",
      sendMessage: "メッセージを送る",
      sendMessageDesc: "コンテキスト、スケジュール、または役職の詳細を共有してください。次のステップをお伝えします。",
      fields: { name: "お名前", email: "メールアドレス", subject: "件名", message: "メッセージ" },
      placeholders: {
        name: "Aswin Subhash…",
        email: "you@example.com…",
        subject: "プロジェクトのお問い合わせ…",
        message: "詳細を教えてください…",
      },
      send: "送信する",
      sending: "送信中…",
      sent: "送信完了。",
      sentDesc: "ご連絡ありがとうございます。近日中にご返信いたします。",
      sendAnother: "別のメッセージを送る",
      sendError: "メッセージを送信できませんでした。もう一度お試しください。",
      directEmailPrompt: "メールでのご連絡はこちら：",
      emailCopied: "コピーしました",
      validation: {
        nameRequired: "お名前を入力してください。",
        nameMin: "お名前は2文字以上で入力してください。",
        nameMax: "お名前は120文字以内で入力してください。",
        emailRequired: "メールアドレスを入力してください。",
        emailInvalid: "有効なメールアドレスを入力してください（例：name@domain.com）。",
        emailMax: "メールアドレスが長すぎます。",
        subjectRequired: "件名を入力してください。",
        subjectMin: "件名は3文字以上で入力してください。",
        subjectMax: "件名は200文字以内で入力してください。",
        messageRequired: "メッセージを入力してください。",
        messageMin: "内容を把握できるよう10文字以上入力してください。",
        messageMax: "メッセージは4,000文字以内で入力してください。",
        captchaRequired: "送信前にセキュリティチェックを完了してください。",
      },
      fieldsReady: "入力完了",
      minCharsHint: "最低10文字",
      verified: "確認済み",
    },
    theme: { label: "テーマ", system: "システム設定", light: "ライト", dark: "ダーク" },
    footer: { privacy: "プライバシー", terms: "利用規約", backToTop: "トップへ戻る" },
    notFound: { title: "ページが見つかりません。", desc: "このパスは存在しません。ホームに戻るかお問い合わせフォームをご利用ください。", home: "ホーム", contact: "お問い合わせ" },
    resumeModal: { title: "履歴書プレビュー", download: "PDFをダウンロード", openTab: "新しいタブで開く", close: "プレビューを閉じる" },
    palette: { open: "コマンドパレットを開く", label: "コマンドパレット", placeholder: "セクション・プロジェクト・テーマ・言語を検索…", empty: "一致するコマンドがありません。", previewResume: "履歴書をプレビュー・ダウンロード", copyEmail: "メールアドレスをコピー", emailCopied: "コピーしました", groups: { sections: "セクション", projects: "プロジェクト", actions: "クイックアクション", preferences: "設定" }, hints: { navigate: "移動", select: "実行", close: "閉じる" } },
    nav: { resume: "履歴書", downloadResume: "履歴書をダウンロード" },
    hero: {
      viewProjects: "プロジェクトを見る",
      resume: "履歴書",
      sayHello: "挨拶する",
    },
    about_spec: {
      base: "拠点",
      focus: "専門",
      experience: "経験",
      platforms: "対応プラットフォーム",
      status: "状態",
      available: "対応可能",
      focusVal: "Flutter · Dart",
      expVal: "3年以上",
      platformsVal: "Android · iOS",
    },
    featured: "注目",
  },
};

const de: Translations = {
  personal: {
    ...enPersonal,
    location: "Dubai, VAE",
    title: "Mobile-App-Entwickler",
    subtitle: "Flutter & Dart · Android & iOS",
    tagline:
      "Produktiv-Apps mit Flutter für iOS & Android — von einer 30-tägigen Native-Migration für 3 Länder bis zu Consumer-Launches mit über 10.000 Downloads in Japan und den VAE.",
    bio: "Über 3 Jahre Erfahrung in der Entwicklung hochleistungsfähiger, skalierbarer Mobile-Apps mit Flutter und Dart. Fundierte Kenntnisse in Clean Architecture, State Management, CI/CD-Automatisierung, sicheren API-Integrationen und Performance-Optimierung. Nachgewiesene Erfolge bei absturzfreien, produktionsreifen Apps mit schnellen Ladezeiten und effizienten Deployments. Erfahrung in der Teamarbeit, beim Aufbau von Echtzeitsystemen und beim Launch auf Google Play und App Store.",
  },

  skills: [
    { group: "Sprachen & Frameworks", items: ["Flutter", "Dart", "Android", "iOS"] },
    { group: "State Management", items: ["BLoC", "GetX", "Provider", "Riverpod"] },
    { group: "Architektur", items: ["Clean Architecture", "MVVM", "MVC", "SOLID Principles"] },
    {
      group: "Datenbanken & APIs",
      items: ["Firebase", "Firestore", "Hive", "REST APIs", "Swagger", "Postman"],
    },
    {
      group: "Integrationen",
      items: ["Google Maps", "Stripe", "Payment Gateways", "Branch.io", "AppsFlyer", "Bugsnag", "OpenStreet"],
    },
    {
      group: "CI/CD & Tools",
      items: [
        "CI/CD", "Shorebird", "Codemagic", "Git", "GitHub", "GitLab", "Bitbucket",
        "App Store Connect", "Google Play Console", "Android Studio", "VS Code", "Xcode",
      ],
    },
    {
      group: "KI & Agenten",
      items: ["Claude Code", "OpenAI Codex", "Open Code", "Antigravity", "Ollama"],
    },
  ],

  experience: [
    {
      company: "Marhaba Group of Companies | Marhaba Auctions",
      location: "Dubai, VAE · Vor Ort",
      role: "Flutter-Entwickler | KI-Workflow",
      duration: "März 2026 - Heute",
      description: [
        "Leitete die vollständige Migration einer Android- (Kotlin) und iOS- (Swift) App zu Flutter für M1 Shipping, eine Fahrzeuglogistikplattform in den VAE, Oman und dem Irak - Projektabschluss in 30 Tagen.",
        "Entwarf und implementierte eine skalierbare Clean Architecture (Presentation/Domain/Data) mit Dual-Flavor-Builds für VAE/Irak aus einer einzigen Codebasis.",
        "Lieferte vollständige Fracht- und Fahrzeugverfolgung, Finanz-Workflows, Preiskonditionen-Logik, Fahrzeugverkaufsflow mit VIN-Suche und teilbaren Listings.",
        "Baute vollständige RTL/LTR-Lokalisierung in Arabisch, Kurdisch, Paschtu, Persisch, Georgisch und Englisch mit ARB-Dateien.",
        "Implementierte BLoC, Dio, GetIt und go_router mit tokenbasierter Authentifizierung, Umgebungswechsel und strukturiertem Fehler-Handling.",
        "Führte einen KI-gestützten Workflow mit Claude Code, Multi-Agenten-Analyse, Codex-Generierung und lokalen Ollama-Modellen zur Beschleunigung der Lieferung und Verbesserung der Codequalität.",
        "Verantwortlich für Planung, Systemdesign, Architektur und Implementierung zur Sicherstellung von Skalierbarkeit und Wartbarkeit über mehrere Märkte hinweg.",
      ],
    },
    {
      company: "JIITAK Inc",
      location: "Fukuoka, Japan",
      role: "Flutter-Entwickler",
      duration: "Jan. 2024 - Okt. 2025",
      description: [
        "Entwickelte hochleistungsfähige Flutter-Apps für japanische Kunden mit 99 % absturzfreien Sitzungen und 40 % schnelleren Ladezeiten durch Code- und Asset-Optimierung.",
        "Implementierte OTA-Updates über Shorebird und reduzierte die Release-Lieferzeit um 95 %.",
        "Leitete die Entwicklung eines 360°-Immobilienprüfungssystems, das die Berichtsgenauigkeit um 45 % verbesserte und die Streitbeilegungszeit um 30 % reduzierte.",
        "Baute eine veraltete Produktions-App von Grund auf mit modernen Flutter-Best-Practices neu auf und erzielte 99 % Stabilität.",
        "Integrierte Push-Benachrichtigungen, AppsFlyer, Branch.io und Deep Links zur Verbesserung von Tracking und Nutzerengagement.",
        "Pflegte eine saubere, modulare Codearchitektur (MVC, MVVM, Clean Architecture), reduzierte Codeduplikation und steigerte die Entwicklungsgeschwindigkeit um 30 %.",
        "Veröffentlichte Apps im Play Store und App Store mit 100 % Akzeptanzrate bei jedem Release.",
      ],
    },
    {
      company: "Norq Technologies",
      location: "Kochi, Kerala",
      role: "Flutter-Entwickler",
      duration: "Sept. 2023 - Dez. 2023",
      description: [
        "Entwickelte eine Echtzeit-Fahrzeugverfolgungsplattform für einen katarischen Kunden mit Flutter, Socket.io und Google Maps - Sub-Sekunden-GPS-Updates, Routenvisualisierung, Geofencing und Fahrthistorie-Wiedergabe.",
        "Optimierte Standortaktualisierungslogik und Daten-Streaming und verbesserte Tracking-Genauigkeit und Flottenüberwachungseffizienz um 40 %.",
        "Implementierte modulare Architektur, reduzierte API-Anfragen um 25 % und verbesserte Karten-Rendering.",
        "Arbeitete mit Server-Teams zusammen, um skalierbare Socket-Event-Flows zu entwerfen und Systemzuverlässigkeit unter Last zu gewährleisten.",
      ],
    },
    {
      company: "Brototype",
      location: "Thiruvananthapuram, Kerala",
      role: "Flutter-Entwicklungspraktikant",
      duration: "Juli 2022 - Feb. 2023",
      description: [
        "Absolvierte ein intensives 6-monatiges Flutter-Entwicklungsprogramm mit praktischer Erfahrung an realen Projekten.",
        "Erwarb fundierte praktische Kenntnisse in Mobile-App-Entwicklung, UI-Implementierung und REST-API-Integration.",
        "Arbeitete mit Mentoren und Kollegen zusammen, um komplexe Probleme zu beheben und die App-Performance über mehrere Projekte hinweg zu verbessern.",
      ],
    },
  ],

  projects: [
    {
      title: "M1 Shipping",
      slug: "m1-shipping",
      summary:
        "Fahrzeuglogistikplattform für VAE, Oman und Irak - migriert von nativem Android/iOS zu Flutter in 30 Tagen. Dual-Flavor-Builds, vollständige RTL/LTR-Unterstützung, 6 Sprachen.",
      description: [
        "Leitete die vollständige Migration von Android (Kotlin) und iOS (Swift) zu Flutter in 30 Tagen und lieferte eine funktionsreiche Fahrzeuglogistikplattform für VAE, Oman und den Irak.",
        "Entwarf Dual-Flavor-Architektur für VAE/Irak aus einer einzigen Codebasis mit Clean Architecture (Presentation/Domain/Data).",
        "Lieferte Fracht- und Fahrzeugverfolgung, Finanz-Workflows, Preiskonditionen, Fahrzeugverkaufsflow mit VIN-Suche und teilbare Listings.",
        "Baute vollständige RTL/LTR-Lokalisierung in Arabisch, Kurdisch, Paschtu, Persisch, Georgisch und Englisch mit ARB-Dateien.",
        "Implementierte BLoC, Dio, GetIt und go_router mit tokenbasierter Auth, Umgebungswechsel und strukturiertem Fehler-Handling.",
      ],
      tags: ["Flutter", "Clean Architecture", "Multi-flavor", "RTL/LTR", "BLoC"],
      accent: "cyan",
      highlights: ["30-Tage-Lieferung", "VAE · Oman · Irak", "6 Sprachen"],
      links: {
        playStore: "https://play.google.com/store/apps/details?id=com.m1shipping.android&hl=en_US",
        appStore: "https://apps.apple.com/ae/app/m1-shipping/id6505103589",
      },
    },
    {
      title: "Okinawa Navi",
      slug: "okinawa-navi",
      summary:
        "Regionalinformations-App für Okinawa mit aktuellen Nachrichten, Wetterwarnungen, Veranstaltungen und Restaurantempfehlungen. Über 10.000 Downloads auf Android.",
      description: [
        "Entwickelte eine regionale Info-App für Okinawa mit aktuellen Nachrichten, Wetterwarnungen, Veranstaltungsupdates und Restaurantempfehlungen.",
        "Implementierte eine In-App-WebView zum nahtlosen Laden externer Artikel, Videos und lokaler Inhalte.",
        "Integrierte eine interaktive Regenradar-Karte zur Verfolgung von Live-Niederschlägen und Wettermustern.",
        "Im Play Store und App Store veröffentlicht mit über 10.000 Downloads auf Android.",
      ],
      tags: ["Flutter", "WebView", "Maps", "Push Notifications"],
      accent: "teal",
      highlights: ["10.000+ Android-Downloads"],
      links: {
        playStore: "https://play.google.com/store/apps/details?id=com.proalliance.okinavi&hl=en_US",
        appStore: "https://apps.apple.com/jp/app/%E6%B2%96%E7%B8%84%E3%83%8A%E3%83%93/id1623775334",
      },
    },
    {
      title: "Look Meal",
      slug: "look-meal",
      summary:"Ernährungs- und Lebensmittel-Such-App - Kaloriensuche für Gerichte, Zutaten und verpackte Produkte mit erweiterter Filterung und benutzerdefinierten Sammlungen. Über 10.000 Downloads.",
      description: [
        "Entwickelte eine plattformübergreifende Ernährungssuch-App, mit der Nutzer Kalorien und Nährwertinfos für Gerichte, Zutaten und verpackte Produkte mit erweiterter Sortierung und Filterung suchen können.",
        "Implementierte Stempel-Sammel-Belohnungen, In-App-Social-Sharing und benutzerdefinierte Lebensmittelsammlungen.",
        "Im Play Store und App Store mit über 10.000 Downloads in Japan veröffentlicht.",
      ],
      highlights: ["10.000+ Downloads"],
      tags: ["Flutter", "REST APIs", "Search", "Gamification"],
      accent: "sky",
      links: {
        playStore: "https://play.google.com/store/apps/details?id=com.allright.lookmeal&hl=en_US",
        appStore: "https://apps.apple.com/jp/app/%E3%83%AB%E3%83%83%E3%82%AF%E3%83%9F%E3%83%BC%E3%83%AB-%E3%82%AB%E3%83%AD%E3%83%AA%E3%83%BC-%E6%A0%84%E9%A4%8A%E7%B4%A0-pfc-%E3%83%80%E3%82%A4%E3%82%A8%E3%83%83%E3%83%88-%E5%A4%96%E9%A3%9F/id6478847606",
      },
    },
    {
      title: "Tabeh GPS",
      slug: "tabeh-gps",
      summary:
        "Intelligentes Echtzeit-Fahrzeugtracking mit Sub-Sekunden-GPS, Geofencing, Kraftstoffwarnungen und Fahrthistorie. Wird von Flottenmanagern in Saudi-Arabien genutzt.",
      description: [
        "Entwickelte eine Echtzeit-Fahrzeugverfolgungsapp mit Flutter mit präzisen GPS-Updates, Fahrthistorie-Wiedergabe, Kraftstoffwarnungen und Geofencing-Überwachung.",
        "Implementierte Routenverlauf und Fahrthistorie-Wiedergabe für detaillierte Überprüfung vergangener Fahrten.",
        "Fügte Kraftstoffüberwachung mit automatischen Warnungen bei plötzlichen Abfällen und ungewöhnlichen Verbrauchsmustern hinzu.",
        "Baute Echtzeit-Benachrichtigungen für Zündung, starke Beschleunigung und Geofence-Verletzungen.",
        "Integrierte Geofencing und Sicherheitszonen, um Nutzern das Setzen virtueller Grenzen mit automatischen Warnungen zu ermöglichen.",
        "Erweiterte Analysen zu Fahrerverhalten, Fahrzeugleistung und Fahreffizienz.",
        "Im Play Store und App Store mit wachsender Verbreitung bei Flottenmanagern in Saudi-Arabien veröffentlicht.",
      ],
      tags: ["Flutter", "Socket.io", "Google Maps", "Geofencing", "Analytics"],
      accent: "cyan",
      links: {
        playStore: "https://play.google.com/store/apps/details?id=com.tabehgps.app&hl=en_US",
        appStore: "https://apps.apple.com/us/app/tabeh-gps/id6736398833",
      },
    },
    {
      title: "Rental Anshin Kun",
      slug: "rental-anshin-kun",
      summary:
        "360°-Schadenserfassungssystem - verknüpfte Mieter- und Prüfer-Apps mit Panoramaansichten und QR-basiertem Foto-Upload für japanisches Immobilienmanagement.",
      description: [
        "Baute ein integriertes System aus Mieter- und Prüfer-App für zentrale Immobilienschadensberichte in Japan.",
        "Implementierte 360°-Panoramaansichten zur präzisen Lokalisierung von Schäden durch Nutzer.",
        "Baute QR-basierten Foto-Upload für Transparenz und Nachverfolgbarkeit von Beweisen.",
        "Ermöglichte Prüfern die Verifizierung gemeldeter Schäden oder das Hinzufügen neuer Befunde im selben System.",
        "Vereinfachte Kommunikation und verbesserte Berichtsgenauigkeit über mehrere Immobilienverwaltungsteams.",
      ],
      tags: ["Flutter", "360° View", "QR", "Multi-app System"],
      accent: "sky",
    },
    {
      title: "M1 Cam",
      slug: "m1-cam",
      summary:
        "Warehouse-Capture-App für M1 Shipping-Teams - Anmeldung, Suche nach Lot, VIN oder Container, Medienerfassung, Dokumentenverwaltung, GPS-Speicherung und Abschluss von Ladeaufgaben.",
      description: [
        "Baute einen Flutter-Capture-Flow für Warehouse-Mitarbeiter mit Authentifizierung über die M1 reports API und Wiederaufnahme über eine lokal gespeicherte Session.",
        "Unterstützte Lot No.-, VIN- und Container-Workflows mit Hauptbild, Fahrzeugbildern, Schadensbildern sowie Lade- und Entladebildern.",
        "Implementierte Uploads für Versanddokumente, Rechnungen, B/L und weitere Dokumente mit lokaler Dateiauswahl, beschränkt auf PDF und DOCX.",
        "Ergänzte GPS-Standorterfassung, Ladeabschluss für unterstützte Container-Workflows, Offline-Status-UI und Logout mit Session-Bereinigung.",
      ],
      tags: ["Flutter", "Media Capture", "Documents", "GPS", "Connectivity"],
      accent: "teal",
      highlights: ["Warehouse workflow", "Lot · VIN · Container", "PDF/DOCX uploads"],
    },
    {
      title: "M1 Yard",
      slug: "m1-yard",
      summary:
        "Mobile Operations-App für ausgewählte Yard-Workflows - Gate-Pass-Prüfung, VIN-Scanning, Fahrzeugbewegungen, GPS-Updates, Bestandsübersicht und Stock Audits.",
      description: [
        "Baute eine Flutter-Operations-App mit feature-first Clean Architecture, BLoC-State-Management, authentifizierten API-Workflows und yard-bezogener lokaler Persistenz.",
        "Implementierte Session-Restore, Yard-Auswahl, VIN-QR/Barcode-Scanning, Fahrzeugsuche, Bewegungsaufzeichnung, GPS-Lesen/Speichern und M1-Gate-Pass-Prüfung.",
        "Lieferte Bestandsdashboards, kundenbezogene Fahrzeugzahlen, debounced serverseitige Fahrzeugsuche, vollständige Fahrzeugakten, gecachte Medienkarussells und Fullscreen-Zoom.",
        "Ergänzte Audit-Start/Fortsetzung, manuelle oder gescannte VIN-Erfassung, Gefunden/Fehlend/Extra-Zähler, Audit-Abschluss, Excel-Report-Download und koordinierte Token-Aktualisierung bei 401.",
      ],
      tags: ["Flutter", "Clean Architecture", "BLoC", "Barcode", "Stock Audits"],
      accent: "cyan",
      highlights: ["Yard operations", "VIN scanning", "Excel audit reports"],
    },
  ],

  education: [
    {
      degree: "Bachelor of Engineering in Informatik",
      institution: "Rohini College of Engineering & Technology, Kanyakumari (Anna University)",
      duration: "2017 - 2021",
    },
    {
      degree: "Abitur - Naturwissenschaften",
      institution: "S.N English Medium School",
      duration: "2015 - 2017",
    },
    {
      degree: "Mittlere Reife (S.S.L.C)",
      institution: "Boys Higher Secondary School",
      duration: "2015",
    },
  ],

  certifications: enCertifications,

  navSections: [
    { id: "home", label: "Start" },
    { id: "projects", label: "Projekte" },
    { id: "experience", label: "Erfahrung" },
    { id: "about", label: "Über" },
    { id: "education", label: "Bildung" },
    { id: "certifications", label: "Zertifikate" },
    { id: "contact", label: "Kontakt" },
  ],

  ui: {
    about: { eyebrow: "Über", title: "Ingenieur, der liefert." },
    experience: { eyebrow: "Erfahrung", title: "Wo ich gebaut habe." },
    projects: {
      eyebrow: "Projekte",
      title: "Ausgelieferte Produkte.",
      desc: "7 Produktions-Apps. Live in den VAE, Japan, Saudi-Arabien und darüber hinaus.",
      filters: { all: "Alle", published: "Veröffentlicht", enterprise: "Enterprise" },
      inspect: "Ansehen",
      close: "Schließen",
      highlightsLabel: "Highlights",
      architectureLabel: "Architektur",
      storeLinksLabel: "Store-Links",
      internalApp: "Interne App",
      copyLink: "Link kopieren",
      linkCopied: "Link kopiert",
    },
    education: { eyebrow: "Bildung", title: "Akademischer Werdegang." },
    certifications: {
      eyebrow: "Zertifikate",
      title: "Zertifikate.",
      desc: "Nachweise für KI, agentische Workflows, Flutter und Informatikgrundlagen, die die ausgelieferte Arbeit stützen.",
      allFilter: "Alle",
      showAll: "Alle anzeigen",
      showLess: "Weniger anzeigen",
      copied: "Kopiert",
      copyId: "ID kopieren",
      issued: "Ausgestellt",
      credentialId: "Zertifikats-ID",
      skills: "Skills",
      categories: {
        "ai-agentic": "KI & Agentic",
        "mobile-cs": "Mobile & Informatik",
      },
    },
    contact: {
      eyebrow: "Kontakt",
      title: "Lass uns reden.",
      desc: "Offen für Stellen, Freelance-Projekte und Produktgespräche.",
      sendMessage: "Nachricht senden",
      sendMessageDesc: "Teile Kontext, Zeitplan oder Stellendetails mit und ich antworte mit dem nächsten Schritt.",
      sendAnother: "Weitere Nachricht senden",
      sendError: "Nachricht konnte nicht gesendet werden. Bitte versuche es erneut.",
      directEmailPrompt: "Lieber per E-Mail?",
      emailCopied: "Kopiert",
      validation: {
        nameRequired: "Bitte gib deinen Namen ein.",
        nameMin: "Der Name muss mindestens 2 Zeichen lang sein.",
        nameMax: "Der Name darf maximal 120 Zeichen lang sein.",
        emailRequired: "Bitte gib deine E-Mail-Adresse ein.",
        emailInvalid: "Gib eine gültige E-Mail-Adresse ein (z. B. name@domain.com).",
        emailMax: "Die E-Mail-Adresse ist zu lang.",
        subjectRequired: "Bitte gib einen kurzen Betreff ein.",
        subjectMin: "Der Betreff muss mindestens 3 Zeichen lang sein.",
        subjectMax: "Der Betreff darf maximal 200 Zeichen lang sein.",
        messageRequired: "Bitte schreibe eine Nachricht.",
        messageMin: "Schreibe mindestens 10 Zeichen für genügend Kontext.",
        messageMax: "Die Nachricht darf maximal 4.000 Zeichen lang sein.",
        captchaRequired: "Bitte schließe die Sicherheitsprüfung vor dem Senden ab.",
      },
      fieldsReady: "bereit",
      minCharsHint: "min. 10",
      verified: "Verifiziert",
      fields: { name: "Name", email: "E-Mail", subject: "Betreff", message: "Nachricht" },
      placeholders: {
        name: "Aswin Subhash…",
        email: "you@example.com…",
        subject: "Projektanfrage…",
        message: "Erzähl mir mehr…",
      },
      send: "Nachricht senden",
      sending: "Wird gesendet…",
      sent: "Nachricht gesendet.",
      sentDesc: "Danke für deine Nachricht. Ich werde mich in Kürze melden.",
    },
    theme: { label: "Design", system: "System", light: "Hell", dark: "Dunkel" },
    footer: { privacy: "Datenschutz", terms: "Nutzungsbedingungen", backToTop: "Nach oben" },
    notFound: { title: "Seite nicht gefunden.", desc: "Dieser Pfad existiert hier nicht. Kehre zur Startseite zurück oder öffne das Kontaktformular.", home: "Startseite", contact: "Kontakt" },
    resumeModal: { title: "Lebenslauf-Vorschau", download: "PDF herunterladen", openTab: "In neuem Tab öffnen", close: "Vorschau schließen" },
    palette: { open: "Befehlspalette öffnen", label: "Befehlspalette", placeholder: "Zu Abschnitt, Projekt, Design oder Sprache springen…", empty: "Keine passenden Befehle.", previewResume: "Lebenslauf ansehen & herunterladen", copyEmail: "E-Mail-Adresse kopieren", emailCopied: "E-Mail kopiert", groups: { sections: "Abschnitte", projects: "Projekte", actions: "Schnellaktionen", preferences: "Einstellungen" }, hints: { navigate: "navigieren", select: "auswählen", close: "schließen" } },
    nav: { resume: "Lebenslauf", downloadResume: "Lebenslauf herunterladen" },
    hero: {
      viewProjects: "Projekte ansehen",
      resume: "Lebenslauf",
      sayHello: "Hallo sagen",
    },
    about_spec: {
      base: "Standort",
      focus: "Fokus",
      experience: "Erfahrung",
      platforms: "Plattformen",
      status: "Status",
      available: "Verfügbar",
      focusVal: "Flutter · Dart",
      expVal: "3+ Jahre",
      platformsVal: "Android · iOS",
    },
    featured: "Hervorgehoben",
  },
};

export const translations: Record<Lang, Translations> = { en, ar, ja, de };
