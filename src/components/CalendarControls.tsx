import {
  ChevronLeft,
  ChevronRight,
  Moon,
  Printer,
  SlidersHorizontal,
  Sun,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import type { CalendarPreferences, EventCategory, ScriptMode } from '../types';
import {
  GREGORIAN_MONTHS,
  getMonthOdiaSpan,
  getOdiaDateInfo,
  toOdiaDigits,
} from '../utils/odia';

interface CalendarControlsProps {
  year: number;
  month: number; // 0..11
  onPrevMonth: () => void;
  onNextMonth: () => void;
  onJumpTo: (year: number, month: number) => void;
  onGoToday: () => void;
  activeCategory: EventCategory | 'all';
  onSelectCategory: (cat: EventCategory | 'all') => void;
  prefs: CalendarPreferences;
  onUpdatePrefs: (patch: Partial<CalendarPreferences>) => void;
}

const CATEGORIES: { id: EventCategory | 'all'; en: string; or: string }[] = [
  { id: 'all', en: 'All Events', or: 'ସବୁ' },
  { id: 'odia', en: 'Odia Festivals', or: 'ଓଡ଼ିଆ ପର୍ବ' },
  { id: 'indian', en: 'Indian Festivals', or: 'ଭାରତୀୟ ପର୍ବ' },
  { id: 'panjika', en: 'Sankranti & Brata', or: 'ସଂକ୍ରାନ୍ତି ଓ ବ୍ରତ' },
  { id: 'holiday', en: 'Holidays', or: 'ଛୁଟିଦିନ' },
  { id: 'custom', en: 'My Events', or: 'ମୋ କାର୍ଯ୍ୟକ୍ରମ' },
];

const SCRIPT_MODES: { id: ScriptMode; label: string }[] = [
  { id: 'both', label: 'EN + ଓଡ଼ିଆ' },
  { id: 'or', label: 'ଓଡ଼ିଆ' },
  { id: 'en', label: 'English' },
];

const SELECTABLE_YEARS = [2024, 2025, 2026, 2027, 2028, 2029, 2030];

export function CalendarControls({
  year,
  month,
  onPrevMonth,
  onNextMonth,
  onJumpTo,
  onGoToday,
  activeCategory,
  onSelectCategory,
  prefs,
  onUpdatePrefs,
}: CalendarControlsProps) {
  const [settingsOpen, setSettingsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setSettingsOpen(false);
      }
    }
    if (settingsOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [settingsOpen]);

  const gMonth = GREGORIAN_MONTHS[month];
  const odiaSpan = getMonthOdiaSpan(year, month);
  const midInfo = getOdiaDateInfo(new Date(year, month, 15));

  return (
    <div className="mb-6 space-y-4">
      {/* Row 1: Prominent Bilingual Month Header + Month Navigation + Display Controls */}
      <div className="flex flex-col gap-4 border-b border-[#E5DDD0] pb-4 dark:border-[#2E2723] lg:flex-row lg:items-end lg:justify-between">
        {/* Left: Month Title & Odia Solar Span */}
        <div className="space-y-1">
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            {prefs.scriptMode !== 'or' && (
              <h1 className="font-display text-3xl font-semibold tracking-tight text-[#1F1916] dark:text-[#F4ECE1] sm:text-4xl">
                {gMonth.en}{' '}
                <span className="tabular-nums font-normal text-[#64594E] dark:text-[#B8ACA0]">
                  {year}
                </span>
              </h1>
            )}
            {prefs.scriptMode === 'both' && (
              <span
                aria-hidden="true"
                className="text-xl font-light text-[#C8BCAE] dark:text-[#4D423A]"
              >
                /
              </span>
            )}
            {prefs.scriptMode !== 'en' && (
              <h2
                className={`font-odia-serif font-semibold text-[#B42318] dark:text-[#F08C7D] ${
                  prefs.scriptMode === 'or'
                    ? 'text-3xl sm:text-4xl'
                    : 'text-2xl sm:text-3xl'
                }`}
              >
                {gMonth.or}{' '}
                <span className="tabular-nums font-normal">
                  {toOdiaDigits(year)}
                </span>
              </h2>
            )}
          </div>

          {/* Unboxed Panjika Metadata Line (Zero-Pill Discipline) */}
          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-sm text-[#64594E] dark:text-[#B8ACA0]">
            <span className="font-medium text-[#9A6700] dark:text-[#E5B856]">
              {prefs.scriptMode === 'or'
                ? odiaSpan.or
                : prefs.scriptMode === 'en'
                  ? odiaSpan.en
                  : `${odiaSpan.en} (${odiaSpan.or})`}
            </span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">
              {prefs.scriptMode === 'or'
                ? `ସନ ${toOdiaDigits(midInfo.odiaYear)}`
                : prefs.scriptMode === 'en'
                  ? `Odia San ${midInfo.odiaYear}`
                  : `Odia San ${midInfo.odiaYear} / ସନ ${toOdiaDigits(midInfo.odiaYear)}`}
            </span>
            <span aria-hidden="true">·</span>
            <span>
              {prefs.scriptMode === 'or' ? midInfo.rituOr : midInfo.rituEn}
            </span>
          </div>
        </div>

        {/* Right: Workspace Controls */}
        <div className="no-print flex flex-wrap items-center gap-2">
          {/* Script Mode Segmented Switch */}
          <div
            role="group"
            aria-label="Language display mode"
            className="inline-flex items-center rounded-lg border border-[#E5DDD0] bg-[#F3EDE2] p-0.5 dark:border-[#332B26] dark:bg-[#231D1A]"
          >
            {SCRIPT_MODES.map((m) => {
              const active = prefs.scriptMode === m.id;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => onUpdatePrefs({ scriptMode: m.id })}
                  className={`rounded-md px-2.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    active
                      ? 'bg-white text-[#1F1916] shadow-xs dark:bg-[#3A312C] dark:text-[#F4ECE1]'
                      : 'text-[#64594E] hover:text-[#1F1916] dark:text-[#B8ACA0] dark:hover:text-[#F4ECE1]'
                  }`}
                >
                  {m.label}
                </button>
              );
            })}
          </div>

          {/* Month & Year Jump Selects */}
          <div className="inline-flex items-center gap-1 rounded-lg border border-[#E5DDD0] bg-white px-1 py-0.5 dark:border-[#332B26] dark:bg-[#231D1A]">
            <button
              type="button"
              onClick={onPrevMonth}
              aria-label="Previous month"
              className="rounded-md p-1.5 text-[#5C5147] transition-colors hover:bg-[#F3EDE2] hover:text-[#1F1916] cursor-pointer dark:text-[#B8ACA0] dark:hover:bg-[#332B26] dark:hover:text-[#F4ECE1]"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            <select
              aria-label="Select month"
              value={month}
              onChange={(e) => onJumpTo(year, Number(e.target.value))}
              className="bg-transparent px-1 py-1 text-xs font-medium text-[#1F1916] focus:outline-none cursor-pointer dark:text-[#F4ECE1]"
            >
              {GREGORIAN_MONTHS.map((m, idx) => (
                <option
                  key={m.en}
                  value={idx}
                  className="bg-white text-[#1F1916] dark:bg-[#231D1A] dark:text-[#F4ECE1]"
                >
                  {prefs.scriptMode === 'or'
                    ? m.or
                    : prefs.scriptMode === 'en'
                      ? m.en
                      : `${m.en} · ${m.or}`}
                </option>
              ))}
            </select>

            <select
              aria-label="Select year"
              value={year}
              onChange={(e) => onJumpTo(Number(e.target.value), month)}
              className="bg-transparent px-1 py-1 text-xs font-medium tabular-nums text-[#1F1916] focus:outline-none cursor-pointer dark:text-[#F4ECE1]"
            >
              {SELECTABLE_YEARS.includes(year) ? null : (
                <option
                  value={year}
                  className="bg-white text-[#1F1916] dark:bg-[#231D1A] dark:text-[#F4ECE1]"
                >
                  {year}
                </option>
              )}
              {SELECTABLE_YEARS.map((y) => (
                <option
                  key={y}
                  value={y}
                  className="bg-white text-[#1F1916] dark:bg-[#231D1A] dark:text-[#F4ECE1]"
                >
                  {prefs.scriptMode === 'or' ? toOdiaDigits(y) : y}
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={onNextMonth}
              aria-label="Next month"
              className="rounded-md p-1.5 text-[#5C5147] transition-colors hover:bg-[#F3EDE2] hover:text-[#1F1916] cursor-pointer dark:text-[#B8ACA0] dark:hover:bg-[#332B26] dark:hover:text-[#F4ECE1]"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

          <button
            type="button"
            onClick={onGoToday}
            className="rounded-lg border border-[#E5DDD0] bg-white px-3 py-1.5 text-xs font-medium text-[#1F1916] transition-colors hover:bg-[#F3EDE2] whitespace-nowrap shrink-0 cursor-pointer dark:border-[#332B26] dark:bg-[#231D1A] dark:text-[#F4ECE1] dark:hover:bg-[#332B26]"
          >
            {prefs.scriptMode === 'or'
              ? 'ଆଜି'
              : prefs.scriptMode === 'en'
                ? 'Today'
                : 'Today / ଆଜି'}
          </button>

          {/* Controls Popover */}
          <div className="relative" ref={menuRef}>
            <button
              type="button"
              onClick={() => setSettingsOpen((o) => !o)}
              aria-expanded={settingsOpen}
              aria-label="Calendar display controls"
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                settingsOpen
                  ? 'border-[#B42318] bg-[#B42318]/5 text-[#B42318] dark:border-[#F08C7D] dark:text-[#F08C7D]'
                  : 'border-[#E5DDD0] bg-white text-[#1F1916] hover:bg-[#F3EDE2] dark:border-[#332B26] dark:bg-[#231D1A] dark:text-[#F4ECE1] dark:hover:bg-[#332B26]'
              }`}
            >
              <SlidersHorizontal className="h-3.5 w-3.5" />
              <span>{prefs.scriptMode === 'or' ? 'ନିୟନ୍ତ୍ରଣ' : 'Controls'}</span>
            </button>

            {settingsOpen && (
              <div className="absolute right-0 z-40 mt-2 w-72 rounded-xl border border-[#E5DDD0] bg-white p-4 shadow-lg dark:border-[#332B26] dark:bg-[#211C19]">
                <div className="space-y-4 text-xs">
                  {/* Numeral Style */}
                  <div>
                    <div className="mb-1.5 font-semibold text-[#1F1916] dark:text-[#F4ECE1]">
                      Date Numerals · ତାରିଖ ସଂଖ୍ୟା
                    </div>
                    <div className="grid grid-cols-3 gap-1 rounded-lg bg-[#F3EDE2] p-0.5 dark:bg-[#161210]">
                      {(
                        [
                          { id: 'both', label: '22 · ୨୨' },
                          { id: 'en', label: '22' },
                          { id: 'or', label: '୨୨' },
                        ] as const
                      ).map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => onUpdatePrefs({ numeralMode: opt.id })}
                          className={`rounded-md py-1.5 font-medium tabular-nums cursor-pointer transition-colors ${
                            prefs.numeralMode === opt.id
                              ? 'bg-white text-[#1F1916] shadow-xs dark:bg-[#332B26] dark:text-[#F4ECE1]'
                              : 'text-[#64594E] hover:text-[#1F1916] dark:text-[#B8ACA0]'
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Week Start */}
                  <div>
                    <div className="mb-1.5 font-semibold text-[#1F1916] dark:text-[#F4ECE1]">
                      Week Starts On · ସପ୍ତାହ ଆରମ୍ଭ
                    </div>
                    <div className="grid grid-cols-2 gap-1 rounded-lg bg-[#F3EDE2] p-0.5 dark:bg-[#161210]">
                      <button
                        type="button"
                        onClick={() => onUpdatePrefs({ weekStart: 0 })}
                        className={`rounded-md py-1.5 font-medium cursor-pointer transition-colors ${
                          prefs.weekStart === 0
                            ? 'bg-white text-[#1F1916] shadow-xs dark:bg-[#332B26] dark:text-[#F4ECE1]'
                            : 'text-[#64594E] hover:text-[#1F1916] dark:text-[#B8ACA0]'
                        }`}
                      >
                        Sunday · ରବି
                      </button>
                      <button
                        type="button"
                        onClick={() => onUpdatePrefs({ weekStart: 1 })}
                        className={`rounded-md py-1.5 font-medium cursor-pointer transition-colors ${
                          prefs.weekStart === 1
                            ? 'bg-white text-[#1F1916] shadow-xs dark:bg-[#332B26] dark:text-[#F4ECE1]'
                            : 'text-[#64594E] hover:text-[#1F1916] dark:text-[#B8ACA0]'
                        }`}
                      >
                        Monday · ସୋମ
                      </button>
                    </div>
                  </div>

                  {/* Layer Visibility Toggles */}
                  <div className="space-y-2 border-t border-[#E5DDD0] pt-3 dark:border-[#332B26]">
                    <div className="font-semibold text-[#1F1916] dark:text-[#F4ECE1]">
                      Show on Calendar · ଦେଖାନ୍ତୁ
                    </div>
                    {[
                      {
                        key: 'showOdiaDayInCell' as const,
                        label: 'Odia Solar Day · ଓଡ଼ିଆ ଦିନ',
                      },
                      {
                        key: 'showLunarBadges' as const,
                        label: 'Purnima / Amavasya / Ekadashi',
                      },
                      {
                        key: 'showPanjikaObservances' as const,
                        label: 'Sankranti & Brata · ସଂକ୍ରାନ୍ତି',
                      },
                      {
                        key: 'showIndianFestivals' as const,
                        label: 'Indian Festivals · ଭାରତୀୟ ପର୍ବ',
                      },
                      {
                        key: 'showHolidays' as const,
                        label: 'Public Holidays · ସରକାରୀ ଛୁଟି',
                      },
                    ].map((item) => (
                      <label
                        key={item.key}
                        className="flex cursor-pointer items-center justify-between py-0.5 text-[#3F3731] dark:text-[#DDD3C7]"
                      >
                        <span>{item.label}</span>
                        <input
                          type="checkbox"
                          checked={prefs[item.key]}
                          onChange={(e) =>
                            onUpdatePrefs({ [item.key]: e.target.checked })
                          }
                          className="h-4 w-4 rounded accent-[#B42318] cursor-pointer"
                        />
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Theme Toggle */}
          <button
            type="button"
            onClick={() => onUpdatePrefs({ darkMode: !prefs.darkMode })}
            aria-label={
              prefs.darkMode ? 'Switch to light theme' : 'Switch to dark theme'
            }
            className="rounded-lg border border-[#E5DDD0] bg-white p-1.5 text-[#5C5147] transition-colors hover:bg-[#F3EDE2] hover:text-[#1F1916] cursor-pointer dark:border-[#332B26] dark:bg-[#231D1A] dark:text-[#B8ACA0] dark:hover:bg-[#332B26] dark:hover:text-[#F4ECE1]"
          >
            {prefs.darkMode ? (
              <Sun className="h-4 w-4" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
          </button>

          {/* Print Button */}
          <button
            type="button"
            onClick={() => window.print()}
            aria-label="Print calendar"
            className="rounded-lg border border-[#E5DDD0] bg-white p-1.5 text-[#5C5147] transition-colors hover:bg-[#F3EDE2] hover:text-[#1F1916] cursor-pointer dark:border-[#332B26] dark:bg-[#231D1A] dark:text-[#B8ACA0] dark:hover:bg-[#332B26] dark:hover:text-[#F4ECE1]"
          >
            <Printer className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Row 2: Interactive Category Filter Bar */}
      <div className="no-print flex flex-wrap items-center justify-between gap-3">
        <div
          role="tablist"
          aria-label="Filter calendar events"
          className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0"
        >
          {CATEGORIES.map((cat) => {
            const active = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => onSelectCategory(cat.id)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#1F1916] text-[#FBF8F2] dark:bg-[#F4ECE1] dark:text-[#161210]'
                    : 'bg-[#F1EAE0] text-[#53483F] hover:bg-[#E7DDD0] hover:text-[#1F1916] dark:bg-[#231D1A] dark:text-[#C5B9AC] dark:hover:bg-[#332B26]'
                }`}
              >
                {prefs.scriptMode === 'or'
                  ? cat.or
                  : prefs.scriptMode === 'en'
                    ? cat.en
                    : `${cat.en} · ${cat.or}`}
              </button>
            );
          })}
        </div>

        {/* Quiet Legend with Text Labels (Never Hue-Only) */}
        <div className="hidden xl:flex items-center gap-4 text-[11px] text-[#64594E] dark:text-[#A99C8E]">
          <span className="text-[#B42318] dark:text-[#F08C7D]">■ Odia</span>
          <span className="text-[#1E3A5F] dark:text-[#8FB4E8]">■ Indian</span>
          <span className="text-[#9A6700] dark:text-[#E5B856]">■ Panjika</span>
          <span className="text-[#166534] dark:text-[#7CD4A0]">■ Custom</span>
        </div>
      </div>
    </div>
  );
}
