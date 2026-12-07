import { events, place } from '@/lib/events';
const OFF = 3600000;   // Nigeria is UTC+1 all year
const DAY = 86400000;
const lagos = ms => { const d = new Date(ms + OFF); return { y: d.getUTCFullYear(), m: d.getUTCMonth(), d: d.getUTCDate() }; };
const dayKey = p => p.y + '-' + p.m + '-' + p.d;
const label = ms => new Intl.DateTimeFormat('en-GB', { timeZone: 'Africa/Lagos', weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(ms));
// Repeating services. dow: 0 = Sunday, 4 = Thursday
const weekly = [
  { dow: 0, title: 'Koinonia Service', h: 8, min: 30, time: '8:30 AM', text: 'Our main Sunday service.' },
  { dow: 4, title: 'Wisdom Feast', h: 17, min: 0, time: '5:00 PM', text: 'Our midweek service.' },
];
export function getUpcoming() {
  const now = Date.now();
  const out = [];
  const replaced = new Set(events.filter(e => e.replacesWeekly).map(e => dayKey(lagos(Date.parse(e.at)))));
  for (const e of events) {
    const startMs = Date.parse(e.at);
    const exact = e.exact !== false;
    out.push({ id: e.title + startMs, title: e.title, startMs, endMs: exact ? startMs + (e.hours || 3) * 3600000 : startMs + DAY - 1, exact, time: e.time, dayLabel: label(startMs), place: e.place || place, flyer: e.flyer || null, verse: e.verse || null, ref: e.ref || null, text: e.text || '', live: !!e.live, promoMs: (e.promoDays || 0) * DAY });
  }
  const t0 = lagos(now);
  for (let i = -1; i < 75; i++) {
    const cal = new Date(Date.UTC(t0.y, t0.m, t0.d + i));
    const p = { y: cal.getUTCFullYear(), m: cal.getUTCMonth(), d: cal.getUTCDate() };
    const dow = cal.getUTCDay();
    for (const w of weekly) {
      if (dow !== w.dow || replaced.has(dayKey(p))) continue;
      const startMs = Date.UTC(p.y, p.m, p.d, w.h, w.min) - OFF;
      out.push({ id: w.title + startMs, title: w.title, startMs, endMs: startMs + 3 * 3600000, exact: true, time: w.time, dayLabel: label(startMs), place, flyer: null, verse: null, ref: null, text: w.text, live: true, promoMs: 0 });
    }
    if (dow === 6 && p.d <= 7) {
      const startMs = Date.UTC(p.y, p.m, p.d, 0, 0) - OFF;
      out.push({ id: 'Accelerate' + startMs, title: 'Accelerate', startMs, endMs: startMs + DAY - 1, exact: false, time: 'Time to be announced', dayLabel: label(startMs), place, flyer: null, verse: null, ref: null, text: 'Five hours of prayer, on the first Saturday of every month.', live: false, promoMs: 0 });
    }
  }
  return out.filter(e => e.endMs >= now).sort((a, b) => a.startMs - b.startMs).slice(0, 24);
}