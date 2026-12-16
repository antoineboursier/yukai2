import { useEffect, useRef, useState } from 'react'
import { startScene, webglAvailable } from './scene.js'

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/* ---------- hooks et petits composants ---------- */
function useInView(threshold = 0.2) {
  const ref = useRef(null)
  const [seen, setSeen] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (!('IntersectionObserver' in window) || reducedMotion()) { setSeen(true); return }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect() } }, { threshold, rootMargin: '0px 0px -8% 0px' })
    io.observe(el)
    return () => io.disconnect()
  }, [threshold])
  return [ref, seen]
}

function Split({ text, as: Tag = 'h2', className = '', delay = 0 }) {
  const [ref, seen] = useInView(0.3)
  const words = text.split(' ')
  return (
    <Tag ref={ref} className={`split ${seen ? 'in' : ''} ${className}`} aria-label={text}>
      {words.map((w, i) => (
        <span className="w" aria-hidden="true" key={i}>
          <span className="wi" style={{ transitionDelay: `${delay + i * 55}ms` }}>{w}</span>
          {i < words.length - 1 ? ' ' : ''}
        </span>
      ))}
    </Tag>
  )
}

function Reveal({ children, delay = 0, className = '', as: Tag = 'div' }) {
  const [ref, seen] = useInView(0.15)
  return (
    <Tag ref={ref} className={`reveal ${seen ? 'in' : ''} ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </Tag>
  )
}

function Count({ to, suffix = '' }) {
  const [ref, seen] = useInView(0.5)
  const [v, setV] = useState(reducedMotion() ? to : 0)
  useEffect(() => {
    if (!seen || reducedMotion()) { if (seen) setV(to); return }
    const t0 = performance.now()
    let raf
    const tick = (n) => {
      const k = Math.min(1, (n - t0) / 1400)
      setV(Math.round(to * (1 - Math.pow(1 - k, 3))))
      if (k < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [seen, to])
  return <span ref={ref}>{v}{suffix}</span>
}

const Asterisk = ({ className = '' }) => (
  <svg className={className} viewBox="0 0 100 100" aria-hidden="true" focusable="false">
    <g stroke="currentColor" strokeWidth="13">
      <path d="M50 4v92M10 27l80 46M10 73l80-46" />
    </g>
  </svg>
)

const Anchor = ({ t }) => <span className="anchor" data-tube={t} aria-hidden="true" />

/* ---------- contenu (issu de la présentation) ---------- */
const VOCAB = [
  ['Artefact', "Rendu produit par l'IA (page, appli, document) affiché à côté de la conversation."],
  ['Harnais', "Cadre logiciel qui fait tourner l'agent IA : outils, boucle d'exécution, permissions."],
  ['IDE', 'Environnement de développement : éditeur de code, terminal, extensions.'],
  ['MD', "Fichier qui donne à l'IA un contexte permanent (stack, règles, conventions), relu à chaque session. Le plus connu : CLAUDE.md."],
]

const METHODS = [
  ['Terminal', 'CLI', 'Exploite « claude code » ou « codex » depuis un terminal.'],
  ['IDE', 'Codex / Claude / Gemini', "Un outil de développement classique avec une extension IA intégrée : on travaille directement le code de l'app."],
  ['Artefact, mod, app', 'Dans la conversation', 'Intégration à leurs outils (un peu comme Figma Play pour des prototypes) : un premier outil web ou app, directement depuis l\'interface commune.'],
]

const USES = [
  ['Modifier et améliorer vos docs', 'Excel, PowerPoint, Google Sheets. Intégré aux outils ou en méthode CLI.'],
  ['Booster le SEO et le GEO', 'Coordonner Bing, Analytics, Webmaster Tools, chercher des niches, écrire des articles « PAC » pour le GEO.'],
  ['Retraiter des données', 'Questionnaires, archivage des interviews, classement, préparation des documents de restitution.'],
  ['Prompt to prompt', 'Utiliser Claude ou Codex pour prompter Figma Make, FigJam… et préparer le travail : sitemaps, cartographies.'],
  ['Vibe coding', 'Site web, app (native ou PWA), logiciel Windows ou Mac, petits exécutables : bouge-souris, suivi de conso IA, refonte de logiciel ou de plugin.'],
]

const SUITE = [
  ['IA', "Votre binôme de code : elle écrit, relit et corrige avec vous, quel que soit le langage."],
  ['IDE', "Éditeur de code. Fonctionne quel que soit le langage."],
  ['GitHub', 'Sauvegarder le code et les docs dans un dépôt distant.'],
  ['Supabase', 'Base de données, authentification, connexions externes.'],
  ['Resend', "Envoi d'email, gestion SMTP."],
  ['Vercel', "Plateforme d'hébergement pour app web, à déploiement automatique."],
]

const MODELS = {
  Haiku: ['Itérer à toute vitesse', "Vous regardez le localhost, vous dictez vos retours à voix haute, Claude traite. C'est l'étape « comme un·e barbare, #nofilter »."],
  Sonnet: ['La repasse qualité', 'Règles de code, cohérence de la session, bugs et erreurs. Sonnet 5.5 fait le tour complet avant de passer à la suite.'],
  Opus: ['La repasse complète', "Même passe, en plus profond : relire toute la session, corriger ce qui dérive, consigner l'avancement dans les MD du projet."],
  Fable: ['Les gros chantiers', "Le plus costaud de la gamme, pour les refontes et les décisions qui engagent tout le projet. À régler avec l'effort de réflexion adapté."],
}

const MD_FILES = ['contexte.md', 'charte-ui.md', 'parcours.md', 'sitemap.md', 'design.md', 'rules_written.md', 'interview-gégé.md']

const SKILL_STAGES = [
  ['Skill « wireframe »', 'Une structure correcte, grise, utilisable pour tester les parcours.', 28],
  ['+ Design system', 'Les couleurs et composants du projet arrivent, la page a une identité.', 52],
  ['+ Skills généralistes', 'Le résultat se tient : hiérarchie claire, bonnes pratiques de base.', 76],
  ['+ Skills UX/UI spécialistes', 'uxuimaxpro, impeccable, frontend ui, tasteskill : le niveau finition.', 100],
]

const UX_STEPS = [
  ['Recherche utilisateur', 'Interviews, questionnaires, collecte des irritants, observation en shadowing. Tout est fourni à Claude : transcriptions, notes FigJam, réponses des questionnaires, pour donner du contexte à l\'IA.'],
  ['Co-construction', 'Sitemaps, parcours, contexte et allotissement des besoins. En partie à la main, en partie avec Claude : synthèse des données, restitution, prompts pour Figma, FigJam et Figma Slides.'],
  ['Wireframes en code', 'Claude produit une version rapide et sale, en code. Un support pour tester avec les utilisateurs et valider parcours, présence des infos et hiérarchie des contenus.'],
  ['Front livré aux devs', "Travail direct sur le front dev plutôt que des maquettes : pages, parcours, design system, hiérarchie des textes, standards de l'entreprise. L'accessibilité est traitée dès le départ."],
]

const PIPE = [
  ['Dev', 'VS Code, Claude'],
  ['Dépôt', 'GitHub'],
  ['Déploiement', 'Vercel'],
  ['Données', 'Supabase'],
  ['Services', 'Resend, GA4, GSC'],
]
const PIPE_LINKS = ['git push', 'build auto', 'requêtes', 'échanges']

/* ---------- sections ---------- */
function Header() {
  return (
    <header className="top">
      <a className="brand" href="#hero" aria-label="UX Republic, retour en haut">
        <Asterisk className="brand-mark" />
        <span>UX<b>REPUBLIC</b></span>
      </a>
      <nav aria-label="Navigation principale">
        <a href="#vocabulaire">Vocabulaire</a>
        <a href="#pareto">Pareto</a>
        <a href="#methodes">Méthodes</a>
        <a href="#suite">Outils</a>
        <a href="#tips">Tips</a>
      </nav>
      <a className="cta" href="#contact">Discutons</a>
    </header>
  )
}

function Hero() {
  return (
    <section id="hero" className="hero dark">
      <span className="anchor hero-anchor" data-tube="0.5,52,1.6,0,0,hero" aria-hidden="true" />
      <Anchor t="-0.95,16,0.7,2,-0.15" />
      <Anchor t="0.12,12,1.25,1,0.25" />
      <div className="fb-tube" aria-hidden="true" />
      <div className="wrap hero-copy">
        <p className="lead-in">UX Republic, a Smile Group company</p>
        <h1 className="hero-title" aria-label="First step to AI build product">
          <Split as="span" text="First step" className="block" delay={200} />
          <Split as="span" text="to AI build product" className="block" delay={450} />
        </h1>
        <Reveal delay={900}><p className="byline">par Antoine et Guillaume</p></Reveal>
        <Reveal delay={1100} className="hero-actions">
          <a className="btn" href="#pareto">Voir la méthode</a>
          <a className="btn ghost" href="#contact">Parler de votre projet</a>
        </Reveal>
      </div>
      <a className="scroll-hint" href="#vocabulaire" aria-label="Faire défiler vers le contenu"><span /></a>
    </section>
  )
}

function Vocab() {
  return (
    <section id="vocabulaire" className="light sec">
      <Anchor t="-0.62,34,0.8,1,0" />
      <div className="wrap split-2">
        <div className="sticky-title">
          <Asterisk className="big-star" />
          <Split text="Vocabulaire" />
          <Reveal><p className="sub">Quatre mots à connaître avant de se lancer.</p></Reveal>
        </div>
        <dl className="vocab">
          {VOCAB.map(([t, d], i) => (
            <Reveal as="div" key={t} delay={i * 90} className="vocab-row">
              <dt>{t}</dt>
              <dd>{d}</dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  )
}

function Grid({ filled, tone }) {
  const [ref, seen] = useInView(0.4)
  const cells = Array.from({ length: 25 }, (_, i) => i)
  return (
    <div ref={ref} className={`grid5 ${seen ? 'in' : ''}`} role="img" aria-label={`${filled} cases sur 25 remplies`}>
      {cells.map((i) => {
        const on = i < filled
        return <i key={i} className={on ? tone : ''} style={{ transitionDelay: `${i * 35}ms` }} />
      })}
    </div>
  )
}

function Pareto() {
  return (
    <section id="pareto" className="light sec tint">
      <Anchor t="0.7,40,0.65,0,0" />
      <div className="wrap">
        <Split text="La loi de Pareto" />
        <div className="pareto">
          <div className="pareto-col">
            <h3>Efforts</h3>
            <div className="pareto-row"><Grid filled={5} tone="v" /><strong className="num"><Count to={20} suffix=" %" /></strong></div>
            <h3>Résultats</h3>
            <div className="pareto-row"><Grid filled={20} tone="v" /><strong className="num"><Count to={80} suffix=" %" /></strong></div>
          </div>
          <Reveal className="card lilac">
            <ul className="rich">
              <li><b>Déléguer</b> les tâches répétitives, complexes, chronophages à l'IA.</li>
              <li><b>Concentrer vos efforts sur la valeur ajoutée</b> : ressenti, émotion, clarté, détails, expérience.</li>
              <li><b>Trouver sa façon de travailler</b> par la curiosité, l'effort et l'itération : un outil, tester jusqu'au bout, poser des questions.</li>
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function Rule() {
  return (
    <section id="regle" className="dark sec">
      <Anchor t="-0.7,36,0.75,2,0.05" />
      <div className="wrap rule">
        <Split text="Déplacer la règle" />
        <div className="rule-body">
          <Grid filled={20} tone="k" />
          <div className="rule-txt">
            <Reveal>
              <p className="tag">IA · 80 %</p>
              <h3>Produit l'essentiel du code</h3>
              <p>Une grande partie du code, produite rapidement par l'IA.</p>
            </Reveal>
            <Reveal delay={150}>
              <p className="tag v">UX/UI · 20 %</p>
              <h3 className="v">Itérer sur les 20 % restants</h3>
              <p>Ce qu'on ne faisait pas, ou qui demandait trop d'efforts pour atteindre le 100 %, se traite désormais en beaucoup moins de temps.</p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}

function Methods() {
  return (
    <section id="methodes" className="light sec">
      <Anchor t="0.72,30,0.9,1,0" />
      <div className="wrap">
        <Split text="Les 3 méthodes de travail coding" />
        <div className="cards3">
          {METHODS.map(([k, t, d], i) => (
            <Reveal key={k} delay={i * 110} className="mcard">
              <span className="mcard-ico" aria-hidden="true">{['>_', '</>', '◐'][i]}</span>
              <p className="k">{k}</p>
              <h3>{t}</h3>
              <p>{d}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function Uses() {
  return (
    <section id="usages" className="dark sec">
      <Anchor t="-0.72,38,0.7,0,0" />
      <div className="wrap">
        <Split text="Mais… que faire avec l'IA ?" />
        <ul className="uses">
          {USES.map(([t, d], i) => (
            <Reveal as="li" key={t} delay={i * 70} className={`use ${i === 4 ? 'hot' : ''}`}>
              <h3>{t}</h3>
              <p>{d}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}

function Suite() {
  return (
    <section id="suite" className="light sec tint">
      <Anchor t="-0.72,26,0.85,2,0" />
      <div className="wrap split-2 rev">
        <div className="sticky-title">
          <Split text="La suite products builders" />
          <Reveal><p className="sub">Six briques, un seul réflexe : tout est relié, un push met en ligne.</p></Reveal>
        </div>
        <ul className="suite">
          {SUITE.map(([t, d], i) => (
            <Reveal as="li" key={t + i} delay={i * 70} className="suite-row">
              <h3>{t}</h3>
              <p>{d}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}

function Tips() {
  const [model, setModel] = useState('Haiku')
  const [stage, setStage] = useState(3)
  return (
    <section id="tips" className="dark sec tips">
      <Anchor t="0.78,30,0.8,1,-0.05" />
      <Anchor t="-0.85,22,1.1,0,0.28" />
      <div className="wrap">
        <Split text="Tips" className="huge" />

        <article className="tip" id="tip-models">
          <h3 className="tip-t">Models</h3>
          <div>
            <div className="seg-btns" role="tablist" aria-label="Choisir un modèle">
              {Object.keys(MODELS).map((m) => (
                <button key={m} role="tab" aria-selected={model === m} className={model === m ? 'on' : ''} onClick={() => setModel(m)}>{m}</button>
              ))}
            </div>
            <div className="panel" role="tabpanel" key={model}>
              <h4>{MODELS[model][0]}</h4>
              <p>{MODELS[model][1]}</p>
            </div>
          </div>
        </article>

        <article className="tip" id="tip-md">
          <h3 className="tip-t">Contexte et MD</h3>
          <div>
            <p className="big-p">Les IA sont balèzes, de ouf. Mais elles sont entraînées sur l'internet : du neuf, du vieux, sur tous les sujets. <b>Pas sur votre contexte, vos contraintes, votre métier, votre méthode.</b></p>
            <ul className="rich dark-rich">
              <li><b>Fabriquez VOS MDs</b> : méthode, entreprise, secteur, attendu.</li>
              <li><b>Fabriquez VOS prompts</b> : des prompts généraux sur vos sujets, et un « reverse prompting » (« comment aurais-je pu aboutir à ça en moins de prompts ? »).</li>
              <li><b>Donnez-lui de la matière exploitable</b>, dans son format, au fur et à mesure. 1 doc, 1 md.</li>
            </ul>
            <ul className="chips" aria-label="Exemples de fichiers de contexte">
              {MD_FILES.map((f) => <li key={f}>{f}</li>)}
            </ul>
          </div>
        </article>

        <article className="tip" id="tip-skills">
          <h3 className="tip-t">Skills ou pas skills ?</h3>
          <div>
            <p className="big-p">Un skill donne à Claude ou Codex un cadre de travail dédié, ou des compétences ciblées.</p>
            <div className="steps" role="group" aria-label="Niveau de skills">
              {SKILL_STAGES.map(([t], i) => (
                <button key={t} className={i <= stage ? 'on' : ''} aria-pressed={i === stage} onClick={() => setStage(i)}>{t}</button>
              ))}
            </div>
            <div className="meter" aria-hidden="true"><i style={{ width: `${SKILL_STAGES[stage][2]}%` }} /></div>
            <p className="meter-txt" aria-live="polite">{SKILL_STAGES[stage][1]}</p>
          </div>
        </article>

        <article className="tip" id="tip-ux">
          <h3 className="tip-t">Méthode UX appliquée au vibecoding IA</h3>
          <ol className="timeline">
            {UX_STEPS.map(([t, d], i) => (
              <Reveal as="li" key={t} delay={i * 80}>
                <span className="n">Étape {i + 1}</span>
                <h4>{t}</h4>
                <p>{d}</p>
              </Reveal>
            ))}
            <Reveal as="li" delay={320} className="struck">
              <span className="n">Étape 5</span>
              <h4><s>Recette UX/UI</s></h4>
              <p>Rayée : l'itération vocale et la repasse qualité l'absorbent.</p>
            </Reveal>
          </ol>
        </article>

        <article className="tip" id="tip-vocal">
          <h3 className="tip-t">Vocal + UX designer + Claude</h3>
          <div>
            <p className="big-p">Itérer efficacement grâce à son expertise boostée à l'IA.</p>
            <div className="loop">
              <div><b>1. Itérer, comme un·e barbare #nofilter</b><p>Je regarde le localhost, je dicte mes retours, Claude traite (Haiku 5.5).</p></div>
              <div><b>2. Repasse complète et qualité</b><p>Opus ou Sonnet 5.5 : règles de code, cohérence de la session, bugs et erreurs, consigner l'avancement.</p></div>
            </div>
          </div>
        </article>

        <article className="tip" id="tip-pub">
          <h3 className="tip-t">Du vibe coding à la mise en ligne</h3>
          <div>
            <p className="big-p">Un push sur GitHub déclenche la mise en ligne, les services mutualisent les données dans le site.</p>
            <ol className="pipe">
              {PIPE.map(([t, d], i) => (
                <li key={t}>
                  <span className="node"><Asterisk className="n-ico" /></span>
                  <b>{t}</b><small>{d}</small>
                  {i < PIPE.length - 1 && <em aria-hidden="true">{PIPE_LINKS[i]}</em>}
                </li>
              ))}
            </ol>
            <p className="note">Et tout service connectable par API : WordPress, Figma, Google Sheets, Notion…</p>
          </div>
        </article>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section id="contact" className="dark sec contact">
      <Anchor t="0.55,56,0.9,2,0" />
      <div className="wrap">
        <Split text="Merci." className="mega" />
        <div className="people">
          <Reveal className="person">
            <p className="loc">Paris / Lille</p>
            <h3>Antoine Boursier</h3>
            <p>Lead UX/UI Designer Senior</p>
          </Reveal>
          <Reveal className="person" delay={120}>
            <p className="loc">Lille</p>
            <h3>Guillaume Martin</h3>
            <p>UX/UI Designer Senior</p>
          </Reveal>
        </div>
        <Reveal delay={200}>
          <a className="btn big" href="https://www.ux-republic.com" target="_blank" rel="noopener noreferrer">Parler de votre premier build</a>
        </Reveal>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="foot dark">
      <div className="wrap foot-in">
        <span className="brand"><Asterisk className="brand-mark" /><span>UX<b>REPUBLIC</b></span></span>
        <p>YUKAI #02, démo d'Antoine et Guillaume. UX Republic, a Smile Group company.</p>
      </div>
    </footer>
  )
}

/* ---------- app ---------- */
export default function App() {
  const canvasRef = useRef(null)
  const [no3d, setNo3d] = useState(false)

  useEffect(() => {
    if (!webglAvailable()) { setNo3d(true); return }
    const mobile = window.matchMedia('(max-width: 800px)').matches || navigator.maxTouchPoints > 0
    let stop = null
    const go = () => {
      stop = startScene(canvasRef.current, { reduced: reducedMotion(), mobile })
      if (!stop) setNo3d(true)
    }
    ;(document.fonts?.ready ?? Promise.resolve()).then(go)
    return () => { if (stop) stop() }
  }, [])

  return (
    <div className={no3d ? 'app no3d' : 'app'}>
      <canvas ref={canvasRef} className="gl" aria-hidden="true" />
      <Header />
      <main>
        <Hero />
        <Vocab />
        <Pareto />
        <Rule />
        <Methods />
        <Uses />
        <Suite />
        <Tips />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
