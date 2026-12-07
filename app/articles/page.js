import PageHero from '@/components/PageHero';
import ArticleBrowser from '@/components/ArticleBrowser';
import { articles } from '@/lib/demo';
export const metadata = { title: 'Articles and essays' };
export default function Articles() {
  return (<><PageHero tag="Articles" title="Articles and essays">Written teachings and reflections on the Christian faith and life.</PageHero>
    {articles.length === 0
      ? <div className="wrap"><div className="card"><div className="meta">Coming soon</div><p>Articles are coming soon.</p></div></div>
      : <ArticleBrowser articles={articles} />}
  </>);
}