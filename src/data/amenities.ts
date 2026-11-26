export type AmenityScope = 'property-wide' | 'selected-units';

export interface AmenityItem {
  id: string;
  icon:
    | 'wifi'
    | 'car'
    | 'snowflake'
    | 'clock'
    | 'utensils'
    | 'microwave'
    | 'refrigerator'
    | 'shirt'
    | 'washingMachine'
    | 'tv'
    | 'sofa'
    | 'lock'
    | 'volumeX'
    | 'blinds'
    | 'sparkles'
    | 'arrowUpDown';
  nameEn: string;
  nameAr: string;
  descEn: string;
  descAr: string;
  scope: AmenityScope;
}

export const AMENITIES: AmenityItem[] = [
  {
    id: 'wifi',
    icon: 'wifi',
    nameEn: 'Complimentary Wi-Fi',
    nameAr: 'واي فاي مجاني',
    descEn: 'High-speed wireless internet access throughout guest apartments and common areas.',
    descAr: 'إنترنت لاسلكي مجاني متاح في جميع الشقق والمرافق المشتركة.',
    scope: 'property-wide',
  },
  {
    id: 'front-desk',
    icon: 'clock',
    nameEn: '24-Hour Front Desk',
    nameAr: 'استقبال على مدار 24 ساعة',
    descEn: 'Round-the-clock check-in assistance and welcoming reception hospitality.',
    descAr: 'خدمة استقبال متواصلة على مدار الساعة لتسهيل الوصول والمغادرة.',
    scope: 'property-wide',
  },
  {
    id: 'parking',
    icon: 'car',
    nameEn: 'Parking',
    nameAr: 'مواقف سيارات',
    descEn: 'On-site street-front parking spaces available directly outside the entrance.',
    descAr: 'مواقف سيارات ميسرة أمام المبنى مباشرة لراحة الضيوف.',
    scope: 'property-wide',
  },
  {
    id: 'elevator',
    icon: 'arrowUpDown',
    nameEn: 'Elevator',
    nameAr: 'مصعد كهربائي',
    descEn: 'Convenient elevator access connecting all residential floors and the ground lobby.',
    descAr: 'مصعد يربط بهو الاستقبال بجميع الطوابق السكنية بسهولة.',
    scope: 'property-wide',
  },
  {
    id: 'ac',
    icon: 'snowflake',
    nameEn: 'Air Conditioning',
    nameAr: 'تكييف هواء',
    descEn: 'Individual split air-conditioning units across bedrooms and living rooms.',
    descAr: 'وحدات تكييف مستقلة في غرف النوم وصالات الجلوس.',
    scope: 'property-wide',
  },
  {
    id: 'tv',
    icon: 'tv',
    nameEn: 'Flat-Screen Television',
    nameAr: 'تلفاز بشاشة مسطحة',
    descEn: 'Wall-mounted flat-screen TVs installed in apartments and bedrooms.',
    descAr: 'شاشات تلفاز مسطحة مثبتة في الشقق والغرف.',
    scope: 'property-wide',
  },
  {
    id: 'soundproofing',
    icon: 'volumeX',
    nameEn: 'Soundproofing',
    nameAr: 'عزل صوتي',
    descEn: 'Quiet interior construction designed to support restful family and business stays.',
    descAr: 'تصميم يساعد على الهدوء وتقليل الضوضاء لراحة الضيوف.',
    scope: 'property-wide',
  },
  {
    id: 'blackout-curtains',
    icon: 'blinds',
    nameEn: 'Blackout Curtains',
    nameAr: 'ستائر معتمة',
    descEn: 'Full-height neutral drapery blocking external daylight for undisturbed sleep.',
    descAr: 'ستائر سميكة ممتدة تحجب ضوء النهار لنوم مريح.',
    scope: 'property-wide',
  },
  {
    id: 'safe',
    icon: 'lock',
    nameEn: 'In-Room Safe',
    nameAr: 'خزنة داخل الغرفة',
    descEn: 'Private in-room safe for personal valuables and travel documents.',
    descAr: 'خزنة خاصة لحفظ المستندات والمقتنيات الشخصية.',
    scope: 'property-wide',
  },
  {
    id: 'iron',
    icon: 'sparkles',
    nameEn: 'Iron & Ironing Board',
    nameAr: 'مكواة وطاولة كي',
    descEn: 'Garment pressing essentials suited for business travellers and extended stays.',
    descAr: 'مكواة وطاولة كي لترتيب الملابس خلال السفر والعمل.',
    scope: 'property-wide',
  },
  {
    id: 'kitchen',
    icon: 'utensils',
    nameEn: 'Kitchen Facilities',
    nameAr: 'مرافق مطبخ',
    descEn: 'Practical kitchenette counter with electric twin hotplate and sink (available in apartments).',
    descAr: 'مطبخ عملي بموقد كهربائي وحوض غسيل (متوفر في فئات الشقق).',
    scope: 'selected-units',
  },
  {
    id: 'microwave',
    icon: 'microwave',
    nameEn: 'Microwave',
    nameAr: 'ميكروويف',
    descEn: 'Convenient countertop microwave for quick meal warming in equipped units.',
    descAr: 'جهاز ميكروويف لتحضير وتسخين الوجبات بسهولة في الوحدات المجهزة.',
    scope: 'selected-units',
  },
  {
    id: 'refrigerator',
    icon: 'refrigerator',
    nameEn: 'Refrigerator',
    nameAr: 'ثلاجة',
    descEn: 'In-unit refrigerator to keep beverages, groceries, and family essentials fresh.',
    descAr: 'ثلاجة داخل الوحدة لحفظ المشروبات والمستلزمات الغذائية.',
    scope: 'property-wide',
  },
  {
    id: 'living-areas',
    icon: 'sofa',
    nameEn: 'Separate Living Areas',
    nameAr: 'صالات جلوس منفصلة',
    descEn: 'Dedicated lounge with multi-seat sofas and coffee table (available in apartment suites).',
    descAr: 'صالة جلوس مستقلة بأرائك وطاولة قهوة (متوفرة في الشقق).',
    scope: 'selected-units',
  },
  {
    id: 'laundry',
    icon: 'shirt',
    nameEn: 'Laundry Facilities',
    nameAr: 'مرافق غسيل الملابس',
    descEn: 'Laundry support suited for multi-day and corporate stays (details confirmed at check-in).',
    descAr: 'تسهيلات لغسيل الملابس ملائمة للإقامات الطويلة (تُؤكد التفاصيل عند الوصول).',
    scope: 'selected-units',
  },
  {
    id: 'washing-machine',
    icon: 'washingMachine',
    nameEn: 'Washing Machine (Where Available)',
    nameAr: 'غسالة ملابس (حيثما تتوفر)',
    descEn: 'Available in selected apartment units; please specify when submitting your inquiry.',
    descAr: 'متوفرة في وحدات مختارة؛ يُرجى الإشارة إلى ذلك عند طلب التوفر.',
    scope: 'selected-units',
  },
];
