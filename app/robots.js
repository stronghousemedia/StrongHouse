import { base, indexing } from '@/lib/url';
export default function robots() {
  return indexing
    ? { rules: { userAgent: '*', allow: '/' }, sitemap: base + '/sitemap.xml' }
    : { rules: { userAgent: '*', disallow: '/' } };
}