import { useEffect } from 'react';
import { ScrollTrigger, useReducedMotion, useSmoothScroll } from './lib/motion';
import Header from './components/Header.jsx';
import Hero from './sections/Hero.jsx';
import Vocabulary from './sections/Vocabulary.jsx';
import Pareto from './sections/Pareto.jsx';
import Methods from './sections/Methods.jsx';
import UseCases from './sections/UseCases.jsx';
import Suite from './sections/Suite.jsx';
import TipsIndex from './sections/TipsIndex.jsx';
import TipModels from './sections/TipModels.jsx';
import TipContext from './sections/TipContext.jsx';
import TipSkills from './sections/TipSkills.jsx';
import TipMethod from './sections/TipMethod.jsx';
import TipVocal from './sections/TipVocal.jsx';
import TipPublish from './sections/TipPublish.jsx';
import Thanks from './sections/Thanks.jsx';

export default function App() {
  const reduced = useReducedMotion();
  useSmoothScroll(reduced);

  // Recalcule les déclencheurs une fois polices et images chargées
  useEffect(() => {
    const refresh = () => ScrollTrigger.refresh();
    document.fonts?.ready.then(refresh);
    window.addEventListener('load', refresh);
    return () => window.removeEventListener('load', refresh);
  }, []);

  return (
    <>
      <a className="skip-link" href="#main">
        Aller au contenu
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Vocabulary />
        <Pareto />
        <Methods />
        <UseCases />
        <Suite />
        <TipsIndex />
        <TipModels />
        <TipContext />
        <TipSkills />
        <TipMethod />
        <TipVocal />
        <TipPublish />
      </main>
      <Thanks />
    </>
  );
}
