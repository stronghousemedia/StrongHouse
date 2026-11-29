import PageHero from '@/components/PageHero';
import { accounts } from '@/lib/content';
export const metadata = { title: 'Give' };
export default function Give() {
  return (<><PageHero tag="Give" title="Give">Online giving by card is coming soon. For now, you can give by bank transfer.</PageHero>
    <div className="wrap"><h2>Bank transfer</h2>
      <div className="grid">{accounts.map(a => <div className="card" key={a.number}><div className="meta">{a.bank}</div><h3>{a.number}</h3><p>{a.name}</p></div>)}</div></div></>);
}