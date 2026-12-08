export interface NavLinkItem {
  id: string;
  label: string;
  href: string;
}

export interface RoomItem {
  id: string;
  title: string;
  meta: string;
  balconyNote: string;
  image: string;
  alt: string;
  objectPosition?: string;
}

export interface SearchRoomOption {
  id: string;
  name: string;
  bedType: string;
  viewLabel: string;
  maxAdults: number;
  maxChildren: number;
  nightlyPrice: number;
  mealPlan: string;
  image: string;
  alt: string;
  objectPosition?: string;
  amenities: {
    id: 'ac' | 'wifi' | 'meals' | 'balcony' | 'tv' | 'coffee';
    label: string;
  }[];
}

export interface FacilityItem {
  id: string;
  label: string;
  statusNote: string;
  confirmed: boolean;
  icon: 'waves' | 'baby' | 'umbrella' | 'utensils' | 'sun' | 'sparkles';
}

export interface HallItem {
  id: string;
  value: string;
  title: string;
  description: string;
  capacityLabel: string;
  image?: string;
  alt?: string;
  objectPosition?: string;
  placeholderLabel?: string;
}

export interface EventItem {
  id: string;
  title: string;
  dateLabel: string;
  summary: string;
  image: string;
  alt: string;
  objectPosition?: string;
}

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
  aspect: 'portrait' | 'square';
  objectPosition?: string;
}

/**
 * Placeholder WhatsApp number — replace with the resort's confirmed number
 * in international format without "+" (e.g. "201012345678") before launch.
 */
export const WHATSAPP_NUMBER_PLACEHOLDER = '201000000000';

/**
 * Toggle to true if you want to show the static Rooms showcase section.
 */
export const SHOW_ROOMS_SECTION = false;

/**
 * Toggle to false if the client has no upcoming events to display.
 */
export const SHOW_EVENTS_SECTION = true;

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${WHATSAPP_NUMBER_PLACEHOLDER}?text=${encoded}`;
}

export const contentAr = {
  brand: {
    nameAr: 'نيو بانوراما ريزورت',
    nameEn: 'New Panorama Resort',
    taglineFooter: 'نيو بانوراما ريزورت — الفيوم',
    copyright: '© New Panorama Resort',
  },
  nav: {
    links: [
      { id: 'rooms', label: 'الغرف', href: '#rooms' },
      { id: 'facilities', label: 'المرافق', href: '#facilities' },
      { id: 'island', label: 'الجزيرة', href: '#island' },
      { id: 'halls', label: 'القاعات', href: '#halls' },
      { id: 'events', label: 'الفعاليات', href: '#events' },
      { id: 'contact', label: 'تواصل', href: '#contact' },
    ] satisfies NavLinkItem[],
    ctaLabel: 'احجز',
    ctaHref: '#booking-bar',
    menuOpenLabel: 'افتح القائمة',
    menuCloseLabel: 'أغلق القائمة',
  },
  hero: {
    image: '/assets/aistudio/Mediterranean_Resort_at_Golden_Hour_3e3e05ae.png',
    imageAlt: 'مباني نيو بانوراما ريزورت البيضاء بالقباب الزرقاء وحمام السباحة أمام بحيرة قارون وقت الغروب',
    headline: 'ريزورت على بحيرة قارون',
    subheadline: 'إقامة هادية، ومرافق للعيلة، وقاعات لمناسباتك.',
    bookingBar: {
      formLabel: 'البحث عن غرفة وإرسال طلب حجز عبر واتساب',
      checkInLabel: 'تاريخ الوصول',
      checkOutLabel: 'تاريخ المغادرة',
      adultsLabel: 'عدد البالغين',
      childrenLabel: 'عدد الأطفال',
      submitLabel: 'ابحث عن غرفة',
      errorMissingDates: 'يرجى اختيار تاريخ الوصول وتاريخ المغادرة.',
      errorDateOrder: 'تاريخ المغادرة لازم يكون بعد تاريخ الوصول.',
      readyTitle: 'رسالة طلب الحجز جاهزة للإرسال على واتساب',
      readyCta: 'افتح محادثة واتساب',
      phoneNotice: 'ملاحظة: رقم واتساب الحالي تجريبي حتى تأكيد الرقم الرسمي من الإدارة، والأسعار المعروضة استرشادية للتأكيد.',
      resultsTitle: 'الغرف المتاحة لاختيارك',
      closeResultsLabel: 'إغلاق النتائج',
      bookRoomLabel: 'احجز هذه الغرفة عبر واتساب',
      perNightLabel: 'لليلة الواحدة',
      totalStayLabel: 'الإجمالي التقريبي للإقامة',
      multiRoomHint: 'للمجموعات الأكبر من سعة الغرفة الواحدة، يمكنك حجز أكثر من غرفة وتنسيق التفاصيل مباشرة عبر واتساب.',
    },
    searchRooms: [
      {
        id: 'deluxe-dome',
        name: 'غرفة ديلوكس مزدوجة',
        bedType: 'سرير كينج مريح',
        viewLabel: 'إطلالة على حمام السباحة والقباب',
        maxAdults: 2,
        maxChildren: 1,
        nightlyPrice: 2800,
        mealPlan: 'شاملة الإفطار والعشاء (نصف إقامة)',
        image: '/assets/aistudio/room-1_4723014e.jpg',
        alt: 'غرفة ديلوكس بسرير كينج وجدار فيروزي مقوس وسقف قبة في نيو بانوراما ريزورت',
        objectPosition: '50% 55%',
        amenities: [
          { id: 'ac', label: 'تكييف هواء' },
          { id: 'wifi', label: 'واي فاي مجاني' },
          { id: 'meals', label: 'شاملة الإفطار والعشاء' },
          { id: 'balcony', label: 'بلكونة خاصة' },
          { id: 'tv', label: 'تلفزيون وشاشة مسطحة' },
          { id: 'coffee', label: 'غلاية شاي وقهوة' },
        ],
      },
      {
        id: 'twin-balcony',
        name: 'غرفة توأم مطلة على البلكونة',
        bedType: 'سريران منفصلان + ركنة جلوس',
        viewLabel: 'تفتح مباشرة على بلكونة بجلستين',
        maxAdults: 2,
        maxChildren: 2,
        nightlyPrice: 3100,
        mealPlan: 'شاملة الإفطار والعشاء (نصف إقامة)',
        image: '/assets/aistudio/room-2_af5d48d1.jpg',
        alt: 'غرفة بسريرين منفصلين مفتوحة على بلكونة بإطار أزرق وكراسي جلوس',
        objectPosition: '50% 55%',
        amenities: [
          { id: 'ac', label: 'تكييف هواء' },
          { id: 'wifi', label: 'واي فاي مجاني' },
          { id: 'meals', label: 'شاملة الإفطار والعشاء' },
          { id: 'balcony', label: 'بلكونة خاصة بجلستين' },
          { id: 'tv', label: 'تلفزيون وشاشة مسطحة' },
          { id: 'coffee', label: 'ميني بار وغلاية' },
        ],
      },
      {
        id: 'family-suite',
        name: 'جناح عائلي واسع',
        bedType: 'سرير كينج + سريران إضافيان',
        viewLabel: 'شرفة واسعة وإطلالة على المسبح والبحيرة',
        maxAdults: 4,
        maxChildren: 3,
        nightlyPrice: 4400,
        mealPlan: 'شاملة الإفطار والعشاء (نصف إقامة)',
        image: '/assets/aistudio/room-3_fedfcd29.jpg',
        alt: 'جناح عائلي واسع بألوان هادئة وقوس أبيض ونوافذ زرقاء',
        objectPosition: '50% 55%',
        amenities: [
          { id: 'ac', label: 'تكييف هواء في الغرفتين' },
          { id: 'wifi', label: 'واي فاي مجاني' },
          { id: 'meals', label: 'شاملة الإفطار والعشاء' },
          { id: 'balcony', label: 'بلكونة عائلية واسعة' },
          { id: 'tv', label: 'تلفزيون وشاشة مسطحة' },
          { id: 'coffee', label: 'ركنة جلوس وغلاية شاي' },
        ],
      },
    ] satisfies SearchRoomOption[],
  },
  intro: {
    title: 'أهلًا بيك في نيو بانوراما',
    text: 'ريزورت على طريق إبشواي السياحي بالفيوم، بإطلالة على بحيرة قارون. غرف مريحة، وحمامين سباحة مفتوحين طول السنة، وأماكن مخصوصة للأطفال.',
    // Client must confirm verified figures and source before enabling
    trustStrip: {
      enabled: false,
      rating: 'TODO',
      reviewsCount: 'TODO',
      source: 'TODO',
    },
  },
  rooms: {
    title: 'الغرف',
    subCopy: 'غرف بقباب وأقواس وألوان هادية، وكلها بتفتح على بلكونة.',
    balconyConfirmationNote: 'ملاحظة: يرجى تأكيد توفر بلكونة في كل فئات الغرف مع الإدارة قبل النشر.',
    bookLinkLabel: 'اطلب الحجز',
    items: [
      {
        id: 'room-1',
        title: 'غرفة رقم ١ (الاسم قيد التأكيد)',
        meta: 'نوع السرير والسعة: قيد التأكيد مع الإدارة',
        balconyNote: 'سقف قبة طوب وألوان فيروزية هادية',
        image: '/assets/aistudio/room-1_4723014e.jpg',
        alt: 'غرفة إقامة بسرير كبير وجدار فيروزي مقوّس وسقف طوب في نيو بانوراما ريزورت',
        objectPosition: '50% 55%',
      },
      {
        id: 'room-2',
        title: 'غرفة رقم ٢ (الاسم قيد التأكيد)',
        meta: 'نوع السرير والسعة: قيد التأكيد مع الإدارة',
        balconyNote: 'تفتح مباشرة على بلكونة بجلستين',
        image: '/assets/aistudio/room-2_af5d48d1.jpg',
        alt: 'غرفة بسريرين مفتوحة على بلكونة بإطار أزرق وكراسي جلوس',
        objectPosition: '50% 55%',
      },
      {
        id: 'room-3',
        title: 'غرفة رقم ٣ (الاسم قيد التأكيد)',
        meta: 'نوع السرير والسعة: قيد التأكيد مع الإدارة',
        balconyNote: 'إضاءة طبيعية وشباك بإطار أزرق',
        image: '/assets/aistudio/room-3_fedfcd29.jpg',
        alt: 'غرفة مزدوجة بألوان دافئة وقوس أبيض ونوافذ زرقاء',
        objectPosition: '50% 55%',
      },
      {
        id: 'room-4',
        title: 'غرفة رقم ٤ (الاسم قيد التأكيد)',
        meta: 'نوع السرير والسعة: قيد التأكيد مع الإدارة',
        balconyNote: 'ركنة جلوس مريحة وتلفزيون ومرآة',
        image: '/assets/aistudio/room-4_cd3de9df.jpg',
        alt: 'ركنة جلوس داخل الغرفة بكراسي مريحة وتلفزيون ومرآة',
        objectPosition: '50% 55%',
      },
    ] satisfies RoomItem[],
    breakfastHighlight: {
      image: '/assets/aistudio/breakfast-balcony-1_e0bc8aaa.jpg',
      alt: 'زوجان يتناولان الإفطار المصري على بلكونة الغرفة ذات الباب الأزرق',
      line: 'الفطار على البلكونة مش مستعجل.',
      subLine: 'صباح هادي بأكل بيتي طازة وإطلالة تفتح النفس قبل ما تبدأ يومك في الريزورت.',
      ctaLabel: 'احجز إقامتك',
    },
  },
  facilities: {
    title: 'المرافق',
    subtitle: 'أماكن متجهزة لراحة العيلة طول اليوم في الصيف والشتاء.',
    items: [
      {
        id: 'pools',
        label: 'حمامين سباحة طول السنة',
        statusNote: 'مؤكد',
        confirmed: true,
        icon: 'waves',
      },
      {
        id: 'kids-area',
        label: 'مكان مخصوص للأطفال',
        statusNote: 'مؤكد',
        confirmed: true,
        icon: 'baby',
      },
      {
        id: 'beach',
        label: 'شاطئ على البحيرة',
        statusNote: 'مؤكد',
        confirmed: true,
        icon: 'umbrella',
      },
      {
        id: 'restaurant',
        label: 'مطعم وكافيه وتراس على البحيرة',
        statusNote: 'التفاصيل والمواعيد قيد التأكيد',
        confirmed: false,
        icon: 'utensils',
      },
      {
        id: 'playground',
        label: 'منطقة ألعاب ومساحات خضراء',
        statusNote: 'قيد التأكيد مع الإدارة',
        confirmed: false,
        icon: 'sun',
      },
      {
        id: 'activities',
        label: 'أنشطة عائلية ومناطق استرخاء',
        statusNote: 'قيد التأكيد مع الإدارة',
        confirmed: false,
        icon: 'sparkles',
      },
    ] satisfies FacilityItem[],
    images: {
      pool: {
        src: '/assets/aistudio/pool-wide_0ff33193.jpg',
        alt: 'منظر واسع لحمامي السباحة والمباني ذات القباب الزرقاء في نيو بانوراما ريزورت',
        caption: 'حماما السباحة والممشى الرئيسي في الريزورت',
      },
      family: {
        src: '/assets/aistudio/family-1_bf7672ef.jpg',
        alt: 'عائلة سعيدة في ممشى الريزورت أمام المباني البيضاء والقباب الزرقاء',
        caption: 'أجواء هادية ومناسبة للعائلات',
      },
      kids: {
        src: '/assets/aistudio/image_c4cbd9f6.png',
        alt: 'طفلان يسيران على الممشى بجوار حمام السباحة وإطلالة بحيرة قارون في نيو بانوراما ريزورت',
        caption: 'مكان مخصوص للأطفال',
      },
    },
  },
  island: {
    title: 'رحلة الجزيرة',
    text: 'مركب بيعدّي بيك قارون لجزيرة فيها تخييم وأكل وكوباية شاي. يوم مختلف عن اليوم العادي.',
    pendingMeta: 'المواعيد، الأسعار، السعة، والأنشطة الإضافية: قيد التأكيد مع الإدارة',
    ctaLabel: 'اسأل عن الرحلة',
    whatsappMessage: 'أهلاً، حابب أستفسر عن تفاصيل ومواعيد وأسعار رحلة الجزيرة في نيو بانوراما ريزورت.',
    photos: [
      {
        id: 'lake-boats',
        src: '/assets/aistudio/lake-boats_76f4ffd0.jpg',
        alt: 'مراكب نزهة على شاطئ بحيرة قارون للاستعداد لرحلة الجزيرة',
        objectPosition: '50% 60%',
      },
      {
        id: 'island-camp',
        src: '/assets/aistudio/island-camp_1da64b2b.jpg',
        alt: 'خيمة تخييم وجلسات عربية على شاطئ الجزيرة في بحيرة قارون',
        objectPosition: '50% 60%',
      },
      {
        id: 'island-boy-tent',
        src: '/assets/aistudio/island-boy-tent_0605ff0d.jpg',
        alt: 'طفل يربط حبل الخيمة على الجزيرة المطلة على بحيرة قارون',
        objectPosition: '50% 50%',
      },
    ],
  },
  halls: {
    title: 'قاعات لفرحك ومناسباتك',
    text: 'تلات قاعات: شذى، وقاعة على حمام السباحة، وقاعة على البحيرة. اختار اللي تناسبك.',
    requestQuoteLabel: 'اطلب عرض سعر',
    items: [
      {
        id: 'shatha',
        value: 'شذى',
        title: 'قاعة شذى',
        description: 'قاعة داخلية بسقف خشبي ثماني ونجف كريستال وكوشة مجهزة للأفراح والمؤتمرات.',
        capacityLabel: 'حتى 1000 ضيف',
        image: '/assets/aistudio/hall-shatha-wide_e88ef25f.jpg',
        alt: 'قاعة شذى بسقف خشبي ونجف كريستال وتجهيز طاولات وممر واسع',
        objectPosition: '50% 55%',
      },
      {
        id: 'pool-hall',
        value: 'قاعة حمام السباحة',
        title: 'قاعة حمام السباحة',
        description: 'قاعة وجلسات بإطلالة مفتوحة، مناسبة لحفلات الخطوبة والتجمعات العائلية.',
        capacityLabel: 'حتى 500 ضيف',
        image: '/assets/aistudio/image_ede7c07f.png',
        alt: 'طاولة وكراسي مجهزة بإطلالة مفتوحة للمناسبات في نيو بانوراما ريزورت',
        objectPosition: '50% 42%',
      },
      {
        id: 'lake-hall',
        value: 'قاعة البحيرة',
        title: 'قاعة البحيرة',
        description: 'مساحة مفتوحة مباشرة على شاطئ بحيرة قارون لأفراح الغروب والمناسبات الكبيرة.',
        capacityLabel: 'حتى 2000 ضيف',
        image: '/assets/aistudio/hall-lake-dusk_72442549.jpg',
        alt: 'قاعة البحيرة وقت الغروب بكوشة مطلة على بحيرة قارون وممر وإضاءة',
        objectPosition: '50% 58%',
      },
    ] satisfies HallItem[],
    form: {
      title: 'اطلب عرض سعر للقاعة المناسبة',
      subtitle: 'املأ البيانات التالية وهيتبعت طلبك مباشرة لإدارة القاعات على واتساب.',
      nameLabel: 'الاسم',
      namePlaceholder: 'اكتب اسمك بالكامل',
      phoneLabel: 'رقم الموبايل',
      phonePlaceholder: '01xxxxxxxxx',
      eventTypeLabel: 'نوع المناسبة',
      eventTypes: ['فرح', 'خطوبة', 'مناسبة عائلية', 'شركة'],
      dateLabel: 'التاريخ المتوقع',
      guestsLabel: 'عدد الضيوف',
      guestsPlaceholder: 'مثال: ١٥٠',
      hallLabel: 'القاعة المفضلة',
      hallOptions: ['شذى', 'قاعة حمام السباحة', 'قاعة البحيرة', 'غير محدد بعد'],
      submitLabel: 'أرسل طلب عرض السعر',
      errorRequired: 'يرجى إدخال الاسم ورقم الموبايل على الأقل.',
      errorPhone: 'يرجى إدخال رقم موبايل صحيح.',
      readyTitle: 'طلب عرض السعر جاهز للإرسال عبر واتساب',
      readyCta: 'افتح محادثة واتساب',
    },
  },
  events: {
    title: 'الفعاليات',
    subtitle: 'سهرات وعروض مسائية في خيمة أُنس على ضفاف بحيرة قارون.',
    items: [
      {
        id: 'event-tanoura',
        title: 'عروض التنورة',
        dateLabel: 'كل خميس · 8:30 مساءً',
        summary: 'عروض تنورة تقليدية بألوانها المبهجة وسط الفوانيس وإطلالة بحيرة قارون.',
        image: '/assets/aistudio/image_ef4f083d.png',
        alt: 'عرض تنورة مسائي في خيمة أُنس أمام بحيرة قارون والفوانيس المضيئة',
        objectPosition: '50% 54%',
      },
      {
        id: 'event-mawlawiya',
        title: 'ليالي المولوية',
        dateLabel: 'كل جمعة · 9:00 مساءً',
        summary: 'سهرة مولوية هادية في الهواء الطلق على إطلالة البحيرة وإضاءة الفوانيس.',
        image: '/assets/aistudio/image_0851fa1e.png',
        alt: 'عرض مولوية في خيمة أُنس بالهواء الطلق على بحيرة قارون',
        objectPosition: '50% 54%',
      },
      {
        id: 'event-inshad',
        title: 'إنشاد ديني',
        dateLabel: 'كل سبت · 8:00 مساءً',
        summary: 'أمسيات إنشاد ديني في جلسة عربية هادية على شاطئ بحيرة قارون.',
        image: '/assets/aistudio/image_787f7c45.png',
        alt: 'أمسية إنشاد ديني في خيمة أُنس بالجلسات العربية والفوانيس على بحيرة قارون',
        objectPosition: '50% 54%',
      },
    ] satisfies EventItem[],
  },
  gallery: {
    title: 'جولة في الريزورت',
    subtitle: 'لقطات حقيقية من المباني، الغرف، حمامات السباحة، رحلة الجزيرة، وقاعات المناسبات.',
    zoomLabel: 'عرض بحجم أكبر',
    closeLabel: 'إغلاق المعرض',
    nextLabel: 'الصورة التالية',
    prevLabel: 'الصورة السابقة',
    photos: [
      {
        id: 'g-hero-domes',
        src: '/assets/aistudio/hero-domes_1938b737.jpg',
        alt: 'المباني البيضاء والقباب الزرقاء وحمام السباحة',
        caption: 'المباني والقباب الزرقاء وحمام السباحة',
        aspect: 'square',
        objectPosition: '50% 62%',
      },
      {
        id: 'g-room-1',
        src: '/assets/aistudio/room-1_4723014e.jpg',
        alt: 'غرفة نوم بلمسات فيروزية وسقف قبة',
        caption: 'إحدى غرف الريزورت',
        aspect: 'portrait',
        objectPosition: '50% 55%',
      },
      {
        id: 'g-pool-wide',
        src: '/assets/aistudio/pool-wide_0ff33193.jpg',
        alt: 'لقطة واسعة لحمامي السباحة وقت الغروب',
        caption: 'حماما السباحة والممشى',
        aspect: 'square',
        objectPosition: '50% 62%',
      },
      {
        id: 'g-terrace-lake',
        src: '/assets/aistudio/terrace-lake_52c2613d.jpg',
        alt: 'جلسة وتراس مباشر على بحيرة قارون',
        caption: 'التراس المطل على بحيرة قارون',
        aspect: 'portrait',
        objectPosition: '50% 58%',
      },
      {
        id: 'g-hall-lake-kosha',
        src: '/assets/aistudio/hall-lake-kosha_d943a2de.jpg',
        alt: 'كوشة بيضاء بالورود مطلة على بحيرة قارون',
        caption: 'كوشة قاعة البحيرة',
        aspect: 'portrait',
        objectPosition: '50% 55%',
      },
      {
        id: 'g-island-camp',
        src: '/assets/aistudio/island-camp_1da64b2b.jpg',
        alt: 'مخيم رحلة الجزيرة على شاطئ بحيرة قارون',
        caption: 'مخيم رحلة الجزيرة',
        aspect: 'portrait',
        objectPosition: '50% 58%',
      },
      {
        id: 'g-family-1',
        src: '/assets/aistudio/family-1_bf7672ef.jpg',
        alt: 'عائلة داخل ممشى نيو بانوراما ريزورت',
        caption: 'أجواء العائلات في الريزورت',
        aspect: 'portrait',
        objectPosition: '50% 52%',
      },
      {
        id: 'g-hall-shatha-chandelier',
        src: '/assets/aistudio/hall-shatha-chandelier_07b93ee7.jpg',
        alt: 'نجفة الكريستال والسقف الخشبي داخل قاعة شذى',
        caption: 'تفاصيل السقف والنجفة في قاعة شذى',
        aspect: 'portrait',
        objectPosition: '50% 55%',
      },
    ] satisfies GalleryPhoto[],
  },
  contact: {
    title: 'تواصل معانا',
    subtitle: 'فريق الاستقبال والمناسبات جاهز يرد على استفسارات الإقامة والرحلات والقاعات.',
    items: [
      {
        id: 'address',
        label: 'العنوان',
        value: 'طريق إبشواي السياحي، بحيرة قارون، الفيوم (علامات الطريق الدقيقة: قيد التأكيد)',
      },
      {
        id: 'phone',
        label: 'التليفون',
        value: 'قيد التأكيد مع الإدارة (TODO)',
      },
      {
        id: 'whatsapp',
        label: 'واتساب',
        value: 'رقم تجريبي مؤقت حتى التأكيد (TODO)',
        href: buildWhatsAppUrl('أهلاً، حابب أستفسر عن نيو بانوراما ريزورت.'),
      },
      {
        id: 'facebook',
        label: 'فيسبوك',
        value: 'facebook.com/new.panorama.resort',
        href: 'https://www.facebook.com/new.panorama.resort',
      },
      {
        id: 'hours',
        label: 'مواعيد العمل',
        value: 'مواعيد الاستقبال والحجز: قيد التأكيد مع الإدارة (TODO)',
      },
    ],
    mapPlaceholder: {
      title: 'خريطة الموقع على طريق إبشواي السياحي',
      note: 'مساحة مخصصة لتضمين خريطة Google Maps بعد تأكيد الإحداثيات الدقيقة من العميل.',
    },
  },
  floatingWhatsapp: {
    label: 'واتساب',
    ariaLabel: 'تواصل معنا عبر واتساب',
    message: 'أهلاً، حابب أستفسر عن الحجز في نيو بانوراما ريزورت.',
  },
} as const;
