import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowDown, ArrowLeft, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { useLanguage } from '../contexts/LanguageContext';
import { APARTMENTS } from '../data/apartments';
import { AMENITIES } from '../data/amenities';
import { GALLERY_ITEMS } from '../data/gallery';
import { PageHead } from '../components/PageHead';
import { PreviewNoticeBanner } from '../components/PreviewNoticeBanner';
import { SafeImage } from '../components/SafeImage';
import { AmenityIcon } from '../components/AmenityIcon';
import { ReputationSection } from '../components/ReputationSection';

export function HomePage() {
  const { lang, isRtl, t } = useLanguage();
  const navigate = useNavigate();

  const [quickCheckIn, setQuickCheckIn] = useState('');
  const [quickCheckOut, setQuickCheckOut] = useState('');
  const [quickAdults, setQuickAdults] = useState(2);
  const [quickChildren, setQuickChildren] = useState(0);
  const [quickApt, setQuickApt] = useState(APARTMENTS[0].id);

  const handleQuickInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (quickCheckIn) params.set('checkIn', quickCheckIn);
    if (quickCheckOut) params.set('checkOut', quickCheckOut);
    params.set('adults', String(quickAdults));
    params.set('children', String(quickChildren));
    params.set('apartment', quickApt);
    navigate(`/booking?${params.toString()}`);
  };

  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;
  const featuredAmenities = AMENITIES.slice(0, 8);
  const previewGallery = [
    GALLERY_ITEMS[0],
    GALLERY_ITEMS[2],
    GALLERY_ITEMS[3],
    GALLERY_ITEMS[16],
    GALLERY_ITEMS[18],
    GALLERY_ITEMS[13],
  ];

  return (
    <>
      <PageHead
        titleAr="سويت ستار للشقق المخدومة — تبوك | شقق فندقية في حي المروج"
        titleEn="Sweet Star Serviced Apartments — Tabuk | Al Muruj Apartments"
        descriptionAr="اكتشف تجربة إقامة مريحة في قلب تبوك بحي المروج. شقق مخدومة فسيحة بغرفتي نوم وغرف ملكية تناسب العائلات والمسافرين بغرض العمل والإقامات الطويلة."
        descriptionEn="Discover comfortable serviced apartments in the heart of Tabuk, thoughtfully suited to families, business travellers, and extended stays."
      />

      {/* Hero Section */}
      <section className="relative min-h-[88vh] lg:min-h-[92vh] flex items-end bg-[#252321] overflow-hidden">
        <SafeImage
          src="/images/apartments/living-room-wide.webp"
          alt={
            lang === 'ar'
              ? 'صالة جلوس فسيحة في سويت ستار للشقق المخدومة بتبوك'
              : 'Spacious living room at Sweet Star Serviced Apartments in Tabuk'
          }
          loading="eager"
          fetchPriority="high"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#252321]/85 via-[#252321]/40 to-[#252321]/30"
        />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-14 sm:pb-20">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-3xl space-y-5 text-white"
          >
            <p className="text-xs sm:text-sm font-medium tracking-wider uppercase text-[#D6C9BC]">
              {t.hero.kicker}
            </p>
            <h1 className="font-display text-3xl sm:text-5xl lg:text-6xl font-semibold leading-[1.15] text-white">
              {t.hero.headline}
            </h1>
            <p className="text-base sm:text-lg text-[#F7F4EF]/90 leading-relaxed max-w-2xl">
              {t.hero.description}
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <Link
                to="/apartments"
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-white text-[#252321] text-sm font-semibold hover:bg-[#F7F4EF] transition-colors whitespace-nowrap shrink-0"
              >
                <span>{t.hero.primaryCta}</span>
                <ArrowIcon className="w-4 h-4" strokeWidth={1.5} />
              </Link>
              <Link
                to="/booking"
                className="inline-flex items-center gap-2 px-6 py-3.5 border border-white/60 text-white text-sm font-medium hover:bg-white/10 transition-colors whitespace-nowrap shrink-0"
              >
                <span>{t.hero.secondaryCta}</span>
              </Link>
            </div>
          </motion.div>

          <a
            href="#quick-inquiry"
            className="mt-10 hidden sm:inline-flex items-center gap-2 text-xs text-[#D6C9BC] hover:text-white transition-colors"
          >
            <ArrowDown className="w-4 h-4" strokeWidth={1.5} />
            <span>{t.hero.scrollCue}</span>
          </a>
        </div>
      </section>

      <PreviewNoticeBanner />

      {/* Quick Booking Inquiry Strip */}
      <section
        id="quick-inquiry"
        className="bg-white border-b border-[#D6C9BC]/70 py-6"
        aria-label={t.booking.pageTitle}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <form
            onSubmit={handleQuickInquiry}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4 items-end"
          >
            <div>
              <label htmlFor="quick-in" className="block text-xs text-[#776D64] mb-1.5">
                {t.booking.checkIn}
              </label>
              <input
                id="quick-in"
                type="date"
                value={quickCheckIn}
                onChange={(e) => setQuickCheckIn(e.target.value)}
                className="w-full border border-[#D6C9BC] bg-[#F7F4EF]/50 px-3 py-2.5 text-sm text-[#252321] tabular-nums focus:outline-none focus:border-[#34302C]"
              />
            </div>

            <div>
              <label htmlFor="quick-out" className="block text-xs text-[#776D64] mb-1.5">
                {t.booking.checkOut}
              </label>
              <input
                id="quick-out"
                type="date"
                value={quickCheckOut}
                onChange={(e) => setQuickCheckOut(e.target.value)}
                className="w-full border border-[#D6C9BC] bg-[#F7F4EF]/50 px-3 py-2.5 text-sm text-[#252321] tabular-nums focus:outline-none focus:border-[#34302C]"
              />
            </div>

            <div>
              <label htmlFor="quick-apt" className="block text-xs text-[#776D64] mb-1.5">
                {t.booking.apartment}
              </label>
              <select
                id="quick-apt"
                value={quickApt}
                onChange={(e) => setQuickApt(e.target.value)}
                className="w-full border border-[#D6C9BC] bg-[#F7F4EF]/50 px-3 py-2.5 text-sm text-[#252321] focus:outline-none focus:border-[#34302C]"
              >
                {APARTMENTS.map((apt) => (
                  <option key={apt.id} value={apt.id}>
                    {lang === 'ar' ? apt.nameAr : apt.nameEn}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label htmlFor="quick-adults" className="block text-xs text-[#776D64] mb-1.5">
                  {t.booking.adults}
                </label>
                <select
                  id="quick-adults"
                  value={quickAdults}
                  onChange={(e) => setQuickAdults(Number(e.target.value))}
                  className="w-full border border-[#D6C9BC] bg-[#F7F4EF]/50 px-2.5 py-2.5 text-sm text-[#252321] tabular-nums focus:outline-none focus:border-[#34302C]"
                >
                  {[1, 2, 3, 4].map((n) => (
                    <option key={n} value={n}>
                      {n}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="quick-children" className="block text-xs text-[#776D64] mb-1.5">
                  {t.booking.children}
                </label>
                <select
                  id="quick-children"
                  value={quickChildren}
                  onChange={(e) => setQuickChildren(Number(e.target.value))}
                  className="w-full border border-[#D6C9BC] bg-[#F7F4EF]/50 px-2.5 py-2.5 text-sm text-[#252321] tabular-nums focus:outline-none focus:border-[#34302C]"
                >
                  {[0, 1, 2, 3].map((n) => (
                    <option key={n} value={n}>
                      {n}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="sm:col-span-2 lg:col-span-2">
              <button
                type="submit"
                className="w-full py-2.5 px-5 bg-[#34302C] text-white text-sm font-medium hover:bg-[#252321] transition-colors min-h-[42px] cursor-pointer"
              >
                {t.hero.secondaryCta}
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* Editorial Property Introduction */}
      <section className="py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-5 flex flex-col justify-center space-y-5">
              <p className="text-xs font-medium tracking-wider uppercase text-[#A58B70]">
                {t.home.introEyebrow}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#252321] leading-tight">
                {t.home.introTitle}
              </h2>
              <p className="text-base text-[#776D64] leading-relaxed">{t.home.introBody}</p>
              <div className="pt-2">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#34302C] border-b border-[#34302C] pb-1 hover:text-[#A58B70] hover:border-[#A58B70] transition-colors"
                >
                  <span>{t.home.introReadMore}</span>
                  <ArrowIcon className="w-4 h-4" strokeWidth={1.5} />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="aspect-[4/3] sm:aspect-auto sm:h-80 lg:h-full overflow-hidden border border-[#D6C9BC]/60 bg-[#D6C9BC]/20">
                <SafeImage
                  src="/images/exterior/main-entrance-signage.webp"
                  alt={
                    lang === 'ar'
                      ? 'المدخل الرئيسي والواجهة الحجرية لسويت ستار'
                      : 'Beige stone main entrance and bilingual signage of Suite Star For Serviced Apartments'
                  }
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="aspect-[3/4] sm:aspect-auto sm:h-80 lg:h-full overflow-hidden border border-[#D6C9BC]/60 bg-[#D6C9BC]/20">
                <SafeImage
                  src="/images/lobby/reception-desk-daylight.webp"
                  alt={
                    lang === 'ar'
                      ? 'بهو الاستقبال الرخامي ومكتب الخدمة على مدار 24 ساعة'
                      : 'Daylight reception desk and marble lobby interior'
                  }
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Accommodation Showcase */}
      <section className="py-20 lg:py-24 bg-[#FFFFFF] border-y border-[#D6C9BC]/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-medium tracking-wider uppercase text-[#A58B70] mb-3">
                {t.home.apartmentsEyebrow}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#252321]">
                {t.home.apartmentsTitle}
              </h2>
              <p className="mt-3 text-base text-[#776D64] leading-relaxed">
                {t.home.apartmentsSubtitle}
              </p>
            </div>
            <Link
              to="/apartments"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#34302C] border-b border-[#34302C] pb-1 self-start md:self-end hover:text-[#A58B70] hover:border-[#A58B70] transition-colors whitespace-nowrap shrink-0"
            >
              <span>{t.home.viewAllApartments}</span>
              <ArrowIcon className="w-4 h-4" strokeWidth={1.5} />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {APARTMENTS.map((apt) => {
              const title = lang === 'ar' ? apt.nameAr : apt.nameEn;
              const desc = lang === 'ar' ? apt.shortDescAr : apt.shortDescEn;
              const sizeText = apt.sizeSqm
                ? `${apt.sizeSqm} ${t.apartments.sqmUnit}`
                : t.apartments.sizeUnconfirmed;

              return (
                <article
                  key={apt.id}
                  className="bg-[#F7F4EF] border border-[#D6C9BC]/70 flex flex-col justify-between group"
                >
                  <div>
                    <Link
                      to={`/apartments/${apt.slug}`}
                      className="block aspect-[4/3] overflow-hidden bg-[#D6C9BC]/30"
                    >
                      <SafeImage
                        src={apt.images[0].src}
                        alt={lang === 'ar' ? apt.images[0].altAr : apt.images[0].altEn}
                        className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-500"
                      />
                    </Link>

                    <div className="p-6 space-y-3">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#776D64] tabular-nums">
                        <span>{sizeText}</span>
                        <span aria-hidden="true">·</span>
                        <span>
                          {apt.bedrooms} {t.apartments.bedroomsLabel}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>
                          {apt.maxGuests} {t.apartments.guestsUnit}
                        </span>
                      </div>

                      <h3 className="font-display text-2xl font-semibold text-[#252321]">
                        <Link
                          to={`/apartments/${apt.slug}`}
                          className="hover:text-[#A58B70] transition-colors"
                        >
                          {title}
                        </Link>
                      </h3>

                      <p className="text-sm text-[#776D64] leading-relaxed">{desc}</p>
                      <p className="text-xs text-[#34302C] font-medium pt-1">
                        {lang === 'ar' ? apt.bedsAr : apt.bedsEn}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 pb-6 pt-4 border-t border-[#D6C9BC]/50 flex items-center justify-between gap-3">
                    <span className="text-xs text-[#776D64]">{t.home.ratesNotice}</span>
                    <Link
                      to={`/apartments/${apt.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#34302C] hover:text-[#A58B70] transition-colors whitespace-nowrap shrink-0"
                    >
                      <span>{t.apartments.viewDetails}</span>
                      <ArrowIcon className="w-4 h-4" strokeWidth={1.5} />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Facilities Overview */}
      <section className="py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-medium tracking-wider uppercase text-[#A58B70] mb-3">
                {t.home.facilitiesEyebrow}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#252321]">
                {t.home.facilitiesTitle}
              </h2>
              <p className="mt-3 text-base text-[#776D64] leading-relaxed">
                {t.home.facilitiesSubtitle}
              </p>
            </div>
            <Link
              to="/facilities"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#34302C] border-b border-[#34302C] pb-1 self-start md:self-end hover:text-[#A58B70] hover:border-[#A58B70] transition-colors whitespace-nowrap shrink-0"
            >
              <span>{t.home.viewAllFacilities}</span>
              <ArrowIcon className="w-4 h-4" strokeWidth={1.5} />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-s border-[#D6C9BC]/70 bg-white">
            {featuredAmenities.map((item) => (
              <div
                key={item.id}
                className="p-6 border-e border-b border-[#D6C9BC]/70 space-y-3"
              >
                <div className="text-[#A58B70]">
                  <AmenityIcon name={item.icon} className="w-5 h-5" />
                </div>
                <h3 className="text-base font-semibold text-[#252321]">
                  {lang === 'ar' ? item.nameAr : item.nameEn}
                </h3>
                <p className="text-sm text-[#776D64] leading-relaxed">
                  {lang === 'ar' ? item.descAr : item.descEn}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Guest Reputation */}
      <ReputationSection />

      {/* Photo Gallery Preview */}
      <section className="py-20 lg:py-24 bg-[#F7F4EF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-medium tracking-wider uppercase text-[#A58B70] mb-3">
                {t.home.galleryEyebrow}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#252321]">
                {t.home.galleryTitle}
              </h2>
              <p className="mt-3 text-base text-[#776D64] leading-relaxed">
                {t.home.gallerySubtitle}
              </p>
            </div>
            <Link
              to="/gallery"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#34302C] border-b border-[#34302C] pb-1 self-start md:self-end hover:text-[#A58B70] hover:border-[#A58B70] transition-colors whitespace-nowrap shrink-0"
            >
              <span>{t.home.viewFullGallery}</span>
              <ArrowIcon className="w-4 h-4" strokeWidth={1.5} />
            </Link>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {previewGallery.map((photo) => (
              <Link
                key={photo.id}
                to="/gallery"
                className="group block aspect-[4/3] overflow-hidden border border-[#D6C9BC]/70 bg-white relative"
              >
                <SafeImage
                  src={photo.src}
                  alt={lang === 'ar' ? photo.altAr : photo.altEn}
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Corporate & Explore Tabuk Dual Spotlight */}
      <section className="py-20 lg:py-24 bg-white border-t border-[#D6C9BC]/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-[#34302C] text-white p-8 sm:p-10 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <p className="text-xs font-medium tracking-wider uppercase text-[#B99A6C]">
                {t.home.corporateEyebrow}
              </p>
              <h2 className="font-display text-3xl font-semibold leading-tight">
                {t.home.corporateTitle}
              </h2>
              <p className="text-sm sm:text-base text-[#D6C9BC] leading-relaxed">
                {t.home.corporateBody}
              </p>
            </div>
            <div>
              <Link
                to="/corporate"
                className="inline-flex items-center gap-2 px-5 py-3 bg-white text-[#252321] text-sm font-medium hover:bg-[#F7F4EF] transition-colors"
              >
                <span>{t.home.corporateCta}</span>
                <ArrowIcon className="w-4 h-4" strokeWidth={1.5} />
              </Link>
            </div>
          </div>

          <div className="bg-[#F7F4EF] border border-[#D6C9BC] p-8 sm:p-10 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <p className="text-xs font-medium tracking-wider uppercase text-[#A58B70]">
                {t.home.tabukEyebrow}
              </p>
              <h2 className="font-display text-3xl font-semibold text-[#252321] leading-tight">
                {t.home.tabukTitle}
              </h2>
              <p className="text-sm sm:text-base text-[#776D64] leading-relaxed">
                {t.home.tabukBody}
              </p>
            </div>
            <div>
              <Link
                to="/explore-tabuk"
                className="inline-flex items-center gap-2 px-5 py-3 border border-[#34302C] text-[#34302C] text-sm font-medium hover:bg-[#34302C] hover:text-white transition-colors"
              >
                <span>{t.home.tabukCta}</span>
                <ArrowIcon className="w-4 h-4" strokeWidth={1.5} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
