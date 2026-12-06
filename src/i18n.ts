export type Locale = 'en' | 'ar';

export interface Translations {
  skipToContent: string;
  brandSubtitle: string;
  nav: {
    collections: string;
    fourCs: string;
    privateViewing: string;
    trade: string;
    visit: string;
    contact: string;
    bookViewing: string;
    openMenu: string;
    closeMenu: string;
  };
  hero: {
    kicker: string;
    h1Line1: string;
    h1Line2: string;
    subtext: string;
    primaryCta: string;
    secondaryCta: string;
    stripSuite: string;
    stripMetro: string;
    stripSincePrefix: string;
    yearsSuffix: string;
    appointmentStatus: string;
    openNow: string;
    closedNow: string;
    pauseVideo: string;
    playVideo: string;
  };
  trust: {
    established: string;
    handmade: string;
    businessModel: string;
    metro: string;
  };
  collections: {
    eyebrow: string;
    heading: string;
    intro: string;
    priceOnRequest: string;
    enquireHover: string;
    openModalAriaPrefix: string;
    modal: {
      close: string;
      subtitle: string;
      shapeLabel: string;
      shapes: string[];
      caratLabel: string;
      caratPlaceholder: string;
      goldLabel: string;
      golds: string[];
      budgetLabel: string;
      budgetPlaceholder: string;
      optionalTag: string;
      submitCta: string;
      previewLabel: string;
    };
  };
  fourCs: {
    eyebrow: string;
    heading: string;
    intro: string;
    items: Array<{
      key: 'carat' | 'cut' | 'colour' | 'clarity';
      title: string;
      body: string;
    }>;
    closing: string;
    cta: string;
    certificationPrefix: string;
    certificationSuffix: string;
  };
  privateViewing: {
    eyebrow: string;
    heading: string;
    intro: string;
    steps: Array<{
      number: string;
      title: string;
      detail: string;
    }>;
    cta: string;
    salonImageAlt: string;
  };
  bespoke: {
    eyebrow: string;
    heading: string;
    body: string;
    cta: string;
    sketchImageAlt: string;
  };
  trade: {
    eyebrow: string;
    heading: string;
    body: string;
    checklistHeading: string;
    checklist: string[];
    cta: string;
    deskImageAlt: string;
  };
  visit: {
    eyebrow: string;
    heading: string;
    addressHeading: string;
    directionsHeading: string;
    metroLabel: string;
    landmarksLabel: string;
    hoursHeading: string;
    appointmentNotice: string;
    todayLabel: string;
    closedLabel: string;
    mapCardTitle: string;
    mapCardSub: string;
    openInMaps: string;
    callShowroom: string;
    whatsappUs: string;
  };
  contact: {
    eyebrow: string;
    heading: string;
    intro: string;
    nameLabel: string;
    namePlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    interestLabel: string;
    interestPlaceholder: string;
    interestOptions: Array<{ value: string; label: string }>;
    dateLabel: string;
    budgetLabel: string;
    budgetPlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    optional: string;
    submitCta: string;
    noServerNote: string;
    validationNameRequired: string;
    validationInterestRequired: string;
    submittedNotice: string;
    openWhatsappAgain: string;
    directChannelsHeading: string;
    whatsappChannelLabel: string;
    landlineChannelLabel: string;
    emailChannelLabel: string;
  };
  footer: {
    positioning: string;
    quickLinks: string;
    contactHeading: string;
    showroomHeading: string;
    hoursHeading: string;
    appointmentLine: string;
    followHeading: string;
    copyright: string;
    disclaimer: string;
  };
  floating: {
    tooltip: string;
    whatsappAria: string;
    mobileCall: string;
    mobileWhatsapp: string;
  };
  placeholder: {
    comingSoon: string;
  };
}

export const translations: Record<Locale, Translations> = {
  en: {
    skipToContent: 'Skip to content',
    brandSubtitle: 'JEWELLERY · SINCE 2001',
    nav: {
      collections: 'Collections',
      fourCs: 'The 4Cs',
      privateViewing: 'Private Viewing',
      trade: 'Trade',
      visit: 'Visit',
      contact: 'Contact',
      bookViewing: 'Book a private viewing',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
    },
    hero: {
      kicker: 'SINCE 2001 · DUBAI GOLD SOUQ',
      h1Line1: 'Fine diamonds, handmade in gold.',
      h1Line2: "Dubai's Gold Souq, since 2001.",
      subtext:
        'Diamond necklace sets, solitaire and halo rings, earrings and pendants, bangles and tennis bracelets. Made and traded from Suite 108, Al Budoor Diamond Building.',
      primaryCta: 'Book a private viewing',
      secondaryCta: 'Request carat & price on WhatsApp',
      stripSuite: 'Suite 108, Al Budoor Diamond Building',
      stripMetro: 'Gold Souq Metro · Green Line',
      stripSincePrefix: 'Since 2001 · ',
      yearsSuffix: '+ years',
      appointmentStatus: 'Private viewings by appointment',
      openNow: 'Open now (Dubai)',
      closedNow: 'Closed now (Dubai)',
      pauseVideo: 'Pause background film',
      playVideo: 'Play background film',
    },
    trust: {
      established: 'Established 2001',
      handmade: 'Handmade diamond & gold jewellery',
      businessModel: 'Retail · Manufacturing · Wholesale',
      metro: 'Steps from Gold Souq Metro',
    },
    collections: {
      eyebrow: 'THE HOUSE ARCHIVE',
      heading: 'The Collections',
      intro:
        'Four signature disciplines crafted by hand in gold and natural diamonds. Select any collection to share your preferred silhouette, approximate carat, and gold colour directly on WhatsApp.',
      priceOnRequest: 'Carat and price on request',
      enquireHover: 'Enquire on WhatsApp',
      openModalAriaPrefix: 'Enquire about',
      modal: {
        close: 'Close enquiry drawer',
        subtitle: 'Share your preferences below to open a prefilled WhatsApp message with our Gold Souq salon.',
        shapeLabel: 'Diamond shape',
        shapes: ['Round', 'Cushion', 'Pear', 'Marquise', 'Emerald', 'Not sure'],
        caratLabel: 'Approx. carat',
        caratPlaceholder: 'e.g. 1.5 ct, or undecided',
        goldLabel: 'Gold colour',
        golds: ['Yellow', 'White', 'Not sure'],
        budgetLabel: 'Budget',
        budgetPlaceholder: 'e.g. AED or USD range',
        optionalTag: 'Optional',
        submitCta: 'Message us about this',
        previewLabel: 'Message preview',
      },
    },
    fourCs: {
      eyebrow: 'DIAMOND EDUCATION',
      heading: 'Know your diamond',
      intro:
        'A concise guide to the four universal qualities used to describe a diamond before you view pieces in person.',
      items: [
        {
          key: 'carat',
          title: 'Carat',
          body: 'Carat measures a diamond’s weight rather than its face-up diameter alone. Two stones of the same carat weight can appear subtly different depending on how they are proportioned and set.',
        },
        {
          key: 'cut',
          title: 'Cut',
          body: 'Cut describes how precisely a diamond’s facets are proportioned and polished to return light. A well-proportioned cut brings out brightness, fire, and balanced scintillation.',
        },
        {
          key: 'colour',
          title: 'Colour',
          body: 'Colour grades evaluate the absence of body tint in white diamonds, ranging from colourless toward warmer notes. The gold colour of the setting can also influence how a stone reads to the eye.',
        },
        {
          key: 'clarity',
          title: 'Clarity',
          body: 'Clarity assesses naturally occurring internal inclusions and surface blemishes under magnification. Many inclusions are microscopic and invisible without a jeweller’s loupe.',
        },
      ],
      closing: 'Every diamond is different. Ask us to walk you through the options.',
      cta: 'Ask about diamonds on WhatsApp',
      certificationPrefix: 'Certification available on request',
      certificationSuffix: '.',
    },
    privateViewing: {
      eyebrow: 'SUITE 108 · AL BUDOOR DIAMOND BUILDING',
      heading: 'A private viewing, on your schedule',
      intro:
        'Unrushed, one-to-one consultations in the heart of Dubai’s Gold Souq, tailored to the pieces and silhouettes you wish to examine up close.',
      steps: [
        {
          number: '01',
          title: 'Message us on WhatsApp',
          detail: 'Share the collection, occasion, or diamond shapes you would like to compare.',
        },
        {
          number: '02',
          title: 'Choose a date and time',
          detail: 'Confirm a quiet appointment window that suits your schedule in Deira.',
        },
        {
          number: '03',
          title: 'View pieces in person at our Gold Souq showroom',
          detail: 'Inspect handmade diamond and gold pieces privately at Suite 108, Al Budoor Diamond Building.',
        },
      ],
      cta: 'Book a private viewing',
      salonImageAlt: 'Private diamond viewing salon with warm walnut panelling, brass vitrines, and a marble consultation table',
    },
    bespoke: {
      eyebrow: 'HANDMADE & BESPOKE',
      heading: 'Made by hand, since 2001',
      body: 'Every Dia Oro piece is conceived and finished by hand in fine gold and diamonds—from bridal necklace sets and solitaire engagements to matched earrings and hinged bangles. Whether you are refining a classic silhouette or commissioning a bespoke piece tailored to a particular stone or occasion, we work closely with you from initial conversation to final fitting.',
      cta: 'Discuss a custom piece',
      sketchImageAlt: 'Hand-drawn diamond pendant sketch on archival paper beside a brass pencil, compass, and loose pear-shaped diamond',
    },
    trade: {
      eyebrow: 'WHOLESALE & MANUFACTURING',
      heading: 'For trade buyers',
      body: 'Dia Oro also manufactures and trades diamond and gold jewellery. Tell us what you are sourcing.',
      checklistHeading: 'Helpful details to include in your enquiry',
      checklist: [
        'Designs or reference photos',
        'Preferred gold karat',
        'Target quantities',
        'Expected delivery timeline',
      ],
      cta: 'Send a trade enquiry on WhatsApp',
      deskImageAlt: 'Loose diamonds arranged on parcel paper beside a brass jeweller loupe, brass tweezers, and a traditional carat balance',
    },
    visit: {
      eyebrow: 'DEIRA · DUBAI',
      heading: 'Visit the showroom',
      addressHeading: 'Showroom Address',
      directionsHeading: 'How to find us',
      metroLabel: 'Nearest Metro',
      landmarksLabel: 'Nearby Landmarks',
      hoursHeading: 'Showroom Hours',
      appointmentNotice: 'Private viewings by appointment. Please confirm timing on WhatsApp.',
      todayLabel: 'Today',
      closedLabel: 'Closed',
      mapCardTitle: 'Al Budoor Diamond Building',
      mapCardSub: 'Suite 108 · Sikka 12 Street · Al Daghaya, Gold Souq',
      openInMaps: 'Open in Google Maps',
      callShowroom: 'Call showroom',
      whatsappUs: 'WhatsApp us',
    },
    contact: {
      eyebrow: 'DIRECT ENQUIRY',
      heading: 'Begin a conversation',
      intro:
        'Complete the brief form below to compose a prefilled WhatsApp message directly to our showroom. No data is stored on any server.',
      nameLabel: 'Your name',
      namePlaceholder: 'Full name',
      phoneLabel: 'Phone number',
      phonePlaceholder: '+971 …',
      interestLabel: "I'm interested in",
      interestPlaceholder: 'Select an option',
      interestOptions: [
        { value: 'Necklace set', label: 'Necklace set' },
        { value: 'Ring', label: 'Ring' },
        { value: 'Earrings & pendant', label: 'Earrings & pendant' },
        { value: 'Bangle or bracelet', label: 'Bangle or bracelet' },
        { value: 'Bespoke piece', label: 'Bespoke piece' },
        { value: 'Trade enquiry', label: 'Trade enquiry' },
      ],
      dateLabel: 'Preferred viewing date',
      budgetLabel: 'Budget',
      budgetPlaceholder: 'Optional range',
      messageLabel: 'Message',
      messagePlaceholder: 'Tell us about preferred shapes, gold colour, or timing…',
      optional: 'Optional',
      submitCta: 'Send via WhatsApp',
      noServerNote: 'Opens WhatsApp with your prefilled message to +971 55 425 3609.',
      validationNameRequired: 'Please enter your name.',
      validationInterestRequired: 'Please choose what you are interested in.',
      submittedNotice: 'Your WhatsApp message is ready.',
      openWhatsappAgain: 'Open WhatsApp message',
      directChannelsHeading: 'Direct Salon Channels',
      whatsappChannelLabel: 'WhatsApp & Mobile',
      landlineChannelLabel: 'Showroom Landline',
      emailChannelLabel: 'Email',
    },
    footer: {
      positioning: 'Fine handmade diamond & gold jewellery in the Dubai Gold Souq since 2001.',
      quickLinks: 'Navigation',
      contactHeading: 'Contact',
      showroomHeading: 'Showroom',
      hoursHeading: 'Hours',
      appointmentLine: 'Private viewings by appointment.',
      followHeading: 'Follow',
      copyright: '© 2026 Dia Oro Jewellery LLC. All rights reserved.',
      disclaimer: 'Designs, prices and availability are subject to change. Images are illustrative.',
    },
    floating: {
      tooltip: 'Request carat & price',
      whatsappAria: 'Chat with Dia Oro Jewellery on WhatsApp',
      mobileCall: 'Call',
      mobileWhatsapp: 'WhatsApp',
    },
    placeholder: {
      comingSoon: 'Photo coming soon',
    },
  },
  ar: {
    skipToContent: 'الانتقال إلى المحتوى',
    brandSubtitle: 'مجوهرات · منذ 2001',
    nav: {
      collections: 'المجموعات',
      fourCs: 'معايير الألماس',
      privateViewing: 'المعاينة الخاصة',
      trade: 'التجارة والجملة',
      visit: 'زيارة المعرض',
      contact: 'تواصل معنا',
      bookViewing: 'احجز معاينة خاصة',
      openMenu: 'فتح القائمة',
      closeMenu: 'إغلاق القائمة',
    },
    hero: {
      kicker: 'منذ 2001 · سوق الذهب دبي',
      h1Line1: 'ألماس فاخر، مصنوع يدوياً في الذهب.',
      h1Line2: 'في سوق الذهب بدبي، منذ عام 2001.',
      subtext:
        'أطقم عقود الألماس، خواتم السوليتير والهالو، الأقراط والتعليقات، الأساور وأساور التنس. صناعة وتجارة من مكتب 108، بناية البدور للألماس.',
      primaryCta: 'احجز معاينة خاصة',
      secondaryCta: 'اطلب القيراط والسعر عبر واتساب',
      stripSuite: 'مكتب 108، بناية البدور للألماس',
      stripMetro: 'محطة مترو سوق الذهب · الخط الأخضر',
      stripSincePrefix: 'منذ 2001 · أكثر من ',
      yearsSuffix: ' عاماً',
      appointmentStatus: 'المعاينة الخاصة بموعد مسبق',
      openNow: 'مفتوح الآن (دبي)',
      closedNow: 'مغلق الآن (دبي)',
      pauseVideo: 'إيقاف الفيديو مؤقتاً',
      playVideo: 'تشغيل الفيديو',
    },
    trust: {
      established: 'تأسست عام 2001',
      handmade: 'مجوهرات ألماس وذهب مصنوعة يدوياً',
      businessModel: 'تجزئة · تصنيع · تجارة جملة',
      metro: 'خطوات من محطة مترو سوق الذهب',
    },
    collections: {
      eyebrow: 'مجموعات الدار',
      heading: 'المجموعات',
      intro:
        'أربع مجموعات مميزة مصاغة يدوياً من الذهب والألماس. اختر أي مجموعة لمشاركة الشكل المفضل والقيراط التقريبي ولون الذهب مباشرة عبر واتساب.',
      priceOnRequest: 'القيراط والسعر عند الطلب',
      enquireHover: 'استفسر عبر واتساب',
      openModalAriaPrefix: 'الاستفسار عن',
      modal: {
        close: 'إغلاق النافذة',
        subtitle: 'شارك تفضيلاتك أدناه لفتح رسالة واتساب جاهزة مع معرضنا في سوق الذهب.',
        shapeLabel: 'شكل الألماس',
        shapes: ['دائري', 'كوشن', 'كمثري', 'ماركيز', 'زمردي', 'غير متأكد'],
        caratLabel: 'القيراط التقريبي',
        caratPlaceholder: 'مثال: 1.5 قيراط أو غير محدد',
        goldLabel: 'لون الذهب',
        golds: ['أصفر', 'أبيض', 'غير متأكد'],
        budgetLabel: 'الميزانية',
        budgetPlaceholder: 'مثال: النطاق بالدرهم أو الدولار',
        optionalTag: 'اختياري',
        submitCta: 'راسلنا حول هذه المجموعة',
        previewLabel: 'معاينة الرسالة',
      },
    },
    fourCs: {
      eyebrow: 'دليل الألماس',
      heading: 'اعرف ألماستك',
      intro: 'دليل موجز للمعايير الأربعة الأساسية التي تصف حجر الألماس قبل معاينة القطع عن قرب.',
      items: [
        {
          key: 'carat',
          title: 'القيراط (Carat)',
          body: 'يقيس القيراط وزن الألماس وليس قطره الظاهري وحده. قد يظهر حجران بنفس الوزن بشكل مختلف قليلاً بحسب تناسب القطع وطريقة الترصيع.',
        },
        {
          key: 'cut',
          title: 'القطع (Cut)',
          body: 'يحدد القطع مدى دقة تناسب أوجه الألماس وصقلها لعكس الضوء. القطع المتوازن يمنح الحجر بريقاً صافياً وتألقاً لافتاً.',
        },
        {
          key: 'colour',
          title: 'اللون (Colour)',
          body: 'تقيّم درجات اللون مدى صفاء الألماس الأبيض وخلوه من التدرجات اللونية الدافئة. كما يؤثر لون الذهب المستخدم في الإطار على المظهر العام للحجر.',
        },
        {
          key: 'clarity',
          title: 'النقاء (Clarity)',
          body: 'يقيس النقاء الشوائب الطبيعية الدقيقة والعلامات السطحية تحت التكبير. كثير من هذه الخصائص مجهرية ولا تُرى بالعين المجردة دون عدسة الصائغ.',
        },
      ],
      closing: 'كل ألماسة فريدة بحد ذاتها. اطلب منا شرح الخيارات المناسبة لك.',
      cta: 'اسألنا عن الألماس عبر واتساب',
      certificationPrefix: 'الشهادات متوفرة عند الطلب',
      certificationSuffix: '.',
    },
    privateViewing: {
      eyebrow: 'مكتب 108 · بناية البدور للألماس',
      heading: 'معاينة خاصة وفق وقتك',
      intro:
        'استشارة هادئة وخاصة في قلب سوق الذهب بدبي، مخصصة لمعاينة القطع والتصاميم التي ترغب برؤيتها عن قرب.',
      steps: [
        {
          number: '01',
          title: 'راسلنا عبر واتساب',
          detail: 'شارك المجموعة أو المناسبة أو أشكال الألماس التي ترغب بمقارنتها.',
        },
        {
          number: '02',
          title: 'اختر التاريخ والوقت المناسبين',
          detail: 'نؤكد معك موعداً هادئاً يناسب جدولك في ديرة.',
        },
        {
          number: '03',
          title: 'عاين القطع شخصياً في معرضنا بسوق الذهب',
          detail: 'تفحص قطع الألماس والذهب المصنوعة يدوياً بخصوصية في مكتب 108، بناية البدور للألماس.',
        },
      ],
      cta: 'احجز معاينة خاصة',
      salonImageAlt: 'صالون معاينة خاصة للألماس بتصميم خشبي دافئ وواجهات نحاسية وطاولة استشارة رخامية',
    },
    bespoke: {
      eyebrow: 'صناعة يدوية وتفصيل خاص',
      heading: 'مصنوعة يدوياً، منذ عام 2001',
      body: 'تُصاغ قطع ديا أورو يدوياً من الذهب والألماس—بدءاً من أطقم عقود الزفاف وخواتم السوليتير وصولاً إلى الأقراط المتناسقة والأساور المفصلية. سواء كنت تبحث عن تصميم كلاسيكي أو قطعة مخصصة لمناسبة خاصة، نرافقك خطوة بخطوة حتى الاكتمال.',
      cta: 'ناقش تصميماً خاصاً',
      sketchImageAlt: 'رسم يدوي لتعليقة ألماس على ورق فاخر بجانب قلم نحاسي وبوصلة وحجر ألماس كمثري',
    },
    trade: {
      eyebrow: 'الجملة والتصنيع',
      heading: 'لمشتري التجارة والجملة',
      body: 'تعمل ديا أورو أيضاً في تصنيع وتجارة مجوهرات الألماس والذهب. أخبرنا بما تبحث عنه.',
      checklistHeading: 'تفاصيل مفيدة لتضمينها في رسالتك',
      checklist: [
        'التصاميم أو الصور المرجعية',
        'عيار الذهب المطلوب',
        'الكميات المستهدفة',
        'الجدول الزمني للتسليم',
      ],
      cta: 'أرسل استفسار جملة عبر واتساب',
      deskImageAlt: 'أحجار ألماس سائبة على ورق فحص بجانب عدسة صائغ نحاسية وملقط وميزان قيراط كلاسيكي',
    },
    visit: {
      eyebrow: 'ديرة · دبي',
      heading: 'زيارة المعرض',
      addressHeading: 'عنوان المعرض',
      directionsHeading: 'كيفية الوصول إلينا',
      metroLabel: 'أقرب محطة مترو',
      landmarksLabel: 'معالم قريبة',
      hoursHeading: 'أوقات الزيارة',
      appointmentNotice: 'المعاينة الخاصة بموعد مسبق. يرجى تأكيد التوقيت عبر واتساب.',
      todayLabel: 'اليوم',
      closedLabel: 'مغلق',
      mapCardTitle: 'بناية البدور للألماس',
      mapCardSub: 'مكتب 108 · شارع سكة 12 · الضغاية، سوق الذهب',
      openInMaps: 'افتح في خرائط جوجل',
      callShowroom: 'اتصل بالمعرض',
      whatsappUs: 'راسلنا على واتساب',
    },
    contact: {
      eyebrow: 'استفسار مباشر',
      heading: 'ابدأ المحادثة',
      intro:
        'أكمل النموذج المختصر أدناه لتجهيز رسالة واتساب مباشرة إلى معرضنا. لا يتم إرسال أو تخزين أي بيانات على أي خادم.',
      nameLabel: 'الاسم',
      namePlaceholder: 'الاسم الكامل',
      phoneLabel: 'رقم الهاتف',
      phonePlaceholder: '+971 …',
      interestLabel: 'أنا مهتم بـ',
      interestPlaceholder: 'اختر الفئة',
      interestOptions: [
        { value: 'Necklace set', label: 'طقم عقد ألماس' },
        { value: 'Ring', label: 'خاتم ألماس' },
        { value: 'Earrings & pendant', label: 'أقراط وتعليقة' },
        { value: 'Bangle or bracelet', label: 'سوار أو سوار تنس' },
        { value: 'Bespoke piece', label: 'قطعة بتصميم خاص' },
        { value: 'Trade enquiry', label: 'استفسار تجارة وجملة' },
      ],
      dateLabel: 'تاريخ المعاينة المفضل',
      budgetLabel: 'الميزانية',
      budgetPlaceholder: 'نطاق اختياري',
      messageLabel: 'الرسالة',
      messagePlaceholder: 'أخبرنا عن الأشكال المفضلة أو لون الذهب أو التوقيت المناسب…',
      optional: 'اختياري',
      submitCta: 'إرسال عبر واتساب',
      noServerNote: 'يفتح تطبيق واتساب برسالتك الجاهزة إلى +971 55 425 3609.',
      validationNameRequired: 'يرجى إدخال اسمك.',
      validationInterestRequired: 'يرجى اختيار ما تهتم به.',
      submittedNotice: 'رسالة واتساب جاهزة للإرسال.',
      openWhatsappAgain: 'فتح رسالة واتساب',
      directChannelsHeading: 'قنوات التواصل المباشرة',
      whatsappChannelLabel: 'واتساب والجوال',
      landlineChannelLabel: 'الهاتف الأرضي للمعرض',
      emailChannelLabel: 'البريد الإلكتروني',
    },
    footer: {
      positioning: 'مجوهرات ألماس وذهب فاخرة مصنوعة يدوياً في سوق الذهب بدبي منذ عام 2001.',
      quickLinks: 'روابط سريعة',
      contactHeading: 'التواصل',
      showroomHeading: 'المعرض',
      hoursHeading: 'الأوقات',
      appointmentLine: 'المعاينة الخاصة بموعد مسبق.',
      followHeading: 'تابعنا',
      copyright: '© 2026 Dia Oro Jewellery LLC. جميع الحقوق محفوظة.',
      disclaimer: 'التصاميم والأسعار والتوفر قابلة للتغيير. الصور لأغراض توضيحية.',
    },
    floating: {
      tooltip: 'اطلب القيراط والسعر',
      whatsappAria: 'تحدث مع مجوهرات ديا أورو على واتساب',
      mobileCall: 'اتصال',
      mobileWhatsapp: 'واتساب',
    },
    placeholder: {
      comingSoon: 'الصورة قريباً',
    },
  },
};
