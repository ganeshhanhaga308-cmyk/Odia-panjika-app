import { X } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { CalendarEvent, EventCategory } from '../types';

interface EventModalProps {
  isOpen: boolean;
  defaultDate: string;
  editingEvent: CalendarEvent | null;
  onClose: () => void;
  onSave: (event: CalendarEvent) => void;
}

const TEMPLATES = [
  { en: 'Birthday', or: 'ଜନ୍ମଦିନ' },
  { en: 'Puja / Prayer', or: 'ପୂଜା' },
  { en: 'Brata / Fast', or: 'ବ୍ରତ' },
  { en: 'Family Gathering', or: 'ପରିବାର ମିଳନ' },
  { en: 'Anniversary', or: 'ବିବାହ ବାର୍ଷିକୀ' },
];

export function EventModal({
  isOpen,
  defaultDate,
  editingEvent,
  onClose,
  onSave,
}: EventModalProps) {
  const [date, setDate] = useState(defaultDate);
  const [titleEn, setTitleEn] = useState('');
  const [titleOr, setTitleOr] = useState('');
  const [time, setTime] = useState('');
  const [category, setCategory] = useState<EventCategory>('custom');
  const [descEn, setDescEn] = useState('');
  const [descOr, setDescOr] = useState('');
  const [isHoliday, setIsHoliday] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    if (editingEvent) {
      setDate(editingEvent.date);
      setTitleEn(editingEvent.titleEn);
      setTitleOr(editingEvent.titleOr);
      setTime(editingEvent.time ?? '');
      setCategory(editingEvent.category);
      setDescEn(editingEvent.descEn ?? '');
      setDescOr(editingEvent.descOr ?? '');
      setIsHoliday(Boolean(editingEvent.isHoliday));
    } else {
      setDate(defaultDate);
      setTitleEn('');
      setTitleOr('');
      setTime('');
      setCategory('custom');
      setDescEn('');
      setDescOr('');
      setIsHoliday(false);
    }
  }, [isOpen, defaultDate, editingEvent]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!titleEn.trim() && !titleOr.trim()) return;
    const finalEn = titleEn.trim() || titleOr.trim();
    const finalOr = titleOr.trim() || titleEn.trim();
    onSave({
      id: editingEvent ? editingEvent.id : `custom-${Date.now()}`,
      date,
      titleEn: finalEn,
      titleOr: finalOr,
      time: time.trim() || undefined,
      category,
      descEn: descEn.trim() || undefined,
      descOr: descOr.trim() || undefined,
      isHoliday,
      isCustom: true,
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1F1916]/50 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="event-modal-title"
    >
      <div className="w-full max-w-lg rounded-2xl border border-[#E5DDD0] bg-white p-6 shadow-2xl dark:border-[#332B26] dark:bg-[#1D1815]">
        <div className="flex items-start justify-between border-b border-[#EDE6DA] pb-3 dark:border-[#2E2723]">
          <div>
            <h2
              id="event-modal-title"
              className="font-display text-xl font-semibold text-[#1F1916] dark:text-[#F4ECE1]"
            >
              {editingEvent ? 'Edit Event' : 'Add Bilingual Event'}
            </h2>
            <p className="font-odia text-xs text-[#B42318] dark:text-[#F08C7D]">
              {editingEvent ? 'କାର୍ଯ୍ୟକ୍ରମ ସଂଶୋଧନ କରନ୍ତୁ' : 'ନୂଆ ଓଡ଼ିଆ ଓ ଇଂରାଜୀ କାର୍ଯ୍ୟକ୍ରମ ଯୋଡନ୍ତୁ'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="rounded-lg p-1.5 text-[#64594E] hover:bg-[#F3EDE2] cursor-pointer dark:text-[#A99C8E] dark:hover:bg-[#332B26]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Quick Templates */}
        {!editingEvent && (
          <div className="mt-4">
            <div className="mb-1.5 text-[11px] font-medium text-[#64594E] dark:text-[#A99C8E]">
              Quick templates · ଶୀଘ୍ର ଚୟନ
            </div>
            <div className="flex flex-wrap gap-1.5">
              {TEMPLATES.map((t) => (
                <button
                  key={t.en}
                  type="button"
                  onClick={() => {
                    setTitleEn(t.en);
                    setTitleOr(t.or);
                  }}
                  className="rounded-md bg-[#F3EDE2] px-2.5 py-1 text-[11px] font-medium text-[#3F3731] hover:bg-[#E7DDD0] cursor-pointer dark:bg-[#2A231F] dark:text-[#DDD3C7]"
                >
                  {t.en} · <span className="font-odia">{t.or}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-4 space-y-4">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label
                htmlFor="ev-date"
                className="mb-1 block text-xs font-medium text-[#3F3731] dark:text-[#DDD3C7]"
              >
                Date · ତାରିଖ
              </label>
              <input
                id="ev-date"
                type="date"
                required
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full rounded-lg border border-[#E5DDD0] bg-[#FAF7F1] px-3 py-2 text-sm tabular-nums focus:border-[#B42318] focus:bg-white focus:outline-none dark:border-[#332B26] dark:bg-[#161210] dark:text-[#F4ECE1]"
              />
            </div>

            <div>
              <label
                htmlFor="ev-time"
                className="mb-1 block text-xs font-medium text-[#3F3731] dark:text-[#DDD3C7]"
              >
                Time (optional) · ସମୟ
              </label>
              <input
                id="ev-time"
                type="time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="w-full rounded-lg border border-[#E5DDD0] bg-[#FAF7F1] px-3 py-2 text-sm tabular-nums focus:border-[#B42318] focus:bg-white focus:outline-none dark:border-[#332B26] dark:bg-[#161210] dark:text-[#F4ECE1]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label
                htmlFor="ev-title-en"
                className="mb-1 block text-xs font-medium text-[#3F3731] dark:text-[#DDD3C7]"
              >
                Title (English)
              </label>
              <input
                id="ev-title-en"
                type="text"
                value={titleEn}
                onChange={(e) => setTitleEn(e.target.value)}
                placeholder="e.g. Home Satyanarayan Puja"
                className="w-full rounded-lg border border-[#E5DDD0] bg-[#FAF7F1] px-3 py-2 text-sm focus:border-[#B42318] focus:bg-white focus:outline-none dark:border-[#332B26] dark:bg-[#161210] dark:text-[#F4ECE1]"
              />
            </div>

            <div>
              <label
                htmlFor="ev-title-or"
                className="mb-1 block text-xs font-medium text-[#3F3731] dark:text-[#DDD3C7]"
              >
                ଶୀର୍ଷକ (ଓଡ଼ିଆ)
              </label>
              <input
                id="ev-title-or"
                type="text"
                value={titleOr}
                onChange={(e) => setTitleOr(e.target.value)}
                placeholder="ଯଥା: ସତ୍ୟନାରାୟଣ ପୂଜା"
                className="w-full rounded-lg border border-[#E5DDD0] bg-[#FAF7F1] px-3 py-2 font-odia text-sm focus:border-[#B42318] focus:bg-white focus:outline-none dark:border-[#332B26] dark:bg-[#161210] dark:text-[#F4ECE1]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label
                htmlFor="ev-category"
                className="mb-1 block text-xs font-medium text-[#3F3731] dark:text-[#DDD3C7]"
              >
                Category · ବିଭାଗ
              </label>
              <select
                id="ev-category"
                value={category}
                onChange={(e) => setCategory(e.target.value as EventCategory)}
                className="w-full rounded-lg border border-[#E5DDD0] bg-[#FAF7F1] px-3 py-2 text-sm focus:border-[#B42318] focus:outline-none cursor-pointer dark:border-[#332B26] dark:bg-[#161210] dark:text-[#F4ECE1]"
              >
                <option value="custom">My Event · ମୋ କାର୍ଯ୍ୟକ୍ରମ</option>
                <option value="odia">Odia Festival · ଓଡ଼ିଆ ପର୍ବ</option>
                <option value="indian">Indian Festival · ଭାରତୀୟ ପର୍ବ</option>
                <option value="panjika">Brata / Observance · ବ୍ରତ</option>
                <option value="holiday">Holiday · ଛୁଟିଦିନ</option>
              </select>
            </div>

            <label className="mt-5 flex cursor-pointer items-center gap-2 text-xs font-medium text-[#3F3731] dark:text-[#DDD3C7]">
              <input
                type="checkbox"
                checked={isHoliday}
                onChange={(e) => setIsHoliday(e.target.checked)}
                className="h-4 w-4 rounded accent-[#B42318] cursor-pointer"
              />
              Mark as holiday · ଛୁଟିଦିନ ଚିହ୍ନଟ
            </label>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label
                htmlFor="ev-desc-en"
                className="mb-1 block text-xs font-medium text-[#3F3731] dark:text-[#DDD3C7]"
              >
                Notes (English)
              </label>
              <textarea
                id="ev-desc-en"
                rows={2}
                value={descEn}
                onChange={(e) => setDescEn(e.target.value)}
                placeholder="Optional details..."
                className="w-full resize-none rounded-lg border border-[#E5DDD0] bg-[#FAF7F1] px-3 py-2 text-xs focus:border-[#B42318] focus:bg-white focus:outline-none dark:border-[#332B26] dark:bg-[#161210] dark:text-[#F4ECE1]"
              />
            </div>

            <div>
              <label
                htmlFor="ev-desc-or"
                className="mb-1 block text-xs font-medium text-[#3F3731] dark:text-[#DDD3C7]"
              >
                ବିବରଣୀ (ଓଡ଼ିଆ)
              </label>
              <textarea
                id="ev-desc-or"
                rows={2}
                value={descOr}
                onChange={(e) => setDescOr(e.target.value)}
                placeholder="ଇଚ୍ଛାଧୀନ ବିବରଣୀ..."
                className="w-full resize-none rounded-lg border border-[#E5DDD0] bg-[#FAF7F1] px-3 py-2 font-odia text-xs focus:border-[#B42318] focus:bg-white focus:outline-none dark:border-[#332B26] dark:bg-[#161210] dark:text-[#F4ECE1]"
              />
            </div>
          </div>

          <div className="flex items-center justify-end gap-2 border-t border-[#EDE6DA] pt-4 dark:border-[#2E2723]">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-[#E5DDD0] px-4 py-2 text-xs font-medium text-[#3F3731] hover:bg-[#F3EDE2] cursor-pointer dark:border-[#332B26] dark:text-[#DDD3C7] dark:hover:bg-[#332B26]"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={!titleEn.trim() && !titleOr.trim()}
              className="rounded-lg bg-[#B42318] px-5 py-2 text-xs font-medium text-white hover:bg-[#912018] disabled:opacity-40 cursor-pointer"
            >
              {editingEvent ? 'Save Changes' : 'Add to Calendar'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
