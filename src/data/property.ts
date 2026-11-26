export interface BrandConfig {
  activeDisplayNameKey: 'listing' | 'signage' | 'alternative';
  listingNameEn: string;
  signageNameEn: string;
  alternativeNameEn: string;
  nameAr: string;
  wordmarkTopEn: string;
  wordmarkBottomEn: string;
  wordmarkTopAr: string;
  wordmarkBottomAr: string;
  customLogoPath: string | null;
}

export const PROPERTY_CONFIG = {
  previewMode: true,
  expediaRegistrationId: '10006890',
  brand: {
    activeDisplayNameKey: 'listing',
    listingNameEn: 'Sweet Star Serviced Apartments',
    signageNameEn: 'Suite Star For Serviced Apartments',
    alternativeNameEn: 'Sweet Star Hotel Apartments',
    nameAr: 'سويت ستار للشقق المخدومة',
    wordmarkTopEn: 'SWEET STAR',
    wordmarkBottomEn: 'SERVICED APARTMENTS',
    wordmarkTopAr: 'سويت ستار',
    wordmarkBottomAr: 'للشقق المخدومة',
    customLogoPath: null,
  } as BrandConfig,
  location: {
    countryEn: 'Saudi Arabia',
    countryAr: 'المملكة العربية السعودية',
    cityEn: 'Tabuk',
    cityAr: 'تبوك',
    districtEn: 'Al Muruj',
    districtAr: 'المروج',
    streetEn: 'Al Bazai Street',
    streetAr: 'شارع البازعي',
    postalCode: '47913',
    addressEn: 'Al Muruj, Al Bazai Street, Tabuk 47913, Saudi Arabia',
    addressAr: 'المروج، شارع البازعي، تبوك 47913، المملكة العربية السعودية',
    mapsShortUrl: 'https://maps.app.goo.gl/H9sWr2XsPy952FqA8',
    coordinates: {
      lat: 28.4146,
      lng: 36.5359,
    },
  },
  contact: {
    phoneDisplay: '+966 55 345 7776',
    phoneHref: 'tel:+966553457776',
    whatsappNumber: '966553457776',
    whatsappUrl: 'https://wa.me/966553457776',
    receptionHoursEn: '24-hour front desk',
    receptionHoursAr: 'استقبال على مدار 24 ساعة',
  },
  reputation: {
    showNumericRatingsPublicly: true,
    requiresVerificationNote: true,
    bookingCom: {
      platform: 'Booking.com',
      overall: 9.5,
      scale: 10,
      reviewCount: 81,
      categories: [
        { key: 'staff', score: 9.9 },
        { key: 'cleanliness', score: 9.8 },
        { key: 'location', score: 9.7 },
        { key: 'comfort', score: 9.6 },
        { key: 'value', score: 9.6 },
        { key: 'facilities', score: 9.5 },
        { key: 'wifi', score: 10 },
      ],
    },
    google: {
      platform: 'Google',
      overall: 4.6,
      scale: 5,
      reviewCount: 353,
    },
  },
  developer: {
    name: 'NetVentures',
    url: 'https://netventures.online',
  },
};

export function getActivePropertyNameEn(): string {
  const { brand } = PROPERTY_CONFIG;
  if (brand.activeDisplayNameKey === 'signage') return brand.signageNameEn;
  if (brand.activeDisplayNameKey === 'alternative') return brand.alternativeNameEn;
  return brand.listingNameEn;
}
