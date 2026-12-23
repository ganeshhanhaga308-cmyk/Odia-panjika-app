import {
  Bookmark,
  Pencil,
  Plus,
  Trash2,
} from 'lucide-react';
import type { CalendarEvent, CalendarPreferences } from '../types';
import {
  getCategoryLabel,
  getFormattedFullDate,
  getOdiaDateInfo,
  parseISODate,
  toOdiaDigits,
} from '../utils/odia';
import { MoonIcon } from './MoonIcon';

interface DayDetailPanelProps {
  selectedDate: string;
  todayStr: string;
  events: CalendarEvent[];
  bookmarks: string[];
  note: string;
  prefs: CalendarPreferences;
  onToggleBookmark: (eventId: string) => void;
  onSaveNote: (iso: string, note: string) => void;
  onAddEventForDate: (iso: string) => void;
  onEditEvent: (ev: CalendarEvent) => void;
  onDeleteEvent: (eventId: string) => void;
}

export function DayDetailPanel({
  selectedDate,
  todayStr,
  events,
  bookmarks,
  note,
  prefs,
  onToggleBookmark,
  onSaveNote,
  onAddEventForDate,
  onEditEvent,
  onDeleteEvent,
}: DayDetailPanelProps) {
  const dateObj = parseISODate(selectedDate);
  const fullDate = getFormattedFullDate(dateObj, prefs.numeralMode);
  const odia = getOdiaDateInfo(dateObj);
  const isToday = selectedDate === todayStr;

  return (
    <aside className="rounded-xl border border-[#E5DDD0] bg-white p-5 dark:border-[#2E2723] dark:bg-[#1D1815]">
      {/* Top Date Header */}
      <div className="border-b border-[#EDE6DA] pb-4 dark:border-[#2E2723]">
        <div className="flex items-center justify-between gap-2 text-xs text-[#64594E] dark:text-[#B8ACA0]">
          <span className="font-medium uppercase tracking-wider">
            {isToday
              ? prefs.scriptMode === 'or'
                ? 'ଆଜିର ପଞ୍ଜିକା'
                : 'Today · ଆଜି'
              : prefs.scriptMode === 'or'
                ? 'ଚୟନିତ ଦିବସ'
                : 'Selected Day'}
          </span>
          <span className="tabular-nums text-[#9A6700] dark:text-[#E5B856]">
            {prefs.scriptMode === 'or'
              ? `ସନ ${toOdiaDigits(odia.odiaYear)}`
              : `Odia San ${odia.odiaYear}`}
          </span>
        </div>

        <div className="mt-2 space-y-1">
          {prefs.scriptMode !== 'or' && (
            <h2 className="font-display text-2xl font-semibold leading-tight text-[#1F1916] dark:text-[#F4ECE1]">
              {fullDate.en}
            </h2>
          )}
          {prefs.scriptMode !== 'en' && (
            <p
              className={`font-odia-serif font-semibold text-[#B42318] dark:text-[#F08C7D] ${
                prefs.scriptMode === 'or' ? 'text-2xl' : 'text-lg'
              }`}
            >
              {fullDate.or}
            </p>
          )}
        </div>
      </div>

      {/* Compact Odia Panjika Summary (Hairline rows, no nested card boxes) */}
      <dl className="divide-y divide-[#F0EAE0] py-2 text-sm dark:divide-[#2B2420]">
        <div className="flex items-center justify-between gap-3 py-2.5">
          <dt className="text-xs text-[#64594E] dark:text-[#A99C8E]">
            Odia Month · ଓଡ଼ିଆ ମାସ
          </dt>
          <dd className="text-right font-medium text-[#1F1916] dark:text-[#F4ECE1]">
            <span className="tabular-nums">
              {odia.monthEn} {odia.day}
            </span>
            <span className="mx-1.5 text-[#C8BCAE] dark:text-[#4D423A]">·</span>
            <span className="font-odia text-[#9A6700] dark:text-[#E5B856]">
              {odia.monthOr} {toOdiaDigits(odia.day)}
            </span>
          </dd>
        </div>

        <div className="flex items-center justify-between gap-3 py-2.5">
          <dt className="text-xs text-[#64594E] dark:text-[#A99C8E]">
            Tithi · ତିଥି
          </dt>
          <dd className="flex items-center gap-2 text-right font-medium text-[#1F1916] dark:text-[#F4ECE1]">
            <MoonIcon fraction={odia.moonFraction} size={16} />
            <span>
              {prefs.scriptMode === 'or'
                ? odia.tithiOr
                : prefs.scriptMode === 'en'
                  ? odia.tithiEn
                  : `${odia.tithiEn} · ${odia.tithiOr}`}
            </span>
          </dd>
        </div>

        <div className="flex items-center justify-between gap-3 py-2.5">
          <dt className="text-xs text-[#64594E] dark:text-[#A99C8E]">
            Paksha · ପକ୍ଷ
          </dt>
          <dd className="text-right font-medium text-[#1F1916] dark:text-[#F4ECE1]">
            {prefs.scriptMode === 'or'
              ? odia.pakshaOr
              : prefs.scriptMode === 'en'
                ? odia.pakshaEn
                : `${odia.pakshaEn} · ${odia.pakshaOr}`}
          </dd>
        </div>

        <div className="flex items-center justify-between gap-3 py-2.5">
          <dt className="text-xs text-[#64594E] dark:text-[#A99C8E]">
            Season · ଋତୁ
          </dt>
          <dd className="text-right font-medium text-[#1F1916] dark:text-[#F4ECE1]">
            {prefs.scriptMode === 'or'
              ? odia.rituOr
              : prefs.scriptMode === 'en'
                ? odia.rituEn
                : `${odia.rituEn.split(' ')[0]} · ${odia.rituOr}`}
          </dd>
        </div>
      </dl>

      {/* Events List for Selected Date */}
      <div className="mt-2 border-t border-[#EDE6DA] pt-4 dark:border-[#2E2723]">
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-sm font-semibold text-[#1F1916] dark:text-[#F4ECE1]">
            {prefs.scriptMode === 'or'
              ? `ପର୍ବ ଓ କାର୍ଯ୍ୟକ୍ରମ (${toOdiaDigits(events.length)})`
              : `Events & Festivals (${events.length})`}
          </h3>
          <button
            type="button"
            onClick={() => onAddEventForDate(selectedDate)}
            className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium text-[#B42318] transition-colors hover:bg-[#B42318]/10 cursor-pointer dark:text-[#F08C7D] dark:hover:bg-[#F08C7D]/15"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>{prefs.scriptMode === 'or' ? 'ଯୋଡନ୍ତୁ' : 'Add'}</span>
          </button>
        </div>

        {events.length === 0 ? (
          <div className="rounded-lg border border-dashed border-[#DFD6C7] py-6 px-4 text-center text-xs text-[#6E6256] dark:border-[#3A312C] dark:text-[#9D8F81]">
            <p>
              {prefs.scriptMode === 'or'
                ? 'ଏହି ଦିନରେ କୌଣସି ପ୍ରମୁଖ ପର୍ବ ନାହିଁ।'
                : 'No major festivals listed for this date.'}
            </p>
            <button
              type="button"
              onClick={() => onAddEventForDate(selectedDate)}
              className="mt-2 font-medium text-[#B42318] hover:underline cursor-pointer dark:text-[#F08C7D]"
            >
              {prefs.scriptMode === 'or'
                ? 'ନୂଆ କାର୍ଯ୍ୟକ୍ରମ ଯୋଡନ୍ତୁ'
                : 'Add a personal event'}
            </button>
          </div>
        ) : (
          <ul className="divide-y divide-[#F0EAE0] dark:divide-[#2B2420]">
            {events.map((ev) => {
              const cat = getCategoryLabel(ev.category);
              const isBookmarked = bookmarks.includes(ev.id);
              return (
                <li key={ev.id} className="py-3 first:pt-1">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0 space-y-0.5">
                      <div className="flex flex-wrap items-center gap-x-1.5 text-[11px] text-[#64594E] dark:text-[#A99C8E]">
                        <span
                          className={`font-medium ${
                            ev.category === 'odia'
                              ? 'text-[#B42318] dark:text-[#F08C7D]'
                              : ev.category === 'indian'
                                ? 'text-[#1E3A5F] dark:text-[#8FB4E8]'
                                : ev.category === 'panjika'
                                  ? 'text-[#9A6700] dark:text-[#E5B856]'
                                  : ev.category === 'custom'
                                    ? 'text-[#166534] dark:text-[#7CD4A0]'
                                    : ''
                          }`}
                        >
                          {prefs.scriptMode === 'or' ? cat.or : cat.en}
                        </span>
                        {ev.isHoliday && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span>
                              {prefs.scriptMode === 'or' ? 'ଛୁଟିଦିନ' : 'Holiday'}
                            </span>
                          </>
                        )}
                        {ev.time && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="tabular-nums">{ev.time}</span>
                          </>
                        )}
                      </div>

                      {prefs.scriptMode !== 'or' && (
                        <h4 className="text-sm font-semibold text-[#1F1916] dark:text-[#F4ECE1]">
                          {ev.titleEn}
                        </h4>
                      )}
                      {prefs.scriptMode !== 'en' && (
                        <p className="font-odia text-sm font-medium text-[#B42318] dark:text-[#F08C7D]">
                          {ev.titleOr}
                        </p>
                      )}
                    </div>

                    {/* Actions */}
                    <div className="flex shrink-0 items-center gap-1">
                      <button
                        type="button"
                        onClick={() => onToggleBookmark(ev.id)}
                        aria-label={isBookmarked ? 'Remove bookmark' : 'Bookmark event'}
                        className={`rounded-md p-1.5 transition-colors cursor-pointer ${
                          isBookmarked
                            ? 'text-[#9A6700] bg-[#9A6700]/10 dark:text-[#E5B856]'
                            : 'text-[#8C7E6F] hover:bg-[#F3EDE2] hover:text-[#1F1916] dark:hover:bg-[#332B26]'
                        }`}
                      >
                        <Bookmark
                          className="h-3.5 w-3.5"
                          fill={isBookmarked ? 'currentColor' : 'none'}
                        />
                      </button>

                      {ev.isCustom && (
                        <>
                          <button
                            type="button"
                            onClick={() => onEditEvent(ev)}
                            aria-label="Edit event"
                            className="rounded-md p-1.5 text-[#8C7E6F] transition-colors hover:bg-[#F3EDE2] hover:text-[#1F1916] cursor-pointer dark:hover:bg-[#332B26]"
                          >
                            <Pencil className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => onDeleteEvent(ev.id)}
                            aria-label="Delete event"
                            className="rounded-md p-1.5 text-[#8C7E6F] transition-colors hover:bg-[#B42318]/10 hover:text-[#B42318] cursor-pointer"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </>
                      )}
                    </div>
                  </div>

                  {(ev.descEn || ev.descOr) && (
                    <div className="mt-1.5 space-y-1 text-xs leading-relaxed text-[#5C5147] dark:text-[#B8ACA0]">
                      {prefs.scriptMode !== 'or' && ev.descEn && (
                        <p>{ev.descEn}</p>
                      )}
                      {prefs.scriptMode !== 'en' && ev.descOr && (
                        <p className="font-odia opacity-90">{ev.descOr}</p>
                      )}
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </div>

      {/* Personal Note for Selected Date (Auto-saved to localStorage) */}
      <div className="mt-4 border-t border-[#EDE6DA] pt-4 dark:border-[#2E2723]">
        <label
          htmlFor="day-note-input"
          className="mb-1.5 block text-xs font-semibold text-[#1F1916] dark:text-[#F4ECE1]"
        >
          {prefs.scriptMode === 'or'
            ? 'ଏହି ଦିନର ବ୍ୟକ୍ତିଗତ ଟିପ୍ପଣୀ'
            : 'Personal Note · ବ୍ୟକ୍ତିଗତ ଟିପ୍ପଣୀ'}
        </label>
        <textarea
          id="day-note-input"
          rows={3}
          value={note}
          onChange={(e) => onSaveNote(selectedDate, e.target.value)}
          placeholder={
            prefs.scriptMode === 'or'
              ? 'ଏଠାରେ ଟିପ୍ପଣୀ ଲେଖନ୍ତୁ...'
              : 'Write a reminder or family note (auto-saved)...'
          }
          className="w-full resize-none rounded-lg border border-[#E5DDD0] bg-[#FAF7F1] px-3 py-2 text-xs text-[#1F1916] placeholder-[#9B8D7E] focus:border-[#B42318] focus:bg-white focus:outline-none dark:border-[#332B26] dark:bg-[#161210] dark:text-[#F4ECE1] dark:focus:border-[#F08C7D]"
        />
      </div>
    </aside>
  );
}
