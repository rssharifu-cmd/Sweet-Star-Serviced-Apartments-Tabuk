import { useState } from 'react';
import { AlertCircle, Check } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { PageHead } from '../components/PageHead';
import { PreviewNoticeBanner } from '../components/PreviewNoticeBanner';
import { SafeImage } from '../components/SafeImage';

export function CorporateStaysPage() {
  const { lang, t } = useLanguage();

  const [companyName, setCompanyName] = useState('');
  const [contactPerson, setContactPerson] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [guests, setGuests] = useState(2);
  const [apartmentsCount, setApartmentsCount] = useState(1);
  const [arrivalDate, setArrivalDate] = useState('');
  const [duration, setDuration] = useState('monthly');
  const [requirements, setRequirements] = useState('');

  type CorporateErrorKey =
    | 'companyRequired'
    | 'contactRequired'
    | 'phoneRequired'
    | 'emailInvalid'
    | 'dateRequired';

  const [errorKeys, setErrorKeys] = useState<CorporateErrorKey[]>([]);
  const [hasSubmitted, setHasSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs: CorporateErrorKey[] = [];
    if (!companyName.trim()) errs.push('companyRequired');
    if (!contactPerson.trim()) errs.push('contactRequired');
    if (!phone.trim() || phone.trim().length < 7) errs.push('phoneRequired');
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errs.push('emailInvalid');
    }
    if (!arrivalDate) errs.push('dateRequired');

    setErrorKeys(errs);
    setHasSubmitted(errs.length === 0);
  };

  const errors = errorKeys.map((k) => t.corporate.errors[k]);

  const durationLabel =
    t.corporate.durations[duration as keyof typeof t.corporate.durations];

  const previewText =
    hasSubmitted && errorKeys.length === 0
      ? lang === 'ar'
        ? [
            `استفسار إقامة شركات / إقامة طويلة — سويت ستار تبوك`,
            `الجهة / الشركة: ${companyName.trim()}`,
            `المسؤول: ${contactPerson.trim()}`,
            `الهاتف: ${phone.trim()}`,
            `البريد الإلكتروني: ${email.trim()}`,
            `عدد النزلاء: ${guests} | عدد الشقق: ${apartmentsCount}`,
            `تاريخ الوصول المتوقع: ${arrivalDate}`,
            `المدة المتوقعة: ${durationLabel}`,
            requirements.trim() ? `متطلبات إضافية: ${requirements.trim()}` : '',
          ]
            .filter(Boolean)
            .join('\n')
        : [
            `Corporate / Extended Stay Inquiry — Sweet Star Tabuk`,
            `Company / Organization: ${companyName.trim()}`,
            `Contact Person: ${contactPerson.trim()}`,
            `Phone: ${phone.trim()}`,
            `Email: ${email.trim()}`,
            `Guests: ${guests} | Apartments Requested: ${apartmentsCount}`,
            `Expected Arrival: ${arrivalDate}`,
            `Expected Duration: ${durationLabel}`,
            requirements.trim() ? `Additional Requirements: ${requirements.trim()}` : '',
          ]
            .filter(Boolean)
            .join('\n')
      : null;

  return (
    <div className="pt-14 sm:pt-16">
      <PreviewNoticeBanner />
      <PageHead
        titleAr="إقامة الشركات والإقامات الطويلة | سويت ستار — تبوك"
        titleEn="Corporate & Extended Stays | Sweet Star Serviced Apartments — Tabuk"
        descriptionAr="إقامة مريحة وخيارات مرنة للشركات، فرق المشاريع، المسافرين بغرض العمل، والعائلات المقيمة لفترات طويلة في تبوك."
        descriptionEn="Comfortable living and flexible stay inquiries for corporate teams, business travellers, and extended-stay families in Tabuk."
      />

      <section className="py-16 lg:py-20 bg-white border-b border-[#D6C9BC]/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-4">
            <p className="text-xs font-medium uppercase tracking-wider text-[#A58B70]">
              {t.home.corporateEyebrow}
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#252321]">
              {t.corporate.pageTitle}
            </h1>
            <p className="text-base text-[#776D64] leading-relaxed max-w-2xl">
              {t.corporate.pageSubtitle}
            </p>
          </div>
          <div className="lg:col-span-5 aspect-[4/3] overflow-hidden border border-[#D6C9BC]">
            <SafeImage
              src="/images/rooms/king-bedroom-desk.webp"
              alt={
                lang === 'ar'
                  ? 'غرفة نوم مجهزة بمكتب عمل للمسافرين بغرض الأعمال'
                  : 'Bedroom with wooden work desk suited for corporate and extended stays'
              }
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Pillars */}
      <section className="py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <h2 className="font-display text-3xl font-semibold text-[#252321]">
            {t.corporate.pillarsTitle}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {t.corporate.pillars.map((pillar, idx) => (
              <div key={idx} className="bg-white border border-[#D6C9BC]/70 p-6 sm:p-8 space-y-3">
                <span className="text-xs font-semibold text-[#A58B70] tabular-nums">
                  0{idx + 1}.
                </span>
                <h3 className="font-display text-2xl font-semibold text-[#252321]">
                  {pillar.title}
                </h3>
                <p className="text-sm text-[#776D64] leading-relaxed">{pillar.body}</p>
              </div>
            ))}
          </div>

          <p className="text-xs sm:text-sm text-[#776D64] bg-white border border-[#D6C9BC]/70 p-4">
            {t.corporate.transparencyNote}
          </p>
        </div>
      </section>

      {/* Corporate Inquiry Form */}
      <section className="py-16 lg:py-20 bg-white border-t border-[#D6C9BC]/60">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="space-y-2">
            <h2 className="font-display text-3xl font-semibold text-[#252321]">
              {t.corporate.formTitle}
            </h2>
            <p className="text-sm text-[#776D64]">{t.apartments.ratesLine}</p>
          </div>

          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="corp-company" className="block text-sm font-medium text-[#252321] mb-1.5">
                  {t.corporate.fields.companyName}
                </label>
                <input
                  id="corp-company"
                  type="text"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  className="w-full border border-[#D6C9BC] bg-[#F7F4EF]/40 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#34302C]"
                />
              </div>

              <div>
                <label htmlFor="corp-person" className="block text-sm font-medium text-[#252321] mb-1.5">
                  {t.corporate.fields.contactPerson}
                </label>
                <input
                  id="corp-person"
                  type="text"
                  value={contactPerson}
                  onChange={(e) => setContactPerson(e.target.value)}
                  className="w-full border border-[#D6C9BC] bg-[#F7F4EF]/40 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#34302C]"
                />
              </div>

              <div>
                <label htmlFor="corp-phone" className="block text-sm font-medium text-[#252321] mb-1.5">
                  {t.corporate.fields.phone}
                </label>
                <input
                  id="corp-phone"
                  type="tel"
                  dir="ltr"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+966 5..."
                  className="w-full border border-[#D6C9BC] bg-[#F7F4EF]/40 px-3.5 py-2.5 text-sm tabular-nums focus:outline-none focus:border-[#34302C]"
                />
              </div>

              <div>
                <label htmlFor="corp-email" className="block text-sm font-medium text-[#252321] mb-1.5">
                  {t.corporate.fields.email}
                </label>
                <input
                  id="corp-email"
                  type="email"
                  dir="ltr"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="coordinator@company.com"
                  className="w-full border border-[#D6C9BC] bg-[#F7F4EF]/40 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#34302C]"
                />
              </div>

              <div>
                <label htmlFor="corp-guests" className="block text-sm font-medium text-[#252321] mb-1.5">
                  {t.corporate.fields.guests}
                </label>
                <input
                  id="corp-guests"
                  type="number"
                  min={1}
                  max={50}
                  value={guests}
                  onChange={(e) => setGuests(Number(e.target.value))}
                  className="w-full border border-[#D6C9BC] bg-[#F7F4EF]/40 px-3.5 py-2.5 text-sm tabular-nums focus:outline-none focus:border-[#34302C]"
                />
              </div>

              <div>
                <label htmlFor="corp-apts" className="block text-sm font-medium text-[#252321] mb-1.5">
                  {t.corporate.fields.apartmentsCount}
                </label>
                <input
                  id="corp-apts"
                  type="number"
                  min={1}
                  max={25}
                  value={apartmentsCount}
                  onChange={(e) => setApartmentsCount(Number(e.target.value))}
                  className="w-full border border-[#D6C9BC] bg-[#F7F4EF]/40 px-3.5 py-2.5 text-sm tabular-nums focus:outline-none focus:border-[#34302C]"
                />
              </div>

              <div>
                <label htmlFor="corp-date" className="block text-sm font-medium text-[#252321] mb-1.5">
                  {t.corporate.fields.arrivalDate}
                </label>
                <input
                  id="corp-date"
                  type="date"
                  value={arrivalDate}
                  onChange={(e) => setArrivalDate(e.target.value)}
                  className="w-full border border-[#D6C9BC] bg-[#F7F4EF]/40 px-3.5 py-2.5 text-sm tabular-nums focus:outline-none focus:border-[#34302C]"
                />
              </div>

              <div>
                <label htmlFor="corp-duration" className="block text-sm font-medium text-[#252321] mb-1.5">
                  {t.corporate.fields.duration}
                </label>
                <select
                  id="corp-duration"
                  value={duration}
                  onChange={(e) => setDuration(e.target.value)}
                  className="w-full border border-[#D6C9BC] bg-[#F7F4EF]/40 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#34302C]"
                >
                  <option value="weekly">{t.corporate.durations.weekly}</option>
                  <option value="monthly">{t.corporate.durations.monthly}</option>
                  <option value="multiMonth">{t.corporate.durations.multiMonth}</option>
                  <option value="project">{t.corporate.durations.project}</option>
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="corp-req" className="block text-sm font-medium text-[#252321] mb-1.5">
                {t.corporate.fields.requirements}
              </label>
              <textarea
                id="corp-req"
                rows={3}
                value={requirements}
                onChange={(e) => setRequirements(e.target.value)}
                className="w-full border border-[#D6C9BC] bg-[#F7F4EF]/40 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#34302C]"
              />
            </div>

            {errors.length > 0 && (
              <div role="alert" className="border border-[#A58B70] bg-[#F7F4EF] p-4 space-y-1 text-sm">
                {errors.map((err, i) => (
                  <p key={i} className="flex items-center gap-2 text-[#34302C]">
                    <AlertCircle className="w-4 h-4 text-[#A58B70] shrink-0" strokeWidth={1.5} />
                    <span>{err}</span>
                  </p>
                ))}
              </div>
            )}

            <button
              type="submit"
              className="px-7 py-3.5 bg-[#34302C] text-white text-sm font-medium hover:bg-[#252321] transition-colors cursor-pointer"
            >
              {t.corporate.submit}
            </button>
          </form>

          {previewText && (
            <div className="bg-[#F7F4EF] border border-[#34302C]/25 p-6 space-y-3">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#252321]">
                <Check className="w-4 h-4 text-[#A58B70]" strokeWidth={1.75} />
                <span>{t.corporate.previewTitle}</span>
              </div>
              <pre className="whitespace-pre-wrap font-sans text-sm text-[#34302C] leading-relaxed">
                {previewText}
              </pre>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
