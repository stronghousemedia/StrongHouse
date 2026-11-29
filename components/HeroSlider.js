'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { site } from '@/lib/content';

const slides = [
  { img: '/images/hero1.jpg' },
  { img: '/images/hero2.jpg' },
];

export default function HeroSlider() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI(n => (n + 1) % slides.length), 12000);
    return () => clearInterval(t);
  }, []);
  const bg = img => ({ backgroundImage: `linear-gradient(rgba(21,26,84,.78),rgba(21,26,84,.88)), url(${img}), linear-gradient(135deg,#151A54,#0040C1)` });
  return (
    <section className="slider" aria-label="Welcome">
      <div className={'slide' + (i === 0 ? ' on' : '')} aria-hidden={i !== 0}>
        <div className="bg a" style={bg(slides[0].img)} />
        <div className="sc">
          <div className="tag">Benin City, Nigeria</div>
          <h1>{site.vision}</h1>
          <p>{site.intro}</p>
          <Link href="/contact" className="btn w">Plan your visit</Link>
          <Link href="/schedule" className="btn">See what&rsquo;s on</Link>
          <div className="times">{site.services.map(s => <div key={s.name}><small>{s.name.toUpperCase()}</small><b>{s.time}</b></div>)}</div>
          <div className="tag" style={{marginTop:18}}>{site.address}</div>
        </div>
      </div>
      <div className={'slide' + (i === 1 ? ' on' : '')} aria-hidden={i !== 1}>
        <div className="bg b" style={bg(slides[1].img)} />
        <div className="sc">
          <div className="tag">Join us</div>
          <h1>Koinonia Service</h1>
          <p>Our main service, Sundays at 8:30 AM. Join us in person or watch live on YouTube.</p>
          <Link href="/schedule" className="btn w">See the schedule</Link>
        </div>
      </div>
      <div className="dots">{slides.map((_, n) => <button key={n} className={n === i ? 'on' : ''} onClick={() => setI(n)} aria-label={'Show slide ' + (n + 1)} />)}</div>
    </section>
  );
}