'use client';
import { useState } from 'react';
export default function CopyBtn({ text }) {
  const [ok, setOk] = useState(false);
  return <button type="button" className="copy" onClick={() => { try { navigator.clipboard.writeText(text); } catch (e) {} setOk(true); setTimeout(() => setOk(false), 1500); }}>{ok ? 'Copied' : 'Copy'}</button>;
}