import type { CalendarEvent, CalendarPreferences } from '../types';
import {
  GREGORIAN_MONTHS,
  ODIA_DIGIT_GUIDE,
  ODIA_MONTHS,
  ODIA_SEASONS,
  parseISODate,
  toOdiaDigits,
} from '../utils/odia';

interface PanjikaViewProps {
  year: number;
  events: CalendarEvent[];
  prefs: CalendarPreferences;
  onJumpToDate: (iso: string) => void;
}

const KONARK_IMG = '/src/assets/images/hero_konark_panjika_1797996445685.jpg';

export function PanjikaView({
  year,
  events,
  prefs,
  onJumpToDate,
}: PanjikaViewProps) {
  const sankrantiEvents = events.filter(
    (e) => e.category === 'panjika' && e.titleEn.toLowerCase().includes('sankranti')
  );

  return (
    <div className="space-y-10">
      {/* Editorial Hero with Konark Sun Wheel Artwork */}
      <section className="overflow-hidden rounded-xl border border-[#E5DDD0] bg-white dark:border-[#2E2723] dark:bg-[#1D1815]">
        <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
          <div className="flex flex-col justify-center space-y-4 p-6 sm:p-8 lg:col-span-6">
            <div className="text-xs font-medium uppercase tracking-widest text-[#9A6700] dark:text-[#E5B856]">
              Odia Almanac · ଓଡ଼ିଆ ସୌର ପଞ୍ଜିକା
            </div>
            <h1 className="font-display text-3xl font-semibold leading-tight text-[#1F1916] dark:text-[#F4ECE1] sm:text-4xl">
              Twelve Sacred Months &amp; Six Seasons
            </h1>
            <p className="font-odia-serif text-xl font-semibold text-[#B42318] dark:text-[#F08C7D]">
              ଓଡ଼ିଆ ବାର ମାସ ଓ ଷଡ଼ ଋତୁ ପରିଚୟ ({toOdiaDigits(year)})
            </p>
            <p className="max-w-xl text-sm leading-relaxed text-[#5C5147] dark:text-[#B8ACA0]">
              The traditional Odia calendar follows the sidereal solar cycle (Saura Mana),
              beginning with <strong className="text-[#1F1916] dark:text-[#F4ECE1]">Pana Sankranti</strong> in mid-April,
              paired with lunar Tithi observances (<span className="font-odia">ପୂର୍ଣ୍ଣିମା, ଅମାବାସ୍ୟା, ଏକାଦଶୀ</span>) for festivals and rituals.
            </p>
          </div>
          <div className="relative min-h-[220px] overflow-hidden bg-[#F6EFE2] lg:col-span-6 lg:min-h-[300px]">
            <img
              src={KONARK_IMG}
              alt="Artistic Konark Sun Temple wheel bordered by Pattachitra lotuses"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* 12 Odia Solar Months (ବାର ମାସ) */}
      <section className="space-y-4">
        <div className="border-b border-[#E5DDD0] pb-3 dark:border-[#2E2723]">
          <h2 className="font-display text-2xl font-semibold text-[#1F1916] dark:text-[#F4ECE1]">
            12 Odia Solar Months · <span className="font-odia text-[#B42318] dark:text-[#F08C7D]">ବାର ମାସ</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {ODIA_MONTHS.map((m, idx) => (
            <div
              key={m.en}
              className="flex flex-col justify-between rounded-xl border border-[#E5DDD0] bg-white p-5 dark:border-[#2E2723] dark:bg-[#1D1815]"
            >
              <div>
                <div className="flex items-center justify-between text-xs text-[#64594E] dark:text-[#A99C8E]">
                  <span className="tabular-nums font-medium">
                    {String(idx + 1).padStart(2, '0')} · {toOdiaDigits(idx + 1)}
                  </span>
                  <span className="text-[#9A6700] dark:text-[#E5B856]">
                    {prefs.scriptMode === 'or' ? m.rituOr : m.rituEn.split(' ')[0]}
                  </span>
                </div>

                <h3 className="mt-2 font-display text-xl font-semibold text-[#1F1916] dark:text-[#F4ECE1]">
                  {m.en}{' '}
                  <span className="font-odia text-[#B42318] dark:text-[#F08C7D]">
                    {m.or}
                  </span>
                </h3>

                <p className="mt-1 text-xs tabular-nums text-[#64594E] dark:text-[#B8ACA0]">
                  {m.approxRangeEn} · <span className="font-odia">{m.approxRangeOr}</span>
                </p>
              </div>

              <div className="mt-4 border-t border-[#F0EAE0] pt-3 text-xs dark:border-[#2B2420]">
                <div className="font-medium text-[#1F1916] dark:text-[#F4ECE1]">
                  {m.majorFestivalEn}
                </div>
                <div className="font-odia text-[#5C5147] dark:text-[#B8ACA0]">
                  {m.majorFestivalOr}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Six Seasons & Sankranti Schedule */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* 6 Odia Seasons */}
        <section className="space-y-4 lg:col-span-5">
          <div className="border-b border-[#E5DDD0] pb-3 dark:border-[#2E2723]">
            <h2 className="font-display text-2xl font-semibold text-[#1F1916] dark:text-[#F4ECE1]">
              Six Seasons · <span className="font-odia text-[#B42318] dark:text-[#F08C7D]">ଷଡ଼ ଋତୁ</span>
            </h2>
          </div>

          <div className="divide-y divide-[#EDE6DA] rounded-xl border border-[#E5DDD0] bg-white px-5 dark:divide-[#2B2420] dark:border-[#2E2723] dark:bg-[#1D1815]">
            {ODIA_SEASONS.map((s) => (
              <div key={s.en} className="py-3.5">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-semibold text-[#1F1916] dark:text-[#F4ECE1]">
                    {s.en} · <span className="font-odia text-[#B42318] dark:text-[#F08C7D]">{s.or}</span>
                  </span>
                  <span className="text-xs text-[#9A6700] dark:text-[#E5B856]">
                    {s.monthsOr}
                  </span>
                </div>
                <p className="mt-0.5 text-xs text-[#5C5147] dark:text-[#B8ACA0]">
                  {s.descEn} — <span className="font-odia">{s.descOr}</span>
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Annual Sankranti Dates */}
        <section className="space-y-4 lg:col-span-7">
          <div className="border-b border-[#E5DDD0] pb-3 dark:border-[#2E2723]">
            <h2 className="font-display text-2xl font-semibold text-[#1F1916] dark:text-[#F4ECE1]">
              {year} Sankranti Dates · <span className="font-odia text-[#B42318] dark:text-[#F08C7D]">ସଂକ୍ରାନ୍ତି ତାଲିକା</span>
            </h2>
          </div>

          <div className="overflow-hidden rounded-xl border border-[#E5DDD0] bg-white dark:border-[#2E2723] dark:bg-[#1D1815]">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-[#EDE6DA] bg-[#F6F1E8] text-xs font-semibold text-[#5C5147] dark:border-[#2E2723] dark:bg-[#251F1B] dark:text-[#C5B9AC]">
                <tr>
                  <th className="px-4 py-2.5">Date · ତାରିଖ</th>
                  <th className="px-4 py-2.5">Sankranti · ସଂକ୍ରାନ୍ତି</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F0EAE0] dark:divide-[#2B2420]">
                {sankrantiEvents.map((ev) => {
                  const d = parseISODate(ev.date);
                  const gm = GREGORIAN_MONTHS[d.getMonth()];
                  return (
                    <tr
                      key={ev.id}
                      onClick={() => onJumpToDate(ev.date)}
                      className="cursor-pointer transition-colors hover:bg-[#FCF9F4] dark:hover:bg-[#241E1A]"
                    >
                      <td className="px-4 py-2.5 tabular-nums whitespace-nowrap text-xs font-medium text-[#1F1916] dark:text-[#F4ECE1]">
                        {d.getDate()} {gm.en.slice(0, 3)} {year}{' '}
                        <span className="font-odia text-[#9A6700] dark:text-[#E5B856]">
                          ({toOdiaDigits(d.getDate())} {gm.or})
                        </span>
                      </td>
                      <td className="px-4 py-2.5 text-xs">
                        <div className="font-semibold text-[#1F1916] dark:text-[#F4ECE1]">
                          {ev.titleEn}
                        </div>
                        <div className="font-odia text-[#B42318] dark:text-[#F08C7D]">
                          {ev.titleOr}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>
      </div>

      {/* Odia Numerals Reference */}
      <section className="space-y-4">
        <div className="border-b border-[#E5DDD0] pb-3 dark:border-[#2E2723]">
          <h2 className="font-display text-2xl font-semibold text-[#1F1916] dark:text-[#F4ECE1]">
            Odia Numerals · <span className="font-odia text-[#B42318] dark:text-[#F08C7D]">ଓଡ଼ିଆ ଅଙ୍କ (୦–୯)</span>
          </h2>
        </div>

        <div className="grid grid-cols-5 gap-3 sm:grid-cols-10">
          {ODIA_DIGIT_GUIDE.map((n) => (
            <div
              key={n.en}
              className="rounded-xl border border-[#E5DDD0] bg-white p-3 text-center dark:border-[#2E2723] dark:bg-[#1D1815]"
            >
              <div className="font-odia text-2xl font-semibold text-[#B42318] dark:text-[#F08C7D]">
                {n.or}
              </div>
              <div className="mt-0.5 text-xs font-semibold tabular-nums text-[#1F1916] dark:text-[#F4ECE1]">
                {n.en}
              </div>
              <div className="font-odia text-[10px] text-[#64594E] dark:text-[#A99C8E]">
                {n.nameOr}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
