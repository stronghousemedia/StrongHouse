import PageHero from '@/components/PageHero';
import GiveForm from '@/components/GiveForm';
import CopyBtn from '@/components/CopyBtn';
import { site, accounts } from '@/lib/content';
export const metadata = { title: 'Give' };
export default function Give() {
  return (<><PageHero tag="Give" title="Your giving builds the house">Give toward the work of leading men beyond the church walls.</PageHero>
    <div className="wrap two"><GiveForm />
      <div className="card panel"><div className="meta">Prefer a bank transfer?</div>
        {accounts.map(a => (
          <div key={a.number} className="acct">
            <div><small>{a.purpose}</small><b>{a.number}</b><small>{a.bank} &middot; {a.name}</small></div>
            <CopyBtn text={a.number} />
          </div>))}
        <p style={{ marginTop: 18, fontSize: 13 }}>For enquiries call {site.phones.join(' or ')}.</p>
      </div></div></>);
}