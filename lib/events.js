const place = 'Stronghouse Complex, 61 Akpakpava Road, Benin City';
// Keep in date and time order. "at" is the start time in Nigerian time (+01:00). "hours" is how long it stays "next" (default 4).
export const events = [
  { title: 'Thanksgiving Service', date: '2026-12-13', at: '2026-12-13T08:00:00+01:00', time: '8:00 AM', place, ref: 'Psalm 100:4',
    verse: 'Enter into his gates with thanksgiving, and into his courts with praise: be thankful unto him, and bless his name.',
    text: 'Join us for our Thanksgiving Service.' },
  { title: 'Award and Dinner Night', date: '2026-12-13', at: '2026-12-13T16:00:00+01:00', time: '4:00 PM', place, text: 'An evening of awards and dinner.' },
  { title: 'Night of Emphasis', date: '2026-12-31', at: '2026-12-31T00:00:00+01:00', hours: 24, time: 'TODO time', place,
    text: 'Our crossover service into the new year.' },
];