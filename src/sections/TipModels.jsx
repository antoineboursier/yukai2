import { useRef } from 'react';
import { gsap, useGsap } from '../lib/motion';
import TipsBadge from '../components/TipsBadge.jsx';
import './TipModels.css';

/** Tip 01 : l'illustration s'ouvre au scroll (masque qui s'élargit), le menu des modèles flotte devant. */
export default function TipModels() {
  const root = useRef();

  useGsap(root, (el) => {
    const tl = gsap.timeline({
      scrollTrigger: { trigger: el, start: 'top 75%', end: 'center center', scrub: 0.7 },
    });
    tl.fromTo('.models__frame', { clipPath: 'inset(22% 30% 22% 30% round 28px)' }, { clipPath: 'inset(0% 0% 0% 0% round 28px)', ease: 'none' }, 0)
      .fromTo('.models__frame img', { scale: 1.35 }, { scale: 1, ease: 'none' }, 0)
      .fromTo('.models__title', { letterSpacing: '0.12em', opacity: 0.2 }, { letterSpacing: '-0.06em', opacity: 1, ease: 'none' }, 0);
    gsap.fromTo(
      '.models__menu',
      { yPercent: 40 },
      { yPercent: -30, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } }
    );
  });

  return (
    <section id="tip-models" ref={root} className="models section" aria-labelledby="models-title">
      <div className="wrap models__grid">
        <div className="models__copy">
          <TipsBadge n="01" />
          <h2 id="models-title" className="models__title">
            Models
          </h2>
        </div>
        <div className="models__visual">
          <div className="models__frame">
            <img src="/img/models-illu.webp" alt="Illustration : un personnage devant son ordinateur, la nuit, sous un ciel étoilé" width="900" height="1600" loading="lazy" />
          </div>
          <img
            className="models__menu"
            src="/img/models-menu.webp"
            alt="Menu de sélection des modèles : Gemini 4 Neon, Gemini 4 Carbon, Gemini 4 Hydrogen, Claude Opus 5.5, Claude Sonnet 5.5, avec le niveau d’effort de réflexion (Low, Medium, High, Extra High)"
            width="916"
            height="712"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}
