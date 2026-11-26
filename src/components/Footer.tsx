import { Link } from 'react-router-dom';
import { MapPin, Phone } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { PROPERTY_CONFIG } from '../data/property';
import { BrandWordmark } from './BrandWordmark';

export function Footer() {
  const { lang, t } = useLanguage();

  return (
    <footer className="bg-[#34302C] text-[#F7F4EF] pt-16 pb-24 lg:pb-12 border-t border-[#252321]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/15">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <BrandWordmark variant="footer" light />
            <p className="text-sm text-[#D6C9BC] leading-relaxed max-w-sm">
              {t.footer.address}
            </p>
            <p className="text-xs text-[#D6C9BC]/80">
              {lang === 'ar'
                ? `اللوحة الخارجية: ${PROPERTY_CONFIG.brand.signageNameEn}`
                : `Exterior signage: ${PROPERTY_CONFIG.brand.signageNameEn}`}
            </p>
          </div>

          {/* Explore Links */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#B99A6C]">
              {t.footer.exploreTitle}
            </h3>
            <ul className="space-y-2.5 text-sm text-[#D6C9BC]">
              <li>
                <Link to="/" className="hover:text-white transition-colors">
                  {t.nav.home}
                </Link>
              </li>
              <li>
                <Link to="/apartments" className="hover:text-white transition-colors">
                  {t.nav.accommodation}
                </Link>
              </li>
              <li>
                <Link to="/facilities" className="hover:text-white transition-colors">
                  {t.nav.facilities}
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="hover:text-white transition-colors">
                  {t.nav.gallery}
                </Link>
              </li>
            </ul>
          </div>

          {/* Services & Info */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#B99A6C]">
              {t.footer.servicesTitle}
            </h3>
            <ul className="space-y-2.5 text-sm text-[#D6C9BC]">
              <li>
                <Link to="/corporate" className="hover:text-white transition-colors">
                  {t.nav.corporate}
                </Link>
              </li>
              <li>
                <Link to="/explore-tabuk" className="hover:text-white transition-colors">
                  {t.nav.exploreTabuk}
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white transition-colors">
                  {t.nav.about}
                </Link>
              </li>
              <li>
                <Link to="/booking" className="hover:text-white transition-colors">
                  {t.nav.bookStay}
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#B99A6C]">
              {t.footer.contactTitle}
            </h3>
            <div className="space-y-3 text-sm text-[#D6C9BC]">
              <a
                href={PROPERTY_CONFIG.contact.phoneHref}
                className="flex items-center gap-2.5 hover:text-white transition-colors tabular-nums"
                dir="ltr"
              >
                <Phone className="w-4 h-4 text-[#B99A6C] shrink-0" strokeWidth={1.5} />
                <span>{PROPERTY_CONFIG.contact.phoneDisplay}</span>
              </a>
              <a
                href={PROPERTY_CONFIG.location.mapsShortUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 hover:text-white transition-colors"
              >
                <MapPin className="w-4 h-4 text-[#B99A6C] shrink-0" strokeWidth={1.5} />
                <span>{t.contact.getDirections}</span>
              </a>
              <p className="text-xs text-[#D6C9BC]/80 pt-1">
                {lang === 'ar'
                  ? PROPERTY_CONFIG.contact.receptionHoursAr
                  : PROPERTY_CONFIG.contact.receptionHoursEn}
              </p>
            </div>
          </div>
        </div>

        {/* Prototype Disclaimer & NetVentures Credit */}
        <div className="pt-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4 text-xs text-[#D6C9BC]/80">
          <p className="leading-relaxed max-w-2xl">{t.footer.prototypeDisclaimer}</p>
          <p className="whitespace-nowrap shrink-0">
            {t.footer.conceptCredit}{' '}
            <a
              href={PROPERTY_CONFIG.developer.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-white underline underline-offset-4 hover:text-[#B99A6C] transition-colors"
            >
              {PROPERTY_CONFIG.developer.name}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
