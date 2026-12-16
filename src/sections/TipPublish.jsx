import { useRef } from 'react';
import { gsap, useGsap } from '../lib/motion';
import TipsBadge from '../components/TipsBadge.jsx';
import { pipeline } from '../content';
import './TipPublish.css';

/**
 * Tip 06 : une seule ligne de mise en ligne. Les 6 briques sont les stations d'un flux
 * où un "git push" voyage du poste local jusqu'aux services.
 */
export default function TipPublish() {
  const root = useRef();

  useGsap(root, () => {
    gsap.fromTo(
      '.flow__track-fill',
      { scaleX: 0 },
      { scaleX: 1, ease: 'none', scrollTrigger: { trigger: '.flow__line', start: 'top 85%', end: 'bottom 55%', scrub: true } }
    );
    gsap.from('.flow__node', {
      scale: 0,
      stagger: 0.12,
      duration: 0.8,
      ease: 'back.out(2)',
      scrollTrigger: { trigger: '.flow__line', start: 'top 80%', once: true },
    });
  });

  return (
    <section id="tip-publication" ref={root} className="publish section" aria-labelledby="publish-title">
      <div className="wrap">
        <div className="publish__head">
          <TipsBadge n="06" />
          <h2 id="publish-title" className="publish__title">
            Du vibe coding à la mise en ligne
          </h2>
          <p className="publish__sub">Développement, dépôt, déploiement, données, services.</p>
        </div>

        <div className="flow">
          <h3 className="flow__title">Le process, de l’idée à la mise en ligne</h3>
          <p className="flow__sub">Un push sur GitHub déclenche la mise en ligne, les services mutualisent les données dans le site.</p>
          <div className="flow__line">
            <span className="flow__track" aria-hidden="true">
              <span className="flow__track-fill" />
              <span className="flow__packet" />
              <span className="flow__packet flow__packet--2" />
            </span>
            <ol className="flow__steps">
              {pipeline.map((p) => (
                <li className="flow__step" key={p.n}>
                  <span className="flow__node">
                    <img src={p.logo} alt="" width="200" height="200" loading="lazy" />
                    <span className="flow__n" aria-hidden="true">
                      {p.n}
                    </span>
                  </span>
                  <strong className="flow__name">{p.name}</strong>
                  <span className="flow__stage">{p.kicker ? `${p.kicker} · ${p.sub}` : p.sub}</span>
                  {p.link && <span className="flow__link">{p.link}</span>}
                </li>
              ))}
            </ol>
          </div>
          <p className="publish__more">
            <span>+ services connectables par API : WordPress, Figma, Google Sheets, Notion…</span>
            <span className="publish__more-logos" aria-hidden="true">
              {['sheets', 'wordpress', 'figma', 'notion'].map((k) => (
                <img key={k} src={`/img/logo-${k}.webp`} alt="" width="200" height="200" loading="lazy" />
              ))}
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}
