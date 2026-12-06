'use client';
import { useState } from 'react';
import CopyBtn from '@/components/CopyBtn';
const cats = ['Tithe', 'Offering', 'Special projects', 'Thanksgiving', 'First fruit', 'Missions'];
export default function GiveForm({ accounts }) {
  const [cat, setCat] = useState(null);
  const acct = cat ? accounts.find(a => a.for.includes(cat)) : null;
  return (
    <div>
      <div className="gv-chips" role="group" aria-label="What are you giving to">
        {cats.map(c => (
          <button key={c} type="button" className="gv-chip" aria-pressed={c === cat} onClick={() => setCat(c === cat ? null : c)}>{c}</button>
        ))}
      </div>
      <div aria-live="polite">
        {!cat && <p className="gv-hint">Tap what you are giving to, and the account will appear.</p>}
        {cat && acct && (
          <div className="card gv-reveal">
            <div className="meta">Giving to {cat}</div>
            <div className="gv-num">{acct.number}</div>
            <div className="gv-bank">{acct.bank} &middot; {acct.name}</div>
            <div className="gv-actions"><CopyBtn text={acct.number} /></div>
            <p className="gv-note">Please write &ldquo;{cat}&rdquo; in the narration of your transfer.</p>
          </div>
        )}
        {cat && !acct && <p className="gv-hint">Please call us for the account for this giving.</p>}
      </div>
    </div>
  );
}