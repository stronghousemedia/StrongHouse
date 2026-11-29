import PageHero from '@/components/PageHero';
const names = ['about','missions','sermons','programs','schedule','give','contact','articles','resources','watch'];
export const metadata = { title: 'Gallery' };
export default function Gallery() {
  return (<><PageHero tag="Gallery" title="Moments in the house">Worship, teaching and fellowship at StrongHouse Gospel Centre.</PageHero>
    <div className="wrap"><div className="gal">{names.map(n => (
      <a key={n} href={'/images/pages/' + n + '.jpg'} target="_blank" rel="noopener"><img src={'/images/pages/' + n + '.jpg'} alt="A moment from our services" loading="lazy" /></a>
    ))}</div></div></>);
}