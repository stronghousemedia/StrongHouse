import PageHero from '@/components/PageHero';
import Soon from '@/components/Soon';
import { site } from '@/lib/content';
export const metadata = { title: 'Prayer request' };
export default function Prayer() {
  return (<><PageHero tag="Prayer" title="Prayer request">Let us stand with you in prayer.</PageHero>
    <Soon>The prayer request form is coming soon. For now, please call {site.phone}.</Soon></>);
}