import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, ChevronLeft, ChevronRight } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { APARTMENTS, getApartmentBySlug } from '../data/apartments';
import { PageHead } from '../components/PageHead';
import { PreviewNoticeBanner } from '../components/PreviewNoticeBanner';
import { SafeImage } from '../components/SafeImage';
import { BookingInquiryWidget } from '../components/BookingInquiryWidget';

export function ApartmentDetailPage() {
  const { slug = '' } = useParams();
  const { lang, isRtl, t } = useLanguage();
  const apartment = getApartmentBySlug(slug);
  const [activeIndex, setActiveIndex] = useState(0);

  if (!apartment) {
    return (
      <div className="pt-28 pb-20 px-4 text-center max-w-xl mx-auto space-y-4">
        <h1 className="font-display text-3xl font-semibold text-[#252321]">
          {lang === 'ar' ? 'الفئة غير موجودة' : 'Accommodation Not Found'}
        </h1>
        <Link
          to="/apartments"
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#34302C] text-white text-sm"
        >
          {t.apartments.backToAll}
        </Link>
      </div>
    );
  }

  const safeIndex = activeIndex < apartment.images.length ? activeIndex : 0;
  const activePhoto = apartment.images[safeIndex];
  const title = lang === 'ar' ? apartment.nameAr : apartment.nameEn;
  const desc = lang === 'ar' ? apartment.longDescAr : apartment.longDescEn;
  const amenities = lang === 'ar' ? apartment.amenitiesAr : apartment.amenitiesEn;
  const otherApartments = APARTMENTS.filter((a) => a.slug !== apartment.slug);
  const BackIcon = isRtl ? ArrowRight : ArrowLeft;

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? apartment.images.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === apartment.images.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="pt-14 sm:pt-16">
      <PreviewNoticeBanner />
      <PageHead
        titleAr={`${apartment.nameAr} | سويت ستار للشقق المخدومة — تبوك`}
        titleEn={`${apartment.nameEn} | Sweet Star Serviced Apartments — Tabuk`}
        descriptionAr={apartment.shortDescAr}
        descriptionEn={apartment.shortDescEn}
      />

      {/* Breadcrumb & Header */}
      <section className="py-10 sm:py-14 bg-white border-b border-[#D6C9BC]/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <Link
            to="/apartments"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#776D64] hover:text-[#34302C] transition-colors"
          >
            <BackIcon className="w-4 h-4" strokeWidth={1.5} />
            <span>{t.apartments.backToAll}</span>
          </Link>

          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4">
            <div>
              <h1 className="font-display text-3xl sm:text-5xl font-semibold text-[#252321]">
                {title}
              </h1>
              <p className="mt-2 text-sm text-[#776D64]">
                {t.apartments.publishedCategory}:{' '}
                {lang === 'ar' ? apartment.publishedNameAr : apartment.publishedNameEn}
              </p>
            </div>
            <p className="text-sm font-medium text-[#34302C]">{t.apartments.ratesLine}</p>
          </div>
        </div>
      </section>

      {/* Photo Carousel + Specs */}
      <section className="py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Carousel */}
          <div className="lg:col-span-7 space-y-4">
            <div className="relative aspect-[4/3] bg-[#252321] overflow-hidden border border-[#D6C9BC]">
              <SafeImage
                src={activePhoto.src}
                alt={lang === 'ar' ? activePhoto.altAr : activePhoto.altEn}
                loading="eager"
                className="w-full h-full object-contain bg-[#252321]"
              />

              {apartment.images.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label={t.apartments.prevPhoto}
                    className="absolute top-1/2 start-3 -translate-y-1/2 w-10 h-10 bg-white/90 text-[#252321] hover:bg-white flex items-center justify-center transition-colors cursor-pointer"
                  >
                    {isRtl ? (
                      <ChevronRight className="w-5 h-5" strokeWidth={1.5} />
                    ) : (
                      <ChevronLeft className="w-5 h-5" strokeWidth={1.5} />
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label={t.apartments.nextPhoto}
                    className="absolute top-1/2 end-3 -translate-y-1/2 w-10 h-10 bg-white/90 text-[#252321] hover:bg-white flex items-center justify-center transition-colors cursor-pointer"
                  >
                    {isRtl ? (
                      <ChevronLeft className="w-5 h-5" strokeWidth={1.5} />
                    ) : (
                      <ChevronRight className="w-5 h-5" strokeWidth={1.5} />
                    )}
                  </button>
                </>
              )}
            </div>

            <div className="flex items-center justify-between text-xs text-[#776D64]">
              <span>{lang === 'ar' ? activePhoto.captionAr : activePhoto.captionEn}</span>
              <span className="tabular-nums shrink-0">
                {t.apartments.photoOf
                  .replace('{current}', String(safeIndex + 1))
                  .replace('{total}', String(apartment.images.length))}
              </span>
            </div>

            {/* Thumbnail Strip */}
            <div className="grid grid-cols-4 sm:grid-cols-7 gap-2">
              {apartment.images.map((img, idx) => (
                <button
                  key={img.src}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={lang === 'ar' ? img.captionAr : img.captionEn}
                  className={`aspect-square overflow-hidden border transition-opacity cursor-pointer ${
                    idx === safeIndex
                      ? 'border-[#34302C] ring-1 ring-[#34302C]'
                      : 'border-[#D6C9BC] opacity-70 hover:opacity-100'
                  }`}
                >
                  <SafeImage
                    src={img.src}
                    alt={lang === 'ar' ? img.altAr : img.altEn}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Specification Summary & Amenities */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-white border border-[#D6C9BC]/80 p-6 sm:p-8 space-y-6">
              <p className="text-sm sm:text-base text-[#776D64] leading-relaxed">{desc}</p>

              <dl className="grid grid-cols-2 gap-4 py-4 border-y border-[#D6C9BC]/60 text-sm">
                <div>
                  <dt className="text-xs text-[#776D64]">{t.apartments.sizeLabel}</dt>
                  <dd className="font-semibold text-[#252321] mt-0.5 tabular-nums">
                    {apartment.sizeSqm
                      ? `${apartment.sizeSqm} ${t.apartments.sqmUnit}`
                      : t.apartments.sizeUnconfirmed}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#776D64]">{t.apartments.capacityLabel}</dt>
                  <dd className="font-semibold text-[#252321] mt-0.5 tabular-nums">
                    {apartment.maxGuests} {t.apartments.guestsUnit}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#776D64]">{t.apartments.bedroomsLabel}</dt>
                  <dd className="font-semibold text-[#252321] mt-0.5 tabular-nums">
                    {apartment.bedrooms}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#776D64]">{t.apartments.bedsLabel}</dt>
                  <dd className="font-semibold text-[#252321] mt-0.5">
                    {lang === 'ar' ? apartment.bedsAr : apartment.bedsEn}
                  </dd>
                </div>
              </dl>

              <div className="space-y-3">
                <h2 className="text-sm font-semibold text-[#252321]">
                  {t.apartments.verifiedAmenities}
                </h2>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {amenities.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 text-xs sm:text-sm text-[#34302C]"
                    >
                      <Check className="w-4 h-4 text-[#A58B70] shrink-0" strokeWidth={1.5} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {apartment.noteEn && (
                <p className="text-xs text-[#776D64] bg-[#F7F4EF] border border-[#D6C9BC]/60 p-3 leading-relaxed">
                  {lang === 'ar' ? apartment.noteAr : apartment.noteEn}
                </p>
              )}

              <a
                href="#unit-inquiry"
                className="w-full inline-flex items-center justify-center py-3.5 px-6 bg-[#34302C] text-white text-sm font-medium hover:bg-[#252321] transition-colors"
              >
                {t.apartments.requestAvailability}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Embedded Availability Inquiry & WhatsApp Preview */}
      <section
        id="unit-inquiry"
        className="py-16 bg-white border-t border-[#D6C9BC]/60"
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div>
            <h2 className="font-display text-3xl font-semibold text-[#252321]">
              {t.apartments.requestAvailability} — {title}
            </h2>
            <p className="mt-2 text-sm text-[#776D64]">{t.booking.pageSubtitle}</p>
          </div>
          <BookingInquiryWidget initialApartmentId={apartment.id} />
        </div>
      </section>

      {/* Other Categories */}
      <section className="py-16 border-t border-[#D6C9BC]/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#252321]">
            {t.apartments.otherCategories}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {otherApartments.map((other) => (
              <Link
                key={other.id}
                to={`/apartments/${other.slug}`}
                className="bg-white border border-[#D6C9BC]/70 p-4 flex items-center gap-5 hover:border-[#34302C] transition-colors"
              >
                <div className="w-28 h-24 shrink-0 overflow-hidden bg-[#D6C9BC]/25">
                  <SafeImage
                    src={other.images[0].src}
                    alt={lang === 'ar' ? other.images[0].altAr : other.images[0].altEn}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="space-y-1">
                  <h3 className="font-display text-xl font-semibold text-[#252321]">
                    {lang === 'ar' ? other.nameAr : other.nameEn}
                  </h3>
                  <p className="text-xs text-[#776D64]">
                    {lang === 'ar' ? other.bedsAr : other.bedsEn}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
