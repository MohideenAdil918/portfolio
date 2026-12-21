/* Arabic copy — mirrors the text-bearing exports of data.ts / designs.ts. Non-text fields are reused from English. */
import * as en from "./data";
import { designs, designsIntro, showcase } from "./designs";
import type { Lang } from "./i18n";

export const profileAr: typeof en.profile = {
  ...en.profile,
  role: "مطوّر متكامل،",
  roleSuffix: "ومصمّم",
  titleRole: "مطوّر ومستقل ومؤسس وحلّال للمشكلات",
  taglineSmall: "أصمّم وأبني منتجات",
  taglineSerif: "تُحدث أثرًا حقيقيًا.",
  availability: "متاح للعمل",
  location: "دبي",
  locationCountry: "الإمارات العربية المتحدة",
  locationShort: "دبي، الإمارات",
  bio: "مطوّر ويب متكامل ومستقل ومهندس برمجيات وحلّال للمشكلات. شغوف ببناء منتجات وتطبيقات ويب مبتكرة تقدّم تجربة استخدام استثنائية.",
  eyebrowRole: "مهندس مبدع",
  eyebrowTagline: "نبني المستقبل",
};

export const navAr: typeof en.nav = [
  { label: "الرئيسية", href: "#top" },
  { label: "نبذة", href: "#about" },
  { label: "الأعمال", href: "#designs" },
  { label: "التصاميم", href: "/designs" },
  { label: "المدوّنة", href: "/blog" },
];

export const navMoreAr: typeof en.navMore = [
  { label: "الروابط", sub: "حساباتي وملفاتي", href: "#guestbook" },
  { label: "الأدوات", sub: "معداتي وبرامجي", href: "#about" },
  { label: "المعرض", sub: "تصاميم الويب والتطبيقات", href: "#designs" },
];

export const qualitiesAr: string[] = [
  "سهل الاستخدام",
  "متكيّف",
  "سلس",
  "جاهز للمستقبل",
  "محسّن لمحركات البحث",
  "غامر",
  "محمي",
  "موثوق",
  "جذّاب",
];

export const aboutIntroAr: typeof en.aboutIntro = {
  ...en.aboutIntro,
  label: "نظرة سريعة",
  headingPlain: "خبير واحد.",
  headingAccent: "كل التفاصيل.",
  paragraph:
    "أنا محي الدين عادل، مطوّر يقوم عمله على الهندسة، أحوّل التحديات المعقّدة إلى منتجات ويب سريعة وحديثة، مع Next.js وهندسة التطبيقات المتكاملة في صميم عملي وشيفرة نظيفة قابلة لإعادة الاستخدام ومبنية للأداء. أصمّم الواجهة، وأبني الواجهة الأمامية، وأطوّر الأنظمة الخلفية التي تقف وراءها، فلا يضيع شيء بين مصمّم ومطوّر ومدير حساب. لأنني أنا الشخص الوحيد.",
  points: [
    "تتحدّث مباشرة مع الشخص الذي يبني منتجك، من أول مكالمة حتى الإطلاق.",
    "ترى تقدّمًا فعليًا مبكرًا، لا مجرد نماذج ووعود.",
    "تحصل على نطاق عمل واضح وخطة تسليم ودعم قبل أن يُطلق أي شيء.",
  ],
  ctaText: "تعمّق أكثر",
};

export const aboutCarouselAr: typeof en.aboutCarousel = [
  { ...en.aboutCarousel[0], alt: "شاشة تطبيق Padelo لحجز ملاعب البادل" },
  { ...en.aboutCarousel[1], alt: "شاشة تطبيق Homora لشراء أو استئجار منزل" },
  { ...en.aboutCarousel[2], alt: "شاشة تطبيق Trimly لحجز الصالونات والحلاقين" },
];

export const philosophyItemsAr: typeof en.philosophyItems = [
  { label: "الحركة", title: "تفاعلات دقيقة", description: "حركة خفيفة تؤكد نيّة المستخدم دون أن تشتّت انتباهه." },
  { label: "الخطوط", title: "الطباعة", description: "تسلسل واضح وإيقاع مريح يجعل القراءة سهلة." },
  { label: "الاستجابة", title: "سرعة الاستجابة", description: "كل مرور أو نقرة أو تركيز يحظى بردّ فوري وواضح." },
  { label: "الإتقان", title: "الاهتمام بالتفاصيل", description: "تكمن الجودة في الحواف: المسافات والتوقيت والحالات." },
];

export const globeLocationsAr: typeof en.globeLocations = [
  { ...en.globeLocations[0], label: "الهند" },
  { ...en.globeLocations[1], label: "الإمارات" },
];

export const footerIntroAr: typeof en.footerIntro = {
  headingTop: "لنصنع",
  headingBottom: "شيئًا حقيقيًا.",
  signature: en.footerIntro.signature,
  contactBlurb: "منفتح على المشاريع المستقلة والعقود والتعاون. واتساب هو أسرع طريق للحصول على ردّ.",
  whatsappMessage: "مرحبًا، وجدت موقعك الشخصي وأودّ التحدث معك.",
  blurb:
    "أبني تجارب رقمية ذات قيمة، سطرًا برمجيًا بعد سطر. أصمّم واجهات تنبض بالحياة، وأحلّ مشكلات تصنع فرقًا، وأحوّل الأفكار إلى واقع. لكل بكسل غاية، ولكل تفاعل حكاية.",
};

export const footerColumnsAr: typeof en.footerColumns = [
  {
    title: "عام",
    links: [
      { name: "الرئيسية", href: "#top" },
      { name: "تصاميم المواقع", href: "/designs" },
      { name: "المعرض", href: "#designs" },
      { name: "الأدوات", href: "#about" },
    ],
  },
  {
    title: "نبذة",
    links: [
      { name: "عنّي", href: "#about" },
      { name: "المشاريع", href: "#designs" },
      { name: "تواصل", href: "#guestbook" },
    ],
  },
  {
    title: "قانوني",
    links: [
      { name: "سياسة الخصوصية", href: "#guestbook" },
      { name: "الشروط والأحكام", href: "#guestbook" },
    ],
  },
];

export const coverageAr: typeof en.coverage = {
  ...en.coverage,
  eyebrow: "التغطية",
  headingPlain: "كل إمارة.",
  headingAccent: "وما وراءها.",
  intro:
    "أقيم في دبي وأبني مواقع إلكترونية وتطبيقات وبرمجيات أعمال لفرق في الإمارات السبع، وأعمل عن بُعد مع عملاء في الهند وحول العالم.",
  regions: en.coverage.regions.map((r) => ({
    ...r,
    name:
      {
        "abu-dhabi": "أبوظبي",
        dubai: "دبي",
        sharjah: "الشارقة",
        ajman: "عجمان",
        "umm-al-quwain": "أم القيوين",
        "ras-al-khaimah": "رأس الخيمة",
        fujairah: "الفجيرة",
      }[r.key] ?? r.name,
  })),
  worldwide: ["الهند", "عن بُعد، حول العالم"],
};

/* ------------------------------ designs.ts text ---------------------------- */

export const designsIntroAr: typeof designsIntro = {
  headingPlain: "معرض",
  headingAccent: "التصاميم",
};

const designTaglinesAr: Record<string, string> = {
  halvard: "صفحة هبوط لوكالة عقارية",
  velloro: "صفحة هبوط لتأجير السيارات الفاخرة",
  leasora: "لوحة تحكم للملّاك للإيجارات والدفعات",
  dealcrest: "نظام CRM عقاري للصفقات والمحادثات المباشرة",
  canvaro: "سوق فني ببطاقات أعمال تنفرد كالمروحة",
  padelo: "تطبيق لحجز ملاعب نادي البادل",
  homora: "تطبيق عقاري لشراء المنازل أو استئجارها",
  trimly: "تطبيق حجز صالونات وحلاقين مع محفظة استرداد نقدي",
  dentiva: "تطبيق للعناية بالأسنان مع حجز المواعيد والروتين اليومي",
  parcely: "تطبيق توصيل الطرود مع تتبّع مباشر",
  roamly: "تطبيق لحجز الرحلات والوجهات السياحية",
  brewly: "تطبيق لطلب القهوة وبرنامج الولاء",
  bitely: "تطبيق توصيل طعام مع تتبّع مباشر للطلب",
  kicksy: "تطبيق متجر أحذية رياضية",
  fundly: "تطبيق مالي شخصي مع البطاقات والتحليلات",
  nutrio: "تطبيق للتغذية وتتبّع اللياقة",
  examora: "تطبيق لإدارة الامتحانات في المدارس",
  hemlo: "متجر مستلزمات منزلية مع لوحة تحكم للإدارة",
  rivelle: "متجر قمصان مخطّطة مع مرشد للمقاسات ولوحة إدارة",
  aerivo: "مكتب حجز رحلات الطيران الخاص بالطائرات الخاصة",
  convoya: "مراسلة العملاء عبر الرسائل النصية وواتساب والبريد الإلكتروني",
  clinira: "مكتب استقبال لعيادة مع صندوق وارد واتساب",
  pillora: "منضدة صيدلية ومكتب إداري خلفي",
  oakhaus: "متجر أثاث مع مشهد فيلمي مثبّت في الواجهة",
};

const showcaseAr: Record<string, Pick<(typeof showcase)[number], "headerText" | "description" | "features">> = {
  halvard: {
    headerText: "صفحة هبوط هادئة بأسلوب تحريري لوكالة عقارية تبيع المنازل بالخطوط الكبيرة والفيديو.",
    description:
      "آردن صفحة هبوط لوكالة عقارية بخطوط ضخمة ولوحة ألوان محايدة دافئة وسرد بصري مرتبط بالتمرير يترك للصور مهمة البيع.",
    features: [
      "واجهة بعنوان ضخم تنفتح على صورة عقار بملء الشاشة",
      "جولات مصوّرة تتيح للمشترين زيارة المنزل قبل معاينته",
      "تمرير سلس عبر Lenis مع ظهور العناصر بـ GSAP ScrollTrigger",
      "تنقّل بين العقارات والاستثمار والوكلاء مع زر حجز مكالمة بنقرة واحدة",
    ],
  },
  velloro: {
    headerText: "صفحة هبوط داكنة وسينمائية لتأجير السيارات الفاخرة مع شريط حجز بلمسة ليموني.",
    description:
      "سترادا صفحة هبوط لتأجير السيارات الفاخرة: واجهة داكنة مبهرة وأسطول قابل للتصفية وشريط حجز ينقل الزائر من التصفّح إلى الحجز في ثوانٍ.",
    features: [
      "مبدّل الفئات (رياضية، دفع رباعي، سيدان، كهربائية) مع إحصاءات حيّة للتسارع والقوة والسعر",
      "شريط حجز مع خيار السائق والرحلة ذهابًا وإيابًا وتواريخ الاستلام والإرجاع",
      "بطاقات أسطول قابلة للتصفية مع عيّنات الألوان",
      "عدّادات ثقة متحرّكة وحركة تمرير بـ GSAP وLenis",
    ],
  },
  leasora: {
    headerText: "لوحة تحكم للمُلّاك تتابع الإيجارات والدفعات والصيانة في كل منزل تؤجّره.",
    description:
      "ميرتل لوحة تحكم من صفحة واحدة للمالك تتابع الإيجارات المحصّلة والرصيد النقدي والدفعات عبر محفظة منازل مؤجَّرة، مع تصميم متوافق للتطبيق على الجوال.",
    features: [
      "بطاقات صافي الدخل والإيجار المحصّل والتكاليف مع مخططات اتجاه مصغّرة",
      "مخطط الرصيد النقدي ومؤشّر إيجار الشهر يوضح من دفع",
      "سجل حركة الأموال مع عرض البطاقات والمحفظة للدفعات",
      "صفحات التقويم والمنازل والمستأجرين والإعدادات، متجاوبة حتى شريط تبويب سفلي",
    ],
  },
  dealcrest: {
    headerText: "نظام CRM عقاري يجمع العقارات والصفقات ومحادثات العملاء في مساحة عمل زجاجية أنيقة.",
    description:
      "لينتل نظام CRM عقاري يضم العقارات ومسار الصفقات ومحادثة مباشرة، في واجهة زجاجية شفافة تبقى واضحة على الحاسوب والجوال.",
    features: [
      "مخطط العمولات ولوحة مسار الصفقات حسب المرحلة",
      "عرض دوّار للعقارات المميّزة مع حالة البيع والموقع",
      "محادثة مباشرة مع ملاحظات صوتية وصور من العملاء",
      "أجندة يومية بالمعاينات والمكالمات ومتابعات العملاء",
    ],
  },
  canvaro: {
    headerText: "صفحة هبوط لسوق فني تنفرد فيه بطاقات الأعمال كالمروحة على جدار ورقي دافئ.",
    description:
      "جيسو صفحة هبوط لسوق فني يعرض فيه الفنانون أعمالهم ويبيعونها ويجد المقتنون القطعة التي سيعيشون معها، تتصدّرها مروحة من بطاقات الأعمال الفنية.",
    features: [
      "مروحة بطاقات أعمال في الواجهة تنفرد مع وسوم حسابات الفنانين",
      "عرض السوق للعرض والبيع واقتناء الأعمال الأصلية",
      "ميزة جلسات الاستوديو مع فيديو الفنان وأدوات التشغيل",
      "دعوة للاشتراك بالعضوية مع تمرير Lenis السلس وحركة GSAP",
    ],
  },
};


/* --------------------------- process + faq sections ------------------------ */

export const processIntroAr: typeof en.processIntro = {
  headingPlain: "من أول مكالمة إلى",
  headingAccent: "يوم الإطلاق",
  intro:
    "تعمل معي مباشرة من الفكرة حتى الإطلاق: المتطلبات والتصميم والبرمجة والاختبار والنشر. بلا وسطاء ولا تسليمات بين الأيدي.",
};

export const processStepsAr: typeof en.processSteps = [
  { title: "الاكتشاف", text: "نستعرض أهدافك ومستخدميك وما لا غنى عنه. ثم أحدّد إصدارًا أول واضحًا وما يلزم ربطه به." },
  { title: "التصميم", text: "أرسم الشاشات وتدفّق الاستخدام، ثم أصمّم المهام الأساسية للأجهزة التي يستخدمها عملاؤك فعلًا." },
  { title: "التطوير", text: "أبني الواجهة والبيانات ومنطق الخلفية معًا، وأشاركك نسخًا عاملة أثناء العمل لتبدي ملاحظاتك." },
  { title: "الاختبار", text: "أجرّب سيناريوهات عمل حقيقية والصلاحيات والحالات الحدّية وأحجام الشاشات قبل أي إطلاق." },
  { title: "الإطلاق", text: "أنشر الإصدار المتفق عليه، وأسلّمه مع ملاحظات واضحة، وأرتّب آلية الدعم المستمر." },
];

export const faqIntroAr: typeof en.faqIntro = {
  headingPlain: "أسئلة",
  headingAccent: "وأجوبة",
  subtitle: "لم تجد سؤالك؟ أرسله إليّ وسأردّ عليك شخصيًا.",
  link: { label: "اسألني مباشرة", href: "#guestbook" },
};

export const faqsAr: typeof en.faqs = [
  { question: "كم تبلغ تكلفة موقع مخصّص في الإمارات؟", answer: "تعتمد على نطاق العمل. أرسل لي متطلباتك وسأقدّم لك عرض سعر ثابتًا." },
  { question: "كم يستغرق التطوير؟", answer: "يعتمد على نطاق العمل. بعد اطّلاعي على متطلباتك سأشاركك جدولًا زمنيًا واقعيًا بمراحل واضحة." },
  { question: "ما الدعم المتوفر بعد الإطلاق؟", answer: "يُتّفق على الدعم مسبقًا، فتعرف من يتولّى ماذا بعد تشغيل الموقع. أخبرني بما تحتاجه وسأوضّح لك الخيارات." },
  { question: "هل يمكنك تطوير الواجهة الأمامية والخلفية معًا؟", answer: "نعم. أبني الواجهة والنظام الخلفي الذي يقف وراءها، بما في ذلك قاعدة البيانات وتسجيل الدخول وواجهات البرمجة، كعمل واحد متكامل." },
  { question: "هل يمكنك استبدال موقع ووردبريس الحالي؟", answer: "نعم. أراجع ما لديك اليوم، وأعيد بناءه، وأنقل محتواك مع الحفاظ على عمل الروابط المهمة." },
  { question: "هل تعمل مع شركات خارج الإمارات؟", answer: "نعم. أعمل عن بُعد مع عملاء في الإمارات وخارجها، ونتفق في البداية على أوقات التواصل والمراجعة." },
];

/* ------------------------------- selector ---------------------------------- */

/** Everything text-bearing, resolved for a language. Non-text fields come from the English objects. */
export function getContent(lang: Lang) {
  if (lang === "ar") {
    return {
      profile: profileAr,
      nav: navAr,
      navMore: navMoreAr,
      qualities: qualitiesAr,
      aboutIntro: aboutIntroAr,
      aboutCarousel: aboutCarouselAr,
      philosophyItems: philosophyItemsAr,
      globeLocations: globeLocationsAr,
      footerIntro: footerIntroAr,
      footerColumns: footerColumnsAr,
      coverage: coverageAr,
      processIntro: processIntroAr,
      processSteps: processStepsAr,
      faqIntro: faqIntroAr,
      faqs: faqsAr,
      designsIntro: designsIntroAr,
      designs: designs.map((d) => ({ ...d, tagline: designTaglinesAr[d.slug] ?? d.tagline })),
      showcase: showcase.map((p) => ({ ...p, ...showcaseAr[p.id] })),
    };
  }
  return {
    profile: en.profile,
    nav: en.nav,
    navMore: en.navMore,
    qualities: en.qualities,
    aboutIntro: en.aboutIntro,
    aboutCarousel: en.aboutCarousel,
    philosophyItems: en.philosophyItems,
    globeLocations: en.globeLocations,
    footerIntro: en.footerIntro,
    footerColumns: en.footerColumns,
    coverage: en.coverage,
    processIntro: en.processIntro,
    processSteps: en.processSteps,
    faqIntro: en.faqIntro,
    faqs: en.faqs,
    designsIntro,
    designs,
    showcase,
  };
}
