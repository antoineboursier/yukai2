import { useEffect, useRef, useState } from 'react';
import { gsap, useGsap, splitReveal, scrollToId, isTouch, useReducedMotion } from '../lib/motion';
import { tips } from '../content';
import './TipsIndex.css';

/** Sommaire des tips : un aperçu suit le curseur au survol de chaque ligne (moment waou "curseur"). */
export default function TipsIndex() {
  const root = useRef();
  const preview = useRef();
  const [hover, setHover] = useState(-1);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (isTouch() || reduced) return undefined;
    const el = preview.current;
    const ctx = gsap.context(() => {}, el);
    const xTo = gsap.quickTo(el, 'x', { duration: 0.55, ease: 'power3.out' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.55, ease: 'power3.out' });
    const rTo = gsap.quickTo(el, 'rotate', { duration: 0.8, ease: 'power3.out' });
    let last = 0;
    const onMove = (e) => {
      xTo(e.clientX);
      yTo(e.clientY);
      rTo(Math.max(-12, Math.min(12, (e.clientX - last) * 0.6)));
      last = e.clientX;
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onMove);
      gsap.killTweensOf(el);
      ctx.revert();
    };
  }, [reduced]);

  useGsap(root, (el) => {
    splitReveal(el.querySelector('.tips__title'), { stagger: 0.05 });
    gsap.from('.tips__row', {
      clipPath: 'inset(0 100% 0 0)',
      stagger: 0.08,
      duration: 1.1,
      ease: 'expo.inOut',
      scrollTrigger: { trigger: '.tips__list', start: 'top 80%', once: true },
    });
  });

  return (
    <section id="tips" ref={root} className="tips section is-night" aria-labelledby="tips-title">
      <div className="wrap">
        <div className="tips__head">
          <h2 id="tips-title" className="tips__title">
            Tips
          </h2>
          <p className="tips__count" aria-hidden="true">
            06
          </p>
        </div>
        <ol className="tips__list" onPointerLeave={() => setHover(-1)}>
          {tips.map((t, i) => (
            <li key={t.id}>
              <a
                href={`#${t.id}`}
                className="tips__row"
                onPointerEnter={() => !reduced && !isTouch() && setHover(i)}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToId(t.id);
                }}
              >
                <svg className="tips__star" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 1v22M1 12h22M4.2 4.2l15.6 15.6M19.8 4.2 4.2 19.8" stroke="currentColor" strokeWidth="2.6" />
                </svg>
                <span className="tips__name">{t.title}</span>
                <span className="tips__n">{t.n}</span>
              </a>
            </li>
          ))}
        </ol>
      </div>
      <div ref={preview} className={`tips__preview${hover >= 0 ? ' is-on' : ''}`} aria-hidden="true">
        {tips.map((t, i) => (
          <img key={t.id} src={t.img} alt="" className={i === hover ? 'is-current' : ''} loading="lazy" />
        ))}
      </div>
    </section>
  );
}
