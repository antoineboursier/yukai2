import { useRef } from 'react';
import { gsap, useGsap, splitReveal } from '../lib/motion';
import TipsBadge from '../components/TipsBadge.jsx';
import './TipVocal.css';

const quality = ['Règles de code', 'Cohérence de la session', 'Bugs et erreurs', 'Consigner l’avancement'];

/** Tip 05 : la boucle "je regarde, je dicte, Claude traite" tourne en continu ; la passe qualité se coche au scroll. */
export default function TipVocal() {
  const root = useRef();

  useGsap(root, (el) => {
    splitReveal(el.querySelector('.vocal__title'));
    gsap.from('.vocal__node', {
      scale: 0.6,
      opacity: 0,
      stagger: 0.15,
      duration: 0.9,
      ease: 'back.out(1.7)',
      scrollTrigger: { trigger: '.vocal__loop', start: 'top 75%', once: true },
    });
    gsap.fromTo(
      '.vocal__ring',
      { strokeDashoffset: 1200 },
      { strokeDashoffset: 0, duration: 2, ease: 'power2.inOut', scrollTrigger: { trigger: '.vocal__loop', start: 'top 75%', once: true } }
    );
    gsap.from('.vocal__check', {
      x: -20,
      opacity: 0,
      stagger: 0.15,
      duration: 0.7,
      ease: 'power3.out',
      scrollTrigger: { trigger: '.vocal__quality', start: 'top 80%', once: true },
    });
  });

  return (
    <section id="tip-vocal" ref={root} className="vocal section" aria-labelledby="vocal-title">
      <div className="wrap">
        <div className="vocal__head">
          <TipsBadge n="05" />
          <h2 id="vocal-title" className="vocal__title">
            Vocal + UX designer + Claude
          </h2>
          <p className="vocal__sub">Itérer efficacement grâce à son expertise boostée à l’IA</p>
        </div>

        <div className="vocal__grid">
          <div className="vocal__step">
            <h3 className="vocal__step-title">
              Étape 1 · Itérer, comme un·e barbare <span className="vocal__tag">#NOFILTER</span>
            </h3>
            <div className="vocal__loop" role="img" aria-label="Boucle d’itération : je regarde le rendu sur localhost:3000, je dicte mes retours, Claude traite avec Haiku 5.5 dans Anti-Gravity, puis je regarde à nouveau.">
              <svg className="vocal__svg" viewBox="0 0 400 400" aria-hidden="true">
                <circle className="vocal__ring" cx="200" cy="200" r="150" />
                <circle className="vocal__orbit" cx="200" cy="200" r="150" />
              </svg>
              <div className="vocal__node vocal__node--look">
                <span className="vocal__screen">
                  <span className="vocal__dots" />
                  localhost:3000
                </span>
                <span className="vocal__who">
                  <img src="/img/ico-eye.webp" alt="" width="200" height="200" />
                  je regarde
                </span>
              </div>
              <div className="vocal__node vocal__node--talk">
                <span className="vocal__who">
                  <img src="/img/ico-voice.webp" alt="" width="200" height="200" />
                  je dicte mes retours
                </span>
              </div>
              <div className="vocal__node vocal__node--claude">
                <img className="vocal__claude" src="/img/logo-claude.webp" alt="" width="200" height="200" />
                <span className="vocal__who">Claude traite</span>
                <span className="vocal__model">Haiku 5.5</span>
              </div>
              <div className="vocal__node vocal__node--ide">
                <span className="vocal__screen vocal__screen--ide">
                  <img src="/img/logo-antigravity.webp" alt="" width="200" height="200" />
                  Anti-Gravity
                </span>
              </div>
            </div>
          </div>

          <div className="vocal__step vocal__quality">
            <h3 className="vocal__step-title">Étape 2 · Repasse complète & qualité</h3>
            <div className="vocal__card">
              <span className="vocal__model vocal__model--big">Opus / Sonnet 5.5</span>
              <ul>
                {quality.map((q, i) => (
                  <li key={q} className={`vocal__check${i === quality.length - 1 ? ' is-accent' : ''}`}>
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="m5 12.5 4.5 4.5L19 7.5" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    {q}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
