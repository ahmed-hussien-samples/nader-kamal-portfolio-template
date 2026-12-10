import type { Bi } from './i18n';

export const site = {
  name: 'Nadia Kamal',
  nameAr: 'نادية كمال',
  role: { en: 'Product designer and front-end developer', ar: 'مصمم منتجات ومطوّر واجهات' } as Bi,
  where: { en: 'London, working remotely', ar: 'لندن، أعمل عن بُعد' } as Bi,
  line: {
    en: 'I design and build product interfaces for teams that care how the thing feels.',
    ar: 'أصمم وأبني واجهات المنتجات للفرق التي تهتم بإحساس المنتج.',
  } as Bi,
  intro: {
    en: 'Ten years between design and code: research, interface, design systems, and the front-end that ships them. I work with banks, publishers and small product teams, usually for one to three months at a time.',
    ar: 'عشر سنوات بين التصميم والكود: بحث وواجهات وأنظمة تصميم والواجهة الأمامية التي تنفذها. أعمل مع بنوك ودور نشر وفرق منتجات صغيرة، عادة من شهر إلى ثلاثة أشهر في المرة.',
  } as Bi,
  email: 'hello@nadiakamal.design',
  phone: '+44 7700 900 123',
  availability: { en: 'Available from January', ar: 'متاح من يناير' } as Bi,
  socials: [
    { label: 'Email', href: 'mailto:hello@nadiakamal.design' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/' },
    { label: 'GitHub', href: 'https://github.com/' },
    { label: 'Dribbble', href: 'https://dribbble.com/' },
  ],
  nav: [
    { href: '/work', label: { en: 'Work', ar: 'الأعمال' } as Bi },
    { href: '/about', label: { en: 'About', ar: 'عني' } as Bi },
    { href: '/services', label: { en: 'Services', ar: 'الخدمات' } as Bi },
    { href: '/testimonials', label: { en: 'Clients', ar: 'العملاء' } as Bi },
    { href: '/contact', label: { en: 'Contact', ar: 'تواصل' } as Bi },
  ],
};

export const numbers: { value: string; label: Bi }[] = [
  { value: '10', label: { en: 'Years designing and building', ar: 'سنوات بين التصميم والبناء' } },
  { value: '48', label: { en: 'Products shipped', ar: 'منتج تم إطلاقه' } },
  { value: '21', label: { en: 'Clients and teams', ar: 'عميل وفريق' } },
  { value: '6', label: { en: 'Awards and mentions', ar: 'جوائز وإشارات' } },
];

export type Project = {
  slug: string;
  name: string;
  client: Bi;
  year: string;
  tags: Bi[];
  cover: string;
  summary: Bi;
  role: Bi;
  team: Bi;
  timeline: Bi;
  problem: Bi;
  approach: { title: Bi; text: Bi }[];
  outcome: { value: string; label: Bi }[];
  quote?: { text: Bi; who: Bi };
  gallery: { src: string; alt: Bi }[];
  featured?: boolean;
};

export const projects: Project[] = [
  {
    slug: 'northline',
    name: 'Northline',
    client: { en: 'Northline Bank', ar: 'بنك نورثلاين' },
    year: '2025',
    tags: [{ en: 'Product design', ar: 'تصميم منتج' }, { en: 'Front-end', ar: 'واجهات' }],
    cover: '/img/cover-northline.png',
    summary: {
      en: 'A retail banking app rebuilt around one question: what do I need to do today?',
      ar: 'تطبيق مصرفي للعملاء أُعيد بناؤه حول سؤال واحد: ما الذي عليّ فعله اليوم؟',
    },
    role: { en: 'Lead designer and front-end', ar: 'المصمم الرئيسي والواجهة الأمامية' },
    team: { en: 'Two engineers, one researcher', ar: 'مهندسان وباحثة' },
    timeline: { en: '9 weeks', ar: '9 أسابيع' },
    problem: {
      en: 'The old app opened on a grid of thirty tiles. People used four of them. Support tickets were mostly "where do I find...", and the app store rating had slipped to 3.1.',
      ar: 'كان التطبيق القديم يفتح على شبكة من ثلاثين أيقونة. الناس يستخدمون أربعاً منها. معظم شكاوى الدعم كانت «أين أجد...»، وتقييم المتجر هبط إلى 3.1.',
    },
    approach: [
      {
        title: { en: 'Start from the four things', ar: 'البدء من الأشياء الأربعة' },
        text: {
          en: 'Two weeks of session recordings and twelve interviews gave us four jobs that covered 81% of opens: pay someone, check a balance, move money, freeze a card.',
          ar: 'أسبوعان من تسجيلات الجلسات واثنتا عشرة مقابلة أعطتنا أربع مهام تغطي 81% من مرات الفتح: الدفع لشخص، معرفة الرصيد، تحويل أموال، إيقاف بطاقة.',
        },
      },
      {
        title: { en: 'One screen, one job', ar: 'شاشة واحدة، مهمة واحدة' },
        text: {
          en: 'We replaced the grid with a short stack of actions and a live account strip. Everything else moved behind a search that actually finds things.',
          ar: 'استبدلنا الشبكة بقائمة قصيرة من الإجراءات وشريط حسابات حي. وانتقل الباقي خلف بحث يجد الأشياء فعلاً.',
        },
      },
      {
        title: { en: 'Ship it in slices', ar: 'الإطلاق على مراحل' },
        text: {
          en: 'Four releases over nine weeks, each behind a flag with a 5% cohort, so the team could watch the numbers move before the next one.',
          ar: 'أربعة إصدارات خلال تسعة أسابيع، كل واحد خلف مفتاح تجريبي لمجموعة 5%، حتى يرى الفريق الأرقام تتحرك قبل الإصدار التالي.',
        },
      },
    ],
    outcome: [
      { value: '+38%', label: { en: 'Weekly active users', ar: 'مستخدمون أسبوعياً' } },
      { value: '-52%', label: { en: 'Support tickets on navigation', ar: 'شكاوى التنقل' } },
      { value: '4.6', label: { en: 'App Store rating', ar: 'تقييم المتجر' } },
    ],
    quote: {
      text: {
        en: 'Nadia rewrote how we talk about the app internally. Fewer screens, clearer decisions, and the numbers moved.',
        ar: 'نادية غيّر طريقة حديثنا عن التطبيق داخلياً. شاشات أقل وقرارات أوضح، والأرقام تحركت.',
      },
      who: { en: 'Head of Digital, Northline Bank', ar: 'مدير القطاع الرقمي، بنك نورثلاين' },
    },
    gallery: [
      { src: '/img/cover-northline.png', alt: { en: 'Home screen after the rebuild', ar: 'الشاشة الرئيسية بعد إعادة البناء' } },
      { src: '/img/shot-northline.png', alt: { en: 'Payment flow, three steps', ar: 'مسار الدفع في ثلاث خطوات' } },
    ],
    featured: true,
  },
  {
    slug: 'harbor',
    name: 'Harbor',
    client: { en: 'Harbor Analytics', ar: 'هاربر أناليتكس' },
    year: '2024',
    tags: [{ en: 'Design system', ar: 'نظام تصميم' }, { en: 'Front-end', ar: 'واجهات' }],
    cover: '/img/cover-harbor.png',
    summary: {
      en: 'A dashboard that answers a question in two clicks instead of twelve, and the component library behind it.',
      ar: 'لوحة تحكم تجيب على السؤال في نقرتين بدل اثنتي عشرة، ومكتبة المكونات التي تقف خلفها.',
    },
    role: { en: 'Design systems lead', ar: 'مسؤول أنظمة التصميم' },
    team: { en: 'Four engineers, one PM', ar: 'أربعة مهندسين ومدير منتج' },
    timeline: { en: '4 months', ar: '4 أشهر' },
    problem: {
      en: 'Every team had its own table, chart and date picker. The product looked like five products, and a new screen took three weeks to build.',
      ar: 'كان لكل فريق جدوله ورسمه ومنتقي التاريخ الخاص به. بدا المنتج كخمسة منتجات، وكان بناء شاشة جديدة يستغرق ثلاثة أسابيع.',
    },
    approach: [
      {
        title: { en: 'Audit, then cut', ar: 'المراجعة ثم التقليم' },
        text: {
          en: 'We counted what existed: 19 table variants, 11 chart wrappers, 6 date pickers. We kept three tables, two chart types and one picker.',
          ar: 'أحصينا الموجود: 19 نسخة من الجدول و11 غلافاً للرسم و6 منتقيات تاريخ. أبقينا ثلاثة جداول ونوعي رسوم ومنتقياً واحداً.',
        },
      },
      {
        title: { en: 'Tokens first', ar: 'الرموز أولاً' },
        text: {
          en: 'Colour, spacing, type and elevation became tokens with one source of truth, so a brand tweak is a one-line change, not a sweep.',
          ar: 'أصبح اللون والمسافات والخطوط والظلال رموزاً بمصدر واحد، فتعديل العلامة صار سطراً واحداً لا عملية مسح كاملة.',
        },
      },
      {
        title: { en: 'Documented in the code', ar: 'موثّق داخل الكود' },
        text: {
          en: 'Storybook with usage notes, do and do-not examples, and a migration guide for each of the six product teams.',
          ar: 'دليل Storybook مع ملاحظات الاستخدام وأمثلة للصح والخطأ ودليل ترحيل لكل فريق من الفرق الستة.',
        },
      },
    ],
    outcome: [
      { value: '120', label: { en: 'Components shipped', ar: 'مكوّناً تم إطلاقه' } },
      { value: '-41%', label: { en: 'Time to first chart', ar: 'زمن الوصول لأول رسم' } },
      { value: '6', label: { en: 'Teams on one system', ar: 'فرق على نظام واحد' } },
    ],
    gallery: [
      { src: '/img/cover-harbor.png', alt: { en: 'Dashboard overview', ar: 'نظرة عامة على اللوحة' } },
      { src: '/img/shot-harbor.png', alt: { en: 'Component documentation', ar: 'توثيق المكونات' } },
    ],
    featured: true,
  },
  {
    slug: 'mosaic',
    name: 'Mosaic',
    client: { en: 'Mosaic Media', ar: 'موزاييك ميديا' },
    year: '2024',
    tags: [{ en: 'Product design', ar: 'تصميم منتج' }, { en: 'Editorial', ar: 'تحرير' }],
    cover: '/img/cover-mosaic.png',
    summary: {
      en: 'A publishing tool for editors who write in two languages and publish in five formats.',
      ar: 'أداة نشر للمحررين الذين يكتبون بلغتين وينشرون بخمس صيغ.',
    },
    role: { en: 'Product designer', ar: 'مصمم منتج' },
    team: { en: 'Three engineers, two editors', ar: 'ثلاثة مهندسين ومحرران' },
    timeline: { en: '6 months', ar: '6 أشهر' },
    problem: {
      en: 'Editors were writing in Google Docs, formatting in WordPress, and re-typing the same story for the app and the newsletter. Every story took twice as long as it should.',
      ar: 'كان المحررون يكتبون في Google Docs وينسقون في ووردبريس ويعيدون كتابة القصة نفسها للتطبيق والنشرة. كل قصة كانت تستغرق ضعف وقتها.',
    },
    approach: [
      {
        title: { en: 'One story, many outputs', ar: 'قصة واحدة ومخرجات متعددة' },
        text: {
          en: 'We modelled the story once and let the tool render it for web, app, newsletter and social, with per-format overrides that stay visible.',
          ar: 'نمذجنا القصة مرة واحدة وتركنا الأداة تعرضها للويب والتطبيق والنشرة والتواصل الاجتماعي، مع تعديلات لكل صيغة تبقى ظاهرة.',
        },
      },
      {
        title: { en: 'Bilingual by default', ar: 'بلغتين افتراضياً' },
        text: {
          en: 'Arabic and English sit side by side in the editor, with a shared structure and per-language previews.',
          ar: 'العربية والإنجليزية جنباً إلى جنب في المحرر، بهيكل مشترك ومعاينة لكل لغة.',
        },
      },
      {
        title: { en: 'Test with real deadlines', ar: 'اختبار بمواعيد حقيقية' },
        text: {
          en: 'Two editors used it for a live news week before we rolled it out. Three rounds of fixes came out of that week alone.',
          ar: 'استخدمته محررتان في أسبوع أخبار حي قبل التعميم. خرجت من ذلك الأسبوع وحده ثلاث جولات إصلاح.',
        },
      },
    ],
    outcome: [
      { value: '2x', label: { en: 'Stories published per shift', ar: 'قصص تُنشر في الوردية' } },
      { value: '-60%', label: { en: 'Copy-paste steps removed', ar: 'خطوات لصق أُلغيت' } },
      { value: '5', label: { en: 'Output formats', ar: 'صيغ إخراج' } },
    ],
    gallery: [
      { src: '/img/cover-mosaic.png', alt: { en: 'The editor, bilingual layout', ar: 'المحرر بتخطيط ثنائي اللغة' } },
      { src: '/img/shot-mosaic.png', alt: { en: 'Format previews', ar: 'معاينات الصيغ' } },
    ],
    featured: true,
  },
  {
    slug: 'fieldnotes',
    name: 'Fieldnotes',
    client: { en: 'Own product', ar: 'منتج خاص' },
    year: '2023',
    tags: [{ en: 'Product design', ar: 'تصميم منتج' }, { en: 'Build', ar: 'تنفيذ' }],
    cover: '/img/cover-fieldnotes.png',
    summary: {
      en: 'A travel journal that works offline, keeps the dates honest, and exports a book.',
      ar: 'مفكرة سفر تعمل بدون إنترنت وتحفظ التواريخ وتُصدّر كتاباً.',
    },
    role: { en: 'Everything: design, build, support', ar: 'كل شيء: التصميم والبناء والدعم' },
    team: { en: 'Solo', ar: 'فرد واحد' },
    timeline: { en: '7 months, evenings', ar: '7 أشهر، مساءً' },
    problem: {
      en: 'Every journal app I tried wanted a network connection and a subscription, and lost entries when the signal dropped on a train.',
      ar: 'كل تطبيق مفكرة جربته أراد اتصالاً واشتراكاً، وفقد المدخلات حين انقطع الشبكة في القطار.',
    },
    approach: [
      {
        title: { en: 'Local first', ar: 'محلي أولاً' },
        text: {
          en: 'Entries live on the device, sync when they can, and never block the write. Conflicts resolve by showing both versions.',
          ar: 'المدخلات تعيش على الجهاز وتتزامن عند الإمكان ولا تمنع الكتابة. تُحل التعارضات بعرض النسختين.',
        },
      },
      {
        title: { en: 'Photographs as the spine', ar: 'الصور كعمود فقري' },
        text: {
          en: 'Each day is a strip of photos with a short note, so the book reads like a journey, not a database.',
          ar: 'كل يوم شريط صور مع ملاحظة قصيرة، فيُقرأ الكتاب كرحلة لا كقاعدة بيانات.',
        },
      },
      {
        title: { en: 'Export a real book', ar: 'تصدير كتاب حقيقي' },
        text: {
          en: 'A print-ready PDF with a cover, dates and a map of the route, laid out to A5 with margins a printer accepts.',
          ar: 'ملف PDF جاهز للطباعة بغلاف وتواريخ وخريطة للمسار، بمقاس A5 وهوامش يقبلها المطبعة.',
        },
      },
    ],
    outcome: [
      { value: '12k', label: { en: 'Installs', ar: 'تنزيل' } },
      { value: '4.8', label: { en: 'Average rating', ar: 'متوسط التقييم' } },
      { value: '0', label: { en: 'Entries lost offline', ar: 'مدخلات فُقدت بدون إنترنت' } },
    ],
    gallery: [
      { src: '/img/cover-fieldnotes.png', alt: { en: 'A trip, day by day', ar: 'رحلة، يوماً بيوم' } },
      { src: '/img/shot-fieldnotes.png', alt: { en: 'Export preview', ar: 'معاينة التصدير' } },
    ],
  },
  {
    slug: 'tidepool',
    name: 'Tidepool',
    client: { en: 'Tidepool Museum', ar: 'متحف تايدبول' },
    year: '2023',
    tags: [{ en: 'Web', ar: 'ويب' }, { en: 'Motion', ar: 'حركة' }],
    cover: '/img/cover-tidepool.png',
    summary: {
      en: 'Ticket booking for a small museum, built to be readable on a phone held in one hand at the door.',
      ar: 'حجز تذاكر لمتحف صغير، مبني ليُقرأ على هاتف بيد واحدة عند الباب.',
    },
    role: { en: 'Design and front-end', ar: 'التصميم والواجهة' },
    team: { en: 'One back-end engineer', ar: 'مهندس خلفية واحد' },
    timeline: { en: '5 weeks', ar: '5 أسابيع' },
    problem: {
      en: 'Half of all ticket sales happened on a phone, on the pavement, in a hurry. The old flow had eleven fields and a captcha.',
      ar: 'نصف التذاكر كان يُشترى على الهاتف، على الرصيف، بعجلة. المسار القديم كان أحد عشر حقلاً وكابتشا.',
    },
    approach: [
      {
        title: { en: 'Three taps to a ticket', ar: 'ثلاث نقرات للتذكرة' },
        text: {
          en: 'Date, party size, pay. Everything else moved after payment, where it costs nobody time at the door.',
          ar: 'التاريخ وعدد الأشخاص والدفع. وانتقل الباقي بعد الدفع، حيث لا يكلف أحداً وقتاً عند الباب.',
        },
      },
      {
        title: { en: 'Big type, few words', ar: 'خط كبير وكلمات أقل' },
        text: {
          en: 'The whole flow was designed at 390px first, with 18px body text and one primary action per screen.',
          ar: 'صُمم المسار كله على 390 بكسل أولاً، بنص 18 بكسل وإجراء رئيسي واحد لكل شاشة.',
        },
      },
    ],
    outcome: [
      { value: '+27%', label: { en: 'Mobile conversion', ar: 'التحويل على الهاتف' } },
      { value: '11 to 3', label: { en: 'Fields to complete', ar: 'حقول للإكمال' } },
    ],
    gallery: [{ src: '/img/cover-tidepool.png', alt: { en: 'Booking, three steps', ar: 'الحجز في ثلاث خطوات' } }],
  },
  {
    slug: 'kiln',
    name: 'Kiln',
    client: { en: 'Kiln Ceramics', ar: 'كِلن للسيراميك' },
    year: '2022',
    tags: [{ en: 'Commerce', ar: 'تجارة' }, { en: 'Front-end', ar: 'واجهات' }],
    cover: '/img/cover-kiln.png',
    summary: {
      en: 'A shop for a potter: forty pieces, honest photography, and a checkout that does not argue.',
      ar: 'متجر لخزّاف: أربعون قطعة وصور صادقة ودفع بلا تعقيد.',
    },
    role: { en: 'Design and build', ar: 'التصميم والتنفيذ' },
    team: { en: 'Solo, with the potter', ar: 'فرد واحد مع الخزّاف' },
    timeline: { en: '3 weeks', ar: '3 أسابيع' },
    problem: {
      en: 'The shop ran on a marketplace where the pots looked like stock and the fees ate the margin.',
      ar: 'كان المتجر على منصة تجعل الأواني تبدو كمنتجات جاهزة، والعمولات تأكل الهامش.',
    },
    approach: [
      {
        title: { en: 'One object per page', ar: 'قطعة واحدة في الصفحة' },
        text: {
          en: 'Each pot gets one page, three photographs and a paragraph about the glaze. No related products, no carousel.',
          ar: 'لكل إناء صفحة وثلاث صور وفقرة عن الطلاء. بلا منتجات مشابهة وبلا شرائح متحركة.',
        },
      },
      {
        title: { en: 'Checkout that stays put', ar: 'دفع لا يتحرك' },
        text: {
          en: 'One page, three fields, no account required. Orders arrive by email with a photograph of the piece packed.',
          ar: 'صفحة واحدة وثلاثة حقول بلا حساب. تصل الطلبات بالبريد مع صورة للقطعة وهي مغلفة.',
        },
      },
    ],
    outcome: [
      { value: '-9%', label: { en: 'Platform fees', ar: 'عمولات المنصة' } },
      { value: '+18%', label: { en: 'Average order value', ar: 'متوسط قيمة الطلب' } },
    ],
    gallery: [{ src: '/img/cover-kiln.png', alt: { en: 'The shop, one object per page', ar: 'المتجر، قطعة لكل صفحة' } }],
  },
];

export type Service = {
  slug: string;
  title: Bi;
  text: Bi;
  intro: Bi;
  deliverables: Bi[];
  timeline: Bi;
  from: Bi;
};

export const services: Service[] = [
  {
    slug: 'product-design',
    title: { en: 'Product design', ar: 'تصميم المنتجات' },
    text: { en: 'From a messy problem to screens a team can build.', ar: 'من مشكلة معقدة إلى شاشات يستطيع الفريق بناؤها.' },
    intro: {
      en: 'Most projects start with a problem someone can feel but not yet name. I run a short discovery, sketch the options, and take one through to a tested, specified interface.',
      ar: 'معظم المشاريع تبدأ بمشكلة يشعر بها الفريق ولا يستطيع تسميتها بعد. أجري استكشافاً قصيراً وأرسم الخيارات وأوصل واحداً منها إلى واجهة مُختبرة ومحددة.',
    },
    deliverables: [
      { en: 'Discovery notes and a problem statement', ar: 'ملاحظات استكشاف وبيان بالمشكلة' },
      { en: 'Flows and wireframes', ar: 'مسارات وإطارات أولية' },
      { en: 'High-fidelity screens in Figma', ar: 'شاشات نهائية في فيجما' },
      { en: 'A tested prototype', ar: 'نموذج أولي مُختبر' },
      { en: 'Specs the engineers can build from', ar: 'مواصفات يبني منها المهندسون' },
    ],
    timeline: { en: '3 to 8 weeks', ar: 'من 3 إلى 8 أسابيع' },
    from: { en: 'From £6,500', ar: 'من 6,500 جنيه إسترليني' },
  },
  {
    slug: 'design-systems',
    title: { en: 'Design systems', ar: 'أنظمة التصميم' },
    text: { en: 'One set of components, documented, and actually used.', ar: 'مجموعة واحدة من المكونات، موثقة، ومستخدمة فعلاً.' },
    intro: {
      en: 'A design system is not a Figma file. It is a small number of decisions, written down once, that every team can follow. I build the tokens, the components, the documentation and the migration plan.',
      ar: 'نظام التصميم ليس ملف فيجما. هو عدد صغير من القرارات مكتوبة مرة واحدة يستطيع كل فريق اتباعها. أبني الرموز والمكونات والتوثيق وخطة الترحيل.',
    },
    deliverables: [
      { en: 'An audit of what exists today', ar: 'مراجعة لما هو موجود اليوم' },
      { en: 'Tokens for colour, type, space and motion', ar: 'رموز للألوان والخطوط والمسافات والحركة' },
      { en: 'A component library in code', ar: 'مكتبة مكونات في الكود' },
      { en: 'Documentation with usage rules', ar: 'توثيق بقواعد الاستخدام' },
      { en: 'A migration plan per team', ar: 'خطة ترحيل لكل فريق' },
    ],
    timeline: { en: '6 to 12 weeks', ar: 'من 6 إلى 12 أسبوعاً' },
    from: { en: 'From £12,000', ar: 'من 12,000 جنيه إسترليني' },
  },
  {
    slug: 'front-end',
    title: { en: 'Front-end development', ar: 'تطوير الواجهات' },
    text: { en: 'The interface, built properly, in React and Next.', ar: 'الواجهة، مبنية كما ينبغي، بـ React و Next.' },
    intro: {
      en: 'I build the interface I designed, or the one someone else designed, in React and TypeScript, with the accessibility and the edge cases handled rather than postponed.',
      ar: 'أبني الواجهة التي صممتها أو التي صممها غيري، بـ React و TypeScript، مع معالجة الوصول والحالات الطرفية بدل تأجيلها.',
    },
    deliverables: [
      { en: 'React and Next.js pages and components', ar: 'صفحات ومكونات React و Next' },
      { en: 'Responsive layouts, tested on real devices', ar: 'تخطيطات متجاوبة مختبرة على أجهزة حقيقية' },
      { en: 'Accessibility pass to WCAG AA', ar: 'مراجعة وصول حتى WCAG AA' },
      { en: 'Arabic and RTL support where needed', ar: 'دعم العربية والاتجاه من اليمين عند الحاجة' },
      { en: 'Handover notes for your team', ar: 'ملاحظات تسليم لفريقك' },
    ],
    timeline: { en: '2 to 10 weeks', ar: 'من 2 إلى 10 أسابيع' },
    from: { en: 'From £4,500', ar: 'من 4,500 جنيه إسترليني' },
  },
  {
    slug: 'audit',
    title: { en: 'Design audit', ar: 'مراجعة التصميم' },
    text: { en: 'A week inside your product, and a list of what to fix first.', ar: 'أسبوع داخل منتجك، وقائمة بما يُصلح أولاً.' },
    intro: {
      en: 'For teams that know something is off but cannot agree what. I review the interface, the flows and the code that renders them, then hand you a ranked list with the reasoning.',
      ar: 'للفرق التي تعرف أن هناك خللاً ولا تتفق على ماهيته. أراجع الواجهة والمسارات والكود الذي يعرضها، ثم أسلمك قائمة مرتبة بالأسباب.',
    },
    deliverables: [
      { en: 'A written review of the main flows', ar: 'مراجعة مكتوبة للمسارات الرئيسية' },
      { en: 'Screens annotated with the problems', ar: 'شاشات مشروحة بالمشاكل' },
      { en: 'A ranked list of fixes by effort and impact', ar: 'قائمة إصلاحات مرتبة بالجهد والأثر' },
      { en: 'A 90 minute walkthrough with the team', ar: 'جلسة شرح 90 دقيقة مع الفريق' },
    ],
    timeline: { en: '1 week', ar: 'أسبوع' },
    from: { en: '£2,400 fixed', ar: '2,400 جنيه إسترليني ثابتة' },
  },
];

export const process: { title: Bi; text: Bi }[] = [
  {
    title: { en: 'Talk first', ar: 'نتحدث أولاً' },
    text: {
      en: 'A short call to understand the product, the team and the deadline. No deck.',
      ar: 'مكالمة قصيرة لفهم المنتج والفريق والموعد النهائي. بلا عرض تقديمي.',
    },
  },
  {
    title: { en: 'Write it down', ar: 'نكتبه' },
    text: {
      en: 'A one page plan: the problem, what we will do, what we will not do, and when.',
      ar: 'خطة من صفحة: المشكلة، ما سنفعله، ما لن نفعله، ومتى.',
    },
  },
  {
    title: { en: 'Work in the open', ar: 'العمل بوضوح' },
    text: {
      en: 'Shared Figma and a weekly demo. You see the work while it can still change.',
      ar: 'ملف فيجما مشترك وعرض أسبوعي. ترى العمل وهو ما يزال قابلاً للتغيير.',
    },
  },
  {
    title: { en: 'Hand it over properly', ar: 'تسليم سليم' },
    text: {
      en: 'Specs, code, a walkthrough, and two weeks of questions answered after.',
      ar: 'مواصفات وكود وجلسة شرح وأسبوعان للإجابة على الأسئلة بعدها.',
    },
  },
];

export const testimonials: { quote: Bi; name: Bi; role: Bi; company: string }[] = [
  {
    quote: {
      en: 'Nadia rewrote how we talk about the app internally. Fewer screens, clearer decisions, and the numbers moved.',
      ar: 'نادية غيّر طريقة حديثنا عن التطبيق داخلياً. شاشات أقل وقرارات أوضح، والأرقام تحركت.',
    },
    name: { en: 'Rachel Okonjo', ar: 'راشيل أوكونجو' },
    role: { en: 'Head of Digital', ar: 'مديرة القطاع الرقمي' },
    company: 'Northline Bank',
  },
  {
    quote: {
      en: 'We had six teams and five table components. Now we have one, and people stopped arguing about borders.',
      ar: 'كان لدينا ستة فرق وخمسة مكونات جدول. الآن لدينا واحد، وتوقف الناس عن الجدال حول الحدود.',
    },
    name: { en: 'Tom Vestergaard', ar: 'توم فيسترغارد' },
    role: { en: 'Engineering Manager', ar: 'مدير هندسي' },
    company: 'Harbor Analytics',
  },
  {
    quote: {
      en: 'He sat with our editors for a week before drawing anything. That is why the tool works.',
      ar: 'جلس مع محررينا أسبوعاً قبل أن يرسم شيئاً. لهذا تعمل الأداة.',
    },
    name: { en: 'Layla Mansour', ar: 'ليلى منصور' },
    role: { en: 'Editorial Director', ar: 'مديرة تحرير' },
    company: 'Mosaic Media',
  },
  {
    quote: {
      en: 'The audit was one week and paid for itself in the first sprint. Two of the four fixes were tiny.',
      ar: 'كانت المراجعة أسبوعاً وغطت تكلفتها في أول سبرنت. اثنان من الإصلاحات الأربعة كانا صغيرين.',
    },
    name: { en: 'Ben Hale', ar: 'بن هيل' },
    role: { en: 'Co-founder', ar: 'مؤسس مشارك' },
    company: 'Tidepool',
  },
  {
    quote: {
      en: 'Clear about what he would not do, which is rarer than it should be.',
      ar: 'واضح بشأن ما لن يفعله، وهذا أندر مما ينبغي.',
    },
    name: { en: 'Marta Silva', ar: 'مارتا سيلفا' },
    role: { en: 'Product Lead', ar: 'قائدة منتج' },
    company: 'Kiln',
  },
  {
    quote: {
      en: 'The handover was the best part: notes, a walkthrough, and the code actually ran.',
      ar: 'كان التسليم أفضل ما في المشروع: ملاحظات وجلسة شرح وكود يعمل فعلاً.',
    },
    name: { en: 'Idris Rahman', ar: 'إدريس رحمن' },
    role: { en: 'CTO', ar: 'المدير التقني' },
    company: 'Mosaic Media',
  },
];

export const experience: { when: Bi; role: Bi; where: Bi; text: Bi }[] = [
  {
    when: { en: '2023 — now', ar: '2023 — الآن' },
    role: { en: 'Independent designer and developer', ar: 'مصمم ومطور مستقل' },
    where: { en: 'London and remote', ar: 'لندن وعن بُعد' },
    text: {
      en: 'Product design, design systems and front-end for banks, publishers and small teams. One or two projects at a time, always with the team that builds it.',
      ar: 'تصميم منتجات وأنظمة تصميم وواجهات لبنوك ودور نشر وفرق صغيرة. مشروع أو مشروعان في المرة، دائماً مع الفريق الذي ينفذ.',
    },
  },
  {
    when: { en: '2020 — 2023', ar: '2020 — 2023' },
    role: { en: 'Senior product designer', ar: 'مصمم منتج أول' },
    where: { en: 'Northline Bank', ar: 'بنك نورثلاين' },
    text: {
      en: 'Led the retail app redesign and the design system that followed. Hired two designers, started the research practice.',
      ar: 'قدت إعادة تصميم تطبيق العملاء ونظام التصميم الذي تبعه. عيّنت مصممين وبدأت ممارسة البحث.',
    },
  },
  {
    when: { en: '2017 — 2020', ar: '2017 — 2020' },
    role: { en: 'Front-end developer', ar: 'مطور واجهات' },
    where: { en: 'Mosaic Media', ar: 'موزاييك ميديا' },
    text: {
      en: 'Built the publishing front-end, then the editor. Learned why designs fail in the browser, which changed how I design.',
      ar: 'بنيت واجهة النشر ثم المحرر. تعلمت لماذا تفشل التصاميم في المتصفح، وهذا غيّر طريقة تصميمي.',
    },
  },
  {
    when: { en: '2015 — 2017', ar: '2015 — 2017' },
    role: { en: 'Junior designer', ar: 'مصمم مبتدئ' },
    where: { en: 'Studio Ash', ar: 'ستوديو آش' },
    text: {
      en: 'Brand and web work for small businesses. Too many logos, not enough systems, and a good place to learn both.',
      ar: 'أعمال علامات ومواقع لأعمال صغيرة. شعارات كثيرة وأنظمة قليلة، ومكان جيد لتعلم الاثنين.',
    },
  },
];

export const skills: { group: Bi; items: Bi[] }[] = [
  {
    group: { en: 'Design', ar: 'التصميم' },
    items: [
      { en: 'Product and interaction design', ar: 'تصميم المنتج والتفاعل' },
      { en: 'Design systems and tokens', ar: 'أنظمة التصميم والرموز' },
      { en: 'Prototyping and testing', ar: 'النماذج الأولية والاختبار' },
      { en: 'Motion and micro-interaction', ar: 'الحركة والتفاعلات الدقيقة' },
    ],
  },
  {
    group: { en: 'Build', ar: 'التنفيذ' },
    items: [
      { en: 'React and Next.js', ar: 'React و Next.js' },
      { en: 'TypeScript', ar: 'TypeScript' },
      { en: 'CSS, Tailwind, design tokens in code', ar: 'CSS و Tailwind والرموز في الكود' },
      { en: 'Accessibility to WCAG AA', ar: 'الوصول حتى WCAG AA' },
    ],
  },
  {
    group: { en: 'Ways of working', ar: 'طرق العمل' },
    items: [
      { en: 'Discovery interviews', ar: 'مقابلات الاستكشاف' },
      { en: 'Usability sessions', ar: 'جلسات قابلية الاستخدام' },
      { en: 'Working with engineers daily', ar: 'العمل اليومي مع المهندسين' },
      { en: 'Bilingual and RTL products', ar: 'منتجات ثنائية اللغة واتجاه RTL' },
    ],
  },
];

export const tools = ['Figma', 'Next.js', 'React', 'TypeScript', 'Tailwind', 'Framer Motion', 'Storybook', 'Playwright'];

export const awards: { year: string; title: Bi }[] = [
  { year: '2024', title: { en: 'Awwwards Honourable Mention, Northline', ar: 'إشارة شرف من Awwwards، نورثلاين' } },
  { year: '2023', title: { en: 'CSS Design Awards, Site of the Day, Harbor', ar: 'جوائز CSS، موقع اليوم، هاربر' } },
  { year: '2022', title: { en: 'Speaking: "Design systems that survive"', ar: 'محاضرة: «أنظمة تصميم تصمد»' } },
];

export const faqs: { q: Bi; a: Bi }[] = [
  {
    q: { en: 'How do we start?', ar: 'كيف نبدأ؟' },
    a: {
      en: 'A 30 minute call, then a one page plan with scope, price and dates. If the plan is not right, we stop there and it costs nothing.',
      ar: 'مكالمة 30 دقيقة ثم خطة من صفحة بالنطاق والسعر والتواريخ. إن لم تكن الخطة مناسبة نتوقف هناك بلا تكلفة.',
    },
  },
  {
    q: { en: 'Do you work with our existing team?', ar: 'هل تعمل مع فريقنا الحالي؟' },
    a: {
      en: 'Usually. I join standups, work in your Figma and your repo, and leave notes so nothing lives only in my head.',
      ar: 'عادة نعم. أحضر الاجتماعات اليومية وأعمل في ملف فيجما والمستودع الخاص بك، وأترك ملاحظات حتى لا يبقى شيء في ذهني فقط.',
    },
  },
  {
    q: { en: 'Can you build what you design?', ar: 'هل تبني ما تصممه؟' },
    a: {
      en: 'Yes, in React and Next. If your team builds it instead, I write the specs and stay available through the sprint.',
      ar: 'نعم، بـ React و Next. وإن بناه فريقك فأكتب المواصفات وأبقى متاحاً خلال السبرنت.',
    },
  },
  {
    q: { en: 'Do you work in Arabic?', ar: 'هل تعمل بالعربية؟' },
    a: {
      en: 'Yes. I design and build bilingual products with right-to-left layouts, and this site is one of them.',
      ar: 'نعم. أصمم وأبني منتجات ثنائية اللغة بتخطيطات من اليمين إلى اليسار، وهذا الموقع أحدها.',
    },
  },
  {
    q: { en: 'What about the work in this template?', ar: 'وماذا عن الأعمال في هذا القالب؟' },
    a: {
      en: 'Nadia Kamal and every project here are fictional. The numbers are examples written to show how a case study should read.',
      ar: 'نادية كمال وكل مشروع هنا خيالي. الأرقام أمثلة مكتوبة لتوضيح كيف تُقرأ دراسة حالة.',
    },
  },
];

export const credits: { file: string; title: string; author: string; license: string; url: string }[] = [
  {
    file: 'portrait.jpg',
    title: 'Portrait of a man with glasses',
    author: 'Pexels contributor',
    license: 'Pexels licence (free to use)',
    url: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg',
  },
  {
    file: 'cover-*.png, shot-*.png',
    title: 'Project covers and screens',
    author: 'Drawn for this template',
    license: 'Sample artwork',
    url: 'https://github.com/ahmed-hussien-samples/nadia-kamal-portfolio-template',
  },
];
