'use client';
import { useState } from 'react';
const defs = {
  contact: { title: 'Send us a message', btn: 'Send message', msg: 'Your message', need: true, req: { name: true } },
  new: { title: 'Tell us about you', btn: 'Say hello', msg: 'Anything we should know? (optional)', need: true, req: { name: true }, msgOptional: true },
  prayer: { title: 'Share your request', btn: 'Send prayer request', msg: 'Your prayer request', need: false, req: {} },
};
export default function FormCard({ type, phone }) {
  const d = defs[type];
  const [v, setV] = useState({ name: '', email: '', phone: '', message: '', website: '' });
  const [st, setSt] = useState('idle');
  const [err, setErr] = useState('');
  const set = k => e => setV({ ...v, [k]: e.target.value });
  async function submit(e) {
    e.preventDefault();
    setErr('');
    if (d.need && !v.email.trim() && !v.phone.trim()) { setErr('Please give an email or a phone number so we can reach you.'); return; }
    if (!d.msgOptional && !v.message.trim()) { setErr('Please write a short message.'); return; }
    if (d.msgOptional && !v.message.trim()) v.message = 'Please contact me.';
    setSt('sending');
    try {
      const r = await fetch('/api/forms', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...v, type }) });
      const j = await r.json().catch(() => ({}));
      if (r.ok && j.ok) { setSt('done'); return; }
      setSt('idle');
      setErr(j.reason === 'not-configured' ? 'Our online forms are not switched on yet. Please call ' + phone + ' instead.' : j.reason === 'bad-email' ? 'That email address does not look right.' : 'We could not send this. Please try again or call ' + phone + '.');
    } catch (x) { setSt('idle'); setErr('No connection. Please try again or call ' + phone + '.'); }
  }
  if (st === 'done') return <div className="card"><div className="meta">Thank you</div><h3>We received it</h3><p>Someone from the church will get back to you.</p></div>;
  return (
    <form className="card fform" onSubmit={submit} noValidate>
      <h3>{d.title}</h3>
      <label htmlFor={type + '-name'}>Full name{d.req.name ? '' : ' (optional)'}</label>
      <input id={type + '-name'} value={v.name} onChange={set('name')} autoComplete="name" />
      <label htmlFor={type + '-email'}>Email address{d.need ? '' : ' (optional)'}</label>
      <input id={type + '-email'} type="email" value={v.email} onChange={set('email')} autoComplete="email" />
      <label htmlFor={type + '-phone'}>Phone or WhatsApp{d.need ? '' : ' (optional)'}</label>
      <input id={type + '-phone'} type="tel" value={v.phone} onChange={set('phone')} autoComplete="tel" />
      <label htmlFor={type + '-msg'}>{d.msg}</label>
      <textarea id={type + '-msg'} value={v.message} onChange={set('message')} />
      <input className="hp" tabIndex={-1} autoComplete="off" aria-hidden="true" name="website" value={v.website} onChange={set('website')} />
      {err && <div className="fmsg err" role="alert">{err}</div>}
      <button type="submit" className="btn b big" disabled={st === 'sending'} style={{ cursor: 'pointer' }}>{st === 'sending' ? 'Sending...' : d.btn}</button>
    </form>
  );
}