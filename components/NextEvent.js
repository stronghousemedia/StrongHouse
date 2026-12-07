'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
const pad = n => String(n).padStart(2, '0');
const split = ms => { const s = Math.max(0, Math.floor(ms / 1000)); return { d: Math.floor(s / 86400), h: Math.floor((s % 86400) / 3600), m: Math.floor((s % 3600) / 60), s: s % 60 }; };
function pick(items, t) {
  const left = items.filter(e => e.endMs >= t);
  const cur = left.find(e => e.startMs <= t) || left.find(e => e.promoMs && e.startMs - e.promoMs <= t) || left[0] || null;
  return { cur, rest: left.filter(e => e !== cur) };
}
function Sessions({ list, t }) {
  const now = t === null ? null : list.find(s => t >= s.startMs && t < s.endMs);
  return (<ul className="ses">{list.map(s => (
    <li key={s.title} className={now === s ? 'now' : ''}><b>{s.time}</b> {s.title}{now === s ? <em>Now</em> : null}</li>
  ))}</ul>);
}
export default function NextEvent({ items, serverNow, variant = 'full', more = 0 }) {
  const [now, setNow] = useState(null);
  useEffect(() => {
    setNow(Date.now());
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);
  const t = now === null ? serverNow : now;
  const { cur: e, rest } = pick(items, t);
  if (!e) return <p>More events will be announced soon.</p>;
  const started = t >= e.startMs;
  const c = split(e.startMs - t);
  const days = Math.max(1, Math.ceil((e.startMs - t) / 86400000));
  return (<>
    <section className={'ne ' + variant} aria-label="Next event">
      <div className="netext">
        <div className="tag">{started && e.exact ? 'Happening now' : 'Next event'}</div>
        <h2>{e.title}</h2>
        <p className="nwhen">{e.dayLabel}{e.sessions ? '' : ' \u00B7 ' + e.time}</p>
        {e.sessions ? <Sessions list={e.sessions} t={now} /> : null}
        <p>{e.place}</p>
        {e.text ? <p>{e.text}</p> : null}
        {e.verse ? <blockquote className="nverse">&ldquo;{e.verse}&rdquo;<cite>{e.ref}</cite></blockquote> : null}
        <div className="cd" role="timer" aria-live="off">
          {now === null ? <div className="cdb wide"><small>Loading countdown</small></div>
            : started ? <div className="cdb wide live"><b>{e.exact ? 'Happening now' : 'Today'}</b></div>
            : e.exact ? [[c.d, 'Days'], [c.h, 'Hours'], [c.m, 'Minutes'], [c.s, 'Seconds']].map(([n, l]) => <div className="cdb" key={l}><b>{pad(n)}</b><small>{l}</small></div>)
            : <div className="cdb wide"><b>{days === 1 ? 'Tomorrow' : 'In ' + days + ' days'}</b><small>Time to be announced</small></div>}
        </div>
        <div className="neb">
          {started && e.live ? <Link href="/watch" className="btn w">Watch live</Link> : null}
          {variant === 'home' ? <Link href="/schedule" className="btn w">See full schedule</Link> : <Link href="/contact" className="btn w">Plan your visit</Link>}
        </div>
      </div>
      <div className="neart">
        {e.flyer ? <img src={e.flyer} alt={e.title + ' flyer'} /> : <div className="logoart"><img src="/images/logo-white.png" alt="" /><span>{e.title}</span></div>}
      </div>
    </section>
    {variant === 'full' && more > 0 && rest.length > 0 ? (<>
      <h2 style={{ marginTop: 40 }}>Coming up</h2>
      <div className="grid">{rest.slice(0, more).map(x => (
        <div className="card" key={x.id}>
          {x.flyer ? <img src={x.flyer} alt={x.title + ' flyer'} style={{ width: 'calc(100% + 44px)', margin: '-22px -22px 14px', display: 'block' }} loading="lazy" /> : null}
          <div className="meta">{x.dayLabel}{x.sessions ? '' : ' \u00B7 ' + x.time}</div><h3>{x.title}</h3>
          {x.sessions ? <Sessions list={x.sessions} t={null} /> : null}
          {x.text ? <p>{x.text}</p> : null}
        </div>))}</div></>) : null}
  </>);
}