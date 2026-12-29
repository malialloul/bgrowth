import type { Lang } from './i18n';

const loc = (lang: Lang) => (lang === 'ar' ? 'ar-LB-u-nu-latn' : 'en-GB');
export const fmtDay = (d: Date | string | number, lang: Lang) =>
  new Date(d).toLocaleDateString(loc(lang), { weekday: 'short', day: 'numeric', month: 'short' });
export const fmtTime = (d: Date | string | number, lang: Lang) =>
  new Date(d).toLocaleTimeString(loc(lang), { hour: '2-digit', minute: '2-digit' });
export const fmtDayTime = (d: Date | string | number, lang: Lang) => `${fmtDay(d, lang)}, ${fmtTime(d, lang)}`;

/** "Wed 30 Dec, 20:00 – 23:30" on one day, "Mon 28 Dec, 17:00 → Wed 30 Dec, 18:00" across days. */
export function fmtRange(start: number | null | undefined, end: number | null | undefined, lang: Lang) {
  const until = lang === 'ar' ? 'حتى' : 'Until';
  const from = lang === 'ar' ? 'من' : 'From';
  if (start && end) {
    return new Date(start).toDateString() === new Date(end).toDateString()
      ? `${fmtDayTime(start, lang)} – ${fmtTime(end, lang)}`
      : `${fmtDayTime(start, lang)} → ${fmtDayTime(end, lang)}`;
  }
  if (end) return `${until} ${fmtDayTime(end, lang)}`;
  if (start) return `${from} ${fmtDayTime(start, lang)}`;
  return '';
}

/** "4h 59m", "1d 23h" — time left until a moment. */
export function timeLeft(ms: number, lang: Lang) {
  if (ms <= 0) return lang === 'ar' ? 'انتهى' : 'Ended';
  const m = Math.floor(ms / 60000), h = Math.floor(m / 60), d = Math.floor(h / 24);
  if (lang === 'ar') return d ? `${d} ي ${h % 24} س` : h ? `${h} س ${m % 60} د` : `${m} د`;
  return d ? `${d}d ${h % 24}h` : h ? `${h}h ${m % 60}m` : `${m}m`;
}
