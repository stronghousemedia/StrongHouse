import PageHero from '@/components/PageHero';
import { resources } from '@/lib/demo';
export const metadata = { title: 'Resources' };
export default function Resources() {
  return (<><PageHero tag="Resources" title="Resources">Study guides, courses and downloads.</PageHero>
    <div className="wrap"><div className="grid">{resources.map(r => (
      <div className="card" key={r.title}><div className="meta">{r.type} <span className="demo">Sample</span></div><h3>{r.title}</h3><p>{r.text}</p></div>))}</div></div></>);
}