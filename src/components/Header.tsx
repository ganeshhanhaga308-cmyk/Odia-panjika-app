import { Plus } from 'lucide-react';
import type { AppView, ScriptMode } from '../types';

interface HeaderProps {
  activeView: AppView;
  onSelectView: (view: AppView) => void;
  onAddEvent: () => void;
  scriptMode: ScriptMode;
}

const NAV_ITEMS: { id: AppView; en: string; or: string }[] = [
  { id: 'calendar', en: 'Calendar', or: 'କ୍ୟାଲେଣ୍ଡର' },
  { id: 'festivals', en: 'Festivals', or: 'ପର୍ବପର୍ବାଣୀ' },
  { id: 'panjika', en: 'Panjika', or: 'ପଞ୍ଜିକା' },
  { id: 'my-events', en: 'My Events', or: 'ମୋ କାର୍ଯ୍ୟକ୍ରମ' },
];

export function Header({
  activeView,
  onSelectView,
  onAddEvent,
  scriptMode,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-[#E5DDD0] bg-[#FBF8F2]/95 backdrop-blur-sm dark:border-[#2E2723] dark:bg-[#161210]/95">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-6 lg:gap-8 lg:px-8">
        {/* Zone 1: Single text element wordmark */}
        <button
          type="button"
          onClick={() => onSelectView('calendar')}
          className="font-odia-serif text-lg font-semibold tracking-tight text-[#1F1916] transition-colors hover:text-[#B42318] whitespace-nowrap shrink-0 cursor-pointer dark:text-[#F4ECE1] dark:hover:text-[#F08C7D] sm:text-xl"
        >
          {scriptMode === 'en' ? 'Odia Panjika' : 'ଓଡ଼ିଆ ପଞ୍ଜିକା'}
        </button>

        {/* Zone 2: Clean single-line text navigation links */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-7 text-sm font-medium"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectView(item.id)}
                className={`relative py-1 whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                  isActive
                    ? 'text-[#B42318] dark:text-[#F08C7D]'
                    : 'text-[#5C5147] hover:text-[#1F1916] dark:text-[#B8ACA0] dark:hover:text-[#F4ECE1]'
                }`}
              >
                {scriptMode === 'or' ? item.or : item.en}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute right-0 -bottom-[19px] left-0 h-[2px] bg-[#B42318] dark:bg-[#F08C7D]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Primary action */}
        <button
          type="button"
          onClick={onAddEvent}
          className="inline-flex items-center gap-1.5 rounded-lg bg-[#B42318] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#912018] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B42318] whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Plus className="h-4 w-4 shrink-0" />
          <span>{scriptMode === 'or' ? 'କାର୍ଯ୍ୟକ୍ରମ ଯୋଡନ୍ତୁ' : 'Add Event'}</span>
        </button>
      </div>

      {/* Compact mobile view switcher */}
      <nav
        aria-label="Mobile navigation"
        className="flex md:hidden items-center justify-around border-t border-[#E5DDD0] px-2 py-1.5 dark:border-[#2E2723]"
      >
        {NAV_ITEMS.map((item) => {
          const isActive = activeView === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectView(item.id)}
              className={`rounded-md px-2.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                isActive
                  ? 'bg-[#B42318]/10 text-[#B42318] dark:bg-[#F08C7D]/15 dark:text-[#F08C7D]'
                  : 'text-[#5C5147] dark:text-[#B8ACA0]'
              }`}
            >
              {scriptMode === 'or' ? item.or : item.en}
            </button>
          );
        })}
      </nav>
    </header>
  );
}
