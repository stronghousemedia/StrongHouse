import PageHero from '@/components/PageHero';
import Pastors from '@/components/Pastors';
import { site, mission, leaders, expect } from '@/lib/content';
import { vision, missionPoints, passions, declaration, declarationEnd, scripture } from '@/lib/about';
export const metadata = { title: 'About' };
export default function About() {
  return (<>
    <PageHero tag="About" title="About StrongHouse">{vision}</PageHero>
    <div className="wrap"><div className="card scrip"><div className="meta">Our scripture</div><blockquote>{scripture.text}</blockquote><cite>{scripture.ref}</cite>{scripture.notice ? <small className="snote">{scripture.notice}</small> : null}</div></div>
    <div className="wrap"><h2>Who we are</h2><p>{mission}</p></div>
    <div className="wrap" style={{paddingTop:0}}><div className="grid">
      <div className="card"><div className="meta">Vision</div><h3>{vision}</h3></div>
      <div className="card"><div className="meta">Mission</div>{missionPoints.map(m => <p key={m} className="mpoint">{m}</p>)}</div>
    </div></div>
    <div className="wrap" style={{paddingTop:0}}><h2>Our passions</h2>
      <div className="grid">{passions.map((p, i) => <div className="card" key={p.name}><div className="meta">{String(i + 1).padStart(2, '0')}</div><h3>{p.name}</h3><p>{p.text}</p></div>)}</div></div>
    <div className="band"><div className="wrap decl"><div className="tag">Family declaration</div>
      {declaration.map(l => <p key={l}>{l}</p>)}<p className="declend">{declarationEnd}</p></div></div>
    <div className="wrap"><h2>What to expect</h2>
      <div className="grid">{expect.map(x => <div className="card" key={x.title}><h3>{x.title}</h3><p>{x.text}</p></div>)}</div></div>
    <div className="wrap" style={{paddingTop:0}}><h2>Who leads us</h2>
      <Pastors leaders={leaders} /></div>
  </>);
}