export interface TabukLandmark {
  id: string;
  categoryEn: string;
  categoryAr: string;
  nameEn: string;
  nameAr: string;
  descriptionEn: string;
  descriptionAr: string;
  mapsQuery: string;
}

export const TABUK_LANDMARKS: TabukLandmark[] = [
  {
    id: 'king-abdulaziz-garden',
    categoryEn: 'Park & Family Recreation',
    categoryAr: 'حديقة ومتنزه عائلي',
    nameEn: 'King Abdulaziz Garden',
    nameAr: 'حديقة الملك عبدالعزيز',
    descriptionEn:
      'One of Tabuk’s well-known public parks featuring landscaped walkways, green lawns, and outdoor family gathering areas.',
    descriptionAr:
      'إحدى الحدائق العامة المعروفة في تبوك، وتضم مسطحات خضراء وممرات للمشي ومساحات مناسبة للنزهات العائلية.',
    mapsQuery: 'https://www.google.com/maps/search/?api=1&query=King+Abdulaziz+Garden+Tabuk+Saudi+Arabia',
  },
  {
    id: 'hejaz-railway-station',
    categoryEn: 'Historic Landmark',
    categoryAr: 'معلم تاريخي',
    nameEn: 'Hejaz Railway Station (Tabuk)',
    nameAr: 'محطة سكة حديد الحجاز (تبوك)',
    descriptionEn:
      'A preserved early-20th-century stone railway station complex showcasing historic Ottoman-era architecture and restored museum halls.',
    descriptionAr:
      'مجمع محطة سكة حديد الحجاز التاريخي المبني بالحجر، ويعرض جانباً من تاريخ المواصلات والعمارة التراثية في تبوك.',
    mapsQuery: 'https://www.google.com/maps/search/?api=1&query=Hejaz+Railway+Station+Tabuk+Saudi+Arabia',
  },
  {
    id: 'tabuk-castle',
    categoryEn: 'Heritage Site',
    categoryAr: 'موقع تراثي',
    nameEn: 'Tabuk Castle',
    nameAr: 'قلعة تبوك الأثرية',
    descriptionEn:
      'A historic fortress in central Tabuk dating back centuries along the ancient pilgrimage route, now housing heritage exhibits and courtyards.',
    descriptionAr:
      'قلعة تاريخية بارزة في وسط تبوك على طريق الحج القديم، وتضم فناءً داخلياً ومرافق تراثية تعرض تاريخ المنطقة.',
    mapsQuery: 'https://www.google.com/maps/search/?api=1&query=Tabuk+Castle+Saudi+Arabia',
  },
  {
    id: 'al-tawba-mosque',
    categoryEn: 'Historic Mosque',
    categoryAr: 'مسجد تاريخي',
    nameEn: 'Al Tawba Mosque',
    nameAr: 'مسجد التوبة',
    descriptionEn:
      'Located near Tabuk Castle, Al Tawba Mosque is one of the city’s notable historic mosques frequented by residents and visitors.',
    descriptionAr:
      'يقع بالقرب من قلعة تبوك الأثرية، ويُعد من المساجد التاريخية المعروفة في المدينة ومقصداً للزوار والأهالي.',
    mapsQuery: 'https://www.google.com/maps/search/?api=1&query=Al+Tawba+Mosque+Tabuk+Saudi+Arabia',
  },
  {
    id: 'mud-house',
    categoryEn: 'Cultural Heritage',
    categoryAr: 'تراث معماري',
    nameEn: 'Tabuk Heritage Mud House',
    nameAr: 'البيت الطيني التراثي في تبوك',
    descriptionEn:
      'A traditional mud-brick heritage structure reflecting northern Arabian architectural craftsmanship and local residential history.',
    descriptionAr:
      'مبنى تراثي تقليدي يعكس الطراز المعماري المحلي القديم في شمال المملكة وتفاصيل الحياة السكنية التراثية.',
    mapsQuery: 'https://www.google.com/maps/search/?api=1&query=Mud+House+Tabuk+Saudi+Arabia',
  },
  {
    id: 'tabuk-park-mall',
    categoryEn: 'Shopping & Dining',
    categoryAr: 'تسوق ومطاعم',
    nameEn: 'Tabuk Park Mall',
    nameAr: 'تبوك بارك مول',
    descriptionEn:
      'A modern shopping and dining destination in Tabuk offering retail stores, cafés, family entertainment, and everyday conveniences.',
    descriptionAr:
      'وجهة تسوق وترفيه حديثة في تبوك تضم متاجر متنوعة ومقاهي ومطاعم وخدمات عائلية متكاملة.',
    mapsQuery: 'https://www.google.com/maps/search/?api=1&query=Tabuk+Park+Mall+Saudi+Arabia',
  },
  {
    id: 'prince-sultan-airport',
    categoryEn: 'Regional Transit',
    categoryAr: 'مطار إقليمي',
    nameEn: 'Prince Sultan bin Abdulaziz Airport',
    nameAr: 'مطار الأمير سلطان بن عبدالعزيز الدولي',
    descriptionEn:
      'Tabuk’s main commercial airport connecting the region with Riyadh, Jeddah, and regional destinations across Saudi Arabia.',
    descriptionAr:
      'المطار الرئيسي لمدينة تبوك، ويربط المنطقة برحلات منتظمة مع الرياض وجدة ومختلف الوجهات.',
    mapsQuery: 'https://www.google.com/maps/search/?api=1&query=Prince+Sultan+bin+Abdulaziz+Airport+Tabuk',
  },
];
