import { useEffect, useState } from 'react';
import { scrollToId } from '../lib/motion';
import './Header.css';

const links = [
  ['vocabulaire', 'Vocabulaire'],
  ['pareto', 'Pareto'],
  ['methodes', 'Méthodes'],
  ['suite', 'Outils'],
  ['tips', 'Tips'],
];

export default function Header() {
  const [active, setActive] = useState('');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const ids = [...links.map(([id]) => id)];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const go = (id) => (e) => {
    e.preventDefault();
    scrollToId(id);
  };

  return (
    <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
      <a href="#top" className="site-header__brand" onClick={go('top')} aria-label="UX Republic, retour en haut">
        <img src="/img/logo-uxr.webp" alt="UX Republic" width="230" height="71" />
      </a>
      <nav aria-label="Sections">
        <ul className="site-header__nav">
          {links.map(([id, label]) => (
            <li key={id}>
              <a href={`#${id}`} onClick={go(id)} aria-current={active === id ? 'true' : undefined}>
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <a href="#tips" className="site-header__cta" onClick={go('tips')}>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 1v22M1 12h22M4.2 4.2l15.6 15.6M19.8 4.2 4.2 19.8" stroke="currentColor" strokeWidth="3.2" />
        </svg>
        Les 6 tips
      </a>
    </header>
  );
}
