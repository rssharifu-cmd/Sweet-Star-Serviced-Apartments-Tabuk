import { ExternalLink } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { PROPERTY_CONFIG } from '../data/property';

export function ReputationSection() {
  const { lang, t } = useLanguage();
  const { reputation, location } = PROPERTY_CONFIG;

  if (!reputation.showNumericRatingsPublicly) {
    return null;
  }

  const booking = reputation.bookingCom;
  const google = reputation.google;

  return (
    <section className="py-20 lg:py-24 border-t border-[#D6C9BC]/60 bg-[#FFFFFF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wider uppercase text-[#A58B70] mb-3">
              {t.reputation.eyebrow}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#252321] leading-tight">
              {t.reputation.title}
            </h2>
            <p className="mt-3 text-sm text-[#776D64] leading-relaxed">
              {t.reputation.verificationNotice}
            </p>
          </div>
          <a
            href={location.mapsShortUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 self-start lg:self-end px-5 py-2.5 border border-[#34302C] text-sm font-medium text-[#34302C] hover:bg-[#34302C] hover:text-white transition-colors whitespace-nowrap shrink-0"
          >
            <span>{t.reputation.readReviews}</span>
            <ExternalLink className="w-4 h-4" strokeWidth={1.5} />
          </a>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Booking.com Independent Platform Card */}
          <div className="lg:col-span-8 bg-[#F7F4EF] border border-[#D6C9BC]/70 p-6 sm:p-8 flex flex-col justify-between">
            <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-4 pb-6 border-b border-[#D6C9BC]/70">
              <div>
                <p className="text-xs font-medium text-[#776D64] uppercase tracking-wider">
                  {t.reputation.bookingPlatformLabel}
                </p>
                <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#252321] mt-1">
                  {t.reputation.bookingTitle}
                </h3>
                <p className="text-sm text-[#776D64] mt-1">
                  {t.reputation.bookingCount.replace('{count}', String(booking.reviewCount))}
                </p>
              </div>
              <div className="flex items-baseline gap-1.5 tabular-nums">
                <span className="font-display text-5xl font-semibold text-[#34302C]">
                  {booking.overall.toFixed(1)}
                </span>
                <span className="text-sm text-[#776D64]">/ {booking.scale}</span>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-x-6 gap-y-5 pt-6">
              {booking.categories.map((cat) => {
                const label =
                  t.reputation.metrics[cat.key as keyof typeof t.reputation.metrics];
                return (
                  <div key={cat.key} className="space-y-1.5">
                    <div className="flex items-baseline justify-between gap-2 text-sm">
                      <span className="text-[#252321] font-medium truncate">{label}</span>
                      <span className="tabular-nums font-semibold text-[#34302C]">
                        {cat.score === 10 ? '10' : cat.score.toFixed(1)}
                      </span>
                    </div>
                    <div className="h-1 bg-[#D6C9BC]/60 w-full overflow-hidden">
                      <div
                        className="h-full bg-[#A58B70]"
                        style={{ width: `${(cat.score / 10) * 100}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Google Maps Independent Platform Card */}
          <div className="lg:col-span-4 bg-[#34302C] text-white p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <p className="text-xs font-medium text-[#D6C9BC] uppercase tracking-wider">
                {t.reputation.googlePlatformLabel}
              </p>
              <h3 className="font-display text-xl sm:text-2xl font-semibold text-white mt-1">
                {t.reputation.googleTitle}
              </h3>
              <p className="text-sm text-[#D6C9BC] mt-2">
                {t.reputation.googleCount.replace('{count}', String(google.reviewCount))}
              </p>
            </div>

            <div className="my-8 flex items-baseline gap-2 tabular-nums">
              <span className="font-display text-5xl font-semibold text-[#B99A6C]">
                {google.overall.toFixed(1)}
              </span>
              <span className="text-sm text-[#D6C9BC]">/ {google.scale}</span>
            </div>

            <p className="text-xs text-[#D6C9BC]/90 leading-relaxed pt-4 border-t border-white/15">
              {lang === 'ar'
                ? 'تم رصد هذا التقييم سابقاً عبر خرائط Google، ويُعرض بشكل مستقل عن تقييمات المنصات الأخرى.'
                : t.reputation.separatePlatformsNote}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
