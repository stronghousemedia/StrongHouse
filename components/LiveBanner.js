'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
function lagos() {
  const parts = new Intl.DateTimeFormat('en-US', { timeZone: 'Africa/Lagos', weekday: 'short', hour: 'numeric', hour12: false }).formatToParts(new Date());
  const get = t => (parts.find(x => x.type === t) || {}).value;
  return { day: get('weekday'), hour: parseInt(get('hour'), 10) % 24 };
}
export default function LiveBanner() {
  const [msg, setMsg] = useState(null);
  useEffect(() => {
    const check = () => {
      const { day, hour } = lagos();
      if (day === 'Sun' && hour >= 6 && hour < 13) setMsg('Today: Business and Leadership Masterclass 7:00 AM \u00B7 Koinonia Service 8:30 AM');
      else if (day === 'Thu' && hour >= 12 && hour < 20) setMsg('Today: Wisdom Feast at 5:00 PM');
      else setMsg(null);
    };
    check();
    const t = setInterval(check, 300000);
    return () => clearInterval(t);
  }, []);
  if (!msg) return null;
  return (<div className="livebar" role="status"><span className="dot" aria-hidden="true" /><span>{msg}</span><Link href="/watch" className="btn w">Watch live</Link></div>);
}