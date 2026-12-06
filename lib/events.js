import { site } from '@/lib/content';
const place = site.address.replace(', Nigeria', '');
// Keep in date order. Add new events here.
export const events = [
  { title: 'Thanksgiving Service', date: '2026-12-13', time: '8:00 AM', place, text: 'A service of gratitude.' },
  { title: 'Awards and Dinner Service', date: '2026-12-13', time: 'Afternoon', place, text: 'TODO: add a short description.' },
  { title: 'Night of Emphasis', date: '2026-12-31', time: 'TODO time', place, text: 'Our crossover service into the new year.' },
];