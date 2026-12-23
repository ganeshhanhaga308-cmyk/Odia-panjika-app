import type { NumeralMode, OdiaDateInfo } from '../types';

const ODIA_DIGITS = ['୦', '୧', '୨', '୩', '୪', '୫', '୬', '୭', '୮', '୯'];

export function toOdiaDigits(input: number | string): string {
  return String(input).replace(/\d/g, (d) => ODIA_DIGITS[Number(d)] ?? d);
}

export function formatNum(num: number, mode: NumeralMode): string {
  if (mode === 'or') return toOdiaDigits(num);
  if (mode === 'en') return String(num);
  return `${num} / ${toOdiaDigits(num)}`;
}

export function pad2(n: number): string {
  return n < 10 ? `0${n}` : String(n);
}

export function toISODate(year: number, monthZeroBased: number, day: number): string {
  return `${year}-${pad2(monthZeroBased + 1)}-${pad2(day)}`;
}

export function parseISODate(dateStr: string): Date {
  const [y, m, d] = dateStr.split('-').map(Number);
  return new Date(y, (m || 1) - 1, d || 1);
}

export interface BilingualItem {
  en: string;
  or: string;
}

export const GREGORIAN_MONTHS: BilingualItem[] = [
  { en: 'January', or: 'ଜାନୁଆରୀ' },
  { en: 'February', or: 'ଫେବୃଆରୀ' },
  { en: 'March', or: 'ମାର୍ଚ୍ଚ' },
  { en: 'April', or: 'ଅପ୍ରେଲ' },
  { en: 'May', or: 'ମେ' },
  { en: 'June', or: 'ଜୁନ୍' },
  { en: 'July', or: 'ଜୁଲାଇ' },
  { en: 'August', or: 'ଅଗଷ୍ଟ' },
  { en: 'September', or: 'ସେପ୍ଟେମ୍ବର' },
  { en: 'October', or: 'ଅକ୍ଟୋବର' },
  { en: 'November', or: 'ନଭେମ୍ବର' },
  { en: 'December', or: 'ଡିସେମ୍ବର' },
];

export const WEEKDAYS_FULL: BilingualItem[] = [
  { en: 'Sunday', or: 'ରବିବାର' },
  { en: 'Monday', or: 'ସୋମବାର' },
  { en: 'Tuesday', or: 'ମଙ୍ଗଳବାର' },
  { en: 'Wednesday', or: 'ବୁଧବାର' },
  { en: 'Thursday', or: 'ଗୁରୁବାର' },
  { en: 'Friday', or: 'ଶୁକ୍ରବାର' },
  { en: 'Saturday', or: 'ଶନିବାର' },
];

export const WEEKDAYS_SHORT: BilingualItem[] = [
  { en: 'Sun', or: 'ରବି' },
  { en: 'Mon', or: 'ସୋମ' },
  { en: 'Tue', or: 'ମଙ୍ଗଳ' },
  { en: 'Wed', or: 'ବୁଧ' },
  { en: 'Thu', or: 'ଗୁରୁ' },
  { en: 'Fri', or: 'ଶୁକ୍ର' },
  { en: 'Sat', or: 'ଶନି' },
];

export interface OdiaMonthMeta {
  index: number; // 0 = Baisakha ... 11 = Chaitra
  en: string;
  or: string;
  sankrantiEn: string;
  sankrantiOr: string;
  approxRangeEn: string;
  approxRangeOr: string;
  rituEn: string;
  rituOr: string;
  majorFestivalEn: string;
  majorFestivalOr: string;
}

export const ODIA_MONTHS: OdiaMonthMeta[] = [
  {
    index: 0,
    en: 'Baisakha',
    or: 'ବୈଶାଖ',
    sankrantiEn: 'Maha Vishuba (Pana) Sankranti',
    sankrantiOr: 'ମହା ବିଷୁବ (ପଣା) ସଂକ୍ରାନ୍ତି',
    approxRangeEn: 'Apr 14 – May 14',
    approxRangeOr: 'ଅପ୍ରେଲ ୧୪ – ମେ ୧୪',
    rituEn: 'Grishma (Summer)',
    rituOr: 'ଗ୍ରୀଷ୍ମ ଋତୁ',
    majorFestivalEn: 'Pana Sankranti & Akshaya Tritiya',
    majorFestivalOr: 'ପଣା ସଂକ୍ରାନ୍ତି ଓ ଅକ୍ଷୟ ତୃତୀୟା',
  },
  {
    index: 1,
    en: 'Jyestha',
    or: 'ଜ୍ୟେଷ୍ଠ',
    sankrantiEn: 'Brusha Sankranti',
    sankrantiOr: 'ବୃଷ ସଂକ୍ରାନ୍ତି',
    approxRangeEn: 'May 15 – Jun 14',
    approxRangeOr: 'ମେ ୧୫ – ଜୁନ୍ ୧୪',
    rituEn: 'Grishma (Summer)',
    rituOr: 'ଗ୍ରୀଷ୍ମ ଋତୁ',
    majorFestivalEn: 'Sabitri Brata & Pahili Raja',
    majorFestivalOr: 'ସାବିତ୍ରୀ ବ୍ରତ ଓ ପହିଲି ରଜ',
  },
  {
    index: 2,
    en: 'Ashadha',
    or: 'ଆଷାଢ଼',
    sankrantiEn: 'Raja (Mithuna) Sankranti',
    sankrantiOr: 'ରଜ (ମିଥୁନ) ସଂକ୍ରାନ୍ତି',
    approxRangeEn: 'Jun 15 – Jul 15',
    approxRangeOr: 'ଜୁନ୍ ୧୫ – ଜୁଲାଇ ୧୫',
    rituEn: 'Barsha (Monsoon)',
    rituOr: 'ବର୍ଷା ଋତୁ',
    majorFestivalEn: 'Snana Purnima & Rath Yatra',
    majorFestivalOr: 'ସ୍ନାନ ପୂର୍ଣ୍ଣିମା ଓ ରଥଯାତ୍ରା',
  },
  {
    index: 3,
    en: 'Shravana',
    or: 'ଶ୍ରାବଣ',
    sankrantiEn: 'Karkata Sankranti',
    sankrantiOr: 'କର୍କଟ ସଂକ୍ରାନ୍ତି',
    approxRangeEn: 'Jul 16 – Aug 16',
    approxRangeOr: 'ଜୁଲାଇ ୧୬ – ଅଗଷ୍ଟ ୧୬',
    rituEn: 'Barsha (Monsoon)',
    rituOr: 'ବର୍ଷା ଋତୁ',
    majorFestivalEn: 'Jhulana Yatra & Gamha Purnima',
    majorFestivalOr: 'ଝୁଲଣ ଯାତ୍ରା ଓ ଗହ୍ମା ପୂର୍ଣ୍ଣିମା',
  },
  {
    index: 4,
    en: 'Bhadraba',
    or: 'ଭାଦ୍ରବ',
    sankrantiEn: 'Simha Sankranti',
    sankrantiOr: 'ସିଂହ ସଂକ୍ରାନ୍ତି',
    approxRangeEn: 'Aug 17 – Sep 16',
    approxRangeOr: 'ଅଗଷ୍ଟ ୧୭ – ସେପ୍ଟେମ୍ବର ୧୬',
    rituEn: 'Sharat (Autumn)',
    rituOr: 'ଶରତ ଋତୁ',
    majorFestivalEn: 'Ganesh Puja & Nuakhai',
    majorFestivalOr: 'ଗଣେଶ ପୂଜା ଓ ନୂଆଖାଇ',
  },
  {
    index: 5,
    en: 'Ashwina',
    or: 'ଆଶ୍ୱିନ',
    sankrantiEn: 'Kanya Sankranti',
    sankrantiOr: 'କନ୍ୟା ସଂକ୍ରାନ୍ତି',
    approxRangeEn: 'Sep 17 – Oct 16',
    approxRangeOr: 'ସେପ୍ଟେମ୍ବର ୧୭ – ଅକ୍ଟୋବର ୧୬',
    rituEn: 'Sharat (Autumn)',
    rituOr: 'ଶରତ ଋତୁ',
    majorFestivalEn: 'Durga Puja & Kumar Purnima',
    majorFestivalOr: 'ଦୁର୍ଗା ପୂଜା ଓ କୁମାର ପୂର୍ଣ୍ଣିମା',
  },
  {
    index: 6,
    en: 'Kartika',
    or: 'କାର୍ତ୍ତିକ',
    sankrantiEn: 'Tula (Garbhana) Sankranti',
    sankrantiOr: 'ତୁଳା (ଗର୍ଭଣା) ସଂକ୍ରାନ୍ତି',
    approxRangeEn: 'Oct 17 – Nov 15',
    approxRangeOr: 'ଅକ୍ଟୋବର ୧୭ – ନଭେମ୍ବର ୧୫',
    rituEn: 'Hemanta (Pre-Winter)',
    rituOr: 'ହେମନ୍ତ ଋତୁ',
    majorFestivalEn: 'Deepavali & Kartika Purnima',
    majorFestivalOr: 'ଦୀପାବଳି ଓ କାର୍ତ୍ତିକ ପୂର୍ଣ୍ଣିମା',
  },
  {
    index: 7,
    en: 'Margashira',
    or: 'ମାର୍ଗଶିର',
    sankrantiEn: 'Bichha Sankranti',
    sankrantiOr: 'ବିଛା ସଂକ୍ରାନ୍ତି',
    approxRangeEn: 'Nov 16 – Dec 15',
    approxRangeOr: 'ନଭେମ୍ବର ୧୬ – ଡିସେମ୍ବର ୧୫',
    rituEn: 'Hemanta (Pre-Winter)',
    rituOr: 'ହେମନ୍ତ ଋତୁ',
    majorFestivalEn: 'Manabasa Gurubara & Prathamastami',
    majorFestivalOr: 'ମାଣବସା ଗୁରୁବାର ଓ ପ୍ରଥମାଷ୍ଟମୀ',
  },
  {
    index: 8,
    en: 'Pausha',
    or: 'ପୌଷ',
    sankrantiEn: 'Dhanu Sankranti',
    sankrantiOr: 'ଧନୁ ସଂକ୍ରାନ୍ତି',
    approxRangeEn: 'Dec 16 – Jan 13',
    approxRangeOr: 'ଡିସେମ୍ବର ୧୬ – ଜାନୁଆରୀ ୧୩',
    rituEn: 'Shita (Winter)',
    rituOr: 'ଶୀତ ଋତୁ',
    majorFestivalEn: 'Dhanu Jatra & Pausha Purnima',
    majorFestivalOr: 'ଧନୁଯାତ୍ରା ଓ ପୌଷ ପୂର୍ଣ୍ଣିମା',
  },
  {
    index: 9,
    en: 'Magha',
    or: 'ମାଘ',
    sankrantiEn: 'Makar Sankranti',
    sankrantiOr: 'ମକର ସଂକ୍ରାନ୍ତି',
    approxRangeEn: 'Jan 14 – Feb 12',
    approxRangeOr: 'ଜାନୁଆରୀ ୧୪ – ଫେବୃଆରୀ ୧୨',
    rituEn: 'Shita (Winter)',
    rituOr: 'ଶୀତ ଋତୁ',
    majorFestivalEn: 'Saraswati Puja & Magha Saptami',
    majorFestivalOr: 'ସରସ୍ୱତୀ ପୂଜା ଓ ମାଘ ସପ୍ତମୀ',
  },
  {
    index: 10,
    en: 'Phalguna',
    or: 'ଫାଲ୍ଗୁନ',
    sankrantiEn: 'Kumbha Sankranti',
    sankrantiOr: 'କୁମ୍ଭ ସଂକ୍ରାନ୍ତି',
    approxRangeEn: 'Feb 13 – Mar 14',
    approxRangeOr: 'ଫେବୃଆରୀ ୧୩ – ମାର୍ଚ୍ଚ ୧୪',
    rituEn: 'Basanta (Spring)',
    rituOr: 'ବସନ୍ତ ଋତୁ',
    majorFestivalEn: 'Maha Shivaratri & Dola Purnima',
    majorFestivalOr: 'ମହା ଶିବରାତ୍ରି ଓ ଦୋଳ ପୂର୍ଣ୍ଣିମା',
  },
  {
    index: 11,
    en: 'Chaitra',
    or: 'ଚୈତ୍ର',
    sankrantiEn: 'Meena Sankranti',
    sankrantiOr: 'ମୀନ ସଂକ୍ରାନ୍ତି',
    approxRangeEn: 'Mar 15 – Apr 13',
    approxRangeOr: 'ମାର୍ଚ୍ଚ ୧୫ – ଅପ୍ରେଲ ୧୩',
    rituEn: 'Basanta (Spring)',
    rituOr: 'ବସନ୍ତ ଋତୁ',
    majorFestivalEn: 'Ashokashtami & Ram Navami',
    majorFestivalOr: 'ଅଶୋକାଷ୍ଟମୀ ଓ ରାମନବମୀ',
  },
];

export const ODIA_SEASONS = [
  {
    en: 'Grishma',
    or: 'ଗ୍ରୀଷ୍ମ',
    monthsEn: 'Baisakha – Jyestha',
    monthsOr: 'ବୈଶାଖ – ଜ୍ୟେଷ୍ଠ',
    descEn: 'Summer harvest & sacred rituals',
    descOr: 'ଖରାଦିନ ଓ ପଣା ସଂକ୍ରାନ୍ତି ପର୍ବ',
  },
  {
    en: 'Barsha',
    or: 'ବର୍ଷା',
    monthsEn: 'Ashadha – Shravana',
    monthsOr: 'ଆଷାଢ଼ – ଶ୍ରାବଣ',
    descEn: 'Monsoon rains & Rath Yatra',
    descOr: 'ବର୍ଷାଦିନ ଓ ଶ୍ରୀଜଗନ୍ନାଥ ରଥଯାତ୍ରା',
  },
  {
    en: 'Sharat',
    or: 'ଶରତ',
    monthsEn: 'Bhadraba – Ashwina',
    monthsOr: 'ଭାଦ୍ରବ – ଆଶ୍ୱିନ',
    descEn: 'Autumn skies & Durga Puja',
    descOr: 'ଶରତଦିନ ଓ ଶାରଦୀୟ ଦୁର୍ଗାପୂଜା',
  },
  {
    en: 'Hemanta',
    or: 'ହେମନ୍ତ',
    monthsEn: 'Kartika – Margashira',
    monthsOr: 'କାର୍ତ୍ତିକ – ମାର୍ଗଶିର',
    descEn: 'Sacred Kartika & Lakshmi worship',
    descOr: 'କାର୍ତ୍ତିକ ସ୍ନାନ ଓ ମାଣବସା ଗୁରୁବାର',
  },
  {
    en: 'Shita',
    or: 'ଶୀତ',
    monthsEn: 'Pausha – Magha',
    monthsOr: 'ପୌଷ – ମାଘ',
    descEn: 'Winter frost & Makar Sankranti',
    descOr: 'ଶୀତଦିନ ଓ ମକର ସଂକ୍ରାନ୍ତି',
  },
  {
    en: 'Basanta',
    or: 'ବସନ୍ତ',
    monthsEn: 'Phalguna – Chaitra',
    monthsOr: 'ଫାଲ୍ଗୁନ – ଚୈତ୍ର',
    descEn: 'Spring blooms & Dola Purnima',
    descOr: 'ବସନ୍ତଦିନ ଓ ଦୋଳ ପୂର୍ଣ୍ଣିମା',
  },
];

// Approximate solar Sankranti start day within each Gregorian month (1-indexed month)
// Matches traditional Odisha Panjika (Makar Jan 14, Pana Apr 14, Raja Jun 15, Dhanu Dec 16, etc.)
const SANKRANTI_MAP: Record<number, { day: number; odiaMonthIndex: number }> = {
  1: { day: 14, odiaMonthIndex: 9 }, // Makar -> Magha
  2: { day: 13, odiaMonthIndex: 10 }, // Kumbha -> Phalguna
  3: { day: 14, odiaMonthIndex: 11 }, // Meena -> Chaitra
  4: { day: 14, odiaMonthIndex: 0 }, // Mesha (Pana) -> Baisakha
  5: { day: 15, odiaMonthIndex: 1 }, // Brusha -> Jyestha
  6: { day: 15, odiaMonthIndex: 2 }, // Mithuna (Raja) -> Ashadha
  7: { day: 16, odiaMonthIndex: 3 }, // Karkata -> Shravana
  8: { day: 17, odiaMonthIndex: 4 }, // Simha -> Bhadraba
  9: { day: 17, odiaMonthIndex: 5 }, // Kanya -> Ashwina
  10: { day: 17, odiaMonthIndex: 6 }, // Tula (Garbhana) -> Kartika
  11: { day: 16, odiaMonthIndex: 7 }, // Bichha -> Margashira
  12: { day: 16, odiaMonthIndex: 8 }, // Dhanu -> Pausha
};

// Exact overrides for specific year Sankranti shifts (verified Panjika dates)
const SANKRANTI_DAY_OVERRIDES: Record<string, number> = {
  '2025-3': 14,
  '2025-4': 14,
  '2025-6': 15,
  '2025-12': 16,
  '2026-1': 14,
  '2026-2': 13,
  '2026-3': 15,
  '2026-4': 14,
  '2026-5': 15,
  '2026-6': 15,
  '2026-7': 16,
  '2026-8': 17,
  '2026-9': 17,
  '2026-10': 17,
  '2026-11': 16,
  '2026-12': 16,
  '2027-1': 14,
  '2027-2': 13,
  '2027-3': 15,
  '2027-4': 14,
  '2027-5': 15,
  '2027-6': 15,
  '2027-7': 16,
  '2027-8': 17,
  '2027-9': 17,
  '2027-10': 17,
  '2027-11': 16,
  '2027-12': 16,
};

function getSankrantiDay(year: number, month1Based: number): number {
  const key = `${year}-${month1Based}`;
  return SANKRANTI_DAY_OVERRIDES[key] ?? SANKRANTI_MAP[month1Based].day;
}

const TITHI_NAMES: BilingualItem[] = [
  { en: 'Pratipada', or: 'ପ୍ରତିପଦା' },
  { en: 'Dwitiya', or: 'ଦ୍ୱିତୀୟା' },
  { en: 'Tritiya', or: 'ତୃତୀୟା' },
  { en: 'Chaturthi', or: 'ଚତୁର୍ଥୀ' },
  { en: 'Panchami', or: 'ପଞ୍ଚମୀ' },
  { en: 'Shashthi', or: 'ଷଷ୍ଠୀ' },
  { en: 'Saptami', or: 'ସପ୍ତମୀ' },
  { en: 'Ashtami', or: 'ଅଷ୍ଟମୀ' },
  { en: 'Navami', or: 'ନବମୀ' },
  { en: 'Dashami', or: 'ଦଶମୀ' },
  { en: 'Ekadashi', or: 'ଏକାଦଶୀ' },
  { en: 'Dwadashi', or: 'ଦ୍ୱାଦଶୀ' },
  { en: 'Trayodashi', or: 'ତ୍ରୟୋଦଶୀ' },
  { en: 'Chaturdashi', or: 'ଚତୁର୍ଦ୍ଦଶୀ' },
  { en: 'Purnima', or: 'ପୂର୍ଣ୍ଣିମା' },
];

// Reference New Moon: 2026-12-09 00:52 UTC (approx JD 2461383.54)
// Synodic month = 29.53058867 days
const SYNODIC_MONTH = 29.53058867;
const REF_NEW_MOON_MS = Date.UTC(2026, 11, 9, 0, 52, 0);

export function getOdiaDateInfo(date: Date): OdiaDateInfo {
  const year = date.getFullYear();
  const month1 = date.getMonth() + 1;
  const dom = date.getDate();

  const sankDay = getSankrantiDay(year, month1);
  let odiaMonthIndex: number;
  let odiaDay: number;

  if (dom >= sankDay) {
    odiaMonthIndex = SANKRANTI_MAP[month1].odiaMonthIndex;
    odiaDay = dom - sankDay + 1;
  } else {
    const prevMonth = month1 === 1 ? 12 : month1 - 1;
    const prevYear = month1 === 1 ? year - 1 : year;
    const prevSankDay = getSankrantiDay(prevYear, prevMonth);
    const daysInPrevGregMonth = new Date(prevYear, prevMonth, 0).getDate();
    odiaMonthIndex = SANKRANTI_MAP[prevMonth].odiaMonthIndex;
    odiaDay = daysInPrevGregMonth - prevSankDay + 1 + dom;
  }

  const isSankranti = dom === sankDay;
  const meta = ODIA_MONTHS[odiaMonthIndex];

  // Traditional Odia Sala (San / ବର୍ଷ): e.g., 2026 before Apr 14 = 1433, from Apr 14 = 1434
  const afterNewYear = month1 > 4 || (month1 === 4 && dom >= getSankrantiDay(year, 4));
  const odiaYear = afterNewYear ? year - 592 : year - 593;

  // Approximate sunrise IST (~06:00 IST = 00:30 UTC) for lunar tithi
  const utcMs = Date.UTC(year, date.getMonth(), dom, 0, 30, 0);
  const diffDays = (utcMs - REF_NEW_MOON_MS) / 86400000;
  const phase = ((diffDays % SYNODIC_MONTH) + SYNODIC_MONTH) % SYNODIC_MONTH;
  const moonFraction = phase / SYNODIC_MONTH; // 0..1

  const tithiIndex = Math.min(29, Math.floor(moonFraction * 30)); // 0..29
  const isShukla = tithiIndex < 15;
  const pakshaDay = tithiIndex % 15; // 0..14

  const isPurnima = tithiIndex === 14;
  const isAmavasya = tithiIndex === 29;
  const isEkadashi = pakshaDay === 10;

  let tithiEn = TITHI_NAMES[pakshaDay].en;
  let tithiOr = TITHI_NAMES[pakshaDay].or;
  if (isAmavasya) {
    tithiEn = 'Amavasya';
    tithiOr = 'ଅମାବାସ୍ୟା';
  } else if (isPurnima) {
    tithiEn = 'Purnima';
    tithiOr = 'ପୂର୍ଣ୍ଣିମା';
  }

  return {
    monthIndex: odiaMonthIndex,
    monthEn: meta.en,
    monthOr: meta.or,
    day: odiaDay,
    odiaYear,
    rituEn: meta.rituEn,
    rituOr: meta.rituOr,
    pakshaEn: isShukla ? 'Shukla Paksha' : 'Krishna Paksha',
    pakshaOr: isShukla ? 'ଶୁକ୍ଳ ପକ୍ଷ' : 'କୃଷ୍ଣ ପକ୍ଷ',
    tithiIndex,
    tithiEn,
    tithiOr,
    isPurnima,
    isAmavasya,
    isEkadashi,
    isSankranti,
    sankrantiNameEn: isSankranti ? meta.sankrantiEn : undefined,
    sankrantiNameOr: isSankranti ? meta.sankrantiOr : undefined,
    moonFraction,
  };
}

export function getMonthOdiaSpan(year: number, monthZeroBased: number): {
  en: string;
  or: string;
} {
  const firstDay = getOdiaDateInfo(new Date(year, monthZeroBased, 1));
  const lastDayDate = new Date(year, monthZeroBased + 1, 0);
  const lastDay = getOdiaDateInfo(lastDayDate);
  if (firstDay.monthIndex === lastDay.monthIndex) {
    return { en: firstDay.monthEn, or: firstDay.monthOr };
  }
  return {
    en: `${firstDay.monthEn} – ${lastDay.monthEn}`,
    or: `${firstDay.monthOr} – ${lastDay.monthOr}`,
  };
}

export function getFormattedFullDate(
  date: Date,
  numeralMode: NumeralMode
): { en: string; or: string } {
  const wd = WEEKDAYS_FULL[date.getDay()];
  const m = GREGORIAN_MONTHS[date.getMonth()];
  const d = date.getDate();
  const y = date.getFullYear();

  const en = `${wd.en}, ${d} ${m.en} ${y}`;
  const or = `${wd.or}, ${toOdiaDigits(d)} ${m.or} ${toOdiaDigits(y)}`;
  if (numeralMode === 'or') {
    return { en: `${wd.en}, ${toOdiaDigits(d)} ${m.en} ${toOdiaDigits(y)}`, or };
  }
  return { en, or };
}

export function getCategoryLabel(category: string): BilingualItem {
  switch (category) {
    case 'odia':
      return { en: 'Odia Festival', or: 'ଓଡ଼ିଆ ପର୍ବ' };
    case 'indian':
      return { en: 'Indian Festival', or: 'ଭାରତୀୟ ପର୍ବ' };
    case 'panjika':
      return { en: 'Sankranti & Brata', or: 'ସଂକ୍ରାନ୍ତି ଓ ବ୍ରତ' };
    case 'holiday':
      return { en: 'Public Holiday', or: 'ସରକାରୀ ଛୁଟି' };
    case 'custom':
      return { en: 'My Event', or: 'ମୋ କାର୍ଯ୍ୟକ୍ରମ' };
    default:
      return { en: 'Event', or: 'କାର୍ଯ୍ୟକ୍ରମ' };
  }
}

export const ODIA_DIGIT_GUIDE = [
  { en: '0', or: '୦', nameEn: 'Shunya', nameOr: 'ଶୂନ୍ୟ' },
  { en: '1', or: '୧', nameEn: 'Eka', nameOr: 'ଏକ' },
  { en: '2', or: '୨', nameEn: 'Dui', nameOr: 'ଦୁଇ' },
  { en: '3', or: '୩', nameEn: 'Tini', nameOr: 'ତିନି' },
  { en: '4', or: '୪', nameEn: 'Chari', nameOr: 'ଚାରି' },
  { en: '5', or: '୫', nameEn: 'Pancha', nameOr: 'ପାଞ୍ଚ' },
  { en: '6', or: '୬', nameEn: 'Chha', nameOr: 'ଛଅ' },
  { en: '7', or: '୭', nameEn: 'Sata', nameOr: 'ସାତ' },
  { en: '8', or: '୮', nameEn: 'Atha', nameOr: 'ଆଠ' },
  { en: '9', or: '୯', nameEn: 'Naa', nameOr: 'ନଅ' },
];
