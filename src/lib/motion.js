import { useEffect, useLayoutEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger, SplitText);

export { gsap, ScrollTrigger, SplitText };

const mq = typeof window !== 'undefined' ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;

export function prefersReducedMotion() {
  return !!mq?.matches;
}

/** Valeur réactive de prefers-reduced-motion (suit les changements en cours de session). */
export function useReducedMotion() {
  const [reduced, setReduced] = useState(prefersReducedMotion());
  useEffect(() => {
    if (!mq) return undefined;
    const on = (e) => setReduced(e.matches);
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  return reduced;
}

export const isTouch = () =>
  typeof window !== 'undefined' && window.matchMedia('(hover: none), (pointer: coarse)').matches;

let lenis = null;

/** Défilement fluide (désactivé en mouvement réduit), synchronisé avec ScrollTrigger. */
export function useSmoothScroll(reduced) {
  useEffect(() => {
    if (reduced) return undefined;
    lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
    lenis.on('scroll', ScrollTrigger.update);
    const tick = (t) => lenis.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(tick);
      gsap.ticker.lagSmoothing(500, 33);
      lenis.destroy();
      lenis = null;
    };
  }, [reduced]);
}

export function scrollToId(id) {
  const el = document.getElementById(id);
  if (!el) return;
  if (lenis) lenis.scrollTo(el, { offset: -64, duration: 1.4 });
  else el.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
  el.setAttribute('tabindex', '-1');
  el.focus({ preventScroll: true });
}

/**
 * Animation GSAP liée à un conteneur, nettoyée au démontage.
 * `fn(ctx)` reçoit le contexte ; rien n'est lancé en mouvement réduit si `skipWhenReduced`.
 */
export function useGsap(ref, fn, deps = [], { skipWhenReduced = true } = {}) {
  const reduced = useReducedMotion();
  useLayoutEffect(() => {
    if (!ref.current) return undefined;
    if (skipWhenReduced && reduced) return undefined;
    const ctx = gsap.context(() => fn(ref.current, reduced), ref.current);
    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduced, ...deps]);
}

/** Révélation de titre découpé en lignes puis en caractères. */
export function splitReveal(el, { trigger = el, start = 'top 82%', stagger = 0.018, y = '110%', delay = 0 } = {}) {
  return SplitText.create(el, {
    type: 'lines,chars',
    mask: 'lines',
    linesClass: 'split-line',
    autoSplit: true,
    onSplit: (self) =>
      gsap.from(self.chars, {
        yPercent: parseFloat(y),
        rotate: 6,
        opacity: 0,
        duration: 1,
        ease: 'expo.out',
        stagger,
        delay,
        scrollTrigger: trigger ? { trigger, start, once: true } : undefined,
      }),
  });
}

/** Entrée simple de blocs (décalée). */
export function fadeUp(targets, trigger, { y = 40, stagger = 0.08, start = 'top 80%' } = {}) {
  return gsap.from(targets, {
    y,
    opacity: 0,
    duration: 0.9,
    ease: 'power3.out',
    stagger,
    scrollTrigger: { trigger, start, once: true },
  });
}
