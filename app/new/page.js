import PageHero from '@/components/PageHero';
import FormCard from '@/components/FormCard';
import { site } from '@/lib/content';
export const metadata = { title: "I'm new" };
export default function New() {
  return (<><PageHero tag="Welcome" title="New here?">We would love to meet you at {site.name}.</PageHero>
    <div className="wrap two"><FormCard type="new" phone={site.phone} />
      <div className="card"><div className="meta">What happens next</div><h3>A warm welcome</h3><p>Someone from the church will reach out to you. You can also come any Sunday: see the Schedule page for times.</p></div></div></>);
}