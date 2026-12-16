import { useRef } from 'react';
import { gsap, useGsap, splitReveal } from '../lib/motion';
import { vocabulary } from '../content';
import './Vocabulary.css';

export default function Vocabulary() {
  const root = useRef();

  useGsap(root, (el) => {
    splitReveal(el.querySelector('.vocab__title'));
    // L'astérisque tourne au rythme du scroll, comme une hélice
    gsap.fromTo(
      '.vocab__asterisk',
      { rotate: -30 },
      { rotate: 200, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: 0.6 } }
    );
    el.querySelectorAll('.vocab__item').forEach((item) => {
      gsap.from(item.querySelector('.vocab__term'), {
        xPercent: -12,
        opacity: 0,
        duration: 1,
        ease: 'expo.out',
        scrollTrigger: { trigger: item, start: 'top 85%', once: true },
      });
      gsap.from(item.querySelector('.vocab__def'), {
        y: 24,
        opacity: 0,
        duration: 0.9,
        delay: 0.12,
        ease: 'power3.out',
        scrollTrigger: { trigger: item, start: 'top 85%', once: true },
      });
    });
  });

  return (
    <section id="vocabulaire" ref={root} className="vocab section" aria-labelledby="vocab-title">
      <div className="wrap vocab__grid">
        <div className="vocab__aside">
          <div className="vocab__sticky">
            <img className="vocab__asterisk" src="/img/asterisk.webp" alt="" width="900" height="900" loading="lazy" aria-hidden="true" />
            <h2 id="vocab-title" className="vocab__title">
              Vocabulaire
            </h2>
          </div>
        </div>
        <dl className="vocab__list">
          {vocabulary.map((v) => (
            <div className="vocab__item" key={v.term}>
              <dt className="vocab__term">{v.term}</dt>
              <dd className="vocab__def">
                {v.def}
                {v.note && <em className="vocab__note"> {v.note}</em>}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
