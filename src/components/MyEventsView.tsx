import {
  Bookmark,
  Download,
  Pencil,
  Plus,
  Trash2,
  Upload,
} from 'lucide-react';
import { useRef } from 'react';
import type { CalendarEvent, CalendarPreferences } from '../types';
import { toOdiaDigits } from '../utils/odia';

interface MyEventsViewProps {
  customEvents: CalendarEvent[];
  bookmarkedEvents: CalendarEvent[];
  notesByDate: Record<string, string>;
  prefs: CalendarPreferences;
  onAddEvent: () => void;
  onEditEvent: (ev: CalendarEvent) => void;
  onDeleteEvent: (id: string) => void;
  onToggleBookmark: (id: string) => void;
  onJumpToDate: (iso: string) => void;
  onExportBackup: () => void;
  onImportBackup: (file: File) => void;
  onDeleteNote: (iso: string) => void;
}

export function MyEventsView({
  customEvents,
  bookmarkedEvents,
  notesByDate,
  prefs,
  onAddEvent,
  onEditEvent,
  onDeleteEvent,
  onToggleBookmark,
  onJumpToDate,
  onExportBackup,
  onImportBackup,
  onDeleteNote,
}: MyEventsViewProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const noteEntries = Object.entries(notesByDate)
    .filter(([, text]) => text.trim().length > 0)
    .sort(([a], [b]) => a.localeCompare(b));

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col gap-4 border-b border-[#E5DDD0] pb-5 dark:border-[#2E2723] sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-display text-3xl font-semibold tracking-tight text-[#1F1916] dark:text-[#F4ECE1] sm:text-4xl">
            {prefs.scriptMode === 'or' ? 'ମୋ କାର୍ଯ୍ୟକ୍ରମ ଓ ଟିପ୍ପଣୀ' : 'My Events & Saved Dates'}
          </h1>
          <p className="mt-1 text-sm text-[#5C5147] dark:text-[#B8ACA0]">
            Add family birthdays, pujas, reminders, and bookmarks — saved automatically on your device.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onExportBackup}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5DDD0] bg-white px-3 py-2 text-xs font-medium text-[#1F1916] hover:bg-[#F3EDE2] cursor-pointer dark:border-[#332B26] dark:bg-[#231D1A] dark:text-[#F4ECE1]"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Backup JSON</span>
          </button>

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5DDD0] bg-white px-3 py-2 text-xs font-medium text-[#1F1916] hover:bg-[#F3EDE2] cursor-pointer dark:border-[#332B26] dark:bg-[#231D1A] dark:text-[#F4ECE1]"
          >
            <Upload className="h-3.5 w-3.5" />
            <span>Restore</span>
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json"
            className="hidden"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) onImportBackup(f);
              e.target.value = '';
            }}
          />

          <button
            type="button"
            onClick={onAddEvent}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#B42318] px-3.5 py-2 text-xs font-medium text-white hover:bg-[#912018] cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Add Event</span>
          </button>
        </div>
      </div>

      {/* Personal Custom Events */}
      <section className="space-y-3">
        <h2 className="text-lg font-semibold text-[#1F1916] dark:text-[#F4ECE1]">
          Custom Events · ବ୍ୟକ୍ତିଗତ କାର୍ଯ୍ୟକ୍ରମ ({prefs.scriptMode === 'or' ? toOdiaDigits(customEvents.length) : customEvents.length})
        </h2>

        {customEvents.length === 0 ? (
          <div className="rounded-xl border border-dashed border-[#DFD6C7] bg-white p-10 text-center dark:border-[#332B26] dark:bg-[#1D1815]">
            <p className="text-sm text-[#5C5147] dark:text-[#B8ACA0]">
              You haven’t added any personal events yet.
            </p>
            <p className="mt-1 font-odia text-xs text-[#8C7E6F]">
              ପରିବାରର ଜନ୍ମଦିନ, ପୂଜା, ବ୍ରତ କିମ୍ବା ଗୁରୁତ୍ୱପୂର୍ଣ୍ଣ ତାରିଖ ଏଠାରେ ଯୋଡନ୍ତୁ।
            </p>
            <button
              type="button"
              onClick={onAddEvent}
              className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-[#B42318] px-4 py-2 text-xs font-medium text-white hover:bg-[#912018] cursor-pointer"
            >
              <Plus className="h-4 w-4" />
              <span>Create First Event</span>
            </button>
          </div>
        ) : (
          <ul className="divide-y divide-[#EDE6DA] overflow-hidden rounded-xl border border-[#E5DDD0] bg-white dark:divide-[#2B2420] dark:border-[#2E2723] dark:bg-[#1D1815]">
            {customEvents.map((ev) => (
              <li
                key={ev.id}
                className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <button
                  type="button"
                  onClick={() => onJumpToDate(ev.date)}
                  className="text-left cursor-pointer"
                >
                  <div className="text-xs tabular-nums text-[#166534] dark:text-[#7CD4A0]">
                    {ev.date}
                    {ev.time ? ` · ${ev.time}` : ''}
                  </div>
                  <div className="text-sm font-semibold text-[#1F1916] dark:text-[#F4ECE1]">
                    {ev.titleEn}{' '}
                    {ev.titleOr && (
                      <span className="font-odia font-medium text-[#B42318] dark:text-[#F08C7D]">
                        · {ev.titleOr}
                      </span>
                    )}
                  </div>
                  {(ev.descEn || ev.descOr) && (
                    <div className="mt-0.5 text-xs text-[#5C5147] dark:text-[#B8ACA0]">
                      {ev.descEn || ev.descOr}
                    </div>
                  )}
                </button>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => onEditEvent(ev)}
                    className="rounded-lg border border-[#E5DDD0] px-2.5 py-1.5 text-xs font-medium text-[#1F1916] hover:bg-[#F3EDE2] cursor-pointer dark:border-[#332B26] dark:text-[#F4ECE1] dark:hover:bg-[#332B26]"
                  >
                    <Pencil className="inline h-3.5 w-3.5 mr-1" />
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => onDeleteEvent(ev.id)}
                    className="rounded-lg border border-[#E5DDD0] px-2.5 py-1.5 text-xs font-medium text-[#B42318] hover:bg-[#B42318]/10 cursor-pointer dark:border-[#332B26] dark:text-[#F08C7D]"
                  >
                    <Trash2 className="inline h-3.5 w-3.5 mr-1" />
                    Delete
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>

      {/* Bookmarked Festivals */}
      <section className="space-y-3">
        <h2 className="text-lg font-semibold text-[#1F1916] dark:text-[#F4ECE1]">
          Bookmarked Festivals · ସଞ୍ଚିତ ପର୍ବ ({bookmarkedEvents.length})
        </h2>

        {bookmarkedEvents.length === 0 ? (
          <div className="rounded-xl border border-[#E5DDD0] bg-white p-6 text-sm text-[#64594E] dark:border-[#2E2723] dark:bg-[#1D1815] dark:text-[#A99C8E]">
            Click the bookmark icon on any festival to keep it pinned here for quick access.
          </div>
        ) : (
          <ul className="divide-y divide-[#EDE6DA] overflow-hidden rounded-xl border border-[#E5DDD0] bg-white dark:divide-[#2B2420] dark:border-[#2E2723] dark:bg-[#1D1815]">
            {bookmarkedEvents.map((ev) => (
              <li key={ev.id} className="flex items-center justify-between gap-3 p-4">
                <button
                  type="button"
                  onClick={() => onJumpToDate(ev.date)}
                  className="text-left cursor-pointer"
                >
                  <div className="text-xs tabular-nums text-[#9A6700] dark:text-[#E5B856]">
                    {ev.date}
                  </div>
                  <div className="text-sm font-semibold text-[#1F1916] dark:text-[#F4ECE1]">
                    {ev.titleEn}{' '}
                    <span className="font-odia text-[#B42318] dark:text-[#F08C7D]">
                      · {ev.titleOr}
                    </span>
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => onToggleBookmark(ev.id)}
                  className="rounded-lg p-2 text-[#9A6700] hover:bg-[#9A6700]/10 cursor-pointer dark:text-[#E5B856]"
                  aria-label="Remove bookmark"
                >
                  <Bookmark className="h-4 w-4" fill="currentColor" />
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>

      {/* Saved Daily Notes */}
      {noteEntries.length > 0 && (
        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-[#1F1916] dark:text-[#F4ECE1]">
            Daily Notes · ଦୈନିକ ଟିପ୍ପଣୀ ({noteEntries.length})
          </h2>
          <ul className="divide-y divide-[#EDE6DA] overflow-hidden rounded-xl border border-[#E5DDD0] bg-white dark:divide-[#2B2420] dark:border-[#2E2723] dark:bg-[#1D1815]">
            {noteEntries.map(([iso, text]) => (
              <li key={iso} className="flex items-start justify-between gap-3 p-4">
                <button
                  type="button"
                  onClick={() => onJumpToDate(iso)}
                  className="text-left cursor-pointer"
                >
                  <div className="text-xs font-medium tabular-nums text-[#9A6700] dark:text-[#E5B856]">
                    {iso}
                  </div>
                  <p className="mt-1 whitespace-pre-line text-sm text-[#3F3731] dark:text-[#DDD3C7]">
                    {text}
                  </p>
                </button>
                <button
                  type="button"
                  onClick={() => onDeleteNote(iso)}
                  aria-label="Delete note"
                  className="rounded-lg p-2 text-[#8C7E6F] hover:bg-[#B42318]/10 hover:text-[#B42318] cursor-pointer"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
