import PageHero from '@/components/PageHero';
import FormCard from '@/components/FormCard';
import { site } from '@/lib/content';
export const metadata = { title: 'Contact' };
export default function Contact() {
  const map = site.mapUrl || 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(site.address);
  return (<><PageHero tag="Contact" title="Plan your visit">We would love to meet you.</PageHero>
    <div className="wrap two"><FormCard type="contact" phone={site.phone} />
      <div style={{ display: 'grid', gap: 20 }}>
        <div className="card"><div className="meta">Address</div><p>{site.address}</p>{site.landmark ? <p>{site.landmark}</p> : null}<p><a className="btn b" href={map} target="_blank" rel="noopener">Open in Google Maps</a></p></div>
        <div className="card"><div className="meta">Enquiries</div>{site.phones.map(p => <p key={p}><a href={'tel:' + p}>{p}</a></p>)}</div>
        {site.email && !String(site.email).includes('TODO') ? <div className="card"><div className="meta">Email</div><p>{site.email}</p></div> : null}
        {site.services.map(s => <div className="card" key={s.name}><div className="meta">{s.name}</div><p>{s.time}</p></div>)}
      </div></div></>);
}