import PageHero from '@/components/PageHero';
import { site, mission, beliefs, leaders, expect } from '@/lib/content';
export const metadata = { title: 'About' };
export default function About() {
  return (<>
    <PageHero tag="About" title="About our house">{site.vision}</PageHero>
    <div className="wrap"><h2>Who we are</h2><p>{mission}</p></div>
    <div className="wrap" style={{paddingTop:0}}><h2>What to expect</h2>
      <div className="grid">{expect.map(x => <div className="card" key={x.title}><h3>{x.title}</h3><p>{x.text}</p></div>)}</div></div>
    <div className="wrap" style={{paddingTop:0}}><h2>What we hold</h2>
      <div className="grid">{beliefs.map(b => <div className="card" key={b.title}><div className="meta">{b.ref}</div><h3>{b.title}</h3><p>{b.text}</p></div>)}</div></div>
    <div className="wrap" style={{paddingTop:0}}><h2>Who leads us</h2>
      <div className="grid">{leaders.map(l => <div className="card" key={l.name}><div className="meta">{l.role}</div><h3>{l.name}</h3><p>{l.bio}</p></div>)}</div></div>
  </>);
}