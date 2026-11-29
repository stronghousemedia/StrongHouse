import Link from 'next/link';
import PageHero from '@/components/PageHero';
export default function NotFound() {
  return (<><PageHero tag="404" title="Page not found">That page does not exist or has moved.</PageHero>
    <div className="wrap"><Link href="/" className="btn b">Back to home</Link></div></>);
}