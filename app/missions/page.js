import PageHero from '@/components/PageHero';
import { site, missions } from '@/lib/content';
export const metadata = { title: 'Missions' };
export default function Missions() {
  return (<><PageHero tag="Missions" title="Beyond the church walls">{site.vision}</PageHero>
    <div className="wrap"><div className="grid">{missions.map(m => <div className="card" key={m.title}><h3>{m.title}</h3><p>{m.text}</p></div>)}</div></div></>);
}