import { ExternalLink, MapPin } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { TABUK_LANDMARKS } from '../data/tabuk';
import { PROPERTY_CONFIG } from '../data/property';
import { PageHead } from '../components/PageHead';
import { PreviewNoticeBanner } from '../components/PreviewNoticeBanner';

export function ExploreTabukPage() {
  const { lang, t } = useLanguage();

  return (
    <div className="pt-14 sm:pt-16">
      <PreviewNoticeBanner />
      <PageHead
        titleAr="اكتشف تبوك | سويت ستار للشقق المخدومة"
        titleEn="Explore Tabuk | Sweet Star Serviced Apartments"
        descriptionAr="دليل المعالم القريبة في تبوك: قلعة تبوك، محطة سكة حديد الحجاز، حديقة الملك عبدالعزيز، مسجد التوبة، تبوك بارك مول، والمطار."
        descriptionEn="Explore Tabuk landmarks and key city destinations including Tabuk Castle, Hejaz Railway Station, King Abdulaziz Garden, and Tabuk Park Mall."
      />

      <section className="py-16 lg:py-20 bg-white border-b border-[#D6C9BC]/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl">
          <p className="text-xs font-medium uppercase tracking-wider text-[#A58B70] mb-3">
            {t.home.tabukEyebrow}
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#252321]">
            {t.exploreTabuk.pageTitle}
          </h1>
          <p className="mt-4 text-base text-[#776D64] leading-relaxed">
            {t.exploreTabuk.pageSubtitle}
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Base Property Card */}
          <div className="bg-[#34302C] text-white p-6 sm:p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <div className="flex items-center gap-2 text-xs text-[#B99A6C] uppercase tracking-wider">
                <MapPin className="w-4 h-4" strokeWidth={1.5} />
                <span>{lang === 'ar' ? PROPERTY_CONFIG.location.addressAr : PROPERTY_CONFIG.location.addressEn}</span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold">
                {t.exploreTabuk.baseCardTitle}
              </h2>
              <p className="text-sm text-[#D6C9BC] leading-relaxed">
                {t.exploreTabuk.baseCardBody}
              </p>
            </div>
            <a
              href={PROPERTY_CONFIG.location.mapsShortUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 bg-white text-[#252321] text-sm font-medium hover:bg-[#F7F4EF] transition-colors whitespace-nowrap shrink-0 self-start md:self-center"
            >
              <span>{t.contact.getDirections}</span>
              <ExternalLink className="w-4 h-4" strokeWidth={1.5} />
            </a>
          </div>

          {/* Verified Landmarks Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {TABUK_LANDMARKS.map((place) => (
              <article
                key={place.id}
                className="bg-white border border-[#D6C9BC]/70 p-6 flex flex-col justify-between space-y-5"
              >
                <div className="space-y-3">
                  <p className="text-xs font-medium text-[#A58B70]">
                    {lang === 'ar' ? place.categoryAr : place.categoryEn}
                  </p>
                  <h2 className="font-display text-2xl font-semibold text-[#252321]">
                    {lang === 'ar' ? place.nameAr : place.nameEn}
                  </h2>
                  <p className="text-sm text-[#776D64] leading-relaxed">
                    {lang === 'ar' ? place.descriptionAr : place.descriptionEn}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#D6C9BC]/50">
                  <a
                    href={place.mapsQuery}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#34302C] hover:text-[#A58B70] transition-colors"
                  >
                    <span>{t.exploreTabuk.directionsBtn}</span>
                    <ExternalLink className="w-4 h-4" strokeWidth={1.5} />
                  </a>
                </div>
              </article>
            ))}
          </div>

          <p className="text-xs text-[#776D64]">{t.exploreTabuk.note}</p>
        </div>
      </section>
    </div>
  );
}
