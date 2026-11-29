import PageHero from '@/components/PageHero';
import Soon from '@/components/Soon';
export const metadata = { title: 'Copyright and permissions' };
export default function Copyright() {
  return (<><PageHero tag="Legal" title="Copyright and permissions">How our content may be shared.</PageHero>
    <Soon>TODO: our copyright and permissions statement will be published here before the site goes live.</Soon></>);
}