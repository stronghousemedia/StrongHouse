export const place = 'Stronghouse Complex, 61 Akpakpava Road, Benin City';
// SPECIAL EVENTS: add new ones here, in any order.
// at = start time in Nigerian time (+01:00).   hours = how long it counts as "happening now" (default 3).
// exact: false = the time is not known yet (the countdown then shows days only).
// replacesWeekly: true = takes the place of that day's normal Sunday or Thursday service.
// live: true = shows a Watch live button while it is on.   promoDays = how many days ahead it becomes the main event.
export const events = [
  { title: 'Thanksgiving Service', at: '2026-12-13T08:00:00+01:00', time: '8:00 AM', hours: 3, replacesWeekly: true, live: true, promoDays: 7, place, ref: 'Psalm 100:4',
    verse: 'Enter into his gates with thanksgiving, and into his courts with praise: be thankful unto him, and bless his name.',
    text: 'Join us for our Thanksgiving Service.' },
  { title: 'Award and Dinner Night', at: '2026-12-13T16:00:00+01:00', time: '4:00 PM', hours: 4, promoDays: 7, place, text: 'An evening of awards and dinner.' },
  { title: 'Night of Emphasis', at: '2026-12-31T00:00:00+01:00', exact: false, time: 'Time to be announced', promoDays: 7, place,
    text: 'Our crossover service into the new year.' },
];