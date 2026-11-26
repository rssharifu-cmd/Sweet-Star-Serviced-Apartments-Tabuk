import { useState } from 'react';
import { AlertCircle, Check, Copy, MessageSquare } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { APARTMENTS } from '../data/apartments';
import { PROPERTY_CONFIG } from '../data/property';
import { DateRangeCalendar } from './DateRangeCalendar';

interface BookingInquiryWidgetProps {
  initialApartmentId?: string;
  initialCheckIn?: string;
  initialCheckOut?: string;
  initialAdults?: number;
  initialChildren?: number;
  compact?: boolean;
}

export function BookingInquiryWidget({
  initialApartmentId = '',
  initialCheckIn = '',
  initialCheckOut = '',
  initialAdults = 2,
  initialChildren = 0,
  compact = false,
}: BookingInquiryWidgetProps) {
  const { lang, t } = useLanguage();

  const [checkIn, setCheckIn] = useState(initialCheckIn);
  const [checkOut, setCheckOut] = useState(initialCheckOut);
  const [adults, setAdults] = useState(initialAdults);
  const [children, setChildren] = useState(initialChildren);
  const [apartmentId, setApartmentId] = useState(initialApartmentId || APARTMENTS[0].id);
  const [guestName, setGuestName] = useState('');
  const [guestPhone, setGuestPhone] = useState('');
  const [notes, setNotes] = useState('');

  type BookingErrorKey =
    | 'checkInRequired'
    | 'checkOutRequired'
    | 'checkOutAfterCheckIn'
    | 'apartmentRequired'
    | 'adultsInvalid';

  const [errorKeys, setErrorKeys] = useState<BookingErrorKey[]>([]);
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);
  const [confirmLivePreviewSend, setConfirmLivePreviewSend] = useState(false);

  const selectedApartment = APARTMENTS.find((a) => a.id === apartmentId) ?? APARTMENTS[0];

  const calculateNights = (start: string, end: string): number => {
    if (!start || !end) return 0;
    const s = new Date(`${start}T00:00:00`);
    const e = new Date(`${end}T00:00:00`);
    const diff = Math.round((e.getTime() - s.getTime()) / (1000 * 60 * 60 * 24));
    return diff > 0 ? diff : 0;
  };

  const nights = calculateNights(checkIn, checkOut);

  const buildWhatsappMessage = () => {
    const aptName = lang === 'ar' ? selectedApartment.nameAr : selectedApartment.nameEn;
    if (lang === 'ar') {
      const lines = [
        'مرحباً سويت ستار للشقق المخدومة، أود الاستفسار عن التوفر للإقامة التالية:',
        '',
        `تاريخ الوصول: ${checkIn}`,
        `تاريخ المغادرة: ${checkOut} (${nights} ليالٍ)`,
        `فئة الشقة: ${aptName}`,
        `عدد البالغين: ${adults}`,
        `عدد الأطفال: ${children}`,
      ];
      if (guestName.trim()) lines.push(`الاسم: ${guestName.trim()}`);
      if (guestPhone.trim()) lines.push(`رقم التواصل: ${guestPhone.trim()}`);
      if (notes.trim()) lines.push(`ملاحظات: ${notes.trim()}`);
      lines.push('', 'يرجى تأكيد التوفر وتوضيح الأسعار الحالية.');
      return lines.join('\n');
    }

    const lines = [
      'Hello Sweet Star, I would like to inquire about accommodation availability.',
      '',
      `Check-in: ${checkIn}`,
      `Check-out: ${checkOut} (${nights} nights)`,
      `Apartment: ${aptName}`,
      `Adults: ${adults}`,
      `Children: ${children}`,
    ];
    if (guestName.trim()) lines.push(`Guest Name: ${guestName.trim()}`);
    if (guestPhone.trim()) lines.push(`Contact Phone: ${guestPhone.trim()}`);
    if (notes.trim()) lines.push(`Notes: ${notes.trim()}`);
    lines.push('', 'Please confirm availability and current rates.');
    return lines.join('\n');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationKeys: BookingErrorKey[] = [];

    if (!checkIn) validationKeys.push('checkInRequired');
    if (!checkOut) validationKeys.push('checkOutRequired');
    if (checkIn && checkOut && checkOut <= checkIn) {
      validationKeys.push('checkOutAfterCheckIn');
    }
    if (!apartmentId) validationKeys.push('apartmentRequired');
    if (adults < 1) validationKeys.push('adultsInvalid');

    setErrorKeys(validationKeys);
    if (validationKeys.length === 0) {
      setHasSubmitted(true);
      setCopied(false);
    } else {
      setHasSubmitted(false);
    }
  };

  const errors = errorKeys.map((key) => t.booking.errors[key]);
  const submittedSummary = hasSubmitted && errorKeys.length === 0 ? buildWhatsappMessage() : null;

  const handleCopy = async () => {
    if (!submittedSummary) return;
    try {
      await navigator.clipboard.writeText(submittedSummary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback ignored in restricted frames
    }
  };

  const whatsappHref = submittedSummary
    ? `${PROPERTY_CONFIG.contact.whatsappUrl}?text=${encodeURIComponent(submittedSummary)}`
    : PROPERTY_CONFIG.contact.whatsappUrl;

  return (
    <div className="space-y-8">
      {/* Preview Mode Safeguard Notice */}
      {PROPERTY_CONFIG.previewMode && (
        <div className="bg-[#D6C9BC]/35 border border-[#A58B70]/40 p-4 sm:p-5 flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-[#34302C] shrink-0 mt-0.5" strokeWidth={1.5} />
          <div className="text-sm">
            <p className="font-semibold text-[#252321]">{t.booking.previewSafeguardTitle}</p>
            <p className="text-[#776D64] mt-1 leading-relaxed">{t.booking.previewSafeguardDesc}</p>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="space-y-6">
        <div className={`grid grid-cols-1 ${compact ? 'gap-6' : 'lg:grid-cols-12 gap-8'}`}>
          {/* Interactive Calendar Column */}
          <div className={compact ? '' : 'lg:col-span-6 space-y-3'}>
            <div className="flex items-center justify-between text-sm">
              <span className="font-semibold text-[#252321]">{t.booking.selectDates}</span>
              {nights > 0 && (
                <span className="text-[#A58B70] font-medium tabular-nums">
                  {t.booking.nightsCount.replace('{count}', String(nights))}
                </span>
              )}
            </div>

            <DateRangeCalendar
              checkIn={checkIn}
              checkOut={checkOut}
              onChange={(inDate, outDate) => {
                setCheckIn(inDate);
                setCheckOut(outDate);
                setErrorKeys([]);
              }}
            />

            <div className="grid grid-cols-2 gap-3 pt-1">
              <div className="bg-white border border-[#D6C9BC] p-3">
                <label
                  htmlFor="booking-checkin"
                  className="block text-xs text-[#776D64] mb-1"
                >
                  {t.booking.checkIn}
                </label>
                <input
                  id="booking-checkin"
                  type="date"
                  value={checkIn}
                  onChange={(e) => setCheckIn(e.target.value)}
                  className="w-full text-sm text-[#252321] font-medium bg-transparent focus:outline-none tabular-nums"
                />
              </div>
              <div className="bg-white border border-[#D6C9BC] p-3">
                <label
                  htmlFor="booking-checkout"
                  className="block text-xs text-[#776D64] mb-1"
                >
                  {t.booking.checkOut}
                </label>
                <input
                  id="booking-checkout"
                  type="date"
                  value={checkOut}
                  onChange={(e) => setCheckOut(e.target.value)}
                  className="w-full text-sm text-[#252321] font-medium bg-transparent focus:outline-none tabular-nums"
                />
              </div>
            </div>
          </div>

          {/* Guest & Apartment Fields Column */}
          <div className={compact ? 'space-y-4' : 'lg:col-span-6 space-y-4'}>
            <div>
              <label
                htmlFor="booking-apartment"
                className="block text-sm font-medium text-[#252321] mb-1.5"
              >
                {t.booking.apartment}
              </label>
              <select
                id="booking-apartment"
                value={apartmentId}
                onChange={(e) => setApartmentId(e.target.value)}
                className="w-full bg-white border border-[#D6C9BC] px-3.5 py-2.5 text-sm text-[#252321] focus:outline-none focus:border-[#34302C]"
              >
                {APARTMENTS.map((apt) => (
                  <option key={apt.id} value={apt.id}>
                    {lang === 'ar' ? apt.nameAr : apt.nameEn}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="booking-adults"
                  className="block text-sm font-medium text-[#252321] mb-1.5"
                >
                  {t.booking.adults}
                </label>
                <select
                  id="booking-adults"
                  value={adults}
                  onChange={(e) => setAdults(Number(e.target.value))}
                  className="w-full bg-white border border-[#D6C9BC] px-3.5 py-2.5 text-sm text-[#252321] tabular-nums focus:outline-none focus:border-[#34302C]"
                >
                  {[1, 2, 3, 4].map((num) => (
                    <option key={num} value={num}>
                      {num}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label
                  htmlFor="booking-children"
                  className="block text-sm font-medium text-[#252321] mb-1.5"
                >
                  {t.booking.children}
                </label>
                <select
                  id="booking-children"
                  value={children}
                  onChange={(e) => setChildren(Number(e.target.value))}
                  className="w-full bg-white border border-[#D6C9BC] px-3.5 py-2.5 text-sm text-[#252321] tabular-nums focus:outline-none focus:border-[#34302C]"
                >
                  {[0, 1, 2, 3].map((num) => (
                    <option key={num} value={num}>
                      {num}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="booking-name"
                  className="block text-sm font-medium text-[#252321] mb-1.5"
                >
                  {t.booking.guestName}
                </label>
                <input
                  id="booking-name"
                  type="text"
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  className="w-full bg-white border border-[#D6C9BC] px-3.5 py-2.5 text-sm text-[#252321] focus:outline-none focus:border-[#34302C]"
                />
              </div>
              <div>
                <label
                  htmlFor="booking-phone"
                  className="block text-sm font-medium text-[#252321] mb-1.5"
                >
                  {t.booking.guestPhone}
                </label>
                <input
                  id="booking-phone"
                  type="tel"
                  dir="ltr"
                  value={guestPhone}
                  onChange={(e) => setGuestPhone(e.target.value)}
                  placeholder="+966 5..."
                  className="w-full bg-white border border-[#D6C9BC] px-3.5 py-2.5 text-sm text-[#252321] tabular-nums focus:outline-none focus:border-[#34302C]"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="booking-notes"
                className="block text-sm font-medium text-[#252321] mb-1.5"
              >
                {t.booking.notes}
              </label>
              <textarea
                id="booking-notes"
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder={t.booking.notesPlaceholder}
                className="w-full bg-white border border-[#D6C9BC] px-3.5 py-2.5 text-sm text-[#252321] focus:outline-none focus:border-[#34302C]"
              />
            </div>

            {errors.length > 0 && (
              <div
                role="alert"
                className="bg-white border border-[#A58B70] p-3.5 text-sm text-[#34302C] space-y-1"
              >
                {errors.map((err, i) => (
                  <p key={i} className="flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 text-[#A58B70] shrink-0" strokeWidth={1.5} />
                    <span>{err}</span>
                  </p>
                ))}
              </div>
            )}

            <button
              type="submit"
              className="w-full py-3.5 px-6 bg-[#34302C] text-white text-sm font-medium hover:bg-[#252321] transition-colors cursor-pointer"
            >
              {t.booking.submitButton}
            </button>

            <p className="text-xs text-[#776D64] leading-relaxed">{t.booking.noAutoConfirmNote}</p>
          </div>
        </div>
      </form>

      {/* Live Inquiry Summary & WhatsApp Message Preview */}
      {submittedSummary && (
        <div className="bg-white border border-[#34302C]/20 p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-4 border-b border-[#D6C9BC]/60">
            <div>
              <h3 className="font-display text-2xl font-semibold text-[#252321]">
                {t.booking.summaryTitle}
              </h3>
              <p className="text-sm text-[#776D64] mt-1">{t.apartments.ratesLine}</p>
            </div>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-2 px-4 py-2 border border-[#D6C9BC] text-xs font-medium text-[#34302C] hover:bg-[#F7F4EF] transition-colors self-start"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-[#A58B70]" strokeWidth={1.5} />
                  <span>{t.booking.copied}</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" strokeWidth={1.5} />
                  <span>{t.booking.copyMessage}</span>
                </>
              )}
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm">
            <div>
              <span className="block text-xs text-[#776D64]">{t.booking.checkIn}</span>
              <span className="font-semibold text-[#252321] tabular-nums">{checkIn}</span>
            </div>
            <div>
              <span className="block text-xs text-[#776D64]">{t.booking.checkOut}</span>
              <span className="font-semibold text-[#252321] tabular-nums">{checkOut}</span>
            </div>
            <div>
              <span className="block text-xs text-[#776D64]">{t.booking.apartment}</span>
              <span className="font-semibold text-[#252321]">
                {lang === 'ar' ? selectedApartment.nameAr : selectedApartment.nameEn}
              </span>
            </div>
            <div>
              <span className="block text-xs text-[#776D64]">
                {t.booking.adults} / {t.booking.children}
              </span>
              <span className="font-semibold text-[#252321] tabular-nums">
                {adults} / {children}
              </span>
            </div>
          </div>

          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#776D64]">
              {t.booking.whatsappPreviewTitle}
            </p>
            <pre className="whitespace-pre-wrap font-sans text-sm text-[#252321] bg-[#F7F4EF] border border-[#D6C9BC]/70 p-4 leading-relaxed">
              {submittedSummary}
            </pre>
          </div>

          <div className="pt-2 space-y-3">
            <label className="flex items-start gap-2.5 text-xs text-[#776D64] cursor-pointer select-none">
              <input
                type="checkbox"
                checked={confirmLivePreviewSend}
                onChange={(e) => setConfirmLivePreviewSend(e.target.checked)}
                className="mt-0.5 accent-[#34302C]"
              />
              <span>{t.booking.confirmLiveSend}</span>
            </label>

            {confirmLivePreviewSend ? (
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#34302C] text-white text-sm font-medium hover:bg-[#252321] transition-colors"
              >
                <MessageSquare className="w-4 h-4" strokeWidth={1.5} />
                <span>{t.booking.openWhatsapp}</span>
              </a>
            ) : (
              <button
                type="button"
                disabled
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#D6C9BC]/50 text-[#776D64] text-sm font-medium cursor-not-allowed"
              >
                <MessageSquare className="w-4 h-4" strokeWidth={1.5} />
                <span>{t.booking.openWhatsapp}</span>
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
