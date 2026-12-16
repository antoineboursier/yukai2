import { useRef } from 'react';
import { gsap, useGsap } from '../lib/motion';
import { pareto } from '../content';
import './Pareto.css';

const cells = Array.from({ length: 25 });

/**
 * Moment piloté par le scroll : la section est épinglée, les grilles 20 % / 80 %
 * se remplissent, puis la règle "se déplace" (IA 80 %, UX/UI 20 %).
 */
function pinned(el) {
  el.classList.add('is-animated');
    const effort = el.querySelectorAll('.pgrid--effort .pgrid__cell');
    const result = el.querySelectorAll('.pgrid--result .pgrid__cell');
    const rule = el.querySelectorAll('.pgrid--rule .pgrid__cell');
    const nEffort = el.querySelector('[data-count="effort"]');
    const nResult = el.querySelector('[data-count="result"]');
    const counters = { e: 0, r: 0 };
    nEffort.textContent = '0 %';
    nResult.textContent = '0 %';

    gsap.set([effort, result], { backgroundColor: '#d9d9e3' });
    gsap.set(rule, { scale: 0, backgroundColor: '#cb79f7' });
    gsap.set('.pareto__panel--b', { opacity: 0, pointerEvents: 'none', clipPath: 'inset(100% 0% 0% 0%)' });
    gsap.set('.pareto__points', { clipPath: 'inset(0% 0% 100% 0%)' });

    const tl = gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: { trigger: el, start: 'top top', end: '+=260%', scrub: 0.8, pin: el.querySelector('.pareto__stage') },
    });

    tl.to(effort, { backgroundColor: '#cb79f7', stagger: { each: 0.06, from: 'start' }, duration: 0.2 }, 0.25)
      .to(
        [...result].slice(0, 20),
        { backgroundColor: '#cb79f7', stagger: { each: 0.015, from: 'start' }, duration: 0.12 },
        0.25
      )
      .to(counters, {
        e: 20,
        r: 80,
        duration: 0.55,
        onUpdate: () => {
          nEffort.textContent = `${Math.round(counters.e)} %`;
          nResult.textContent = `${Math.round(counters.r)} %`;
        },
      }, 0.25)
      .to('.pareto__points', { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.3 }, 0.4)
      .from('.pareto__point', { x: 30, opacity: 0, stagger: 0.1, duration: 0.2 }, 0.45)
      .to({}, { duration: 0.35 })
      // La règle se déplace
      // A s'efface, puis B entre en volet (aucun chevauchement)
      .to('.pareto__panel--a', { opacity: 0, pointerEvents: 'none', duration: 0.2 }, 1.1)
      .set('.pareto__panel--b', { opacity: 1, pointerEvents: 'auto' }, 1.32)
      .to('.pareto__panel--b', { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.35, ease: 'power2.inOut' }, 1.32)
      .to([...rule].slice(0, 20), { scale: 1, backgroundColor: '#181c23', stagger: { each: 0.018, from: 'random' }, duration: 0.15 }, 1.45)
      .to([...rule].slice(20), { scale: 1, stagger: 0.05, duration: 0.15 }, 1.85)
      .from('.pareto__rule-block', { y: 30, opacity: 0, stagger: 0.2, duration: 0.25 }, 1.65)
      .to({}, { duration: 0.3 });

    // Parallax multi-couches des volumes côtelés (vitesses différentes)
    el.querySelectorAll('.pareto__float').forEach((f) => {
      const speed = parseFloat(f.dataset.speed);
      gsap.to(f, {
        yPercent: -100 * speed,
        rotate: 25 * speed,
        ease: 'none',
        scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true },
      });
    });
  return () => el.classList.remove('is-animated');
}

export default function Pareto() {
  const root = useRef();

  useGsap(root, (el) => {
    const mm = gsap.matchMedia();
    mm.add('(min-width: 861px) and (min-height: 620px)', () => pinned(el));
    mm.add('(max-width: 860px), (max-height: 619px)', () => {
      el.querySelectorAll('.pareto__panel').forEach((panel) => {
        gsap.from(panel.querySelectorAll('.pgrid, .pareto__point, .pareto__rule-block'), {
          y: 30,
          opacity: 0,
          stagger: 0.08,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: { trigger: panel, start: 'top 75%', once: true },
        });
      });
    });
  });

  return (

    <section id="pareto" ref={root} className="pareto" aria-labelledby="pareto-title">
      <div className="pareto__stage">
        <img className="pareto__float pareto__float--b" data-speed="0.8" src="/img/ribbed.webp" alt="" width="900" height="1019" loading="lazy" aria-hidden="true" />

        <div className="wrap pareto__panels">
          {/* Panneau A : la loi de Pareto */}
          <div className="pareto__panel pareto__panel--a">
            <h2 id="pareto-title" className="pareto__title">
              La loi de Pareto
            </h2>
            <div className="pareto__body">
              <div className="pareto__grids">
                <figure className="pgrid pgrid--effort">
                  <figcaption>Efforts</figcaption>
                  <div className="pgrid__cells" aria-hidden="true">
                    {cells.map((_, i) => (
                      <span key={i} className={`pgrid__cell${i < 5 ? ' is-on' : ''}`} />
                    ))}
                  </div>
                  <strong className="pgrid__value">
                    <span className="sr-only">20 %</span>
                    <span aria-hidden="true" data-count="effort">
                      20 %
                    </span>
                  </strong>
                </figure>
                <figure className="pgrid pgrid--result">
                  <figcaption>Résultats</figcaption>
                  <div className="pgrid__cells" aria-hidden="true">
                    {cells.map((_, i) => (
                      <span key={i} className={`pgrid__cell${i < 20 ? ' is-on' : ''}`} />
                    ))}
                  </div>
                  <strong className="pgrid__value">
                    <span className="sr-only">80 %</span>
                    <span aria-hidden="true" data-count="result">
                      80 %
                    </span>
                  </strong>
                </figure>
              </div>
              <ul className="pareto__points">
                {pareto.map((p) => (
                  <li className="pareto__point" key={p.lead}>
                    <strong>{p.lead}</strong> {p.text}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Panneau B : déplacer la règle */}
          <div className="pareto__panel pareto__panel--b">
            <h2 className="pareto__title">Déplacer la règle</h2>
            <div className="pareto__body pareto__body--rule">
              <div className="pgrid pgrid--rule" aria-hidden="true">
                <div className="pgrid__cells">
                  {cells.map((_, i) => (
                    <span key={i} className={`pgrid__cell${i < 20 ? ' is-ink' : ' is-on'}`} />
                  ))}
                </div>
              </div>
              <div className="pareto__rule">
                <div className="pareto__rule-block">
                  <p className="pareto__rule-pct">
                    80 %<span>IA</span>
                  </p>
                  <div>
                    <h3>Produit l’essentiel du code</h3>
                    <p>Une grande partie du code, produite rapidement par l’IA.</p>
                  </div>
                </div>
                <div className="pareto__rule-block pareto__rule-block--ux">
                  <p className="pareto__rule-pct">
                    20 %<span>UX/UI</span>
                  </p>
                  <div>
                    <h3>Itérer sur les 20 % restants</h3>
                    <p>
                    Ce qu’on ne faisait pas, ou qui demandait trop d’efforts pour atteindre le 100 %, se traite désormais
                    en beaucoup moins de temps.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
