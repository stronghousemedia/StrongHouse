import { base } from '@/lib/url';
import { articles } from '@/lib/demo';
import { sermons } from '@/lib/sermons';
import { programs } from '@/lib/programs';
export default function sitemap() {
  const pages = ['', '/about', '/sermons', '/schedule', '/articles', '/resources', '/gallery', '/give', '/watch', '/new', '/prayer', '/contact', '/privacy', '/copyright'];
  const now = new Date();
  return [
    ...pages.map(p => ({ url: base + p, lastModified: now })),
    ...articles.map(a => ({ url: base + '/articles/' + a.slug, lastModified: now })),
    ...sermons.filter(s => s.id).map(s => ({ url: base + '/sermons/' + s.id, lastModified: now })),
    ...programs.map(p => ({ url: base + '/programs/' + p.slug, lastModified: now })),
  ];
}