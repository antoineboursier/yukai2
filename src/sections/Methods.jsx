import { useRef } from 'react';
import { gsap, useGsap, splitReveal, isTouch, useReducedMotion } from '../lib/motion';
import { methods } from '../content';
import './Methods.css';

const models = [
  ['gemini', 'Gemini'],
  ['claude', 'Claude'],
  ['antigravity', 'Antigravity'],
  ['chatgpt', 'ChatGPT'],
];

/** Carte inclinable : suit le curseur en perspective, avec un reflet (moment waou "survol"). */
function TiltCard({ m, reduced }) {
  const card = useRef();
  const onMove = (e) => {
    if (reduced || isTouch()) return;
    const r = card.current.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    card.current.style.setProperty('--rx', `${(-y * 10).toFixed(2)}deg`);
    card.current.style.setProperty('--ry', `${(x * 12).toFixed(2)}deg`);
    card.current.style.setProperty('--gx', `${(x + 0.5) * 100}%`);
    card.current.style.setProperty('--gy', `${(y + 0.5) * 100}%`);
  };
  const onLeave = () => {
    card.current.style.setProperty('--rx', '0deg');
    card.current.style.setProperty('--ry', '0deg');
  };
  return (
    <article ref={card} className={`method method--${m.id}`} onPointerMove={onMove} onPointerLeave={onLeave}>
      <div className="method__inner">
        <header className="method__head">
          <img className="method__icon" src={m.icon} alt="" width="160" height="160" loading="lazy" />
          <p className="method__kicker">{m.kicker}</p>
          {m.title !== m.kicker && <h3 className="method__title">{m.title}</h3>}
          {m.title === m.kicker && <h3 className="sr-only">{m.title}</h3>}
        </header>
        <div className={`method__shots method__shots--${m.shots.length}`}>
          {m.shots.map((s, i) => (
            <img key={s} src={s} alt={i === 0 ? m.alt : ''} loading="lazy" width="1100" height="600" />
          ))}
        </div>
        <p className="method__text">{m.text}</p>
        <span className="method__glare" aria-hidden="true" />
      </div>
    </article>
  );
}

export default function Methods() {
  const root = useRef();
  const reduced = useReducedMotion();

  useGsap(root, (el) => {
    splitReveal(el.querySelector('.methods__title'));
    gsap.from('.methods__models img', {
      scale: 0,
      rotate: -90,
      stagger: 0.08,
      duration: 0.9,
      ease: 'back.out(2)',
      scrollTrigger: { trigger: el, start: 'top 70%', once: true },
    });
    gsap.from('.method', {
      y: 120,
      rotateX: 18,
      opacity: 0,
      stagger: 0.14,
      duration: 1.2,
      ease: 'expo.out',
      scrollTrigger: { trigger: '.methods__grid', start: 'top 85%', once: true },
    });
    gsap.fromTo(
      '.methods__triangle',
      { yPercent: 60 },
      { yPercent: -10, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } }
    );
  });

  return (
    <section id="methodes" ref={root} className="methods section is-night" aria-labelledby="methods-title">
      <div className="methods__triangle" aria-hidden="true" />
      <div className="wrap">
        <div className="methods__head">
          <ul className="methods__models" aria-label="Modèles cités">
            {models.map(([k, label]) => (
              <li key={k}>
                <img src={`/img/logo-${k}.webp`} alt={label} width="200" height="200" loading="lazy" />
              </li>
            ))}
          </ul>
          <h2 id="methods-title" className="methods__title">
            Les 3 méthodes de travail “coding”
          </h2>
        </div>
        <div className="methods__grid">
          {methods.map((m) => (
            <TiltCard key={m.id} m={m} reduced={reduced} />
          ))}
        </div>
      </div>
    </section>
  );
}
