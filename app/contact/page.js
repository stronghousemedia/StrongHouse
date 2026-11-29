import PageHero from '@/components/PageHero';
import { site } from '@/lib/content';
export const metadata = { title: 'Contact' };
export default function Contact() {
  return (<><PageHero tag="Contact" title="Plan your visit">We would love to meet you.</PageHero>
    <div className="wrap"><div className="grid">
      <div className="card"><div className="meta">Address</div><p>{site.address}</p></div>
      <div className="card"><div className="meta">Phone</div><p>{site.phone}</p></div>
      <div className="card"><div className="meta">Email</div><p>{site.email}</p></div>
      {site.services.map(s => <div className="card" key={s.name}><div className="meta">{s.name}</div><p>{s.time}</p></div>)}
    </div></div></>);
}