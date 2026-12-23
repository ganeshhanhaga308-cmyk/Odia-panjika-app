import type { CalendarEvent, CalendarPreferences } from '../types';
import {
  WEEKDAYS_SHORT,
  getOdiaDateInfo,
  toISODate,
  toOdiaDigits,
} from '../utils/odia';

interface CalendarGridProps {
  year: number;
  month: number; // 0..11
  selectedDate: string; // YYYY-MM-DD
  todayStr: string;
  eventsByDate: Map<string, CalendarEvent[]>;
  notesByDate: Record<string, string>;
  prefs: CalendarPreferences;
  onSelectDate: (iso: string) => void;
  onDoubleClickDate: (iso: string) => void;
}

function getEventAccentClass(category: CalendarEvent['category']): string {
  switch (category) {
    case 'odia':
      return 'bg-[#B42318]/10 text-[#912018] dark:bg-[#B42318]/25 dark:text-[#FFC4BC]';
    case 'indian':
      return 'bg-[#1E3A5F]/10 text-[#1E3A5F] dark:bg-[#3B6EA5]/25 dark:text-[#CFE1F7]';
    case 'panjika':
      return 'bg-[#9A6700]/10 text-[#7A5200] dark:bg-[#C68E17]/20 dark:text-[#F4D38B]';
    case 'holiday':
      return 'bg-[#6B4E3D]/10 text-[#4F392C] dark:bg-[#6B4E3D]/30 dark:text-[#E6D5C8]';
    case 'custom':
      return 'bg-[#166534]/10 text-[#14532D] dark:bg-[#22C55E]/20 dark:text-[#B9F0CC]';
  }
}

export function CalendarGrid({
  year,
  month,
  selectedDate,
  todayStr,
  eventsByDate,
  notesByDate,
  prefs,
  onSelectDate,
  onDoubleClickDate,
}: CalendarGridProps) {
  const firstDayOfMonth = new Date(year, month, 1);
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const startOffset =
    (firstDayOfMonth.getDay() - prefs.weekStart + 7) % 7;

  const totalCells = Math.ceil((startOffset + daysInMonth) / 7) * 7;

  const weekdaysOrdered = Array.from({ length: 7 }, (_, i) => {
    const idx = (i + prefs.weekStart) % 7;
    return { idx, ...WEEKDAYS_SHORT[idx] };
  });

  const cells: {
    date: Date;
    iso: string;
    inCurrentMonth: boolean;
  }[] = [];

  for (let i = 0; i < totalCells; i++) {
    const dayNum = i - startOffset + 1;
    const d = new Date(year, month, dayNum);
    cells.push({
      date: d,
      iso: toISODate(d.getFullYear(), d.getMonth(), d.getDate()),
      inCurrentMonth: dayNum >= 1 && dayNum <= daysInMonth,
    });
  }

  return (
    <div className="overflow-hidden rounded-xl border border-[#E5DDD0] bg-white dark:border-[#2E2723] dark:bg-[#1D1815]">
      {/* Weekday Header Row */}
      <div className="grid grid-cols-7 border-b border-[#E5DDD0] bg-[#F6F1E8] dark:border-[#2E2723] dark:bg-[#251F1B]">
        {weekdaysOrdered.map((wd) => {
          const isSunday = wd.idx === 0;
          return (
            <div
              key={wd.en}
              className={`px-1.5 py-2.5 text-center sm:px-3 ${
                isSunday
                  ? 'text-[#B42318] dark:text-[#F08C7D]'
                  : 'text-[#4C423A] dark:text-[#D5C9BC]'
              }`}
            >
              {prefs.scriptMode !== 'or' && (
                <div className="text-[11px] font-semibold tracking-wide sm:text-xs">
                  {wd.en}
                </div>
              )}
              {prefs.scriptMode !== 'en' && (
                <div
                  className={`font-odia font-medium ${
                    prefs.scriptMode === 'or'
                      ? 'text-xs sm:text-sm'
                      : 'text-[11px] opacity-85'
                  }`}
                >
                  {wd.or}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* 7-Column Date Grid */}
      <div className="grid grid-cols-7 divide-x divide-y divide-[#EDE6DA] dark:divide-[#2B2420]">
        {cells.map(({ date, iso, inCurrentMonth }) => {
          const isToday = iso === todayStr;
          const isSelected = iso === selectedDate;
          const isSunday = date.getDay() === 0;
          const dom = date.getDate();
          const odiaInfo = getOdiaDateInfo(date);
          const dayEvents = eventsByDate.get(iso) ?? [];
          const hasNote = Boolean(notesByDate[iso]?.trim());
          const hasHoliday = dayEvents.some((e) => e.isHoliday);

          // Show top 2 compact items inside the cell on desktop, remaining count
          const visibleEvents = dayEvents.slice(0, 2);
          const extraCount = dayEvents.length - visibleEvents.length;

          return (
            <button
              key={iso}
              type="button"
              onClick={() => onSelectDate(iso)}
              onDoubleClick={() => onDoubleClickDate(iso)}
              aria-label={`${date.toDateString()}, ${odiaInfo.monthEn} ${odiaInfo.day}`}
              aria-pressed={isSelected}
              className={`print-cell group relative flex min-h-[78px] flex-col justify-between p-1.5 text-left transition-colors focus-visible:z-10 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#B42318] cursor-pointer sm:min-h-[112px] sm:p-2 ${
                !inCurrentMonth
                  ? 'bg-[#FAF6EF] text-[#A89C8E] dark:bg-[#171311] dark:text-[#665A4F]'
                  : isSelected
                    ? 'bg-[#FDF4F2] dark:bg-[#2C1E1B]'
                    : 'bg-white hover:bg-[#FCF9F4] dark:bg-[#1D1815] dark:hover:bg-[#241E1A]'
              }`}
            >
              {/* Selected frame overlay */}
              {isSelected && (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 ring-2 ring-inset ring-[#B42318] dark:ring-[#F08C7D]"
                />
              )}

              {/* Top Row: Dual Date Numerals + Lunar/Sankranti Text */}
              <div className="flex w-full items-start justify-between gap-1">
                <div className="flex flex-wrap items-baseline gap-x-1 leading-none">
                  {/* Primary Numeral */}
                  {prefs.numeralMode !== 'or' && (
                    <span
                      className={`inline-flex h-6 min-w-6 items-center justify-center rounded-md px-1 text-xs font-semibold tabular-nums sm:h-7 sm:min-w-7 sm:text-sm ${
                        isToday
                          ? 'bg-[#B42318] text-white'
                          : (isSunday || hasHoliday) && inCurrentMonth
                            ? 'text-[#B42318] dark:text-[#F08C7D]'
                            : ''
                      }`}
                    >
                      {dom}
                    </span>
                  )}

                  {/* Odia Numeral */}
                  {prefs.numeralMode !== 'en' && (
                    <span
                      className={`font-odia tabular-nums ${
                        prefs.numeralMode === 'or'
                          ? `inline-flex h-6 min-w-6 items-center justify-center rounded-md px-1 text-xs font-semibold sm:h-7 sm:min-w-7 sm:text-sm ${
                              isToday
                                ? 'bg-[#B42318] text-white'
                                : (isSunday || hasHoliday) && inCurrentMonth
                                  ? 'text-[#B42318] dark:text-[#F08C7D]'
                                  : ''
                            }`
                          : 'text-[11px] font-medium text-[#7D7063] sm:text-xs dark:text-[#9D8F81]'
                      }`}
                    >
                      {toOdiaDigits(dom)}
                    </span>
                  )}
                </div>

                {/* Right quiet metadata: Odia solar day or Purnima/Amavasya */}
                {inCurrentMonth && (
                  <div className="hidden flex-col items-end text-right leading-tight sm:flex">
                    {prefs.showOdiaDayInCell && (
                      <span
                        className={`text-[10px] tabular-nums ${
                          odiaInfo.isSankranti
                            ? 'font-semibold text-[#9A6700] dark:text-[#E5B856]'
                            : 'text-[#8C7E6F] dark:text-[#8E8072]'
                        }`}
                      >
                        {odiaInfo.isSankranti
                          ? prefs.scriptMode === 'en'
                            ? `${odiaInfo.monthEn.slice(0, 3)} 1`
                            : `${odiaInfo.monthOr} ୧`
                          : prefs.scriptMode === 'en'
                            ? odiaInfo.day
                            : toOdiaDigits(odiaInfo.day)}
                      </span>
                    )}
                    {prefs.showLunarBadges && odiaInfo.isPurnima && (
                      <span className="text-[9px] font-medium text-[#9A6700] dark:text-[#E5B856]">
                        {prefs.scriptMode === 'en' ? 'Purnima' : 'ପୂର୍ଣ୍ଣିମା'}
                      </span>
                    )}
                    {prefs.showLunarBadges && odiaInfo.isAmavasya && (
                      <span className="text-[9px] font-medium text-[#52473E] dark:text-[#B8ACA0]">
                        {prefs.scriptMode === 'en' ? 'Amavasya' : 'ଅମାବାସ୍ୟା'}
                      </span>
                    )}
                    {prefs.showLunarBadges &&
                      odiaInfo.isEkadashi &&
                      !odiaInfo.isPurnima &&
                      !odiaInfo.isAmavasya && (
                        <span className="text-[9px] font-medium text-[#7A5200] opacity-80 dark:text-[#E5B856]">
                          {prefs.scriptMode === 'en' ? 'Ekadashi' : 'ଏକାଦଶୀ'}
                        </span>
                      )}
                  </div>
                )}
              </div>

              {/* Event Labels */}
              <div className="mt-1.5 flex w-full flex-col gap-1">
                {visibleEvents.map((ev) => (
                  <div
                    key={ev.id}
                    className={`w-full truncate rounded px-1.5 py-0.5 text-[10px] font-medium leading-snug sm:text-[11px] ${getEventAccentClass(
                      ev.category
                    )}`}
                    title={`${ev.titleEn} — ${ev.titleOr}`}
                  >
                    {prefs.scriptMode === 'or' ? (
                      <span className="font-odia">{ev.titleOr}</span>
                    ) : prefs.scriptMode === 'en' ? (
                      ev.titleEn
                    ) : (
                      <>
                        <span className="hidden sm:inline font-odia">
                          {ev.titleOr}
                        </span>
                        <span className="hidden md:inline opacity-60"> · </span>
                        <span className="sm:hidden">{ev.titleOr}</span>
                        <span className="hidden md:inline">{ev.titleEn}</span>
                      </>
                    )}
                  </div>
                ))}

                {(extraCount > 0 || hasNote) && (
                  <div className="flex items-center justify-between px-0.5 text-[10px] font-medium text-[#64594E] dark:text-[#A99C8E]">
                    <span>
                      {extraCount > 0
                        ? prefs.scriptMode === 'or'
                          ? `+${toOdiaDigits(extraCount)} ଅଧିକ`
                          : `+${extraCount} more`
                        : ''}
                    </span>
                    {hasNote && (
                      <span className="text-[#9A6700] dark:text-[#E5B856]">
                        {prefs.scriptMode === 'or' ? 'ଟିପ୍ପଣୀ' : 'Note'}
                      </span>
                    )}
                  </div>
                )}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
