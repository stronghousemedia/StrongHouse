import Link from 'next/link';
import PageHero from '@/components/PageHero';
import NextEvent from '@/components/NextEvent';
import ScheduleTabs from '@/components/ScheduleTabs';
import { site } from '@/lib/content';
import { programs } from '@/lib/programs';
import { getUpcoming } from '@/lib/schedule';
export const metadata = { title: 'Schedule and programs' };
export const revalidate = 1800;
const months = ['January','February','March','April','May','June','July','August','September','October','November','December'];
const groups = [...months, 'Monthly', 'Quarterly', ''];
const label = g => g === '' ? 'Month to be confirmed' : g === 'Monthly' ? 'Every month' : g === 'Quarterly' ? 'Through the year, every 3 months' : g;
const named = ['Monthly', 'Quarterly'];
export default function Schedule() {
  const items = getUpcoming();
  const weekly = (<>
    <h2>Weekly services</h2>
    <div className="grid">{site.services.map(s => <div className="card" key={s.name}><div className="meta">Weekly</div><h3>{s.name}</h3><p>{s.time}</p></div>)}</div>
    <p className="meta" style={{ marginTop: 14 }}>{site.address}</p>
  </>);
  const year = (<>
    <h2>Our year at a glance</h2>
    {groups.map(g => {
      const list = programs.filter(p => p.month === g);
      if (!list.length) return null;
      return (<section key={g || 'tbc'} className="pgroup">
        <h3 className="pmonth">{label(g)}</h3>
        <div className="grid">{list.map(p => (
          <div className="card pcard" key={p.slug}>
            <div className="plogo"><span>{p.name}</span></div>
            <div className="meta">{p.freq}{p.month && !named.includes(p.month) ? ' \u00B7 ' + p.month : ''}</div>
            <h3><Link href={'/programs/' + p.slug}>{p.name}</Link></h3>{p.note ? <p className="meta">{p.note}</p> : null}<p>{p.text}</p>
            <div className="ptags"><span>Gathering</span><span>Benin City</span></div>
          </div>))}</div>
      </section>);
    })}
  </>);
  return (<>
    <PageHero tag="Schedule" title="Schedule and programs">Our next gatherings, weekly services and the programs that shape our year.</PageHero>
    <div className="wrap">
      <ScheduleTabs upcoming={<NextEvent items={items} serverNow={Date.now()} more={5} />} weekly={weekly} year={year} />
    </div></>);
}