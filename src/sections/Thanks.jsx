import { useRef } from 'react';
import { gsap, SplitText, useGsap, scrollToId } from '../lib/motion';
import './Thanks.css';

const people = [
  { city: 'Paris / Lille', name: 'Antoine Boursier', role: 'Lead UX/UI Designer Senior' },
  { city: 'Lille', name: 'Guillaume Martin', role: 'UX/UI Designer Senior' },
];

/** Clôture : "Merci." se compose lettre à lettre avec le scroll, le tunnel tourne en fond. */
export default function Thanks() {
  const root = useRef();

  useGsap(root, (el) => {
    SplitText.create(el.querySelector('.thanks__word'), {
      type: 'chars',
      autoSplit: true,
      onSplit: (self) =>
        gsap.fromTo(
      self.chars,
      { yPercent: 120, rotateX: -80, opacity: 0 },
      {
        yPercent: 0,
        rotateX: 0,
        opacity: 1,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 85%', end: 'top 25%', scrub: 0.8 },
      }
        ),
    });
    gsap.fromTo(
      '.thanks__tunnel img',
      { rotate: -12, scale: 1.25 },
      { rotate: 8, scale: 1, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom bottom', scrub: true } }
    );
    gsap.from('.thanks__person', {
      y: 30,
      opacity: 0,
      stagger: 0.12,
      duration: 0.9,
      ease: 'power3.out',
      scrollTrigger: { trigger: '.thanks__people', start: 'top 90%', once: true },
    });
  });

  return (
    <footer ref={root} className="thanks is-night" aria-labelledby="thanks-title">
      <div className="thanks__tunnel" aria-hidden="true">
        <img src="/img/tunnel.webp" alt="" width="1000" height="1333" loading="lazy" />
      </div>
      <div className="wrap thanks__inner">
        <img className="thanks__logo" src="/img/logo-uxr.webp" alt="UX Republic" width="230" height="71" loading="lazy" />
        <h2 id="thanks-title" className="thanks__word">
          Merci.
        </h2>
        <ul className="thanks__people">
          {people.map((p) => (
            <li className="thanks__person" key={p.name}>
              <span className="thanks__city">{p.city}</span>
              <strong className="thanks__name">{p.name}</strong>
              <span className="thanks__role">{p.role}</span>
            </li>
          ))}
        </ul>
        <div className="thanks__bottom">
          <p>First step to AI build product</p>
          <a
            href="#top"
            className="thanks__top"
            onClick={(e) => {
              e.preventDefault();
              scrollToId('top');
            }}
          >
            Revenir en haut
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 19V5M6 11l6-6 6 6" fill="none" stroke="currentColor" strokeWidth="2.2" />
            </svg>
          </a>
        </div>
      </div>
    </footer>
  );
}
