import PageHero from '@/components/PageHero';
import Soon from '@/components/Soon';
export const metadata = { title: 'Member portal' };
export default function Portal() {
  return (<><PageHero tag="Portal" title="Member portal">For members of the house.</PageHero>
    <Soon>Member sign-in is planned for a later version of the site.</Soon></>);
}