import { events, place } from '@/lib/events';
const OFF = 3600000;   // Nigeria is UTC+1 all year
const H = 3600000;
const DAY = 86400000;
const lagos = ms => { const d = new Date(ms + OFF); return { y: d.getUTCFullYear(), m: d.getUTCMonth(), d: d.getUTCDate() }; };
const dayKey = p => p.y + '-' + p.m + '-' + p.d;
const label = ms => new Intl.DateTimeFormat('en-GB', { timeZone: 'Africa/Lagos', weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(ms));
const at = (p, h, min) => Date.UTC(p.y, p.m, p.d, h, min) - OFF;
export function getUpcoming() {
  const now = Date.now();
  const out = [];
  const covered = new Set();
  const accel = new Set();
  for (const e of events) {
    const startMs = Date.parse(e.at);
    const exact = e.exact !== false;
    const endMs = e.endAt ? Date.parse(e.endAt) : exact ? startMs + (e.hours || 3) * H : startMs + DAY - 1;
    if (e.replacesWeekly !== false) {
      for (let ms = startMs; ms <= endMs; ms += DAY) covered.add(dayKey(lagos(ms)));
      covered.add(dayKey(lagos(endMs)));
    }
    if (e.title.toLowerCase() === 'accelerate') accel.add(dayKey(lagos(startMs)));
    out.push({ id: e.title + startMs, title: e.title, startMs, endMs, exact, time: e.time, dayLabel: label(startMs), place: e.place || place, flyer: e.flyer || null, verse: e.verse || null, ref: e.ref || null, text: e.text || '', live: !!e.live, promoMs: (e.promoDays || 0) * DAY });
  }
  const t0 = lagos(now);
  for (let i = -1; i < 75; i++) {
    const cal = new Date(Date.UTC(t0.y, t0.m, t0.d + i));
    const p = { y: cal.getUTCFullYear(), m: cal.getUTCMonth(), d: cal.getUTCDate() };
    const dow = cal.getUTCDay();
    const k = dayKey(p);
    if (dow === 0 && !covered.has(k)) {
      const s1 = at(p, 7, 0), s2 = at(p, 8, 30), end = at(p, 11, 0);
      out.push({ id: 'sunday' + s1, title: 'Sunday Services', startMs: s1, endMs: end, exact: true, time: '7:00 AM', dayLabel: label(s1), place, flyer: null, verse: null, ref: null, text: '', live: true, promoMs: 0,
        sessions: [
          { title: 'Business and Leadership Masterclass', time: '7:00 AM', startMs: s1, endMs: s2 },
          { title: 'Koinonia Service', time: '8:30 AM', startMs: s2, endMs: end },
        ] });
    }
    if (dow === 4 && !covered.has(k)) {
      const s = at(p, 17, 0);
      out.push({ id: 'wisdom' + s, title: 'Wisdom Feast', startMs: s, endMs: at(p, 20, 0), exact: true, time: '5:00 PM', dayLabel: label(s), place, flyer: null, verse: null, ref: null, text: 'Our midweek service.', live: true, promoMs: 0 });
    }
    if (dow === 6 && p.d <= 7 && !covered.has(k) && !accel.has(k)) {
      const s = at(p, 7, 0);
      out.push({ id: 'accelerate' + s, title: 'Accelerate', startMs: s, endMs: at(p, 12, 0), exact: true, time: '7:00 AM', dayLabel: label(s), place, flyer: null, verse: null, ref: null, text: 'Five hours of prayer, on the first Saturday of every month.', live: false, promoMs: 0 });
    }
  }
  return out.filter(e => e.endMs >= now).sort((a, b) => a.startMs - b.startMs).slice(0, 24);
}