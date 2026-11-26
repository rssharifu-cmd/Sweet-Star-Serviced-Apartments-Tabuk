import { Link } from 'react-router-dom';
import { CalendarCheck, MapPin, Phone } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { PROPERTY_CONFIG } from '../data/property';

export function MobileBottomBar() {
  const { t } = useLanguage();

  return (
    <nav
      aria-label={t.mobileNav.inquiry}
      className="fixed bottom-0 inset-x-0 z-30 lg:hidden bg-[#F7F4EF]/95 backdrop-blur-sm border-t border-[#D6C9BC] px-2 py-1.5"
    >
      <div className="grid grid-cols-3 gap-1">
        <a
          href={PROPERTY_CONFIG.contact.phoneHref}
          className="flex flex-col items-center justify-center py-1.5 text-[#34302C] hover:text-[#A58B70] transition-colors min-h-[44px]"
        >
          <Phone className="w-4 h-4 mb-0.5" strokeWidth={1.5} />
          <span className="text-[11px] font-medium whitespace-nowrap">{t.mobileNav.call}</span>
        </a>

        <a
          href={PROPERTY_CONFIG.location.mapsShortUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center py-1.5 text-[#34302C] hover:text-[#A58B70] transition-colors min-h-[44px]"
        >
          <MapPin className="w-4 h-4 mb-0.5" strokeWidth={1.5} />
          <span className="text-[11px] font-medium whitespace-nowrap">
            {t.mobileNav.directions}
          </span>
        </a>

        <Link
          to="/booking"
          className="flex flex-col items-center justify-center py-1.5 bg-[#34302C] text-white min-h-[44px]"
        >
          <CalendarCheck className="w-4 h-4 mb-0.5" strokeWidth={1.5} />
          <span className="text-[11px] font-medium whitespace-nowrap">{t.mobileNav.inquiry}</span>
        </Link>
      </div>
    </nav>
  );
}
