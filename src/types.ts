export type ScriptMode = 'both' | 'or' | 'en';
export type NumeralMode = 'both' | 'en' | 'or';
export type WeekStart = 0 | 1; // 0 = Sunday, 1 = Monday
export type AppView = 'calendar' | 'festivals' | 'panjika' | 'my-events';

export type EventCategory =
  | 'odia'
  | 'indian'
  | 'panjika'
  | 'holiday'
  | 'custom';

export interface CalendarEvent {
  id: string;
  date: string; // YYYY-MM-DD
  titleEn: string;
  titleOr: string;
  category: EventCategory;
  descEn?: string;
  descOr?: string;
  tithiEn?: string;
  tithiOr?: string;
  time?: string;
  isHighlight?: boolean;
  isHoliday?: boolean;
  isCustom?: boolean;
  isGenerated?: boolean;
}

export interface CalendarPreferences {
  scriptMode: ScriptMode;
  numeralMode: NumeralMode;
  weekStart: WeekStart;
  showOdiaDayInCell: boolean;
  showLunarBadges: boolean;
  showIndianFestivals: boolean;
  showHolidays: boolean;
  showPanjikaObservances: boolean;
  darkMode: boolean;
}

export interface OdiaDateInfo {
  monthIndex: number; // 0..11 (Baisakha = 0, Chaitra = 11)
  monthEn: string;
  monthOr: string;
  day: number;
  odiaYear: number; // Approximate Odia Sala (Anka / San)
  rituEn: string;
  rituOr: string;
  pakshaEn: 'Shukla Paksha' | 'Krishna Paksha';
  pakshaOr: 'ଶୁକ୍ଳ ପକ୍ଷ' | 'କୃଷ୍ଣ ପକ୍ଷ';
  tithiIndex: number; // 0..29
  tithiEn: string;
  tithiOr: string;
  isPurnima: boolean;
  isAmavasya: boolean;
  isEkadashi: boolean;
  isSankranti: boolean;
  sankrantiNameEn?: string;
  sankrantiNameOr?: string;
  moonFraction: number; // 0 = new moon, 0.5 = full moon, 1 = new moon
}
