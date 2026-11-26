import { Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { PROPERTY_CONFIG } from '../data/property';
import { PageHead } from '../components/PageHead';
import { PreviewNoticeBanner } from '../components/PreviewNoticeBanner';
import { SafeImage } from '../components/SafeImage';

export function AboutPage() {
  const { lang, t } = useLanguage();

  return (
    <div className="pt-14 sm:pt-16">
      <PreviewNoticeBanner />
      <PageHead
        titleAr="عن سويت ستار للشقق المخدومة | تبوك"
        titleEn="About Us | Sweet Star Serviced Apartments — Tabuk"
        descriptionAr="تعرف على هوية سويت ستار للشقق المخدومة في حي المروج بتبوك، وتفاصيل المبنى وبيانات المراجعة الإدارية."
        descriptionEn="Learn about Sweet Star Serviced Apartments in Al Muruj, Tabuk, its architectural character, and observed branding details."
      />

      <section className="py-16 lg:py-20 bg-white border-b border-[#D6C9BC]/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl">
          <p className="text-xs font-medium uppercase tracking-wider text-[#A58B70] mb-3">
            {t.home.introEyebrow}
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#252321]">
            {t.about.pageTitle}
          </h1>
          <p className="mt-4 text-base text-[#776D64] leading-relaxed">{t.about.pageSubtitle}</p>
        </div>
      </section>

      <section className="py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-6 space-y-6">
            <h2 className="font-display text-3xl font-semibold text-[#252321]">
              {t.about.storyTitle}
            </h2>
            <p className="text-base text-[#776D64] leading-relaxed">{t.about.storyBody1}</p>
            <p className="text-base text-[#776D64] leading-relaxed">{t.about.storyBody2}</p>

            <div className="bg-white border border-[#D6C9BC] p-6 space-y-4">
              <h3 className="text-sm font-semibold text-[#252321] uppercase tracking-wider">
                {t.about.identityBoxTitle}
              </h3>
              <dl className="space-y-3 text-sm">
                <div className="flex flex-col sm:flex-row sm:justify-between gap-1 pb-2 border-b border-[#D6C9BC]/50">
                  <dt className="text-[#776D64]">{t.about.listingNameLabel}</dt>
                  <dd className="font-medium text-[#252321]" dir="ltr">
                    {PROPERTY_CONFIG.brand.listingNameEn}
                  </dd>
                </div>
                <div className="flex flex-col sm:flex-row sm:justify-between gap-1 pb-2 border-b border-[#D6C9BC]/50">
                  <dt className="text-[#776D64]">{t.about.signageNameLabel}</dt>
                  <dd className="font-medium text-[#252321]" dir="ltr">
                    {PROPERTY_CONFIG.brand.signageNameEn}
                  </dd>
                </div>
                <div className="flex flex-col sm:flex-row sm:justify-between gap-1 pb-2 border-b border-[#D6C9BC]/50">
                  <dt className="text-[#776D64]">{t.about.arabicNameLabel}</dt>
                  <dd className="font-medium text-[#252321]">{PROPERTY_CONFIG.brand.nameAr}</dd>
                </div>
                <div className="flex flex-col sm:flex-row sm:justify-between gap-1 pb-2 border-b border-[#D6C9BC]/50">
                  <dt className="text-[#776D64]">{t.about.regLabel}</dt>
                  <dd className="font-medium text-[#252321] tabular-nums">
                    {PROPERTY_CONFIG.expediaRegistrationId}
                  </dd>
                </div>
                <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
                  <dt className="text-[#776D64]">{t.about.addressLabel}</dt>
                  <dd className="font-medium text-[#252321]">
                    {lang === 'ar'
                      ? PROPERTY_CONFIG.location.addressAr
                      : PROPERTY_CONFIG.location.addressEn}
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <div className="aspect-[4/3] overflow-hidden border border-[#D6C9BC]">
              <SafeImage
                src="/images/exterior/exterior-night-facade.webp"
                alt={
                  lang === 'ar'
                    ? 'الواجهة الخارجية لمبنى سويت ستار في تبوك ليلاً'
                    : 'Evening exterior facade of Sweet Star Serviced Apartments in Tabuk'
                }
                className="w-full h-full object-cover"
              />
            </div>

            <div className="bg-[#34302C] text-white p-6 sm:p-8 space-y-4">
              <h3 className="font-display text-2xl font-semibold">{t.about.proposalTitle}</h3>
              <p className="text-sm text-[#D6C9BC] leading-relaxed">{t.about.proposalBody}</p>
              <div className="pt-2 flex flex-wrap gap-3">
                <a
                  href={PROPERTY_CONFIG.developer.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 bg-white text-[#252321] text-xs font-medium hover:bg-[#F7F4EF] transition-colors"
                >
                  {PROPERTY_CONFIG.developer.name}
                </a>
                <Link
                  to="/contact"
                  className="px-4 py-2 border border-white/40 text-white text-xs font-medium hover:bg-white/10 transition-colors"
                >
                  {t.nav.contact}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
