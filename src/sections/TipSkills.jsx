import { useRef } from 'react';
import { gsap, useGsap } from '../lib/motion';
import TipsBadge from '../components/TipsBadge.jsx';
import { skillsSteps } from '../content';
import './TipSkills.css';

/** Tip 03 : la même interface s'améliore skill après skill, en défilement horizontal piloté par le scroll. */
export default function TipSkills() {
  const root = useRef();

  useGsap(root, (el) => {
    const mm = gsap.matchMedia();
    mm.add('(min-width: 861px) and (min-height: 600px)', () => {
      el.classList.add('is-horizontal');
      const track = el.querySelector('.skills__track');
      const dist = () => track.scrollWidth - window.innerWidth;
      const tween = gsap.to(track, {
        x: () => -dist(),
        ease: 'none',
        scrollTrigger: {
          trigger: el,
          start: 'top top',
          end: () => `+=${dist()}`,
          scrub: 0.6,
          pin: true,
          invalidateOnRefresh: true,
        },
      });
      gsap.to('.skills__progress span', {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: { trigger: el, start: 'top top', end: () => `+=${dist()}`, scrub: true },
      });
      el.querySelectorAll('.skills__card').forEach((card) => {
        gsap.from(card.querySelector('img'), {
          scale: 0.86,
          rotate: 3,
          ease: 'none',
          scrollTrigger: { trigger: card, containerAnimation: tween, start: 'left right', end: 'center center', scrub: true },
        });
      });
      return () => el.classList.remove('is-horizontal');
    });
    mm.add('(max-width: 860px), (max-height: 599px)', () => {
      gsap.utils.toArray('.skills__card', el).forEach((card) =>
        gsap.from(card, { y: 50, opacity: 0, duration: 0.9, ease: 'power3.out', scrollTrigger: { trigger: card, start: 'top 85%', once: true } })
      );
    });
  });

  return (
    <section id="tip-skills" ref={root} className="skills" aria-labelledby="skills-title">
      <div className="skills__track">
        <div className="skills__intro">
          <img className="skills__column" src="/img/column-lilac.webp" alt="" width="700" height="875" loading="lazy" aria-hidden="true" />
          <div className="skills__intro-copy">
            <TipsBadge n="03" />
            <h2 id="skills-title" className="skills__title">
              Skills ou pas skills ?
            </h2>
            <p className="skills__lead">
              L’ajout de skills va permettre à Claude ou Codex d’obtenir un cadre de travail dédié, ou des compétences ciblées.
            </p>
            <a className="skills__link" href="https://claudeskills.fr/" target="_blank" rel="noopener noreferrer">
              claudeskills.fr
              <span className="sr-only"> (nouvel onglet)</span>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M7 17 17 7M9 7h8v8" fill="none" stroke="currentColor" strokeWidth="2.2" />
              </svg>
            </a>
            <img className="skills__site" src="/img/skills-site.webp" alt="Page d’accueil de claudeskills.fr : « Le bon skill Claude, pour votre métier. »" width="1400" height="647" loading="lazy" />
          </div>
        </div>
        {skillsSteps.map((s, i) => (
          <figure className="skills__card" key={s.caption}>
            <div className="skills__frame">
              <img src={s.img} alt={s.alt} width="800" height="492" loading="lazy" />
            </div>
            <figcaption>
              <span className="skills__step">{i + 1}/4</span>
              <span className="skills__caption">{s.caption}</span>
              {s.note && <span className="skills__note">{s.note}</span>}
            </figcaption>
          </figure>
        ))}
      </div>
      <div className="skills__progress" aria-hidden="true">
        <span />
      </div>
    </section>
  );
}
