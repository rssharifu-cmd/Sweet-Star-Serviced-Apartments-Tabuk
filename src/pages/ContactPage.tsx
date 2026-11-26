import { useState } from 'react';
import { AlertCircle, Check, Clock, ExternalLink, MapPin, MessageSquare, Phone } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { PROPERTY_CONFIG } from '../data/property';
import { PageHead } from '../components/PageHead';
import { PreviewNoticeBanner } from '../components/PreviewNoticeBanner';

export function ContactPage() {
  const { lang, t } = useLanguage();

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [hasError, setHasError] = useState(false);
  const [hasSubmitted, setHasSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !message.trim()) {
      setHasError(true);
      setHasSubmitted(false);
      return;
    }

    setHasError(false);
    setHasSubmitted(true);
  };

  const error = hasError
    ? lang === 'ar'
      ? 'يرجى تعبئة الاسم ورقم الجوال ونص الرسالة.'
      : 'Please complete your name, phone number, and message.'
    : null;

  const preparedMessage =
    hasSubmitted && !hasError
      ? lang === 'ar'
        ? `استفسار عام — سويت ستار تبوك\nالاسم: ${name.trim()}\nالجوال: ${phone.trim()}\nالموضوع: ${subject.trim() || 'عام'}\nالرسالة: ${message.trim()}`
        : `General Inquiry — Sweet Star Tabuk\nName: ${name.trim()}\nPhone: ${phone.trim()}\nSubject: ${subject.trim() || 'General'}\nMessage: ${message.trim()}`
      : null;

  return (
    <div className="pt-14 sm:pt-16">
      <PreviewNoticeBanner />
      <PageHead
        titleAr="التواصل والموقع | سويت ستار للشقق المخدومة — تبوك"
        titleEn="Contact & Location | Sweet Star Serviced Apartments — Tabuk"
        descriptionAr="موقع سويت ستار للشقق المخدومة في حي المروج شارع البازعي بتبوك، رقم الهاتف +966 55 345 7776، واتجاهات الخريطة."
        descriptionEn="Contact Sweet Star Serviced Apartments at Al Muruj, Al Bazai Street, Tabuk 47913. Call +966 55 345 7776 or get directions."
      />

      <section className="py-16 lg:py-20 bg-white border-b border-[#D6C9BC]/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl">
          <p className="text-xs font-medium uppercase tracking-wider text-[#A58B70] mb-3">
            {t.nav.contact}
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#252321]">
            {t.contact.pageTitle}
          </h1>
          <p className="mt-4 text-base text-[#776D64] leading-relaxed">
            {t.contact.pageSubtitle}
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Direct Contact Info & Map */}
          <div className="lg:col-span-6 space-y-6">
            <div className="bg-white border border-[#D6C9BC] p-6 sm:p-8 space-y-6">
              <div className="space-y-1">
                <p className="text-xs font-medium uppercase tracking-wider text-[#A58B70]">
                  {t.contact.addressTitle}
                </p>
                <p className="text-base font-medium text-[#252321]">
                  {lang === 'ar'
                    ? PROPERTY_CONFIG.location.addressAr
                    : PROPERTY_CONFIG.location.addressEn}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-[#D6C9BC]/60">
                <div className="space-y-1">
                  <p className="text-xs font-medium uppercase tracking-wider text-[#A58B70] flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5" strokeWidth={1.5} />
                    <span>{t.contact.phoneTitle}</span>
                  </p>
                  <a
                    href={PROPERTY_CONFIG.contact.phoneHref}
                    dir="ltr"
                    className="inline-block text-lg font-semibold text-[#252321] hover:text-[#A58B70] tabular-nums"
                  >
                    {PROPERTY_CONFIG.contact.phoneDisplay}
                  </a>
                </div>

                <div className="space-y-1">
                  <p className="text-xs font-medium uppercase tracking-wider text-[#A58B70] flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5" strokeWidth={1.5} />
                    <span>{t.contact.receptionTitle}</span>
                  </p>
                  <p className="text-base font-medium text-[#252321]">
                    {lang === 'ar'
                      ? PROPERTY_CONFIG.contact.receptionHoursAr
                      : PROPERTY_CONFIG.contact.receptionHoursEn}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={PROPERTY_CONFIG.contact.phoneHref}
                  className="inline-flex items-center gap-2 px-5 py-3 bg-[#34302C] text-white text-sm font-medium hover:bg-[#252321] transition-colors"
                >
                  <Phone className="w-4 h-4" strokeWidth={1.5} />
                  <span>{t.contact.callNow}</span>
                </a>
                <a
                  href={PROPERTY_CONFIG.location.mapsShortUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 border border-[#34302C] text-[#34302C] text-sm font-medium hover:bg-[#F7F4EF] transition-colors"
                >
                  <MapPin className="w-4 h-4" strokeWidth={1.5} />
                  <span>{t.contact.getDirections}</span>
                  <ExternalLink className="w-3.5 h-3.5" strokeWidth={1.5} />
                </a>
              </div>

              <p className="text-xs text-[#776D64] pt-2 border-t border-[#D6C9BC]/50">
                {t.contact.noEmailNotice}
              </p>
            </div>

            {/* Interactive Embedded OpenStreetMap */}
            <div className="bg-white border border-[#D6C9BC] overflow-hidden">
              <div className="p-4 border-b border-[#D6C9BC]/60 flex items-center justify-between gap-4">
                <h2 className="text-sm font-semibold text-[#252321]">{t.contact.mapTitle}</h2>
                <a
                  href={PROPERTY_CONFIG.location.mapsShortUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-medium text-[#A58B70] hover:text-[#34302C] inline-flex items-center gap-1"
                >
                  <span>{lang === 'ar' ? 'خرائط جوجل' : 'Google Maps'}</span>
                  <ExternalLink className="w-3 h-3" strokeWidth={1.5} />
                </a>
              </div>
              <div className="aspect-[16/10] bg-[#EAE3D9]">
                <iframe
                  title={t.contact.mapTitle}
                  src="https://www.openstreetmap.org/export/embed.html?bbox=36.515%2C28.398%2C36.558%2C28.430&layer=mapnik&marker=28.4146%2C36.5359"
                  className="w-full h-full border-0"
                  loading="lazy"
                />
              </div>
              <p className="p-3 text-xs text-[#776D64]">{t.contact.mapCaption}</p>
            </div>
          </div>

          {/* General Inquiry Form */}
          <div className="lg:col-span-6">
            <div className="bg-white border border-[#D6C9BC] p-6 sm:p-8 space-y-6">
              <div>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#252321]">
                  {t.contact.formTitle}
                </h2>
                <p className="mt-2 text-sm text-[#776D64]">{t.contact.formSubtitle}</p>
              </div>

              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div>
                  <label htmlFor="contact-name" className="block text-sm font-medium text-[#252321] mb-1.5">
                    {t.contact.nameLabel}
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full border border-[#D6C9BC] bg-[#F7F4EF]/40 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#34302C]"
                  />
                </div>

                <div>
                  <label htmlFor="contact-phone" className="block text-sm font-medium text-[#252321] mb-1.5">
                    {t.contact.phoneLabel}
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    dir="ltr"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+966 5..."
                    className="w-full border border-[#D6C9BC] bg-[#F7F4EF]/40 px-3.5 py-2.5 text-sm tabular-nums focus:outline-none focus:border-[#34302C]"
                  />
                </div>

                <div>
                  <label htmlFor="contact-subject" className="block text-sm font-medium text-[#252321] mb-1.5">
                    {t.contact.subjectLabel}
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full border border-[#D6C9BC] bg-[#F7F4EF]/40 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#34302C]"
                  />
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-sm font-medium text-[#252321] mb-1.5">
                    {t.contact.messageLabel}
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full border border-[#D6C9BC] bg-[#F7F4EF]/40 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#34302C]"
                  />
                </div>

                {error && (
                  <p role="alert" className="flex items-center gap-2 text-sm text-[#34302C] bg-[#F7F4EF] border border-[#A58B70] p-3">
                    <AlertCircle className="w-4 h-4 text-[#A58B70] shrink-0" strokeWidth={1.5} />
                    <span>{error}</span>
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full py-3.5 px-6 bg-[#34302C] text-white text-sm font-medium hover:bg-[#252321] transition-colors cursor-pointer"
                >
                  {t.contact.sendInquiry}
                </button>
              </form>

              {preparedMessage && (
                <div className="bg-[#F7F4EF] border border-[#D6C9BC] p-4 space-y-2">
                  <p className="flex items-center gap-2 text-sm font-semibold text-[#252321]">
                    <Check className="w-4 h-4 text-[#A58B70]" strokeWidth={1.5} />
                    <span>{t.contact.inquiryReady}</span>
                  </p>
                  <pre className="whitespace-pre-wrap font-sans text-xs sm:text-sm text-[#34302C] leading-relaxed">
                    {preparedMessage}
                  </pre>
                  <div className="pt-2 flex items-center gap-2 text-xs text-[#776D64]">
                    <MessageSquare className="w-3.5 h-3.5" strokeWidth={1.5} />
                    <span>{t.booking.previewSafeguardTitle}</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
