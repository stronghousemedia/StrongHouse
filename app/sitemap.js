import { base } from '@/lib/url';
import { articles } from '@/lib/demo';
export default function sitemap() {
  const pages = ['', '/about', '/missions', '/sermons', '/schedule', '/articles', '/resources', '/give', '/watch', '/new', '/prayer', '/contact'];
  const now = new Date();
  return [
    ...pages.map(p => ({ url: base + p, lastModified: now })),
    ...articles.map(a => ({ url: base + '/articles/' + a.slug, lastModified: now })),
  ];
}