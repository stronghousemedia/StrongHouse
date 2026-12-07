import PageHero from '@/components/PageHero';
import { resources } from '@/lib/resources';
export const metadata = { title: 'Resources' };
export default function Resources() {
  return (<><PageHero tag="Resources" title="Resources">Books, study guides and downloads to help you grow.</PageHero>
    <div className="wrap">
      {resources.length === 0 ? (
        <div className="card"><div className="meta">Coming soon</div><p>Resources for growing in your faith are on the way.</p></div>
      ) : (
        <div className="grid">{resources.map(r => (
          <div className="card" key={r.title}>
            {r.image ? <img src={r.image} alt={r.title} style={{ width: 'calc(100% + 44px)', margin: '-22px -22px 14px', display: 'block' }} /> : null}
            <div className="meta">{r.type}</div><h3>{r.title}</h3><p>{r.text}</p>
            {r.link ? <a className="btn b" href={r.link} target="_blank" rel="noopener">View</a> : null}
          </div>))}</div>
      )}
    </div></>);
}