import PageHero from '@/components/PageHero';
import { site } from '@/lib/content';
import { sermons } from '@/lib/sermons';
export const metadata = { title: 'Watch live' };
export default function Watch() {
  const latest = sermons.find(s => s.id);
  const yt = site.socials.YouTube;
  return (<><PageHero tag="Watch live" title="Watch live">Our services stream live on YouTube on StrongHouse Global Network.</PageHero>
    <div className="wrap" style={{ maxWidth: 900 }}>
      {latest && (<><div className="meta">Latest service</div><h2>{latest.title}</h2>
        <div className="embed"><iframe src={'https://www.youtube-nocookie.com/embed/' + latest.id} title={latest.title} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen /></div></>)}
      {yt && yt.startsWith('http') && <p style={{ marginTop: 22 }}><a className="btn b" href={yt} target="_blank" rel="noopener">Open our YouTube channel</a></p>}
    </div>
    <div className="wrap" style={{ paddingTop: 0 }}><h2>Service times</h2>
      <div className="grid">{site.services.map(s => <div className="card" key={s.name}><div className="meta">{s.time}</div><h3>{s.name}</h3></div>)}</div></div></>);
}