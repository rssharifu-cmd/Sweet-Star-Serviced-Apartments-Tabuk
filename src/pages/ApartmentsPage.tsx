import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { APARTMENTS } from '../data/apartments';
import { PageHead } from '../components/PageHead';
import { PreviewNoticeBanner } from '../components/PreviewNoticeBanner';
import { SafeImage } from '../components/SafeImage';

export function ApartmentsPage() {
  const { lang, isRtl, t } = useLanguage();
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  return (
    <div className="pt-14 sm:pt-16">
      <PreviewNoticeBanner />
      <PageHead
        titleAr="الشقق والغرف | سويت ستار للشقق المخدومة — تبوك"
        titleEn="Rooms & Apartments | Sweet Star Serviced Apartments — Tabuk"
        descriptionAr="استكشف الشقق الفسيحة بغرفتي نوم والشقق الديلوكس والغرف الملكية في سويت ستار للشقق المخدومة بتبوك."
        descriptionEn="Explore verified two-bedroom apartments, deluxe apartments, and king rooms at Sweet Star Serviced Apartments in Tabuk."
      />

      <section className="py-16 lg:py-20 border-b border-[#D6C9BC]/60 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl">
          <p className="text-xs font-medium uppercase tracking-wider text-[#A58B70] mb-3">
            {t.home.apartmentsEyebrow}
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#252321]">
            {t.apartments.pageTitle}
          </h1>
          <p className="mt-4 text-base text-[#776D64] leading-relaxed">
            {t.apartments.pageSubtitle}
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {APARTMENTS.map((apt, index) => {
            const isEven = index % 2 === 1;
            const title = lang === 'ar' ? apt.nameAr : apt.nameEn;
            const desc = lang === 'ar' ? apt.longDescAr : apt.longDescEn;
            const amenities = lang === 'ar' ? apt.amenitiesAr : apt.amenitiesEn;
            const sizeDisplay = apt.sizeSqm
              ? `${apt.sizeSqm} ${t.apartments.sqmUnit}`
              : t.apartments.sizeUnconfirmed;

            return (
              <article
                key={apt.id}
                className="bg-white border border-[#D6C9BC]/70 grid grid-cols-1 lg:grid-cols-12 items-stretch"
              >
                <div
                  className={`lg:col-span-6 aspect-[4/3] lg:aspect-auto lg:min-h-[420px] overflow-hidden bg-[#D6C9BC]/25 ${
                    isEven ? 'lg:order-2' : ''
                  }`}
                >
                  <SafeImage
                    src={apt.images[0].src}
                    alt={lang === 'ar' ? apt.images[0].altAr : apt.images[0].altEn}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div
                  className={`lg:col-span-6 p-6 sm:p-10 flex flex-col justify-between space-y-6 ${
                    isEven ? 'lg:order-1' : ''
                  }`}
                >
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#776D64] tabular-nums">
                      <span>{sizeDisplay}</span>
                      <span aria-hidden="true">·</span>
                      <span>
                        {apt.bedrooms} {t.apartments.bedroomsLabel}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>
                        {apt.maxGuests} {t.apartments.guestsUnit}
                      </span>
                    </div>

                    <h2 className="font-display text-3xl font-semibold text-[#252321]">
                      {title}
                    </h2>

                    <p className="text-sm sm:text-base text-[#776D64] leading-relaxed">{desc}</p>

                    <div className="pt-2 border-t border-[#D6C9BC]/50 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                      <div>
                        <span className="block text-xs text-[#776D64]">
                          {t.apartments.bedsLabel}
                        </span>
                        <span className="font-medium text-[#252321]">
                          {lang === 'ar' ? apt.bedsAr : apt.bedsEn}
                        </span>
                      </div>
                      <div>
                        <span className="block text-xs text-[#776D64]">
                          {t.apartments.capacityLabel}
                        </span>
                        <span className="font-medium text-[#252321] tabular-nums">
                          {apt.maxGuests} {t.apartments.guestsUnit}
                        </span>
                      </div>
                    </div>

                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2">
                      {amenities.slice(0, 6).map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-2 text-xs sm:text-sm text-[#34302C]"
                        >
                          <Check className="w-3.5 h-3.5 text-[#A58B70] shrink-0" strokeWidth={1.75} />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    {apt.noteEn && (
                      <p className="text-xs text-[#776D64] bg-[#F7F4EF] border border-[#D6C9BC]/60 p-3">
                        {lang === 'ar' ? apt.noteAr : apt.noteEn}
                      </p>
                    )}
                  </div>

                  <div className="pt-5 border-t border-[#D6C9BC]/60 flex flex-wrap items-center justify-between gap-4">
                    <span className="text-xs font-medium text-[#776D64]">
                      {t.apartments.ratesLine}
                    </span>

                    <div className="flex flex-wrap items-center gap-3">
                      <Link
                        to={`/apartments/${apt.slug}`}
                        className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#34302C] text-white text-sm font-medium hover:bg-[#252321] transition-colors"
                      >
                        <span>{t.apartments.viewDetails}</span>
                        <ArrowIcon className="w-4 h-4" strokeWidth={1.5} />
                      </Link>
                      <Link
                        to={`/booking?apartment=${apt.id}`}
                        className="inline-flex items-center gap-2 px-5 py-2.5 border border-[#34302C] text-[#34302C] text-sm font-medium hover:bg-[#F7F4EF] transition-colors"
                      >
                        <span>{t.apartments.requestAvailability}</span>
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
