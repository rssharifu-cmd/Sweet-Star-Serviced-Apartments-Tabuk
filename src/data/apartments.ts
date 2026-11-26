export interface ApartmentCategory {
  slug: string;
  id: string;
  nameEn: string;
  publishedNameEn: string;
  publishedNameAr: string;
  nameAr: string;
  shortDescEn: string;
  shortDescAr: string;
  longDescEn: string;
  longDescAr: string;
  sizeSqm: number | null;
  bedrooms: number;
  maxGuests: number;
  bedsEn: string;
  bedsAr: string;
  hasLivingArea: boolean;
  hasKitchen: boolean;
  hasCityView: boolean;
  suitabilityEn: string;
  suitabilityAr: string;
  amenitiesEn: string[];
  amenitiesAr: string[];
  images: {
    src: string;
    altEn: string;
    altAr: string;
    captionEn: string;
    captionAr: string;
  }[];
  noteEn?: string;
  noteAr?: string;
}

export const APARTMENTS: ApartmentCategory[] = [
  {
    slug: 'two-bedroom-apartment',
    id: 'two-bedroom',
    nameEn: 'Two-Bedroom Apartment',
    publishedNameEn: 'Two-Bedroom Apartment',
    publishedNameAr: 'شقة بغرفتي نوم',
    nameAr: 'شقة بغرفتي نوم',
    shortDescEn:
      'A spacious two-bedroom apartment designed for guests seeking the comfort and convenience of a residential-style stay in Tabuk.',
    shortDescAr:
      'شقة فسيحة بغرفتي نوم مصممة للضيوف الباحثين عن راحة الإقامة السكنية الهادئة والعملية في تبوك.',
    longDescEn:
      'Offering 110 square meters of well-proportioned living space, the Two-Bedroom Apartment pairs a private master bedroom with a separate twin bedroom, a welcoming reception-style living area, and a practical kitchenette. Neutral curtains, warm indirect ceiling lighting, and quiet soundproofing make it well suited for families and extended visits.',
    longDescAr:
      'تتمتع الشقة ذات الغرفتين بمساحة رحبة تبلغ 110 أمتار مربعة، وتجمع بين غرفة نوم رئيسية بسرير ملكي وغرفة ثانية بسريرين مفردين كبيرين، إلى جانب صالة جلوس مستقلة ومطبخ عملي مجهز. تمنح الإضاءة الدافئة والستائر العازلة للضوء والهدوء الصوتي أجواءً مثالية للعائلات والإقامات الطويلة في تبوك.',
    sizeSqm: 110,
    bedrooms: 2,
    maxGuests: 4,
    bedsEn: '1 King Bed and 2 Large Twin Beds',
    bedsAr: 'سرير ملكي واحد وسريران مفردان كبيران',
    hasLivingArea: true,
    hasKitchen: true,
    hasCityView: true,
    suitabilityEn: 'Ideal for families & extended stays',
    suitabilityAr: 'مناسبة للعائلات والإقامات الطويلة',
    amenitiesEn: [
      'Separate living area',
      'Practical kitchen facilities',
      'City view',
      'Free Wi-Fi',
      'Flat-screen television',
      'Air conditioning',
      'Refrigerator & microwave',
      'Blackout curtains',
      'Soundproofing',
      'In-room safe',
    ],
    amenitiesAr: [
      'صالة جلوس منفصلة',
      'مطبخ عملي مجهز',
      'إطلالة على المدينة',
      'واي فاي مجاني',
      'تلفاز بشاشة مسطحة',
      'تكييف هواء',
      'ثلاجة وميكروويف',
      'ستائر معتمة',
      'عزل صوتي',
      'خزنة داخل الغرفة',
    ],
    images: [
      {
        src: '/images/apartments/living-room-wide.webp',
        altEn: 'Two-Bedroom Apartment living room with taupe sofas, wooden coffee table, and flat-screen TV',
        altAr: 'صالة الشقة بغرفتي نوم بأرائك رمادية دافئة وطاولة قهوة خشبية وتلفاز مسطح',
        captionEn: 'Spacious living room with warm indirect ceiling lighting',
        captionAr: 'صالة جلوس فسيحة بإضاءة سقفية غير مباشرة',
      },
      {
        src: '/images/rooms/king-bedroom-suite-bath.webp',
        altEn: 'Master king bedroom with wooden headboard, built-in wardrobe, and marble bathroom access',
        altAr: 'غرفة النوم الرئيسية بسرير ملكي ولوح رأس خشبي وخزانة مدمجة ومدخل للحمام',
        captionEn: 'Master king bedroom with built-in wardrobe',
        captionAr: 'غرفة النوم الرئيسية مع خزانة ملابس مدمجة',
      },
      {
        src: '/images/rooms/twin-bedroom.webp',
        altEn: 'Second bedroom with two large twin beds and shared wooden nightstand',
        altAr: 'غرفة النوم الثانية بسريرين مفردين كبيرين وطاولة جانبية خشبية',
        captionEn: 'Twin bedroom with two comfortable single beds',
        captionAr: 'غرفة النوم الثانية بسريرين مفردين مريحين',
      },
      {
        src: '/images/apartments/living-room-tv-angle.webp',
        altEn: 'Living area seating and wooden media console with blackout curtains',
        altAr: 'زاوية الجلوس ووحدة التلفاز الخشبية مع ستائر معتمة',
        captionEn: 'Comfortable seating lounge with blackout curtains',
        captionAr: 'جلسة عائلية مريحة وستائر عازلة للضوء',
      },
      {
        src: '/images/kitchens/apartment-kitchenette.webp',
        altEn: 'Practical kitchenette equipped with electric stove, sink, microwave, kettle, and refrigerator',
        altAr: 'مطبخ عملي مجهز بموقد كهربائي وحوض وميكروويف وغلاية وثلاجة',
        captionEn: 'Practical kitchenette with microwave and refrigerator',
        captionAr: 'مطبخ عملي مزود بميكروويف وثلاجة وغلاية',
      },
      {
        src: '/images/bathrooms/bathroom-grey-marble.webp',
        altEn: 'Marble-tiled bathroom with full bathtub, hand shower, and pedestal sink',
        altAr: 'حمام مكسو بالرخام الرمادي مع حوض استحمام ودش يدوي ومغسلة',
        captionEn: 'Marble-finish bathroom with bathtub',
        captionAr: 'حمام رخامي مجهز بحوض استحمام',
      },
      {
        src: '/images/rooms/king-bedroom-ochre.webp',
        altEn: 'Alternate angle of king bedroom with warm recessed lighting and air conditioning',
        altAr: 'زاوية أخرى لغرفة النوم الرئيسية مع الإضاءة المدمجة والتكييف',
        captionEn: 'Quiet sleeping quarters with climate control',
        captionAr: 'غرفة نوم هادئة بتكييف هواء مستقل',
      },
    ],
  },
  {
    slug: 'basic-king-room',
    id: 'basic-king',
    nameEn: 'Basic King Room',
    publishedNameEn: 'Basic Double or Twin Room, 1 King Bed',
    publishedNameAr: 'غرفة قياسية بسرير مزدوج أو منفرد — سرير ملكي واحد',
    nameAr: 'غرفة بسرير ملكي',
    shortDescEn:
      'A comfortable accommodation option offering a relaxing environment for individual travellers and couples visiting Tabuk.',
    shortDescAr:
      'خيار إقامة مريح يوفر بيئة هادئة وملائمة للمسافرين الأفراد والأزواج عند زيارة تبوك.',
    longDescEn:
      'Measuring 75 square meters, this spacious king room offers generous floor space rarely found in standard hotel rooms. Finished with a rich wood headboard, warm reading sconces, blackout drapery, and a marble-tiled bathroom, it provides calm rest for business travellers and short-stay couples.',
    longDescAr:
      'تمتد الغرفة على مساحة 75 متراً مربعاً، ما يمنحها رحابة استثنائية مقارنة بغرف الفنادق التقليدية. تتميز بلوح رأس خشبي أنيق مع إضاءة قراءة دافئة وستائر معتمة وحمام رخامي متكامل، لتكون ملائمة لرحلات العمل والأزواج.',
    sizeSqm: 75,
    bedrooms: 1,
    maxGuests: 2,
    bedsEn: '1 King Bed',
    bedsAr: 'سرير ملكي واحد',
    hasLivingArea: false,
    hasKitchen: false,
    hasCityView: true,
    suitabilityEn: 'Ideal for solo travellers & couples',
    suitabilityAr: 'مناسبة للمسافرين الأفراد والأزواج',
    noteEn:
      'Published on booking platforms as "Basic Double or Twin Room, 1 King Bed". Shorter marketing title pending management confirmation.',
    noteAr:
      'التصنيف المنشور في منصات الحجز: Basic Double or Twin Room, 1 King Bed. الاسم التسويقي المختصر بانتظار اعتماد الإدارة.',
    amenitiesEn: [
      '1 King Bed',
      'City view',
      'Free Wi-Fi',
      'Flat-screen television',
      'Air conditioning',
      'Blackout curtains',
      'Soundproofing',
      'In-room safe',
      'Iron and ironing board',
    ],
    amenitiesAr: [
      'سرير ملكي واحد',
      'إطلالة على المدينة',
      'واي فاي مجاني',
      'تلفاز بشاشة مسطحة',
      'تكييف هواء',
      'ستائر معتمة',
      'عزل صوتي',
      'خزنة داخل الغرفة',
      'مكواة وطاولة كي',
    ],
    images: [
      {
        src: '/images/rooms/king-bedroom-walnut.webp',
        altEn: 'Basic King Room featuring dark walnut wood headboard, crisp white linens, and bedside lamps',
        altAr: 'غرفة السرير الملكي بلوح رأس خشبي داكن وأغطية بيضاء ناصعة ومصابيح جانبية',
        captionEn: 'King bed with dark walnut headboard and warm sconces',
        captionAr: 'سرير ملكي بلوح رأس خشبي داكن وإضاءة دافئة',
      },
      {
        src: '/images/rooms/king-bedroom-walnut-wide.webp',
        altEn: 'Wide view of the Basic King Room showing glossy tiled flooring and full-height curtains',
        altAr: 'لقطة واسعة لغرفة السرير الملكي توضح الأرضيات اللامعة والستائر الكاملة',
        captionEn: 'Generous 75 m² layout with full-height drapery',
        captionAr: 'مساحة رحبة تبلغ 75 متراً مربعاً مع ستائر كاملة',
      },
      {
        src: '/images/bathrooms/bathroom-warm-marble.webp',
        altEn: 'Warm beige marble-tiled bathroom with illuminated mirror, hairdryer, and bathtub',
        altAr: 'حمام رخامي دافئ بمرآة مضيئة ومجفف شعر وحوض استحمام',
        captionEn: 'Warm marble bathroom with illuminated mirror and hairdryer',
        captionAr: 'حمام رخامي دافئ بمرآة مضاءة ومجفف شعر',
      },
    ],
  },
  {
    slug: 'deluxe-apartment',
    id: 'deluxe-apartment',
    nameEn: 'Deluxe Apartment',
    publishedNameEn: 'Deluxe Apartment',
    publishedNameAr: 'شقة ديلوكس',
    nameAr: 'شقة ديلوكس',
    shortDescEn:
      'An inviting apartment offering additional flexibility and living space for guests travelling together.',
    shortDescAr:
      'شقة مريحة توفر مرونة إضافية ومساحة معيشة رحبة للضيوف والعائلات المسافرة معاً.',
    longDescEn:
      'Designed with flexible sleeping arrangements for up to four guests, the Deluxe Apartment features two bedrooms plus a separate lounge area with a twin sofa bed. Thoughtful details including a dedicated writing desk, built-in wardrobe storage, and warm accent seating suit longer stays and small groups.',
    longDescAr:
      'صُممت الشقة الديلوكس لتوفير مرونة عالية في ترتيبات النوم لما يصل إلى أربعة ضيوف، حيث تضم غرفتي نوم إلى جانب صالة جلوس تحتوي على سرير أريكة مفرد. كما تشمل مكتباً عملياً للعمل وخزائن مدمجة تناسب الإقامات الممتدة والمجموعات الصغيرة.',
    sizeSqm: null,
    bedrooms: 2,
    maxGuests: 4,
    bedsEn: '1 Large Twin Bed, 2 Twin Beds, and 1 Twin Sofa Bed',
    bedsAr: 'سرير مفرد كبير، سريران مفردان، وسرير أريكة مفرد',
    hasLivingArea: true,
    hasKitchen: true,
    hasCityView: true,
    suitabilityEn: 'Flexible layout for small groups & families',
    suitabilityAr: 'توزيع مرن للمجموعات الصغيرة والعائلات',
    noteEn:
      'Exact apartment square footage has not been officially confirmed and is omitted until verified by management.',
    noteAr:
      'لم يتم تأكيد المساحة الدقيقة بالمتر المربع رسمياً لهذه الفئة، لذا تُترك دون تقدير لحين اعتماد الإدارة.',
    amenitiesEn: [
      'Separate living area with sofa bed',
      '2 bedrooms',
      'Free Wi-Fi',
      'Flat-screen television',
      'Air conditioning',
      'Work desk',
      'Kitchen facilities (where available)',
      'Blackout curtains',
      'Soundproofing',
      'In-room safe',
    ],
    amenitiesAr: [
      'صالة جلوس مع سرير أريكة',
      'غرفتا نوم',
      'واي فاي مجاني',
      'تلفاز بشاشة مسطحة',
      'تكييف هواء',
      'مكتب للعمل',
      'مرافق مطبخ (حسب التوفر في الوحدة)',
      'ستائر معتمة',
      'عزل صوتي',
      'خزنة داخل الغرفة',
    ],
    images: [
      {
        src: '/images/apartments/deluxe-living-mirror.webp',
        altEn: 'Deluxe Apartment living room with taupe sofas, yellow cushions, patterned rug, and arched floor mirror',
        altAr: 'صالة الشقة الديلوكس بأرائك رمادية ووسائد صفراء ومرآة أرضية مقوسة',
        captionEn: 'Inviting lounge area with taupe sofas and warm accents',
        captionAr: 'صالة جلوس دافئة بأرائك مريحة ومرآة مقوسة',
      },
      {
        src: '/images/apartments/deluxe-living-seating.webp',
        altEn: 'Extended angle of the Deluxe Apartment living area and wooden coffee table',
        altAr: 'زاوية أوسع لصالة الشقة الديلوكس وطاولة القهوة الخشبية',
        captionEn: 'Flexible seating arrangement with sofa bed space',
        captionAr: 'مساحة جلوس مرنة قابلة للاستخدام كسرير أريكة',
      },
      {
        src: '/images/rooms/king-bedroom-desk.webp',
        altEn: 'Deluxe Apartment bedroom featuring wooden headboard, desk, chair, and geometric ceiling lighting',
        altAr: 'غرفة نوم في الشقة الديلوكس تضم مكتباً للعمل وإضاءة سقفية هندسية',
        captionEn: 'Bedroom with writing desk and geometric ceiling lighting',
        captionAr: 'غرفة نوم مزودة بمكتب عمل وإضاءة هندسية',
      },
      {
        src: '/images/rooms/king-bedroom-wardrobe.webp',
        altEn: 'Secondary bedroom view with full wooden wardrobe and luggage bench',
        altAr: 'زاوية لغرفة النوم تُظهر الخزانة الخشبية الكاملة ومقعد الحقائب',
        captionEn: 'Built-in wooden wardrobe and luggage rack',
        captionAr: 'خزانة ملابس خشبية مدمجة ومنصة للأمتعة',
      },
      {
        src: '/images/apartments/living-room-lounge.webp',
        altEn: 'Living area media console with intercom phone and warm cove lighting',
        altAr: 'وحدة التلفاز مع هاتف داخلي وإضاءة سقفية دافئة',
        captionEn: 'Media wall with direct reception intercom',
        captionAr: 'وحدة تلفاز مع هاتف تواصل مباشر مع الاستقبال',
      },
    ],
  },
];

export function getApartmentBySlug(slug: string): ApartmentCategory | undefined {
  return APARTMENTS.find((apt) => apt.slug === slug);
}
