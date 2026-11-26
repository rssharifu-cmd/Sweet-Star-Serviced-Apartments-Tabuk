import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { BrandWordmark } from './BrandWordmark';

export function Header() {
  const { lang, toggleLanguage, t } = useLanguage();
  const location = useLocation();
  const isHome = location.pathname === '/';
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const useTransparent = isHome && !scrolled && !mobileOpen;

  const navLinks = [
    { to: '/', label: t.nav.home },
    { to: '/apartments', label: t.nav.accommodation },
    { to: '/facilities', label: t.nav.facilities },
    { to: '/gallery', label: t.nav.gallery },
    { to: '/explore-tabuk', label: t.nav.exploreTabuk },
    { to: '/contact', label: t.nav.contact },
  ];

  const isActive = (path: string) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-colors duration-300 ${
          useTransparent
            ? 'bg-gradient-to-b from-[#252321]/70 via-[#252321]/35 to-transparent text-white border-b border-white/10'
            : 'bg-[#F7F4EF]/95 backdrop-blur-sm text-[#252321] border-b border-[#D6C9BC]/70'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-between gap-4 lg:gap-8">
          {/* Zone 1: Brand Wordmark */}
          <Link
            to="/"
            className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A58B70] py-1"
            aria-label={t.nav.home}
          >
            <BrandWordmark variant="header" light={useTransparent} />
          </Link>

          {/* Zone 2: Primary Navigation Links (Desktop) */}
          <nav
            aria-label={lang === 'ar' ? 'التنقل الرئيسي' : 'Primary navigation'}
            className="hidden lg:flex items-center gap-6 text-sm font-medium"
          >
            {navLinks.map((link) => {
              const active = isActive(link.to);
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`whitespace-nowrap shrink-0 py-1 border-b transition-colors duration-200 ${
                    useTransparent
                      ? active
                        ? 'text-white border-white'
                        : 'text-white/85 border-transparent hover:text-white hover:border-white/50'
                      : active
                      ? 'text-[#34302C] border-[#A58B70]'
                      : 'text-[#776D64] border-transparent hover:text-[#252321] hover:border-[#D6C9BC]'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Zone 3: Language Switch & Primary CTA */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={toggleLanguage}
              aria-label={lang === 'ar' ? 'Switch to English' : 'التبديل إلى العربية'}
              className={`px-2.5 py-1.5 text-xs font-medium border transition-colors whitespace-nowrap shrink-0 min-h-[36px] ${
                useTransparent
                  ? 'border-white/40 text-white hover:bg-white/10'
                  : 'border-[#D6C9BC] text-[#34302C] hover:bg-[#FFFFFF]'
              }`}
            >
              {lang === 'ar' ? 'EN' : 'عربي'}
            </button>

            <Link
              to="/booking"
              className={`hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 min-h-[38px] ${
                useTransparent
                  ? 'bg-white text-[#252321] hover:bg-[#F7F4EF]'
                  : 'bg-[#34302C] text-white hover:bg-[#252321]'
              }`}
            >
              {t.nav.bookStay}
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? t.nav.closeMenu : t.nav.menu}
              className={`lg:hidden inline-flex items-center justify-center w-10 h-10 border transition-colors ${
                useTransparent
                  ? 'border-white/40 text-white hover:bg-white/10'
                  : 'border-[#D6C9BC] text-[#34302C] hover:bg-white'
              }`}
            >
              {mobileOpen ? (
                <X className="w-5 h-5" strokeWidth={1.5} />
              ) : (
                <Menu className="w-5 h-5" strokeWidth={1.5} />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-30 bg-[#F7F4EF] pt-20 pb-24 px-6 overflow-y-auto lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label={t.nav.menu}
        >
          <nav className="flex flex-col divide-y divide-[#D6C9BC]/60">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setMobileOpen(false)}
                className={`py-4 text-lg font-medium flex items-center justify-between ${
                  isActive(link.to) ? 'text-[#34302C]' : 'text-[#776D64]'
                }`}
              >
                <span>{link.label}</span>
              </Link>
            ))}
            <Link
              to="/corporate"
              onClick={() => setMobileOpen(false)}
              className="py-4 text-lg font-medium text-[#776D64]"
            >
              {t.nav.corporate}
            </Link>
            <Link
              to="/about"
              onClick={() => setMobileOpen(false)}
              className="py-4 text-lg font-medium text-[#776D64]"
            >
              {t.nav.about}
            </Link>
          </nav>

          <div className="mt-8 space-y-3">
            <Link
              to="/booking"
              onClick={() => setMobileOpen(false)}
              className="w-full inline-flex items-center justify-center py-3.5 px-6 bg-[#34302C] text-white text-sm font-medium"
            >
              {t.nav.bookStay}
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
