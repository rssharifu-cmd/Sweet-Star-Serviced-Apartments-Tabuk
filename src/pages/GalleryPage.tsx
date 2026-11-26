import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronDown, ChevronLeft, ChevronRight, Upload, X } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { GALLERY_ITEMS, type GalleryCategory, type GalleryItem } from '../data/gallery';
import { PageHead } from '../components/PageHead';
import { PreviewNoticeBanner } from '../components/PreviewNoticeBanner';
import { SafeImage } from '../components/SafeImage';

const CATEGORY_ORDER: GalleryCategory[] = [
  'all',
  'exterior',
  'lobby',
  'bedrooms',
  'living',
  'apartments',
  'kitchen',
  'bathrooms',
];

export function GalleryPage() {
  const { lang, isRtl, t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [showManifest, setShowManifest] = useState(false);
  const [localPreviews, setLocalPreviews] = useState<
    { id: string; name: string; url: string }[]
  >([]);

  const touchStartX = useRef<number | null>(null);

  const filteredItems: GalleryItem[] =
    activeCategory === 'all'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter(
          (item) =>
            item.category === activeCategory || item.secondaryCategory === activeCategory
        );

  const handleCloseLightbox = useCallback(() => {
    setLightboxIndex(null);
  }, []);

  const handlePrev = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null) return null;
      return prev === 0 ? filteredItems.length - 1 : prev - 1;
    });
  }, [filteredItems.length]);

  const handleNext = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null) return null;
      return prev === filteredItems.length - 1 ? 0 : prev + 1;
    });
  }, [filteredItems.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleCloseLightbox();
      if (e.key === 'ArrowLeft') isRtl ? handleNext() : handlePrev();
      if (e.key === 'ArrowRight') isRtl ? handlePrev() : handleNext();
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, isRtl, handleCloseLightbox, handlePrev, handleNext]);

  const handleLocalUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;
    const next = Array.from(files).map((file) => ({
      id: `${file.name}-${Date.now()}`,
      name: file.name,
      url: URL.createObjectURL(file),
    }));
    setLocalPreviews((prev) => [...prev, ...next]);
  };

  const activeLightboxItem =
    lightboxIndex !== null && filteredItems[lightboxIndex]
      ? filteredItems[lightboxIndex]
      : null;

  return (
    <div className="pt-14 sm:pt-16">
      <PreviewNoticeBanner />
      <PageHead
        titleAr="معرض الصور | سويت ستار للشقق المخدومة — تبوك"
        titleEn="Photo Gallery | Sweet Star Serviced Apartments — Tabuk"
        descriptionAr="شاهد الصور الحقيقية لمبنى سويت ستار للشقق المخدومة في تبوك: الواجهة، الاستقبال، غرف النوم، الصالات، المطابخ، والحمامات."
        descriptionEn="Browse real photographs of Sweet Star Serviced Apartments in Tabuk: exterior, reception lobby, bedrooms, living rooms, kitchens, and bathrooms."
      />

      <section className="py-16 lg:py-20 bg-white border-b border-[#D6C9BC]/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="max-w-3xl">
            <p className="text-xs font-medium uppercase tracking-wider text-[#A58B70] mb-3">
              {t.home.galleryEyebrow}
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#252321]">
              {t.gallery.pageTitle}
            </h1>
            <p className="mt-4 text-base text-[#776D64] leading-relaxed">
              {t.gallery.pageSubtitle}
            </p>
          </div>

          {/* Interactive Filter Controls */}
          <div
            role="tablist"
            aria-label={t.gallery.pageTitle}
            className="flex flex-wrap items-center gap-2"
          >
            {CATEGORY_ORDER.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setActiveCategory(cat);
                    setLightboxIndex(null);
                  }}
                  className={`px-4 py-2 text-xs sm:text-sm font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#34302C] text-white border-[#34302C]'
                      : 'bg-[#F7F4EF] text-[#34302C] border-[#D6C9BC] hover:bg-white'
                  }`}
                >
                  {t.gallery.categories[cat]}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Responsive Masonry Grid */}
      <section className="py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
            {filteredItems.map((item, idx) => (
              <figure
                key={item.id}
                className="break-inside-avoid bg-white border border-[#D6C9BC]/70 overflow-hidden group"
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  className="block w-full text-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#34302C] cursor-pointer"
                >
                  <div className="overflow-hidden bg-[#D6C9BC]/20">
                    <SafeImage
                      src={item.src}
                      alt={lang === 'ar' ? item.altAr : item.altEn}
                      loading="lazy"
                      className="w-full h-auto object-cover group-hover:scale-[1.02] transition-transform duration-500"
                    />
                  </div>
                  <figcaption className="p-4 space-y-1">
                    <div className="flex items-center justify-between gap-2 text-xs text-[#A58B70]">
                      <span>{t.gallery.categories[item.category]}</span>
                    </div>
                    <h2 className="text-sm font-semibold text-[#252321]">
                      {lang === 'ar' ? item.titleAr : item.titleEn}
                    </h2>
                    <p className="text-xs text-[#776D64] leading-relaxed">
                      {lang === 'ar' ? item.captionAr : item.captionEn}
                    </p>
                  </figcaption>
                </button>
              </figure>
            ))}
          </div>

          {/* Collapsible Management Asset Manifest & Upload Preview */}
          <div className="mt-16 border border-[#D6C9BC] bg-white">
            <button
              type="button"
              onClick={() => setShowManifest((prev) => !prev)}
              aria-expanded={showManifest}
              className="w-full px-6 py-4 flex items-center justify-between text-sm font-semibold text-[#252321] hover:bg-[#F7F4EF] transition-colors cursor-pointer"
            >
              <span>{t.gallery.manifestToggle}</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform ${showManifest ? 'rotate-180' : ''}`}
                strokeWidth={1.5}
              />
            </button>

            {showManifest && (
              <div className="p-6 border-t border-[#D6C9BC]/70 space-y-6">
                <p className="text-sm text-[#776D64]">{t.gallery.manifestNote}</p>

                <div className="p-4 bg-[#F7F4EF] border border-dashed border-[#A58B70] space-y-3">
                  <label className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#34302C] text-white text-xs font-medium cursor-pointer hover:bg-[#252321] transition-colors">
                    <Upload className="w-4 h-4" strokeWidth={1.5} />
                    <span>{t.gallery.uploadLabel}</span>
                    <input
                      type="file"
                      accept="image/*"
                      multiple
                      onChange={handleLocalUpload}
                      className="sr-only"
                    />
                  </label>
                  <p className="text-xs text-[#776D64]">{t.gallery.uploadHint}</p>

                  {localPreviews.length > 0 && (
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                      {localPreviews.map((p) => (
                        <div key={p.id} className="border border-[#D6C9BC] bg-white p-2">
                          <img
                            src={p.url}
                            alt={p.name}
                            className="w-full h-24 object-cover"
                          />
                          <p className="mt-1 text-[11px] text-[#776D64] truncate">{p.name}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-xs text-start border-collapse">
                    <thead>
                      <tr className="border-b border-[#D6C9BC] text-[#776D64]">
                        <th className="py-2 pe-4 font-medium">{t.gallery.tableId}</th>
                        <th className="py-2 pe-4 font-medium">{t.gallery.tablePath}</th>
                        <th className="py-2 pe-4 font-medium">{t.gallery.tableSource}</th>
                        <th className="py-2 pe-4 font-medium">{t.gallery.tableCategory}</th>
                        <th className="py-2 font-medium">{t.gallery.tableStatus}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#D6C9BC]/50 tabular-nums">
                      {GALLERY_ITEMS.map((item) => (
                        <tr key={item.id}>
                          <td className="py-2 pe-4 font-medium text-[#252321]">{item.id}</td>
                          <td className="py-2 pe-4 text-[#34302C]" dir="ltr">
                            {item.src}
                          </td>
                          <td className="py-2 pe-4 text-[#776D64]" dir="ltr">
                            {item.originalSourceRef}
                          </td>
                          <td className="py-2 pe-4 text-[#776D64]">
                            {t.gallery.categories[item.category]}
                          </td>
                          <td className="py-2 text-[#34302C]">{t.gallery.verifiedStatus}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Fullscreen Lightbox Modal */}
      {activeLightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lang === 'ar' ? activeLightboxItem.titleAr : activeLightboxItem.titleEn}
          className="fixed inset-0 z-50 bg-[#252321]/95 text-white flex flex-col justify-between p-4 sm:p-6"
          onTouchStart={(e) => {
            touchStartX.current = e.touches[0].clientX;
          }}
          onTouchEnd={(e) => {
            if (touchStartX.current === null) return;
            const delta = e.changedTouches[0].clientX - touchStartX.current;
            if (Math.abs(delta) > 40) {
              if (delta > 0) {
                isRtl ? handleNext() : handlePrev();
              } else {
                isRtl ? handlePrev() : handleNext();
              }
            }
            touchStartX.current = null;
          }}
        >
          <div className="flex items-center justify-between gap-4">
            <span className="text-xs text-[#D6C9BC] tabular-nums">
              {(lightboxIndex ?? 0) + 1} / {filteredItems.length}
            </span>
            <button
              type="button"
              onClick={handleCloseLightbox}
              aria-label={t.gallery.closeLightbox}
              className="w-10 h-10 inline-flex items-center justify-center border border-white/25 hover:bg-white/10 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" strokeWidth={1.5} />
            </button>
          </div>

          <div className="relative flex-1 flex items-center justify-center my-4 overflow-hidden">
            <button
              type="button"
              onClick={handlePrev}
              aria-label={t.gallery.previousImage}
              className="hidden sm:inline-flex absolute start-2 z-10 w-11 h-11 items-center justify-center border border-white/25 bg-[#252321]/70 hover:bg-white/15 transition-colors cursor-pointer"
            >
              {isRtl ? (
                <ChevronRight className="w-5 h-5" strokeWidth={1.5} />
              ) : (
                <ChevronLeft className="w-5 h-5" strokeWidth={1.5} />
              )}
            </button>

            <img
              src={activeLightboxItem.src}
              alt={lang === 'ar' ? activeLightboxItem.altAr : activeLightboxItem.altEn}
              referrerPolicy="no-referrer"
              className="max-h-[75vh] max-w-full object-contain"
            />

            <button
              type="button"
              onClick={handleNext}
              aria-label={t.gallery.nextImage}
              className="hidden sm:inline-flex absolute end-2 z-10 w-11 h-11 items-center justify-center border border-white/25 bg-[#252321]/70 hover:bg-white/15 transition-colors cursor-pointer"
            >
              {isRtl ? (
                <ChevronLeft className="w-5 h-5" strokeWidth={1.5} />
              ) : (
                <ChevronRight className="w-5 h-5" strokeWidth={1.5} />
              )}
            </button>
          </div>

          <div className="text-center max-w-2xl mx-auto space-y-1">
            <h3 className="font-display text-xl font-semibold text-white">
              {lang === 'ar' ? activeLightboxItem.titleAr : activeLightboxItem.titleEn}
            </h3>
            <p className="text-xs sm:text-sm text-[#D6C9BC]">
              {lang === 'ar' ? activeLightboxItem.captionAr : activeLightboxItem.captionEn}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
