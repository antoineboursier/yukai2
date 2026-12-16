import { useRef } from 'react';
import { gsap, ScrollTrigger, useGsap } from '../lib/motion';
import { suite } from '../content';
import './Suite.css';

/** La "suite" : le ressort chromé tourne au scroll, chaque outil s'allume en passant au centre de l'écran. */
export default function Suite() {
  const root = useRef();

  useGsap(root, (el) => {
    gsap.fromTo(
      '.suite__coil',
      { rotate: -18, yPercent: 10 },
      { rotate: 24, yPercent: -12, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: 0.5 } }
    );
    el.querySelectorAll('.suite__row').forEach((row) => {
      ScrollTrigger.create({
        trigger: row,
        start: 'center 56%',
        end: 'center 44%',
        toggleClass: { targets: row, className: 'is-lit' },
      });
      gsap.from(row, { y: 50, opacity: 0, duration: 0.9, ease: 'power3.out', scrollTrigger: { trigger: row, start: 'top 92%', once: true } });
    });
    gsap.from('.suite__title .w', {
      yPercent: 110,
      stagger: 0.1,
      duration: 1.1,
      ease: 'expo.out',
      scrollTrigger: { trigger: el, start: 'top 70%', once: true },
    });
  });

  return (
    <section id="suite" ref={root} className="suite section" aria-labelledby="suite-title">
      <div className="wrap suite__grid">
        <div className="suite__aside">
          <div className="suite__sticky">
            <img className="suite__coil" src="/img/coil.webp" alt="" width="1000" height="1249" loading="lazy" aria-hidden="true" />
            <h2 id="suite-title" className="suite__title">
              {['La “suite”', 'products', 'builders'].map((w) => (
                <span className="split-line" key={w}>
                  <span className="w">{w}</span>
                </span>
              ))}
            </h2>
          </div>
        </div>
        <ul className="suite__list">
          {suite.map((t) => (
            <li className="suite__row" key={t.name}>
              <span className="suite__logo">
                <img src={t.logo} alt="" width="80" height="80" loading="lazy" />
              </span>
              <h3 className="suite__name">{t.name}</h3>
              <p className="suite__text">{t.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
