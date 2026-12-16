import { useRef } from 'react';
import { gsap, useGsap, splitReveal } from '../lib/motion';
import TipsBadge from '../components/TipsBadge.jsx';
import './TipContext.css';

const points = [
  { lead: 'Fabriquez VOS MDs :', text: 'méthode, entreprise, secteur, attendu…' },
  {
    lead: 'Fabriquez VOS prompts :',
    text: 'des prompts généraux sur vos sujets (~ agent), demander un “reverse prompting” (j’arrive au résultat final : “Comment j’aurais pu aboutir à ça en moins de prompts ?”)…',
  },
  {
    lead: 'Donnez-lui de la matière exploitable, dans son format, au fur et à mesure.',
    text: 'Vous avez du mal à retenir chaque détail, chaque étape, chaque info ? Elle aussi. 1 doc > 1 md (ex : interview-gégé.md), parcours.md, sitemap.md, design.md, rules_written.md… Qu’elle pourra appeler à la demande.',
  },
];

/** Tip 02 : les arborescences de fichiers se relient par des pointillés qui se tracent au scroll. */
export default function TipContext() {
  const root = useRef();

  useGsap(root, (el) => {
    splitReveal(el.querySelector('.ctx__title'));
    gsap.from('.ctx__lead, .ctx__accent, .ctx__point', {
      y: 30,
      opacity: 0,
      stagger: 0.1,
      duration: 0.9,
      ease: 'power3.out',
      scrollTrigger: { trigger: '.ctx__copy', start: 'top 75%', once: true },
    });
    el.querySelectorAll('.ctx__lines path').forEach((p) => {
      const len = p.getTotalLength();
      gsap.fromTo(
        p,
        { strokeDasharray: `3 7`, strokeDashoffset: len, opacity: 0 },
        { strokeDashoffset: 0, opacity: 1, ease: 'none', scrollTrigger: { trigger: '.ctx__board', start: 'top 80%', end: 'center 45%', scrub: 0.5 } }
      );
    });
    gsap.from('.ctx__tree', {
      scale: 0.85,
      opacity: 0,
      stagger: 0.15,
      duration: 1,
      ease: 'expo.out',
      scrollTrigger: { trigger: '.ctx__board', start: 'top 80%', once: true },
    });
    gsap.fromTo(
      '.ctx__column',
      { yPercent: 15 },
      { yPercent: -25, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } }
    );
  });

  return (
    <section id="tip-contexte" ref={root} className="ctx section" aria-labelledby="ctx-title">
      <img className="ctx__column" src="/img/column-white.webp" alt="" width="700" height="875" loading="lazy" aria-hidden="true" />
      <div className="wrap">
        <div className="ctx__copy">
          <TipsBadge n="02" />
          <h2 id="ctx-title" className="ctx__title">
            Contexte et MD
          </h2>
          <p className="ctx__lead">
            Les IA sont balèzes, de ouf. Mais… elles sont entraînées sur un ensemble large : l’internet. Du neuf, mais aussi du
            vieux. Et sur tous les sujets.
          </p>
          <p className="ctx__accent">
            Mais surtout : pas à votre contexte, problématiques, environnement, contraintes, métier, façon de travailler,
            méthode…
          </p>
          <ul className="ctx__points">
            {points.map((p) => (
              <li className="ctx__point" key={p.lead}>
                <strong>{p.lead}</strong> {p.text}
              </li>
            ))}
          </ul>
        </div>

        <figure className="ctx__board">
          <svg className="ctx__lines" viewBox="0 0 1000 600" preserveAspectRatio="none" aria-hidden="true">
            <path d="M300 110 C 340 110, 350 80, 400 80" />
            <path d="M150 350 C 150 420, 200 470, 220 470" />
            <path d="M660 160 C 700 160, 700 120, 740 120" />
            <path d="M530 324 C 530 360, 520 360, 520 372" />
          </svg>
          <img className="ctx__tree ctx__tree--a" src="/img/tree-2.webp" alt="Dossier projet organisé par étapes : 01 Cadrage, 02 Revue du questionnaire et interview, 03 Interviews, 04 Présentation catalogue, 05 Restitution, 06 Atelier validation parcours, ateliers de co-construction des wireframes" width="1118" height="474" loading="lazy" />
          <img className="ctx__tree ctx__tree--b" src="/img/tree-1.webp" alt="Dossier outils-v3 : astrolabe-data.json, prototypes wireframe en HTML, astrolabe-types.ts, README.txt" width="974" height="342" loading="lazy" />
          <img className="ctx__tree ctx__tree--c" src="/img/tree-5.webp" alt="Dossier d’un projet de code : .git, dist, node_modules, public, src, index.html, package.json, vite.config.ts" width="830" height="410" loading="lazy" />
          <img className="ctx__tree ctx__tree--d" src="/img/tree-3.webp" alt="Dossier de captures d’écran au format PNG" width="1200" height="400" loading="lazy" />
          <figcaption className="sr-only">Exemple d’organisation : un document devient un fichier MD que l’IA peut appeler à la demande.</figcaption>
        </figure>
      </div>
    </section>
  );
}
