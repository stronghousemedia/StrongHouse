import PageHero from '@/components/PageHero';
import FormCard from '@/components/FormCard';
import { site } from '@/lib/content';
export const metadata = { title: 'Prayer request' };
export default function Prayer() {
  return (<><PageHero tag="Prayer" title="Prayer request">Let us stand with you in prayer.</PageHero>
    <div className="wrap two"><FormCard type="prayer" phone={site.phone} />
      <div className="card"><div className="meta">Our promise</div><h3>We will pray</h3><p>Every request is read by our pastoral team. Leave your name and contact only if you would like us to follow up.</p></div></div></>);
}