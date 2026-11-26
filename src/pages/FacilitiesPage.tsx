import { Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { AMENITIES } from '../data/amenities';
import { PageHead } from '../components/PageHead';
import { PreviewNoticeBanner } from '../components/PreviewNoticeBanner';
import { AmenityIcon } from '../components/AmenityIcon';
import { SafeImage } from '../components/SafeImage';

export function FacilitiesPage() {
  const { lang, t } = useLanguage();

  const propertyWide = AMENITIES.filter((a) => a.scope === 'property-wide');
  const selectedUnits = AMENITIES.filter((a) => a.scope === 'selected-units');

  return (
    <div className="pt-14 sm:pt-16">
      <PreviewNoticeBanner />
      <PageHead
        titleAr="المرافق والخدمات | سويت ستار للشقق المخدومة — تبوك"
        titleEn="Facilities & Services | Sweet Star Serviced Apartments — Tabuk"
        descriptionAr="تعرف على المرافق والخدمات الموثقة في سويت ستار للشقق المخدومة بتبوك، بما في ذلك الاستقبال على مدار الساعة، الواي فاي المجاني، المواقف، والمطابخ المجهزة."
        descriptionEn="Explore verified property-wide facilities and in-apartment features at Sweet Star Serviced Apartments in Tabuk."
      />

      <section className="py-16 lg:py-20 bg-white border-b border-[#D6C9BC]/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-4">
            <p className="text-xs font-medium uppercase tracking-wider text-[#A58B70]">
              {t.home.facilitiesEyebrow}
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#252321]">
              {t.facilities.pageTitle}
            </h1>
            <p className="text-base text-[#776D64] leading-relaxed max-w-2xl">
              {t.facilities.pageSubtitle}
            </p>
          </div>
          <div className="lg:col-span-5 aspect-[4/3] overflow-hidden border border-[#D6C9BC]">
            <SafeImage
              src="/images/lobby/lobby-coffee-station.webp"
              alt={
                lang === 'ar'
                  ? 'ركن الضيافة والقهوة السعودية في بهو سويت ستار'
                  : 'Lobby lounge and Arabic coffee hospitality station at Sweet Star'
              }
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Property-Wide Amenities */}
      <section className="py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2 border-b border-[#D6C9BC]/70 pb-4">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#252321]">
              {t.facilities.propertyWideTitle}
            </h2>
            <span className="text-xs font-medium text-[#A58B70]">
              {t.facilities.propertyWideBadge}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {propertyWide.map((item) => (
              <div
                key={item.id}
                className="bg-white border border-[#D6C9BC]/70 p-6 space-y-3"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[#A58B70]">
                    <AmenityIcon name={item.icon} className="w-5 h-5" />
                  </span>
                  <span className="text-xs text-[#776D64]">
                    {t.facilities.propertyWideBadge}
                  </span>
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

      {/* Selected Units Amenities */}
      <section className="py-16 lg:py-20 bg-white border-t border-[#D6C9BC]/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2 border-b border-[#D6C9BC]/70 pb-4">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#252321]">
              {t.facilities.selectedUnitsTitle}
            </h2>
            <span className="text-xs font-medium text-[#A58B70]">
              {t.facilities.selectedUnitsBadge}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {selectedUnits.map((item) => (
              <div
                key={item.id}
                className="bg-[#F7F4EF] border border-[#D6C9BC]/70 p-6 space-y-3"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[#A58B70]">
                    <AmenityIcon name={item.icon} className="w-5 h-5" />
                  </span>
                  <span className="text-xs text-[#776D64]">
                    {t.facilities.selectedUnitsBadge}
                  </span>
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

          <div className="pt-4 border-t border-[#D6C9BC]/60 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <p className="text-xs sm:text-sm text-[#776D64] max-w-2xl leading-relaxed">
              {t.facilities.transparencyNote}
            </p>
            <Link
              to="/booking"
              className="inline-flex items-center justify-center px-6 py-3 bg-[#34302C] text-white text-sm font-medium hover:bg-[#252321] transition-colors whitespace-nowrap shrink-0"
            >
              {t.hero.secondaryCta}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
