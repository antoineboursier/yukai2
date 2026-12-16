import { useRef } from 'react';
import { gsap, useGsap, splitReveal } from '../lib/motion';
import TipsBadge from '../components/TipsBadge.jsx';
import { pipeline, flow } from '../content';
import './TipPublish.css';

const flowIcons = [
  // Dev : balise de code
  <path key="dev" d="m8 8-4 4 4 4M16 8l4 4-4 4M13.5 6l-3 12" />,
  // Dépôt : branche
  <path key="repo" d="M7 4v16M7 8c0 4 10 2 10 7v1M17 16a2 2 0 1 0 0 4 2 2 0 0 0 0-4ZM7 4a2 2 0 1 0 0 0" />,
  // Déploiement : flèche
  <path key="deploy" d="M12 19V6M6 11l6-6 6 6" />,
  // Données : base
  <path key="data" d="M5 6c0-1.7 3.1-3 7-3s7 1.3 7 3-3.1 3-7 3-7-1.3-7-3Zm0 0v12c0 1.7 3.1 3 7 3s7-1.3 7-3V6" />,
  // Services : points
  <path key="svc" d="M6 12h.01M12 12h.01M18 12h.01" strokeWidth="4.5" />,
];

/** Tip 06 : les 6 briques de la mise en ligne, puis le process où un "git push" voyage jusqu'aux services. */
export default function TipPublish() {
  const root = useRef();

  useGsap(root, (el) => {
    splitReveal(el.querySelector('.publish__title'));
    gsap.from('.publish__card', {
      y: 60,
      opacity: 0,
      stagger: { each: 0.08, grid: [2, 3], from: 'start' },
      duration: 0.9,
      ease: 'expo.out',
      scrollTrigger: { trigger: '.publish__cards', start: 'top 80%', once: true },
    });
    // Données animées : le flux se remplit au scroll puis les paquets circulent
    gsap.fromTo(
      '.flow__track-fill',
      { scaleX: 0 },
      { scaleX: 1, ease: 'none', scrollTrigger: { trigger: '.flow', start: 'top 80%', end: 'center 50%', scrub: true } }
    );
    gsap.from('.flow__node', {
      scale: 0,
      stagger: 0.12,
      duration: 0.8,
      ease: 'back.out(2)',
      scrollTrigger: { trigger: '.flow', start: 'top 75%', once: true },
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

        <ol className="publish__cards">
          {pipeline.map((p) => (
            <li className="publish__card" key={p.n}>
              <div className="publish__card-top">
                <span className="publish__n">{p.n}</span>
                <span className="publish__kicker">{p.kicker}</span>
                <img src={p.logo} alt="" width="200" height="200" loading="lazy" />
              </div>
              <h3>{p.name}</h3>
              <p>{p.sub}</p>
            </li>
          ))}
        </ol>
        <p className="publish__more">
          <span>+ services connectables par API : WordPress, Figma, Google Sheets, Notion…</span>
          <span className="publish__more-logos" aria-hidden="true">
            {['sheets', 'wordpress', 'figma', 'notion'].map((k) => (
              <img key={k} src={`/img/logo-${k}.webp`} alt="" width="200" height="200" loading="lazy" />
            ))}
          </span>
        </p>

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
            {flow.map((f, i) => (
              <li className="flow__step" key={f.stage}>
                <span className="flow__node">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    {flowIcons[i]}
                  </svg>
                </span>
                <span className="flow__stage">{f.stage}</span>
                <strong className="flow__name">{f.name}</strong>
                {f.link && <span className="flow__link">{f.link}</span>}
              </li>
            ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
