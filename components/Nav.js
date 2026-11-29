import Link from 'next/link';
import { site } from '@/lib/content';
const links = [['/about','About'],['/missions','Missions'],['/sermons','Sermons'],['/schedule','Schedule'],['/articles','Articles'],['/contact','Contact']];
export default function Nav() {
  return (
    <header className="nav"><div className="navin">
      <Link href="/" className="logo" aria-label={site.name}><img src="/images/logo-white.png" alt={site.name} /></Link>
      <nav>{links.map(([h,t]) => <Link key={h} href={h}>{t}</Link>)}<Link href="/give" className="btn w">Give</Link></nav>
    </div></header>
  );
}