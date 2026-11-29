'use client';
import Link from 'next/link';
import { useState } from 'react';

const covers = [
  'linear-gradient(135deg,#151A54,#0040C1)','linear-gradient(135deg,#0d1033,#5b3fd1)',
  'linear-gradient(135deg,#0b3a6b,#1d8fd1)','linear-gradient(135deg,#3a1a54,#a04fc1)','linear-gradient(135deg,#123d3a,#2fa59a)'
];
const hash = s => [...s].reduce((n, c) => n + c.charCodeAt(0), 0);
const initials = n => n.split(' ').filter(Boolean).slice(0, 2).map(w => w[0]).join('').toUpperCase();
const ts = a => Date.parse(a.date);
const yr = a => new Date(ts(a)).getFullYear();

function Group({ label, name, items, value, set }) {
  return (<div className="lgroup"><label className="lh">{label}</label>
    {['All', ...items].map(v => (
      <label className="lr" key={v}><input type="radio" name={name} checked={value === v} onChange={() => set(v)} /> {v === 'All' ? 'All ' + label.toLowerCase() + (label.endsWith('s') ? '' : 's') : v}</label>
    ))}</div>);
}

export default function ArticleBrowser({ articles }) {
  const [q, setQ] = useState('');
  const [year, setYear] = useState('All');
  const [author, setAuthor] = useState('All');
  const [topic, setTopic] = useState('All');
  const [sort, setSort] = useState('new');
  const years = [...new Set(articles.map(yr))].sort((a, b) => b - a).map(String);
  const authors = [...new Set(articles.map(a => a.author))].sort();
  const topics = [...new Set(articles.map(a => a.topic))].sort();
  const list = articles
    .filter(a => (year === 'All' || String(yr(a)) === year) && (author === 'All' || a.author === author) && (topic === 'All' || a.topic === topic)
      && (a.title + ' ' + a.excerpt + ' ' + a.author + ' ' + a.topic).toLowerCase().includes(q.toLowerCase()))
    .sort((a, b) => sort === 'new' ? ts(b) - ts(a) : ts(a) - ts(b));
  return (
    <div className="wrap lib">
      <aside className="lside">
        <div className="lgroup"><label className="lh">Search</label><input className="lq" placeholder="Search library…" value={q} onChange={e => setQ(e.target.value)} /></div>
        <Group label="Year" name="yr" items={years} value={year} set={setYear} />
        <Group label="Author" name="au" items={authors} value={author} set={setAuthor} />
        <Group label="Topic" name="tp" items={topics} value={topic} set={setTopic} />
      </aside>
      <div>
        <div className="ltop"><span className="meta">Showing {list.length} {list.length === 1 ? 'result' : 'results'}</span>
          <label className="sortby">Sort by <select value={sort} onChange={e => setSort(e.target.value)}><option value="new">Newest first</option><option value="old">Oldest first</option></select></label></div>
        <div className="grid">{list.map(a => (
          <Link href={'/articles/' + a.slug} className="card acard" key={a.slug}>
            <div className="cover" style={{ background: covers[hash(a.topic) % covers.length] }}><span className="chip">Article</span><b>{a.topic}</b></div>
            <div className="abody">
              <h3>{a.title}</h3>
              <div className="meta">{a.date} <span className="demo">Sample</span></div>
              <p>{a.excerpt}</p>
              <div className="aby"><span className="avatar">{initials(a.author)}</span><b>{a.author}</b></div>
            </div>
          </Link>))}
        </div>
        {list.length === 0 && <p>No articles match. Try clearing a filter.</p>}
      </div>
    </div>
  );
}