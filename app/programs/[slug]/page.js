import Link from 'next/link';
import { notFound } from 'next/navigation';
import PageHero from '@/components/PageHero';
import { programs } from '@/lib/programs';
import { events } from '@/lib/events';
export function generateStaticParams() { return programs.map(p => ({ slug: p.slug })); }
export function generateMetadata({ params }) { const p = programs.find(x => x.slug === params.slug); return { title: p ? p.name : 'Program' }; }
const fmtDay = at => new Intl.DateTimeFormat('en-GB', { timeZone: 'Africa/Lagos', weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(at));
export default function Program({ params }) {
  const p = programs.find(x => x.slug === params.slug);
  if (!p) notFound();
  const ev = events.find(e => e.title.toLowerCase() === p.name.toLowerCase());
  const when = p.freq + (p.month && !['Quarterly', 'Monthly'].includes(p.month) ? ' \u00B7 ' + p.month : '');
  return (<><PageHero tag="Programs" title={p.name}>{when}</PageHero>
    <div className="wrap two">
      <div style={{ display: 'grid', gap: 20 }}>
        <div className="card"><div className="meta">About this gathering</div><p>{p.text}</p></div>
        {ev ? (<div className="card"><div className="meta">Next date</div><h3>{fmtDay(ev.at)}</h3><p>{ev.time} &middot; {ev.place}</p>
          {ev.verse && <blockquote className="nverse" style={{ color: 'var(--mute)' }}>&ldquo;{ev.verse}&rdquo;<cite>{ev.ref}</cite></blockquote>}</div>)
          : p.note ? (<div className="card"><div className="meta">Next date</div><h3>{p.note}</h3></div>) : null}
        <p><Link href="/contact" className="btn b">Plan your visit</Link> <Link href="/schedule" className="btn b" style={{ marginLeft: 8 }}>Back to schedule</Link></p>
      </div>
      {ev && ev.flyer ? <a href={ev.flyer} target="_blank" rel="noopener"><img src={ev.flyer} alt={p.name + ' flyer'} style={{ width: '100%', display: 'block' }} /></a>
        : <div className="plogo" style={{ height: 260 }}><span>{p.name}</span></div>}
    </div></>);
}