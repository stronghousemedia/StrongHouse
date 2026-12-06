import PageHero from '@/components/PageHero';
import GiveForm from '@/components/GiveForm';
import { site, accounts } from '@/lib/content';
export const metadata = { title: 'Give' };
export default function Give() {
  return (<><PageHero tag="Give" title="Your giving builds the house">Give toward the work of leading men beyond the church walls.</PageHero>
    <div className="wrap" style={{ maxWidth: 820 }}>
      <h2>What are you giving to?</h2>
      <GiveForm accounts={accounts} />
      <div className="card" style={{ marginTop: 28 }}>
        <div className="meta">Online card giving</div>
        <p>Coming soon. For now, please give by bank transfer.</p>
        <p>For enquiries call {site.phones.join(' or ')}.</p>
      </div>
    </div></>);
}