import { useEffect, useRef } from 'react';
import { gsap, useGsap, isTouch, useReducedMotion } from '../lib/motion';
import { useCases, useCaseLogos } from '../content';
import './UseCases.css';

/** Nuage de logos : chaque logo fuit le curseur puis revient (ressort), sur 3 profondeurs. */
function LogoCloud() {
  const box = useRef();
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced || isTouch()) return undefined;
    const el = box.current;
    const items = [...el.querySelectorAll('.cloud__logo')];
    const setters = items.map((it) => ({
      it,
      x: gsap.quickTo(it, 'x', { duration: 0.7, ease: 'elastic.out(1, 0.45)' }),
      y: gsap.quickTo(it, 'y', { duration: 0.7, ease: 'elastic.out(1, 0.45)' }),
    }));
    let centers = [];
    const measure = () => {
      centers = items.map((it) => {
        const r = it.getBoundingClientRect();
        return [r.left + r.width / 2 - (gsap.getProperty(it, 'x') || 0), r.top + r.height / 2 - (gsap.getProperty(it, 'y') || 0)];
      });
    };
    let raf = 0;
    let last = null;
    const frame = () => {
      raf = 0;
      const e = last;
      setters.forEach(({ x, y }, i) => {
        const [cx, cy] = centers[i];
        const dx = cx - e.clientX;
        const dy = cy - e.clientY;
        const d = Math.hypot(dx, dy);
        const R = 170;
        if (d < R) {
          const f = (1 - d / R) * 70;
          x((dx / (d || 1)) * f);
          y((dy / (d || 1)) * f);
        } else {
          x(0);
          y(0);
        }
      });
    };
    const onMove = (e) => {
      last = e;
      if (!raf) raf = requestAnimationFrame(frame);
    };
    const onLeave = () => setters.forEach(({ x, y }) => (x(0), y(0)));
    el.addEventListener('pointerenter', measure);
    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerleave', onLeave);
    window.addEventListener('scroll', measure, { passive: true });
    window.addEventListener('resize', measure);
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener('pointerenter', measure);
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerleave', onLeave);
      window.removeEventListener('scroll', measure);
      window.removeEventListener('resize', measure);
      gsap.killTweensOf(items);
      gsap.set(items, { x: 0, y: 0 });
    };
  }, [reduced]);

  return (
    <div ref={box} className="cloud">
      <ul className="cloud__list" aria-label="Outils mentionnés dans la présentation">
        {useCaseLogos.map(([k, label], i) => (
          <li key={k} className={`cloud__cell cloud__cell--d${i % 3}`}>
            <img className="cloud__logo" src={`/img/logo-${k}.webp`} alt={label} width="200" height="200" loading="lazy" />
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function UseCases() {
  const root = useRef();

  useGsap(root, (el) => {
    gsap.from('.uses__item', {
      x: -50,
      opacity: 0,
      stagger: 0.1,
      duration: 1,
      ease: 'expo.out',
      scrollTrigger: { trigger: '.uses__list', start: 'top 80%', once: true },
    });
    gsap.from('.cloud__cell', {
      scale: 0,
      opacity: 0,
      stagger: { each: 0.035, from: 'random' },
      duration: 0.8,
      ease: 'back.out(1.8)',
      scrollTrigger: { trigger: '.cloud', start: 'top 80%', once: true },
    });
    // Parallax multi-couches : 3 profondeurs de logos
    [
      ['.cloud__cell--d0', -40],
      ['.cloud__cell--d1', 30],
      ['.cloud__cell--d2', -90],
    ].forEach(([sel, y]) =>
      gsap.to(sel, { y, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } })
    );
  });

  return (
    <section ref={root} className="uses section" aria-labelledby="uses-title">
      <div className="wrap uses__grid">
        <div>
          <h2 id="uses-title" className="uses__title">
            Mais… Que faire avec l’IA ?
          </h2>
          <ul className="uses__list">
            {useCases.map((u) => (
              <li className={`uses__item${u.lead === 'Vibe coding' ? ' is-key' : ''}`} key={u.lead}>
                <strong>{u.lead}</strong>
                <span>{u.text}</span>
              </li>
            ))}
          </ul>
        </div>
        <LogoCloud />
      </div>
    </section>
  );
}
