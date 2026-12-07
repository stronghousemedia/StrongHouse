import Link from 'next/link';
import PageHero from '@/components/PageHero';
import { site } from '@/lib/content';
import { programs } from '@/lib/programs';
import { events } from '@/lib/events';
export const metadata = { title: 'Schedule and programs' };
export const revalidate = 1800;
const months = ['January','February','March','April','May','June','July','August','September','October','November','December'];
const groups = [...months, 'Quarterly', ''];
const label = g => g === '' ? 'Month to be confirmed' : g === 'Quarterly' ? 'Through the year, every 3 months' : g;
const dt = d => new Date(d + 'T00:00:00');
const longDay = d => dt(d).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
const until = d => {
  const t = new Date().toISOString().slice(0, 10);
  const n = Math.round((dt(d) - dt(t)) / 86400000);
  return n <= 0 ? 'Today' : n === 1 ? 'Tomorrow' : 'In ' + n + ' days';
};
const stillOn = e => new Date(e.at).getTime() + (e.hours || 4) * 3600000 >= Date.now();
export default function Schedule() {
  const up = events.filter(stillOn);
  const next = up[0];
  const rest = up.slice(1);
  return (<>
    <PageHero tag="Schedule" title="Schedule and programs">Our next gatherings, weekly services and the programs that shape our year.</PageHero>
    <div className="wrap">
      {next ? (
        <section className={'next' + (next.flyer ? ' hasflyer' : '')} aria-label="Next event">
          <div className="ntext">
            <div className="tag">Next event &middot; {until(next.date)}</div>
            <h2>{next.title}</h2>
            <p className="nwhen">{longDay(next.date)} &middot; {next.time}</p>
            <p>{next.place}</p>
            <p>{next.text}</p>
            {next.verse && <blockquote className="nverse">&ldquo;{next.verse}&rdquo;<cite>{next.ref}</cite></blockquote>}
            <Link href="/contact" className="btn w">Plan your visit</Link>
          </div>
          {next.flyer && <a href={next.flyer} target="_blank" rel="noopener" className="nflyer"><img src={next.flyer} alt={next.title + ' flyer'} /></a>}
        </section>
      ) : <p>More events will be announced soon.</p>}
      {rest.length > 0 && (<>
        <h2 style={{ marginTop: 40 }}>Coming up</h2>
        <div className="grid">{rest.map(e => (
          <div className="card evc" key={e.title + e.date}>
            {e.flyer && <a href={e.flyer} target="_blank" rel="noopener" className="evflyer"><img src={e.flyer} alt={e.title + ' flyer'} loading="lazy" /></a>}
            <div className="meta">{longDay(e.date)} &middot; {e.time}</div>
            <h3>{e.title}</h3><p>{e.text}</p><p className="meta">{e.place}</p>
          </div>))}</div></>)}
    </div>
    <div className="wrap" style={{ paddingTop: 0 }}><h2>Weekly services</h2>
      <div className="grid">{site.services.map(s => <div className="card" key={s.name}><div className="meta">Weekly</div><h3>{s.name}</h3><p>{s.time}</p></div>)}</div>
      <p className="meta" style={{ marginTop: 14 }}>{site.address}</p></div>
    <div className="wrap" id="programs" style={{ paddingTop: 0 }}><h2>Our year at a glance</h2>
      {groups.map(g => {
        const list = programs.filter(p => p.month === g);
        if (!list.length) return null;
        return (<section key={g || 'tbc'} className="pgroup">
          <h3 className="pmonth">{label(g)}</h3>
          <div className="grid">{list.map(p => (
            <div className="card pcard" key={p.slug}>
              <div className="plogo"><span>{p.name}</span></div>
              <div className="meta">{p.freq}{p.month && p.month !== 'Quarterly' ? ' \u00B7 ' + p.month : ''}</div>
              <h3><Link href={'/programs/' + p.slug}>{p.name}</Link></h3><p>{p.text}</p>
              <div className="ptags"><span>Gathering</span><span>Benin City</span></div>
            </div>))}</div>
        </section>);
      })}
    </div></>);
}