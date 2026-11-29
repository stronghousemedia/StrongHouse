'use client';
import Link from 'next/link';
import { useState } from 'react';

const ts = s => Date.parse(s.date);
const yr = s => new Date(ts(s)).getFullYear();
const thumb = id => 'https://i.ytimg.com/vi/' + id + '/hqdefault.jpg';

function Group({ label, name, items, value, set }) {
  return (<div className="lgroup"><label className="lh">{label}</label>
    {['All', ...items].map(v => (
      <label className="lr" key={v}><input type="radio" name={name} checked={value === v} onChange={() => set(v)} /> {v}</label>
    ))}</div>);
}

export default function SermonBrowser({ sermons }) {
  const [q, setQ] = useState('');
  const [year, setYear] = useState('All');
  const [speaker, setSpeaker] = useState('All');
  const [series, setSeries] = useState('All');
  const [sort, setSort] = useState('new');
  const years = [...new Set(sermons.map(yr))].sort((a, b) => b - a).map(String);
  const speakers = [...new Set(sermons.map(s => s.speaker))].sort();
  const seriesList = [...new Set(sermons.map(s => s.series))].sort();
  const list = sermons
    .filter(s => (year === 'All' || String(yr(s)) === year) && (speaker === 'All' || s.speaker === speaker) && (series === 'All' || s.series === series)
      && (s.title + ' ' + s.speaker + ' ' + s.series + ' ' + (s.scripture || '')).toLowerCase().includes(q.toLowerCase()))
    .sort((a, b) => sort === 'new' ? ts(b) - ts(a) : ts(a) - ts(b));
  return (
    <div className="wrap lib">
      <aside className="lside">
        <div className="lgroup"><label className="lh">Search</label><input className="lq" placeholder="Search sermons..." value={q} onChange={e => setQ(e.target.value)} /></div>
        <Group label="Year" name="yr" items={years} value={year} set={setYear} />
        <Group label="Speakers" name="sp" items={speakers} value={speaker} set={setSpeaker} />
        <Group label="Series" name="se" items={seriesList} value={series} set={setSeries} />
      </aside>
      <div>
        <div className="ltop"><span className="meta">Showing {list.length} {list.length === 1 ? 'result' : 'results'}</span>
          <label className="sortby">Sort by <select value={sort} onChange={e => setSort(e.target.value)}><option value="new">Newest first</option><option value="old">Oldest first</option></select></label></div>
        <div className="grid">{list.map(s => (
          <div className="card" key={s.title}>
            {s.id
              ? <Link href={'/sermons/' + s.id} className="thumb ythumb" aria-label={'Watch ' + s.title}><img src={thumb(s.id)} alt="" loading="lazy" /><div className="play">&#9654;</div></Link>
              : <div className="thumb"><div className="play">&#9654;</div></div>}
            <div className="meta">{s.series}{s.sample && <span className="demo">Sample</span>}</div>
            <h3>{s.title}</h3>
            <div className="by"><b>{s.speaker}</b><span>{s.date}</span>{s.length && <span>{s.length}</span>}</div>
            <p style={{ marginTop: 12 }}><Link href={s.id ? '/sermons/' + s.id : '/watch'} className="btn b">Watch</Link></p>
          </div>))}
        </div>
        {list.length === 0 && <p>No sermons match. Try clearing a filter.</p>}
      </div>
    </div>
  );
}