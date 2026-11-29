import Link from 'next/link';
import HeroSlider from '@/components/HeroSlider';
import { missions } from '@/lib/content';
export default function Home() {
  return (
    <div className="home">
      <HeroSlider />
      <section className="wrap"><h2>Our missions</h2>
        <div className="grid">{missions.map(m => <div className="card" key={m.title}><h3>{m.title}</h3><p>{m.text}</p></div>)}</div></section>
      <section className="band"><div className="wrap"><h2>Give</h2><p>Support the work of the house.</p><Link href="/give" className="btn w">Give</Link></div></section>
    </div>
  );
}