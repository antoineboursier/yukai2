import { useRef } from 'react';
import { gsap, useGsap, splitReveal } from '../lib/motion';
import TipsBadge from '../components/TipsBadge.jsx';
import { uxSteps } from '../content';
import './TipMethod.css';

/** Tip 04 : frise des 5 étapes, la ligne se remplit au scroll, l'étape 5 se barre comme sur la slide. */
export default function TipMethod() {
  const root = useRef();

  useGsap(root, (el) => {
    splitReveal(el.querySelector('.method-ux__title'));
    gsap.fromTo(
      '.method-ux__fill',
      { scaleY: 0 },
      { scaleY: 1, ease: 'none', scrollTrigger: { trigger: '.method-ux__steps', start: 'top 60%', end: 'bottom 60%', scrub: true } }
    );
    el.querySelectorAll('.method-ux__step').forEach((step) => {
      gsap.from(step.querySelectorAll('.method-ux__n, h3, p'), {
        x: 40,
        opacity: 0,
        stagger: 0.08,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: { trigger: step, start: 'top 70%', once: true, onEnter: () => step.classList.add('is-reached') },
      });
    });
    gsap.fromTo(
      '.method-ux__strike',
      { scaleX: 0 },
      { scaleX: 1, duration: 0.8, ease: 'power2.inOut', scrollTrigger: { trigger: '.method-ux__step--struck', start: 'top 65%', once: true } }
    );
    gsap.from('.method-ux__halves span', {
      xPercent: -60,
      opacity: 0,
      stagger: 0.12,
      duration: 1.2,
      ease: 'expo.out',
      scrollTrigger: { trigger: el, start: 'top 70%', once: true },
    });
  });

  return (
    <section id="tip-methode" ref={root} className="method-ux section" aria-labelledby="method-ux-title">
      <div className="wrap method-ux__grid">
        <div className="method-ux__aside">
          <div className="method-ux__sticky">
            <TipsBadge n="04" />
            <h2 id="method-ux-title" className="method-ux__title">
              Méthode UX appliquée au vibecoding IA
            </h2>
            <div className="method-ux__halves" aria-hidden="true">
              <span />
              <span />
              <span />
              <span />
            </div>
          </div>
        </div>
        <div className="method-ux__timeline">
          <span className="method-ux__rail" aria-hidden="true">
            <span className="method-ux__fill" />
          </span>
          <ol className="method-ux__steps">
          {uxSteps.map((s) => (
            <li key={s.n} className={`method-ux__step${s.struck ? ' method-ux__step--struck' : ''}`}>
              <span className="method-ux__dot" aria-hidden="true" />
              <p className="method-ux__n">{s.n}</p>
              <h3>
                {s.struck ? (
                  <>
                    <s>{s.title}</s>
                    <span className="method-ux__strike" aria-hidden="true" />
                  </>
                ) : (
                  s.title
                )}
              </h3>
              {s.text && <p className="method-ux__text">{s.text}</p>}
              {s.strong && <p className="method-ux__strong">{s.strong}</p>}
            </li>
          ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
