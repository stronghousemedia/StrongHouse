import PageHero from '@/components/PageHero';
import { site } from '@/lib/content';
export const metadata = { title: 'Watch live' };
export default function Watch() {
  const yt = site.socials.YouTube;
  return (<><PageHero tag="Watch live" title="Watch live">Our services stream live on YouTube on StrongHouse Global Network.</PageHero>
    <div className="wrap"><div className="grid">
      {site.services.map(s => <div className="card" key={s.name}><div className="meta">{s.time}</div><h3>{s.name}</h3></div>)}
    </div>
    {yt && yt.startsWith('http') && <p style={{marginTop:24}}><a className="btn b" href={yt} target="_blank" rel="noopener">Open YouTube</a></p>}</div></>);
}