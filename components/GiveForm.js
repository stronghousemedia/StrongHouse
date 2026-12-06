'use client';
import { useState } from 'react';
const cats = ['Tithe','Offering','Special projects','Thanksgiving','First fruit','Missions'];
const amts = ['5,000','10,000','25,000','Other'];
export default function GiveForm() {
  const [cat, setCat] = useState('Tithe');
  const [freq, setFreq] = useState('once');
  const [amt, setAmt] = useState('10,000');
  const [shown, setShown] = useState(false);
  return (
    <div className="card giveform">
      <label>Giving to</label>
      <div className="opts">{cats.map(c => <button type="button" key={c} className={c === cat ? 'on' : ''} onClick={() => setCat(c)}>{c}</button>)}</div>
      <label>How often</label>
      <div className="opts two"><button type="button" className={freq === 'once' ? 'on' : ''} onClick={() => setFreq('once')}>Give once</button><button type="button" className={freq === 'monthly' ? 'on' : ''} onClick={() => setFreq('monthly')}>Give monthly</button></div>
      <label>Amount (&#8358;)</label>
      <div className="opts four">{amts.map(a => <button type="button" key={a} className={a === amt ? 'on' : ''} onClick={() => setAmt(a)}>{a}</button>)}</div>
      <button type="button" className="btn b big" onClick={() => setShown(true)}>Give {amt === 'Other' ? '' : '\u20A6' + amt} to {cat}</button>
      {shown && <p className="note">Online card giving is coming soon. To give {cat.toLowerCase()} now, please use one of the bank accounts beside this form and mention &ldquo;{cat}&rdquo; in the narration.</p>}
    </div>
  );
}