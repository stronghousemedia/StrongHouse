export const place = 'Stronghouse Complex, 61 Akpakpava Road, Benin City';
// SPECIAL EVENTS: add new ones here, in any order.
// at = start time in Nigerian time (+01:00).  endAt = end time (optional).  hours = length if no endAt (default 3).
// exact: false = the time is not known yet (the countdown then shows days only).
// A special event replaces the normal Sunday or Thursday services on every day it covers (set replacesWeekly: false to keep them).
// live: true = shows a Watch live button while it is on.   promoDays = how many days ahead it becomes the main event.
// To change one month's Accelerate, add an event titled 'Accelerate' with its own date and time.
export const events = [
  { title: 'Thanksgiving Service', at: '2026-12-13T08:00:00+01:00', endAt: '2026-12-13T11:00:00+01:00', time: '8:00 AM', live: true, promoDays: 7, place, ref: 'Psalm 100:4',
    verse: 'Enter into his gates with thanksgiving, and into his courts with praise: be thankful unto him, and bless his name.',
    text: 'Join us for our Thanksgiving Service.' },
  { title: 'Award and Dinner Night', at: '2026-12-13T16:00:00+01:00', hours: 4, time: '4:00 PM', promoDays: 7, place, text: 'An evening of awards and dinner.' },
  { title: 'Night of Emphasis', at: '2026-12-31T20:00:00+01:00', endAt: '2027-01-01T00:31:00+01:00', time: '8:00 PM', promoDays: 7, place,
    text: 'Our crossover service into the new year.' },
];