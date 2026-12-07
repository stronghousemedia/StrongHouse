import Link from 'next/link';
import { site, footerInfo } from '@/lib/content';
import { scripture } from '@/lib/about';

const icons = {
  YouTube: <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2C0 8.1 0 12 0 12s0 3.9.5 5.8a3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1c.5-1.9.5-5.8.5-5.8s0-3.9-.5-5.8zM9.6 15.6V8.4l6.2 3.6-6.2 3.6z"/></svg>,
  Instagram: <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="2"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="2"/><circle cx="17.5" cy="6.5" r="1.2" fill="currentColor"/></svg>,
  Facebook: <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M22 12a10 10 0 1 0-11.6 9.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.5h-1.3c-1.2 0-1.6.8-1.6 1.6V12h2.8l-.4 2.9h-2.3v7A10 10 0 0 0 22 12z"/></svg>,
  TikTok: <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M16.6 2h-3.2v13.2a2.9 2.9 0 1 1-2-2.8V9.1a6.1 6.1 0 1 0 5.2 6V8.6a7.4 7.4 0 0 0 4.3 1.4V6.8A4.3 4.3 0 0 1 16.6 2z"/></svg>,
};
const order = ['YouTube', 'Instagram', 'Facebook', 'TikTok'];

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="sf">
      <div className="sfin">
        <div className="sfcols">
          <div className="sfabout">
            <div className="sfname">{site.name}</div>
            {footerInfo.established && !String(footerInfo.established).includes('TODO') ? <div className="sfest">Established {footerInfo.established}</div> : null}
            <p>{site.address}</p>
            <p>{footerInfo.hours}</p><p>Enquiries: {site.phones.join(' / ')}</p><p>Enquiries: {site.phones.join(' / ')}</p>
          </div>
          <div><div className="sfh">Explore</div>
            <Link href="/about">About</Link><Link href="/sermons">Sermons</Link><Link href="/articles">Articles</Link><Link href="/resources">Resources</Link><Link href="/gallery">Gallery</Link></div>
          <div><div className="sfh">Take part</div>
            <Link href="/schedule">Schedule</Link><Link href="/give">Giving</Link><Link href="/watch">Watch live</Link><Link href="/new">I&rsquo;m new</Link><Link href="/contact">Contact</Link></div>
          <div><div className="sfh">Follow</div>
            {order.map(n => { const u = site.socials[n]; const live = u && u.startsWith('http');
              return live
                ? <a key={n} href={u} target="_blank" rel="noopener" className="sfsoc">{icons[n]}<span>{n}</span></a>
                : <span key={n} className="sfsoc off">{icons[n]}<span>{n}</span></span>; })}
          </div>
        </div>
        <hr className="sfline" />
        <blockquote className="sfverse">{scripture.text}<cite>{scripture.ref}</cite>{scripture.notice ? <small className="sfnote">{scripture.notice}</small> : null}</blockquote>
        <div className="sfbottom">
          <span>&copy; {year} {site.name}. All rights reserved.</span>
          <i>&middot;</i><Link href="/privacy">Privacy Policy</Link>
          <i>&middot;</i><Link href="/copyright">Copyright &amp; Permissions</Link>
          <i>&middot;</i><Link href="/portal" className="sfportal">Portal Login &rarr;</Link>
        </div>
      </div>
    </footer>
  );
}