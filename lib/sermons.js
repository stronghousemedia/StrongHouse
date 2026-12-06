import { sermons as samples } from '@/lib/demo';
// ADD A REAL SERMON: paste its YouTube link in "url" and fill the rest. The thumbnail comes from the link.
const real = [
  { url: 'https://www.youtube.com/live/2qBi-r9_EFo', title: 'Koinonia Service', speaker: 'Pastor Lilian Ogbeide', date: '6 Dec 2026', series: 'Koinonia Service', scripture: '', length: '' },
  { url: 'https://www.youtube.com/live/LK5SIeNgFY0', title: 'You Shall Receive Power', speaker: 'Pastor Franklin Chuks', date: '29 Nov 2026', series: 'Live service', scripture: '', length: '' },
];
const idOf = u => ((u || '').match(/(?:live\/|v=|youtu\.be\/|embed\/)([A-Za-z0-9_-]{11})/) || [])[1];
export const sermons = [
  ...real.map(s => ({ ...s, id: idOf(s.url) })),
  ...samples.map(s => ({ ...s, sample: true })),
];
export const thumb = id => 'https://i.ytimg.com/vi/' + id + '/hqdefault.jpg';