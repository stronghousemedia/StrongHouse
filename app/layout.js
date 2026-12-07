import './globals.css';
import { Poppins, Playfair_Display } from 'next/font/google';
import Nav from '@/components/Nav';
import { getUpcoming } from '@/lib/schedule';
import LiveBanner from '@/components/LiveBanner';
import FloatingCall from '@/components/FloatingCall';
import Footer from '@/components/Footer';
export const revalidate = 3600;
import { site } from '@/lib/content';
import { base, indexing } from '@/lib/url';
const sans = Poppins({ subsets: ['latin'], weight: ['400','600','700','800'], variable: '--sans' });
const serif = Playfair_Display({ subsets: ['latin'], variable: '--serif' });
const desc = site.name + ', Akpakpava Road, Benin City. ' + site.vision + '.';
export const metadata = {
  metadataBase: new URL(base),
  title: { default: site.name + ' | Benin City', template: '%s | ' + site.name },
  description: desc,
  openGraph: { siteName: site.name, type: 'website', description: desc },
  robots: indexing ? undefined : { index: false, follow: false },
};
const ld = {
  '@context': 'https://schema.org', '@type': 'Church', name: site.name, slogan: site.vision, url: base,
  telephone: site.phone,
  address: { '@type': 'PostalAddress', streetAddress: '61 Akpakpava Road', addressLocality: 'Benin City', addressCountry: 'NG' },
};
export default function RootLayout({ children }) {
  return (
    <html lang="en"><body className={sans.variable + ' ' + serif.variable}>
      <a href="#main" className="skip">Skip to content</a><Nav /><LiveBanner items={getUpcoming()} /><main id="main">{children}</main><Footer /><FloatingCall />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </body></html>
  );
}