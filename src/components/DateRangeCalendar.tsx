import { useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

interface DateRangeCalendarProps {
  checkIn: string;
  checkOut: string;
  onChange: (nextCheckIn: string, nextCheckOut: string) => void;
}

function toIsoDate(year: number, month: number, day: number): string {
  const m = String(month + 1).padStart(2, '0');
  const d = String(day).padStart(2, '0');
  return `${year}-${m}-${d}`;
}

export function DateRangeCalendar({ checkIn, checkOut, onChange }: DateRangeCalendarProps) {
  const { lang, isRtl } = useLanguage();
  const today = useMemo(() => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), now.getDate());
  }, []);

  const [viewYear, setViewYear] = useState(today.getFullYear());
  const [viewMonth, setViewMonth] = useState(today.getMonth());

  const todayIso = toIsoDate(today.getFullYear(), today.getMonth(), today.getDate());

  const monthNames =
    lang === 'ar'
      ? [
          'يناير',
          'فبراير',
          'مارس',
          'أبريل',
          'مايو',
          'يونيو',
          'يوليو',
          'أغسطس',
          'سبتمبر',
          'أكتوبر',
          'نوفمبر',
          'ديسمبر',
        ]
      : [
          'January',
          'February',
          'March',
          'April',
          'May',
          'June',
          'July',
          'August',
          'September',
          'October',
          'November',
          'December',
        ];

  const weekdays =
    lang === 'ar'
      ? ['أحد', 'إثنين', 'ثلاثاء', 'أربعاء', 'خميس', 'جمعة', 'سبت']
      : ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
  const firstWeekday = new Date(viewYear, viewMonth, 1).getDay();

  const handlePrevMonth = () => {
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear((y) => y - 1);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const handleNextMonth = () => {
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear((y) => y + 1);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  const handleDayClick = (iso: string) => {
    if (iso < todayIso) return;

    if (!checkIn || (checkIn && checkOut)) {
      onChange(iso, '');
      return;
    }

    if (iso <= checkIn) {
      onChange(iso, '');
    } else {
      onChange(checkIn, iso);
    }
  };

  const cells: (number | null)[] = [];
  for (let i = 0; i < firstWeekday; i++) {
    cells.push(null);
  }
  for (let d = 1; d <= daysInMonth; d++) {
    cells.push(d);
  }

  return (
    <div className="bg-white border border-[#D6C9BC] p-4 sm:p-5">
      <div className="flex items-center justify-between mb-4">
        <button
          type="button"
          onClick={handlePrevMonth}
          aria-label={lang === 'ar' ? 'الشهر السابق' : 'Previous month'}
          className="w-9 h-9 inline-flex items-center justify-center border border-[#D6C9BC]/80 text-[#34302C] hover:bg-[#F7F4EF] transition-colors"
        >
          {isRtl ? (
            <ChevronRight className="w-4 h-4" strokeWidth={1.5} />
          ) : (
            <ChevronLeft className="w-4 h-4" strokeWidth={1.5} />
          )}
        </button>

        <span className="text-sm font-semibold text-[#252321] tabular-nums">
          {monthNames[viewMonth]} {viewYear}
        </span>

        <button
          type="button"
          onClick={handleNextMonth}
          aria-label={lang === 'ar' ? 'الشهر التالي' : 'Next month'}
          className="w-9 h-9 inline-flex items-center justify-center border border-[#D6C9BC]/80 text-[#34302C] hover:bg-[#F7F4EF] transition-colors"
        >
          {isRtl ? (
            <ChevronLeft className="w-4 h-4" strokeWidth={1.5} />
          ) : (
            <ChevronRight className="w-4 h-4" strokeWidth={1.5} />
          )}
        </button>
      </div>

      <div className="grid grid-cols-7 gap-1 text-center mb-2">
        {weekdays.map((day) => (
          <div key={day} className="text-[11px] font-medium text-[#776D64] py-1">
            {day}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-1">
        {cells.map((day, idx) => {
          if (day === null) {
            return <div key={`empty-${idx}`} className="h-9" />;
          }
          const iso = toIsoDate(viewYear, viewMonth, day);
          const isPast = iso < todayIso;
          const isSelectedStart = iso === checkIn;
          const isSelectedEnd = iso === checkOut;
          const isInRange = Boolean(checkIn && checkOut && iso > checkIn && iso < checkOut);

          return (
            <button
              key={iso}
              type="button"
              disabled={isPast}
              onClick={() => handleDayClick(iso)}
              aria-pressed={isSelectedStart || isSelectedEnd}
              className={`h-9 text-xs sm:text-sm tabular-nums transition-colors ${
                isPast
                  ? 'text-[#D6C9BC] cursor-not-allowed'
                  : isSelectedStart || isSelectedEnd
                  ? 'bg-[#34302C] text-white font-semibold'
                  : isInRange
                  ? 'bg-[#D6C9BC]/45 text-[#252321]'
                  : 'text-[#252321] hover:bg-[#F7F4EF]'
              }`}
            >
              {day}
            </button>
          );
        })}
      </div>
    </div>
  );
}
