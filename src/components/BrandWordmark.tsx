import { useLanguage } from '../contexts/LanguageContext';
import { PROPERTY_CONFIG } from '../data/property';

interface BrandWordmarkProps {
  variant?: 'header' | 'footer';
  light?: boolean;
}

export function BrandWordmark({ variant = 'header', light = false }: BrandWordmarkProps) {
  const { lang } = useLanguage();
  const { brand } = PROPERTY_CONFIG;

  if (brand.customLogoPath) {
    return (
      <img
        src={brand.customLogoPath}
        alt={lang === 'ar' ? brand.nameAr : brand.listingNameEn}
        className="h-9 w-auto object-contain"
        referrerPolicy="no-referrer"
      />
    );
  }

  const primaryTextColor = light ? 'text-white' : 'text-[#252321]';
  const secondaryTextColor = light ? 'text-[#D6C9BC]' : 'text-[#776D64]';

  if (variant === 'header') {
    return (
      <span
        className={`font-display whitespace-nowrap shrink-0 tracking-[0.14em] uppercase transition-colors duration-200 ${
          lang === 'ar' ? 'text-base sm:text-lg font-semibold tracking-normal' : 'text-sm sm:text-base font-semibold'
        } ${primaryTextColor}`}
      >
        {lang === 'ar' ? brand.wordmarkTopAr : brand.wordmarkTopEn}
      </span>
    );
  }

  return (
    <div className="inline-flex flex-col select-none">
      <span
        className={`font-display leading-none ${
          lang === 'ar'
            ? 'text-2xl font-semibold tracking-normal'
            : 'text-xl font-semibold tracking-[0.22em] uppercase'
        } ${primaryTextColor}`}
      >
        {lang === 'ar' ? brand.wordmarkTopAr : brand.wordmarkTopEn}
      </span>
      <span
        className={`mt-1.5 leading-none ${
          lang === 'ar'
            ? 'text-xs font-medium tracking-normal'
            : 'text-[10px] font-medium tracking-[0.28em] uppercase'
        } ${secondaryTextColor}`}
      >
        {lang === 'ar' ? brand.wordmarkBottomAr : brand.wordmarkBottomEn}
      </span>
    </div>
  );
}
