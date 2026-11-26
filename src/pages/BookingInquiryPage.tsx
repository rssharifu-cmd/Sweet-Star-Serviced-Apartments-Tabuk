import { useSearchParams } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { PageHead } from '../components/PageHead';
import { PreviewNoticeBanner } from '../components/PreviewNoticeBanner';
import { BookingInquiryWidget } from '../components/BookingInquiryWidget';

export function BookingInquiryPage() {
  const { t } = useLanguage();
  const [searchParams] = useSearchParams();

  const initialApartmentId = searchParams.get('apartment') || '';
  const initialCheckIn = searchParams.get('checkIn') || '';
  const initialCheckOut = searchParams.get('checkOut') || '';
  const initialAdults = Number(searchParams.get('adults')) || 2;
  const initialChildren = Number(searchParams.get('children')) || 0;

  return (
    <div className="pt-14 sm:pt-16">
      <PreviewNoticeBanner />
      <PageHead
        titleAr="طلب استفسار عن التوفر | سويت ستار للشقق المخدومة — تبوك"
        titleEn="Booking Inquiry | Sweet Star Serviced Apartments — Tabuk"
        descriptionAr="أرسل استفسارك عن توفر الشقق والغرف في سويت ستار للشقق المخدومة بتبوك مع معاينة فورية لرسالة واتساب."
        descriptionEn="Prepare an availability inquiry for Sweet Star Serviced Apartments in Tabuk with an instant WhatsApp message preview."
      />

      <section className="py-16 lg:py-20 bg-white border-b border-[#D6C9BC]/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl">
          <p className="text-xs font-medium uppercase tracking-wider text-[#A58B70] mb-3">
            {t.nav.bookStay}
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#252321]">
            {t.booking.pageTitle}
          </h1>
          <p className="mt-4 text-base text-[#776D64] leading-relaxed">
            {t.booking.pageSubtitle}
          </p>
        </div>
      </section>

      <section className="py-14 lg:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <BookingInquiryWidget
            initialApartmentId={initialApartmentId}
            initialCheckIn={initialCheckIn}
            initialCheckOut={initialCheckOut}
            initialAdults={initialAdults}
            initialChildren={initialChildren}
          />
        </div>
      </section>
    </div>
  );
}
