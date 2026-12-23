/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useMemo, useState } from 'react';
import { CalendarControls } from './components/CalendarControls';
import { CalendarGrid } from './components/CalendarGrid';
import { DayDetailPanel } from './components/DayDetailPanel';
import { EventModal } from './components/EventModal';
import { FestivalsView } from './components/FestivalsView';
import { Header } from './components/Header';
import { MyEventsView } from './components/MyEventsView';
import { PanjikaView } from './components/PanjikaView';
import { getBuiltInEventsForYear } from './data/festivals';
import type {
  AppView,
  CalendarEvent,
  CalendarPreferences,
  EventCategory,
} from './types';
import {
  GREGORIAN_MONTHS,
  parseISODate,
  toISODate,
  toOdiaDigits,
} from './utils/odia';

const STORAGE_KEYS = {
  prefs: 'odia_panjika_prefs_v1',
  customEvents: 'odia_panjika_custom_events_v1',
  bookmarks: 'odia_panjika_bookmarks_v1',
  notes: 'odia_panjika_notes_v1',
};

const DEFAULT_PREFS: CalendarPreferences = {
  scriptMode: 'both',
  numeralMode: 'both',
  weekStart: 0,
  showOdiaDayInCell: true,
  showLunarBadges: true,
  showIndianFestivals: true,
  showHolidays: true,
  showPanjikaObservances: true,
  darkMode: false,
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const now = useMemo(() => new Date(), []);
  const todayStr = useMemo(
    () => toISODate(now.getFullYear(), now.getMonth(), now.getDate()),
    [now]
  );

  const [activeView, setActiveView] = useState<AppView>('calendar');
  const [year, setYear] = useState<number>(now.getFullYear());
  const [month, setMonth] = useState<number>(now.getMonth());
  const [selectedDate, setSelectedDate] = useState<string>(todayStr);
  const [activeCategory, setActiveCategory] = useState<EventCategory | 'all'>('all');

  const [prefs, setPrefs] = useState<CalendarPreferences>(() => ({
    ...DEFAULT_PREFS,
    ...readStorage<Partial<CalendarPreferences>>(STORAGE_KEYS.prefs, {}),
  }));

  const [customEvents, setCustomEvents] = useState<CalendarEvent[]>(() =>
    readStorage<CalendarEvent[]>(STORAGE_KEYS.customEvents, [])
  );

  const [bookmarks, setBookmarks] = useState<string[]>(() =>
    readStorage<string[]>(STORAGE_KEYS.bookmarks, [])
  );

  const [notesByDate, setNotesByDate] = useState<Record<string, string>>(() =>
    readStorage<Record<string, string>>(STORAGE_KEYS.notes, {})
  );

  const [modalOpen, setModalOpen] = useState(false);
  const [editingEvent, setEditingEvent] = useState<CalendarEvent | null>(null);
  const [modalDate, setModalDate] = useState<string>(todayStr);
  const [toast, setToast] = useState<string | null>(null);

  // Sync dark mode class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (prefs.darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [prefs.darkMode]);

  // Persist user data locally
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.prefs, JSON.stringify(prefs));
    } catch {
      // Ignore storage quota errors
    }
  }, [prefs]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.customEvents, JSON.stringify(customEvents));
    } catch {
      // Ignore storage quota errors
    }
  }, [customEvents]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.bookmarks, JSON.stringify(bookmarks));
    } catch {
      // Ignore storage quota errors
    }
  }, [bookmarks]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.notes, JSON.stringify(notesByDate));
    } catch {
      // Ignore storage quota errors
    }
  }, [notesByDate]);

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 2800);
  };

  // Build combined events for the visible year (plus adjacent years for edge grid cells)
  const visibleYearEvents = useMemo(() => {
    const builtInPrev = getBuiltInEventsForYear(year - 1);
    const builtInCurr = getBuiltInEventsForYear(year);
    const builtInNext = getBuiltInEventsForYear(year + 1);
    const combined = [...builtInPrev, ...builtInCurr, ...builtInNext, ...customEvents];
    return combined.sort((a, b) => a.date.localeCompare(b.date));
  }, [year, customEvents]);

  // Year-only events for Festivals & Panjika views
  const currentYearEvents = useMemo(() => {
    const prefix = `${year}-`;
    return visibleYearEvents.filter((e) => e.date.startsWith(prefix));
  }, [visibleYearEvents, year]);

  // Apply user visibility toggles + category filter for Calendar grid
  const filteredCalendarEvents = useMemo(() => {
    return visibleYearEvents.filter((ev) => {
      if (!ev.isCustom) {
        if (ev.category === 'indian' && !prefs.showIndianFestivals) return false;
        if (ev.category === 'holiday' && !prefs.showHolidays) return false;
        if (ev.category === 'panjika' && !prefs.showPanjikaObservances) return false;
      }
      if (activeCategory !== 'all' && ev.category !== activeCategory) return false;
      return true;
    });
  }, [visibleYearEvents, prefs, activeCategory]);

  const eventsByDate = useMemo(() => {
    const map = new Map<string, CalendarEvent[]>();
    for (const ev of filteredCalendarEvents) {
      const list = map.get(ev.date);
      if (list) {
        list.push(ev);
      } else {
        map.set(ev.date, [ev]);
      }
    }
    return map;
  }, [filteredCalendarEvents]);

  // All events on selected date (always show even when category filter narrows grid)
  const selectedDayEvents = useMemo(() => {
    return visibleYearEvents.filter((e) => e.date === selectedDate);
  }, [visibleYearEvents, selectedDate]);

  // Upcoming 4 Odia/Indian highlights in the current displayed month
  const monthHighlights = useMemo(() => {
    const prefix = `${year}-${String(month + 1).padStart(2, '0')}-`;
    return currentYearEvents
      .filter(
        (e) =>
          e.date.startsWith(prefix) &&
          (e.category === 'odia' || e.category === 'indian' || e.isCustom)
      )
      .slice(0, 6);
  }, [currentYearEvents, year, month]);

  const bookmarkedEvents = useMemo(() => {
    const idSet = new Set(bookmarks);
    const pool = [
      ...getBuiltInEventsForYear(2025),
      ...getBuiltInEventsForYear(2026),
      ...getBuiltInEventsForYear(2027),
      ...customEvents,
    ];
    const seen = new Set<string>();
    return pool
      .filter((e) => {
        if (!idSet.has(e.id) || seen.has(e.id)) return false;
        seen.add(e.id);
        return true;
      })
      .sort((a, b) => a.date.localeCompare(b.date));
  }, [bookmarks, customEvents]);

  const handleUpdatePrefs = (patch: Partial<CalendarPreferences>) => {
    setPrefs((prev) => ({ ...prev, ...patch }));
  };

  const handlePrevMonth = () => {
    if (month === 0) {
      setYear((y) => y - 1);
      setMonth(11);
    } else {
      setMonth((m) => m - 1);
    }
  };

  const handleNextMonth = () => {
    if (month === 11) {
      setYear((y) => y + 1);
      setMonth(0);
    } else {
      setMonth((m) => m + 1);
    }
  };

  const handleJumpTo = (y: number, m: number) => {
    setYear(y);
    setMonth(m);
  };

  const handleGoToday = () => {
    setYear(now.getFullYear());
    setMonth(now.getMonth());
    setSelectedDate(todayStr);
    setActiveView('calendar');
  };

  const handleSelectDate = (iso: string) => {
    setSelectedDate(iso);
    const d = parseISODate(iso);
    if (d.getMonth() !== month || d.getFullYear() !== year) {
      setYear(d.getFullYear());
      setMonth(d.getMonth());
    }
  };

  const handleJumpToDate = (iso: string) => {
    const d = parseISODate(iso);
    setYear(d.getFullYear());
    setMonth(d.getMonth());
    setSelectedDate(iso);
    setActiveView('calendar');
  };

  const handleOpenAddEvent = (dateIso?: string) => {
    setEditingEvent(null);
    setModalDate(dateIso || selectedDate);
    setModalOpen(true);
  };

  const handleEditEvent = (ev: CalendarEvent) => {
    setEditingEvent(ev);
    setModalDate(ev.date);
    setModalOpen(true);
  };

  const handleSaveEvent = (ev: CalendarEvent) => {
    setCustomEvents((prev) => {
      const exists = prev.some((x) => x.id === ev.id);
      if (exists) {
        return prev.map((x) => (x.id === ev.id ? ev : x));
      }
      return [...prev, ev].sort((a, b) => a.date.localeCompare(b.date));
    });
    setSelectedDate(ev.date);
    const d = parseISODate(ev.date);
    setYear(d.getFullYear());
    setMonth(d.getMonth());
    showToast(editingEvent ? 'Event updated · ସଂଶୋଧିତ ହେଲା' : 'Event added · ଯୋଡ଼ା ହେଲା');
  };

  const handleDeleteEvent = (id: string) => {
    setCustomEvents((prev) => prev.filter((e) => e.id !== id));
    setBookmarks((prev) => prev.filter((bid) => bid !== id));
    showToast('Event deleted · ଅପସାରିତ ହେଲା');
  };

  const handleToggleBookmark = (id: string) => {
    setBookmarks((prev) =>
      prev.includes(id) ? prev.filter((b) => b !== id) : [...prev, id]
    );
  };

  const handleSaveNote = (iso: string, note: string) => {
    setNotesByDate((prev) => {
      const next = { ...prev };
      if (!note.trim()) {
        delete next[iso];
      } else {
        next[iso] = note;
      }
      return next;
    });
  };

  const handleDeleteNote = (iso: string) => {
    setNotesByDate((prev) => {
      const next = { ...prev };
      delete next[iso];
      return next;
    });
    showToast('Note removed');
  };

  const handleExportBackup = () => {
    const payload = {
      version: 1,
      exportedAt: new Date().toISOString(),
      customEvents,
      bookmarks,
      notesByDate,
      prefs,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `odia-panjika-backup-${todayStr}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Backup downloaded');
  };

  const handleImportBackup = (file: File) => {
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        if (Array.isArray(parsed.customEvents)) {
          setCustomEvents(parsed.customEvents);
        }
        if (Array.isArray(parsed.bookmarks)) {
          setBookmarks(parsed.bookmarks);
        }
        if (parsed.notesByDate && typeof parsed.notesByDate === 'object') {
          setNotesByDate(parsed.notesByDate);
        }
        if (parsed.prefs && typeof parsed.prefs === 'object') {
          setPrefs((prev) => ({ ...prev, ...parsed.prefs }));
        }
        showToast('Backup restored successfully');
      } catch {
        showToast('Invalid backup JSON file');
      }
    };
    reader.readAsText(file);
  };

  // Keyboard shortcuts for month stepping (ArrowLeft / ArrowRight)
  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (modalOpen || activeView !== 'calendar') return;
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT')
      ) {
        return;
      }
      if (e.key === 'ArrowLeft') handlePrevMonth();
      if (e.key === 'ArrowRight') handleNextMonth();
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  return (
    <div className="flex min-h-screen flex-col bg-[#FBF8F2] text-[#1F1916] transition-colors dark:bg-[#161210] dark:text-[#F4ECE1]">
      <Header
        activeView={activeView}
        onSelectView={setActiveView}
        onAddEvent={() => handleOpenAddEvent()}
        scriptMode={prefs.scriptMode}
      />

      <main className="mx-auto w-full max-w-[1440px] flex-1 px-4 py-6 sm:px-6 lg:px-8">
        {activeView === 'calendar' && (
          <>
            <CalendarControls
              year={year}
              month={month}
              onPrevMonth={handlePrevMonth}
              onNextMonth={handleNextMonth}
              onJumpTo={handleJumpTo}
              onGoToday={handleGoToday}
              activeCategory={activeCategory}
              onSelectCategory={setActiveCategory}
              prefs={prefs}
              onUpdatePrefs={handleUpdatePrefs}
            />

            <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
              <div className="print-full space-y-5 lg:col-span-8 xl:col-span-9">
                <CalendarGrid
                  year={year}
                  month={month}
                  selectedDate={selectedDate}
                  todayStr={todayStr}
                  eventsByDate={eventsByDate}
                  notesByDate={notesByDate}
                  prefs={prefs}
                  onSelectDate={handleSelectDate}
                  onDoubleClickDate={(iso) => handleOpenAddEvent(iso)}
                />

                {/* Quiet Month Festivals Summary Strip below grid */}
                {monthHighlights.length > 0 && (
                  <section className="no-print border-t border-[#E5DDD0] pt-4 dark:border-[#2E2723]">
                    <div className="mb-3 flex items-center justify-between">
                      <h2 className="text-sm font-semibold text-[#1F1916] dark:text-[#F4ECE1]">
                        {prefs.scriptMode === 'or'
                          ? `${GREGORIAN_MONTHS[month].or} ମାସର ପ୍ରମୁଖ ପର୍ବ`
                          : `Highlights in ${GREGORIAN_MONTHS[month].en} · ${GREGORIAN_MONTHS[month].or}`}
                      </h2>
                      <button
                        type="button"
                        onClick={() => setActiveView('festivals')}
                        className="text-xs font-medium text-[#B42318] hover:underline cursor-pointer dark:text-[#F08C7D]"
                      >
                        {prefs.scriptMode === 'or' ? 'ସବୁ ଦେଖନ୍ତୁ' : 'View all festivals'}
                      </button>
                    </div>
                    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 md:grid-cols-3">
                      {monthHighlights.map((ev) => {
                        const d = parseISODate(ev.date);
                        return (
                          <button
                            key={ev.id}
                            type="button"
                            onClick={() => handleSelectDate(ev.date)}
                            className="flex items-start gap-3 rounded-lg border border-[#EAE2D6] bg-white px-3 py-2.5 text-left transition-colors hover:border-[#B42318]/40 cursor-pointer dark:border-[#2B2420] dark:bg-[#1D1815]"
                          >
                            <div className="w-9 shrink-0 text-center leading-tight">
                              <div className="text-sm font-semibold tabular-nums text-[#1F1916] dark:text-[#F4ECE1]">
                                {d.getDate()}
                              </div>
                              <div className="font-odia text-[11px] text-[#B42318] dark:text-[#F08C7D]">
                                {toOdiaDigits(d.getDate())}
                              </div>
                            </div>
                            <div className="min-w-0">
                              <div className="truncate text-xs font-semibold text-[#1F1916] dark:text-[#F4ECE1]">
                                {ev.titleEn}
                              </div>
                              <div className="truncate font-odia text-xs text-[#64594E] dark:text-[#B8ACA0]">
                                {ev.titleOr}
                              </div>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </section>
                )}
              </div>

              <div className="no-print lg:col-span-4 xl:col-span-3 lg:sticky lg:top-20">
                <DayDetailPanel
                  selectedDate={selectedDate}
                  todayStr={todayStr}
                  events={selectedDayEvents}
                  bookmarks={bookmarks}
                  note={notesByDate[selectedDate] ?? ''}
                  prefs={prefs}
                  onToggleBookmark={handleToggleBookmark}
                  onSaveNote={handleSaveNote}
                  onAddEventForDate={(iso) => handleOpenAddEvent(iso)}
                  onEditEvent={handleEditEvent}
                  onDeleteEvent={handleDeleteEvent}
                />
              </div>
            </div>
          </>
        )}

        {activeView === 'festivals' && (
          <FestivalsView
            year={year}
            events={currentYearEvents}
            bookmarks={bookmarks}
            prefs={prefs}
            onChangeYear={(y) => setYear(y)}
            onJumpToDate={handleJumpToDate}
            onToggleBookmark={handleToggleBookmark}
          />
        )}

        {activeView === 'panjika' && (
          <PanjikaView
            year={year}
            events={currentYearEvents}
            prefs={prefs}
            onJumpToDate={handleJumpToDate}
          />
        )}

        {activeView === 'my-events' && (
          <MyEventsView
            customEvents={customEvents}
            bookmarkedEvents={bookmarkedEvents}
            notesByDate={notesByDate}
            prefs={prefs}
            onAddEvent={() => handleOpenAddEvent()}
            onEditEvent={handleEditEvent}
            onDeleteEvent={handleDeleteEvent}
            onToggleBookmark={handleToggleBookmark}
            onJumpToDate={handleJumpToDate}
            onExportBackup={handleExportBackup}
            onImportBackup={handleImportBackup}
            onDeleteNote={handleDeleteNote}
          />
        )}
      </main>

      <footer className="no-print mt-12 border-t border-[#E5DDD0] py-6 text-center text-xs text-[#64594E] dark:border-[#2E2723] dark:text-[#9D8F81]">
        <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-2 px-4 sm:flex-row sm:px-6 lg:px-8">
          <span className="font-odia">
            ଓଡ଼ିଆ ପଞ୍ଜିକା କ୍ୟାଲେଣ୍ଡର · Bilingual Odia &amp; English Festival Calendar
          </span>
          <span>
            Solar dates &amp; Tithis are calculated astronomically; consult your local temple Panjika for exact Muhurta timings.
          </span>
        </div>
      </footer>

      <EventModal
        isOpen={modalOpen}
        defaultDate={modalDate}
        editingEvent={editingEvent}
        onClose={() => setModalOpen(false)}
        onSave={handleSaveEvent}
      />

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="no-print fixed right-4 bottom-4 z-50 rounded-lg bg-[#1F1916] px-4 py-2.5 text-xs font-medium text-[#FBF8F2] shadow-lg dark:bg-[#F4ECE1] dark:text-[#161210]"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
