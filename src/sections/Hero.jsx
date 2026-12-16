import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { gsap, SplitText, useGsap, useReducedMotion, scrollToId } from '../lib/motion';
import './Hero.css';

const HeroScene = lazy(() => import('../three/HeroScene.jsx'));

function hasWebGL() {
  try {
    if (new URLSearchParams(window.location.search).has('nowebgl')) return false;
    const c = document.createElement('canvas');
    return !!(window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl')));
  } catch {
    return false;
  }
}

export default function Hero() {
  const root = useRef();
  const reduced = useReducedMotion();
  const [gl, setGl] = useState(null);
  const [ready, setReady] = useState(false);

  useEffect(() => setGl(hasWebGL()), []);

  // Révélation de texte découpé au chargement (moment waou n°2)
  useGsap(root, (el) => {
    const title = el.querySelector('.hero__title');
    SplitText.create(title, {
      type: 'lines,chars',
      mask: 'lines',
      linesClass: 'split-line',
      autoSplit: true,
      onSplit: (self) => gsap.from(self.chars, { yPercent: 115, rotate: 8, duration: 1.3, stagger: 0.025, ease: 'expo.out', delay: 0.15 }),
    });
    const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
    tl.from('.hero__by', { y: 24, opacity: 0, duration: 1 }, 0.7)
      .from('.hero__meta > *', { y: 16, opacity: 0, duration: 0.9, stagger: 0.08 }, 0.9);

    // Parallax multi-couches au scroll
    const st = { trigger: el, start: 'top top', end: 'bottom top', scrub: true };
    gsap.to('.hero__tunnel', { yPercent: 18, scale: 1.12, ease: 'none', scrollTrigger: st });
    gsap.to('.hero__shapes', { yPercent: -120, rotate: 40, ease: 'none', scrollTrigger: st });
    gsap.to('.hero__copy', { yPercent: -28, opacity: 0.1, ease: 'none', scrollTrigger: st });
  });

  return (
    <section ref={root} id="top" className="hero is-night" aria-labelledby="hero-title">
      <div className="hero__tunnel" aria-hidden="true">
        <img src="/img/tunnel.webp" alt="" width="1000" height="1333" fetchPriority="high" />
      </div>
      <div className="hero__glow" aria-hidden="true" />

      {gl === true && (
        <Suspense fallback={null}>
          <div className={`hero__3d${ready ? ' is-ready' : ''}`}>
            <HeroScene reduced={reduced} onReady={() => setReady(true)} />
          </div>
        </Suspense>
      )}
      {gl === false && (
        <div className="hero__fallback" aria-hidden="true">
          <img src="/img/ribbed.webp" alt="" width="900" height="1019" />
        </div>
      )}

      <div className="hero__inner wrap">
        <img className="hero__shapes" src="/img/shapes.webp" alt="" width="360" height="360" aria-hidden="true" />
        <div className="hero__copy">
          <h1 id="hero-title" className="hero__title">
            First step
            <br /> to AI build product
          </h1>
          <p className="hero__by">par Antoine et Guillaume</p>
          <div className="hero__meta">
            <p className="hero__event">YUKAI #02</p>
            <a
              href="#vocabulaire"
              className="hero__scroll"
              onClick={(e) => {
                e.preventDefault();
                scrollToId('vocabulaire');
              }}
            >
              <span className="hero__scroll-dot" aria-hidden="true" />
              Commencer par le vocabulaire
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
