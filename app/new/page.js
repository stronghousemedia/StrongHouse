import PageHero from '@/components/PageHero';
import Soon from '@/components/Soon';
import { site } from '@/lib/content';
export const metadata = { title: "I'm new" };
export default function New() {
  return (<><PageHero tag="Welcome" title="New here?">We would love to meet you at {site.name}.</PageHero>
    <Soon>A short welcome form is coming. For now, call {site.phone} or visit us on Akpakpava Road.</Soon></>);
}