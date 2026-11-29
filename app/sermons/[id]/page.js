import Link from 'next/link';
import { notFound } from 'next/navigation';
import PageHero from '@/components/PageHero';
import { sermons } from '@/lib/sermons';
const real = () => sermons.filter(s => s.id);
export function generateStaticParams() { return real().map(s => ({ id: s.id })); }
export function generateMetadata({ params }) {
  const s = real().find(x => x.id === params.id);
  return { title: s ? s.title : 'Sermon', openGraph: s ? { images: ['https://i.ytimg.com/vi/' + s.id + '/hqdefault.jpg'] } : undefined };
}
export default function Sermon({ params }) {
  const s = real().find(x => x.id === params.id);
  if (!s) notFound();
  return (<><PageHero tag="Sermons" title={s.title}>{s.speaker} &middot; {s.date}</PageHero>
    <div className="wrap read" style={{ maxWidth: 900 }}>
      <div className="embed"><iframe src={'https://www.youtube-nocookie.com/embed/' + s.id} title={s.title} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen /></div>
      <p style={{ marginTop: 22 }}><a className="btn b" href={s.url} target="_blank" rel="noopener">Open on YouTube</a> <Link href="/sermons" className="btn b" style={{ marginLeft: 8 }}>All sermons</Link></p>
    </div></>);
}