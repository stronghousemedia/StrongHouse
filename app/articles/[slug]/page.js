import Link from 'next/link';
import { notFound } from 'next/navigation';
import PageHero from '@/components/PageHero';
import { articles } from '@/lib/demo';
export function generateStaticParams() { return articles.map(a => ({ slug: a.slug })); }
export function generateMetadata({ params }) { const a = articles.find(x => x.slug === params.slug); return { title: a ? a.title : 'Article' }; }
export default function Article({ params }) {
  const a = articles.find(x => x.slug === params.slug);
  if (!a) notFound();
  return (<><PageHero tag="Articles" title={a.title}>{a.topic}</PageHero>
    <div className="wrap read">
      <div className="by"><b>{a.author}</b><span>{a.date}</span><span className="demo">Sample</span></div>
      {a.body.map((p, i) => <p key={i}>{p}</p>)}
      <Link href="/articles" className="btn b">Back to articles</Link>
    </div></>);
}