import { Bookmark, Download, Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import type { CalendarEvent, CalendarPreferences, EventCategory } from '../types';
import {
  GREGORIAN_MONTHS,
  getCategoryLabel,
  getOdiaDateInfo,
  parseISODate,
  toOdiaDigits,
} from '../utils/odia';

interface FestivalsViewProps {
  year: number;
  events: CalendarEvent[];
  bookmarks: string[];
  prefs: CalendarPreferences;
  onChangeYear: (y: number) => void;
  onJumpToDate: (iso: string) => void;
  onToggleBookmark: (eventId: string) => void;
}

const RATH_IMG = '/src/assets/images/fest_jagannath_rath_1797996445043.jpg';
const BOITA_IMG = '/src/assets/images/fest_boita_diya_1797996446536.jpg';

export function FestivalsView({
  year,
  events,
  bookmarks,
  prefs,
  onChangeYear,
  onJumpToDate,
  onToggleBookmark,
}: FestivalsViewProps) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<EventCategory | 'all' | 'saved'>('all');
  const [monthFilter, setMonthFilter] = useState<number | 'all'>('all');

  const filteredEvents = useMemo(() => {
    const q = query.trim().toLowerCase();
    return events.filter((ev) => {
      if (category === 'saved' && !bookmarks.includes(ev.id)) return false;
      if (category !== 'all' && category !== 'saved' && ev.category !== category) {
        return false;
      }
      if (monthFilter !== 'all') {
        const m = Number(ev.date.split('-')[1]) - 1;
        if (m !== monthFilter) return false;
      }
      if (!q) return true;
      return (
        ev.titleEn.toLowerCase().includes(q) ||
        ev.titleOr.toLowerCase().includes(q) ||
        (ev.descEn && ev.descEn.toLowerCase().includes(q)) ||
        (ev.descOr && ev.descOr.toLowerCase().includes(q))
      );
    });
  }, [events, query, category, monthFilter, bookmarks]);

  const handleExportCSV = () => {
    const headers = ['Date', 'Odia Month', 'Title (EN)', 'Title (OR)', 'Category', 'Holiday'];
    const rows = filteredEvents.map((ev) => {
      const o = getOdiaDateInfo(parseISODate(ev.date));
      return [
        ev.date,
        `${o.monthEn} ${o.day}`,
        `"${ev.titleEn.replace(/"/g, '""')}"`,
        `"${ev.titleOr.replace(/"/g, '""')}"`,
        ev.category,
        ev.isHoliday ? 'Yes' : 'No',
      ].join(',');
    });
    const csv = [headers.join(','), ...rows].join('\n');
    const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `odia-festivals-${year}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // Pick spotlight cards for the selected year
  const rathEvent = events.find((e) => e.titleEn.toLowerCase().includes('rath yatra'));
  const kartikaEvent = events.find((e) => e.titleEn.toLowerCase().includes('kartika purnima'));

  return (
    <div className="space-y-8">
      {/* Page Title & Year Control */}
      <div className="flex flex-col gap-4 border-b border-[#E5DDD0] pb-5 dark:border-[#2E2723] sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-display text-3xl font-semibold tracking-tight text-[#1F1916] dark:text-[#F4ECE1] sm:text-4xl">
            {prefs.scriptMode === 'or'
              ? `ପର୍ବପର୍ବାଣୀ ସୂଚୀ ${toOdiaDigits(year)}`
              : `Festivals & Events ${year}`}
          </h1>
          {prefs.scriptMode !== 'or' && (
            <p className="mt-1 font-odia text-lg text-[#B42318] dark:text-[#F08C7D]">
              ଓଡ଼ିଆ ଓ ଭାରତୀୟ ପର୍ବପର୍ବାଣୀ ସୂଚୀ ({toOdiaDigits(year)})
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-lg border border-[#E5DDD0] bg-[#F3EDE2] p-0.5 dark:border-[#332B26] dark:bg-[#231D1A]">
            {[2025, 2026, 2027].map((y) => (
              <button
                key={y}
                type="button"
                onClick={() => onChangeYear(y)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium tabular-nums cursor-pointer transition-colors ${
                  year === y
                    ? 'bg-white text-[#1F1916] shadow-xs dark:bg-[#3A312C] dark:text-[#F4ECE1]'
                    : 'text-[#64594E] hover:text-[#1F1916] dark:text-[#B8ACA0]'
                }`}
              >
                {prefs.scriptMode === 'or' ? toOdiaDigits(y) : y}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={handleExportCSV}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5DDD0] bg-white px-3 py-1.5 text-xs font-medium text-[#1F1916] hover:bg-[#F3EDE2] cursor-pointer dark:border-[#332B26] dark:bg-[#231D1A] dark:text-[#F4ECE1] dark:hover:bg-[#332B26]"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Export CSV</span>
          </button>
        </div>
      </div>

      {/* Editorial Feature Pair (Rath Yatra & Kartika Purnima) */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <button
          type="button"
          onClick={() => rathEvent && onJumpToDate(rathEvent.date)}
          className="group overflow-hidden rounded-xl border border-[#E5DDD0] bg-white text-left transition-colors hover:border-[#B42318]/50 cursor-pointer dark:border-[#2E2723] dark:bg-[#1D1815]"
        >
          <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#F1EAE0] dark:bg-[#26201C]">
            <img
              src={RATH_IMG}
              alt="Traditional Pattachitra illustration of Puri Jagannath Rath Yatra"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
          </div>
          <div className="p-5">
            <div className="text-xs text-[#9A6700] dark:text-[#E5B856]">
              <span>Ashadha Shukla Dwitiya</span>
              {rathEvent && (
                <>
                  <span className="mx-1.5" aria-hidden="true">·</span>
                  <span className="tabular-nums">{rathEvent.date}</span>
                </>
              )}
            </div>
            <h2 className="mt-1 font-display text-xl font-semibold text-[#1F1916] dark:text-[#F4ECE1]">
              Rath Yatra · <span className="font-odia text-[#B42318] dark:text-[#F08C7D]">ରଥଯାତ୍ରା</span>
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-[#5C5147] dark:text-[#B8ACA0]">
              Grand annual chariot journey of Lord Jagannath, Balabhadra, and Devi Subhadra in Puri.
            </p>
          </div>
        </button>

        <button
          type="button"
          onClick={() => kartikaEvent && onJumpToDate(kartikaEvent.date)}
          className="group overflow-hidden rounded-xl border border-[#E5DDD0] bg-white text-left transition-colors hover:border-[#B42318]/50 cursor-pointer dark:border-[#2E2723] dark:bg-[#1D1815]"
        >
          <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#F1EAE0] dark:bg-[#26201C]">
            <img
              src={BOITA_IMG}
              alt="Illustration of Odia Kartika Purnima Boita Bandana floating lamps"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
          </div>
          <div className="p-5">
            <div className="text-xs text-[#9A6700] dark:text-[#E5B856]">
              <span>Kartika Purnima</span>
              {kartikaEvent && (
                <>
                  <span className="mx-1.5" aria-hidden="true">·</span>
                  <span className="tabular-nums">{kartikaEvent.date}</span>
                </>
              )}
            </div>
            <h2 className="mt-1 font-display text-xl font-semibold text-[#1F1916] dark:text-[#F4ECE1]">
              Boita Bandana · <span className="font-odia text-[#B42318] dark:text-[#F08C7D]">ବୋଇତ ବନ୍ଦାଣ</span>
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-[#5C5147] dark:text-[#B8ACA0]">
              Dawn floating of miniature boats and earthen lamps celebrating Odisha’s maritime heritage.
            </p>
          </div>
        </button>
      </div>

      {/* Search & Filters */}
      <div className="flex flex-col gap-3 rounded-xl border border-[#E5DDD0] bg-white p-4 dark:border-[#2E2723] dark:bg-[#1D1815] md:flex-row md:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#8C7E6F]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search in English or Odia (e.g. Rath, ରଥ, Diwali, ନୂଆଖାଇ)..."
            className="w-full rounded-lg border border-[#E5DDD0] bg-[#FAF7F1] py-2 pr-3 pl-9 text-sm text-[#1F1916] placeholder-[#8C7E6F] focus:border-[#B42318] focus:bg-white focus:outline-none dark:border-[#332B26] dark:bg-[#161210] dark:text-[#F4ECE1]"
          />
        </div>

        <select
          aria-label="Filter by month"
          value={monthFilter}
          onChange={(e) =>
            setMonthFilter(e.target.value === 'all' ? 'all' : Number(e.target.value))
          }
          className="rounded-lg border border-[#E5DDD0] bg-[#FAF7F1] px-3 py-2 text-xs font-medium text-[#1F1916] focus:border-[#B42318] focus:outline-none cursor-pointer dark:border-[#332B26] dark:bg-[#161210] dark:text-[#F4ECE1]"
        >
          <option value="all">All Months · ସବୁ ମାସ</option>
          {GREGORIAN_MONTHS.map((m, idx) => (
            <option key={m.en} value={idx}>
              {m.en} · {m.or}
            </option>
          ))}
        </select>

        <select
          aria-label="Filter by category"
          value={category}
          onChange={(e) => setCategory(e.target.value as typeof category)}
          className="rounded-lg border border-[#E5DDD0] bg-[#FAF7F1] px-3 py-2 text-xs font-medium text-[#1F1916] focus:border-[#B42318] focus:outline-none cursor-pointer dark:border-[#332B26] dark:bg-[#161210] dark:text-[#F4ECE1]"
        >
          <option value="all">All Categories · ସବୁ</option>
          <option value="odia">Odia Festivals · ଓଡ଼ିଆ ପର୍ବ</option>
          <option value="indian">Indian Festivals · ଭାରତୀୟ ପର୍ବ</option>
          <option value="holiday">Public Holidays · ଛୁଟିଦିନ</option>
          <option value="panjika">Sankranti & Brata · ପଞ୍ଜିକା</option>
          <option value="saved">Bookmarked · ସଞ୍ଚିତ</option>
        </select>
      </div>

      {/* Results List */}
      <div className="overflow-hidden rounded-xl border border-[#E5DDD0] bg-white dark:border-[#2E2723] dark:bg-[#1D1815]">
        {filteredEvents.length === 0 ? (
          <div className="py-12 px-6 text-center text-sm text-[#6E6256] dark:text-[#A99C8E]">
            No festivals match your search filter.
          </div>
        ) : (
          <ul className="divide-y divide-[#EDE6DA] dark:divide-[#2B2420]">
            {filteredEvents.map((ev) => {
              const d = parseISODate(ev.date);
              const gMonth = GREGORIAN_MONTHS[d.getMonth()];
              const odia = getOdiaDateInfo(d);
              const cat = getCategoryLabel(ev.category);
              const saved = bookmarks.includes(ev.id);

              return (
                <li
                  key={ev.id}
                  className="flex flex-col gap-3 p-4 transition-colors hover:bg-[#FCF9F4] dark:hover:bg-[#241E1A] sm:flex-row sm:items-center sm:justify-between sm:px-5"
                >
                  <button
                    type="button"
                    onClick={() => onJumpToDate(ev.date)}
                    className="flex flex-1 items-start gap-4 text-left cursor-pointer"
                  >
                    {/* Dual Date Column */}
                    <div className="w-20 shrink-0 border-r border-[#EDE6DA] pr-3 text-center dark:border-[#2E2723]">
                      <div className="text-xl font-semibold tabular-nums leading-none text-[#1F1916] dark:text-[#F4ECE1]">
                        {d.getDate()}
                      </div>
                      <div className="font-odia text-xs font-medium text-[#B42318] dark:text-[#F08C7D]">
                        {toOdiaDigits(d.getDate())}
                      </div>
                      <div className="mt-1 text-[10px] font-medium uppercase tracking-wide text-[#64594E] dark:text-[#A99C8E]">
                        {gMonth.en.slice(0, 3)} · {gMonth.or}
                      </div>
                    </div>

                    {/* Bilingual Event Details */}
                    <div className="min-w-0 flex-1 space-y-0.5">
                      <div className="flex flex-wrap items-center gap-x-2 text-[11px] text-[#64594E] dark:text-[#A99C8E]">
                        <span className="font-medium text-[#9A6700] dark:text-[#E5B856]">
                          {odia.monthEn} {odia.day} · {odia.monthOr} {toOdiaDigits(odia.day)}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{prefs.scriptMode === 'or' ? cat.or : cat.en}</span>
                        {ev.isHoliday && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="text-[#B42318] dark:text-[#F08C7D]">
                              Holiday · ଛୁଟି
                            </span>
                          </>
                        )}
                      </div>

                      <h3 className="text-base font-semibold text-[#1F1916] dark:text-[#F4ECE1]">
                        {ev.titleEn}
                        <span className="mx-2 font-normal text-[#C8BCAE] dark:text-[#4D423A]">
                          /
                        </span>
                        <span className="font-odia text-[#B42318] dark:text-[#F08C7D]">
                          {ev.titleOr}
                        </span>
                      </h3>

                      {(ev.descEn || ev.descOr) && (
                        <p className="line-clamp-1 text-xs text-[#5C5147] dark:text-[#B8ACA0]">
                          {prefs.scriptMode === 'or' ? ev.descOr || ev.descEn : ev.descEn || ev.descOr}
                        </p>
                      )}
                    </div>
                  </button>

                  <div className="flex items-center justify-end gap-2 sm:shrink-0">
                    <button
                      type="button"
                      onClick={() => onToggleBookmark(ev.id)}
                      aria-label={saved ? 'Remove bookmark' : 'Save festival'}
                      className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-medium cursor-pointer transition-colors ${
                        saved
                          ? 'bg-[#9A6700]/10 text-[#9A6700] dark:text-[#E5B856]'
                          : 'text-[#64594E] hover:bg-[#F3EDE2] dark:text-[#A99C8E] dark:hover:bg-[#332B26]'
                      }`}
                    >
                      <Bookmark
                        className="h-3.5 w-3.5"
                        fill={saved ? 'currentColor' : 'none'}
                      />
                      <span>{saved ? 'Saved' : 'Save'}</span>
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}
