'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { site } from '@/lib/content';
const links = [['/about','About'],['/missions','Missions'],['/sermons','Sermons'],['/schedule','Schedule'],['/articles','Articles'],['/contact','Contact']];
export default function Nav() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  useEffect(() => {
    const onKey = e => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);
  return (
    <header className="nav"><div className="navin">
      <Link href="/" className="logo" aria-label={site.name} onClick={close}><img src="/images/logo-white.png" alt={site.name} /></Link>
      <button type="button" className={'hb' + (open ? ' x' : '')} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="mainmenu" onClick={() => setOpen(o => !o)}>
        <span /><span /><span />
      </button>
      <div id="mainmenu" className={'mnav' + (open ? ' open' : '')} role="navigation" aria-label="Main">
        {links.map(([h, t]) => <Link key={h} href={h} onClick={close}>{t}</Link>)}
        <Link href="/give" className="btn w mgive" onClick={close}>Give</Link>
      </div>
    </div></header>
  );
}