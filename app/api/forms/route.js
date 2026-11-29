const types = { contact: 'Contact message', new: 'New visitor', prayer: 'Prayer request' };
const clean = (v, n) => (typeof v === 'string' ? v.trim().slice(0, n) : '');
export async function POST(req) {
  let d;
  try { d = await req.json(); } catch (e) { return Response.json({ ok: false, reason: 'bad-request' }, { status: 400 }); }
  if (d.website) return Response.json({ ok: true });            // honeypot: bots fill this
  const type = clean(d.type, 20);
  if (!types[type]) return Response.json({ ok: false, reason: 'bad-request' }, { status: 400 });
  const f = { name: clean(d.name, 100), email: clean(d.email, 150), phone: clean(d.phone, 40), message: clean(d.message, 3000) };
  if (f.email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f.email)) return Response.json({ ok: false, reason: 'bad-email' }, { status: 400 });
  if (!f.message) return Response.json({ ok: false, reason: 'missing' }, { status: 400 });
  if (type !== 'prayer' && (!f.name || (!f.email && !f.phone))) return Response.json({ ok: false, reason: 'missing' }, { status: 400 });
  const key = process.env.RESEND_API_KEY, to = process.env.FORMS_TO_EMAIL;
  if (!key || !to) return Response.json({ ok: false, reason: 'not-configured' }, { status: 503 });
  const subject = ('[Website] ' + types[type] + (f.name ? ' from ' + f.name : '')).replace(/[\r\n]/g, ' ').slice(0, 150);
  const text = types[type] + '\n\nName: ' + (f.name || '-') + '\nEmail: ' + (f.email || '-') + '\nPhone: ' + (f.phone || '-') + '\n\n' + f.message;
  const r = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: 'Bearer ' + key, 'Content-Type': 'application/json' },
    body: JSON.stringify({ from: 'StrongHouse Website <onboarding@resend.dev>', to: [to], reply_to: f.email || undefined, subject, text }),
  });
  if (!r.ok) return Response.json({ ok: false, reason: 'send-failed' }, { status: 502 });
  return Response.json({ ok: true });
}