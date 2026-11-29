import PageHero from '@/components/PageHero';
import { site } from '@/lib/content';
import { programs } from '@/lib/programs';
export const metadata = { title: 'Schedule and programs' };
const months = ['January','February','March','April','May','June','July','August','September','October','November','December'];
const groups = [...months, 'Quarterly', ''];
const label = g => g === '' ? 'Month to be confirmed' : g === 'Quarterly' ? 'Through the year, every 3 months' : g;
export default function Schedule() {
  return (<>
    <PageHero tag="Schedule" title="Schedule and programs">Our weekly services and the gatherings that shape our year.</PageHero>
    <div className="wrap"><h2>Weekly services</h2>
      <div className="grid">{site.services.map(s => <div className="card" key={s.name}><div className="meta">Weekly</div><h3>{s.name}</h3><p>{s.time}</p></div>)}</div>
      <p className="meta" style={{marginTop:14}}>{site.address}</p></div>
    <div className="wrap" id="programs" style={{paddingTop:0}}><h2>Flagship programs</h2>
      {groups.map(g => {
        const list = programs.filter(p => p.month === g);
        if (!list.length) return null;
        return (<section key={g || 'tbc'} className="pgroup">
          <h3 className="pmonth">{label(g)}</h3>
          <div className="grid">{list.map(p => (
            <div className="card pcard" key={p.slug}>
              <div className="plogo"><span>{p.name}</span></div>
              <div className="meta">{p.freq}{p.month && p.month !== 'Quarterly' ? ' \u00B7 ' + p.month : ''}</div>
              <h3>{p.name}</h3>
              <p>{p.text}</p>
              <div className="ptags"><span>Gathering</span><span>Benin City</span></div>
            </div>))}</div>
        </section>);
      })}
    </div></>);
}