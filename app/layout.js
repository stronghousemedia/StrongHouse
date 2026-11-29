import './globals.css';
import { Poppins, Playfair_Display } from 'next/font/google';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import { site } from '@/lib/content';
const sans = Poppins({ subsets: ['latin'], weight: ['400','600','700','800'], variable: '--sans' });
const serif = Playfair_Display({ subsets: ['latin'], variable: '--serif' });
export const metadata = {
  title: { default: `${site.name} | Benin City`, template: `%s | ${site.name}` },
  description: `${site.name}, Akpakpava Road, Benin City. ${site.vision}.`,
};
export default function RootLayout({ children }) {
  return (<html lang="en"><body className={`${sans.variable} ${serif.variable}`}><Nav /><main>{children}</main><Footer /></body></html>);
}