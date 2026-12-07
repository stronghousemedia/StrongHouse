'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
export default function LiveBanner({ items = [] }) {
  const [e, setE] = useState(null);
  const [t, setT] = useState(0);
  useEffect(() => {
    const check = () => {
      const now = Date.now();
      setT(now);
      setE(items.find(x => (x.exact ? x.startMs - 3 * 3600000 : x.startMs) <= now && now <= x.endMs) || null);
    };
    check();
    const timer = setInterval(check, 60000);
    return () => clearInterval(timer);
  }, [items]);
  if (!e) return null;
  const msg = e.sessions ? e.sessions.map(s => s.title + ' ' + s.time).join(' \u00B7 ') : e.title + (e.exact ? ' ' + e.time : '');
  const started = t >= e.startMs;
  return (<div className="livebar" role="status"><span className="dot" aria-hidden="true" /><span>{started ? 'Now: ' : 'Today: '}{msg}</span>{e.live ? <Link href="/watch" className="btn w">Watch live</Link> : null}</div>);
}