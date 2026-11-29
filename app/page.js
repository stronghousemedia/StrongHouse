import Link from 'next/link';
import HeroSlider from '@/components/HeroSlider';
import { missions, leaders } from '@/lib/content';
import { passions } from '@/lib/about';
import { events } from '@/lib/demo';
import { sermons } from '@/lib/sermons';
export const revalidate = 3600;
const fmt = d => new Date(d + 'T00:00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
export default function Home() {
  const today = new Date().toISOString().slice(0, 10);
  const next = [...events].sort((a, b) => a.date.localeCompare(b.date)).find(e => e.date >= today);
  const s = sermons[0];
  return (
    <div className="home">
      <HeroSlider />
      <section className="wrap"><h2>Our missions</h2>
        <div className="grid">{missions.map(m => <div className="card" key={m.title}><h3>{m.title}</h3><p>{m.text}</p></div>)}</div></section>
      <section className="band"><div className="wrap"><h2>Our passions</h2>
        <div className="chips">{passions.map(p => <Link href="/about" key={p.name}>{p.name}</Link>)}</div></div></section>
      <section className="wrap"><div className="grid">
        <div className="card">
          {s.id && <Link href={'/sermons/' + s.id} className="thumb ythumb" aria-label={'Watch ' + s.title}><img src={'https://i.ytimg.com/vi/' + s.id + '/hqdefault.jpg'} alt="" /><div className="play">&#9654;</div></Link>}
          <div className="meta">Latest teaching{s.sample && <span className="demo">Sample</span>}</div><h3>{s.title}</h3><p>{s.speaker} &middot; {s.date}</p>
          <Link href={s.id ? '/sermons/' + s.id : '/sermons'} className="btn b">Watch</Link> <Link href="/sermons" className="btn b" style={{ marginLeft: 8 }}>All sermons</Link></div>
        {next && <div className="card"><div className="meta">Next event <span className="demo">Sample</span></div><h3>{next.title}</h3><p>{fmt(next.date)} &middot; {next.place}</p><Link href="/schedule" className="btn b">See schedule</Link></div>}
      </div></section>
      <section className="wrap" style={{paddingTop:0}}><h2>Who leads us</h2>
        <div className="grid">{leaders.map(l => <div className="card" key={l.name}><div className="meta">{l.role}</div><h3>{l.name}</h3></div>)}</div>
        <p style={{marginTop:18}}><Link href="/about" className="btn b">Meet the team</Link></p></section>
      <section className="band"><div className="wrap"><h2>Give</h2><p>Support the work of the house.</p><Link href="/give" className="btn w">Give</Link></div></section>
    </div>
  );
}