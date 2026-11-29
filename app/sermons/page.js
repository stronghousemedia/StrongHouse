import PageHero from '@/components/PageHero';
import SermonBrowser from '@/components/SermonBrowser';
import { sermons } from '@/lib/demo';
import { site } from '@/lib/content';
export const metadata = { title: 'Sermons and teachings' };
export default function Sermons() {
  return (<><PageHero tag="Sermons" title="Sermons and teachings">Every message preached in this house, searchable by title, series, speaker or Scripture.</PageHero>
    <SermonBrowser sermons={sermons} watchUrl={site.socials.YouTube} /></>);
}