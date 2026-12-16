// Textes repris de la présentation "YUKAI #02 - First step to AI build product".
// Raccourcis ou remis en forme pour la page, sans ajout de faits.

export const vocabulary = [
  {
    term: 'Artefact',
    def: 'Rendu produit par l’IA (page, appli, document) affiché à côté de la conversation.',
  },
  {
    term: 'Harnais',
    def: 'Cadre logiciel qui fait tourner l’agent IA (outils, boucle d’exécution, permissions).',
  },
  {
    term: 'IDE',
    def: 'Environnement de développement (éditeur de code, terminal, extensions).',
  },
  {
    term: 'MD',
    def: 'Type de fichier qui donne à l’IA un contexte permanent (stack, règles, conventions du projet), relu à chaque session.',
    note: 'Le plus connu est CLAUDE.md.',
  },
];

export const pareto = [
  { lead: 'Déléguer', text: 'les tâches répétitives, complexes, chronophages à l’IA.' },
  {
    lead: 'Concentrer vos efforts sur la valeur ajoutée',
    text: '(ressenti, émotion, clarté, détails, l’expérience…)',
  },
  {
    lead: 'Trouver sa façon de travailler',
    text: 'efficacement par la curiosité, l’effort et l’itération (1 outil, tester jusqu’au bout, poser des questions, etc.)',
  },
];

export const methods = [
  {
    id: 'artefact',
    kicker: 'Artefact, mod, app',
    title: 'Artefact, mod, app',
    icon: '/img/ico-artefact.webp',
    shots: ['/img/shot-artefact-1.webp', '/img/shot-artefact-2.webp'],
    alt: 'Captures d’écran d’artefacts générés par l’IA : une interface web et un jeu en 3D',
    text: 'Intégration à leurs outils (~ Figma Play des prototypes), et permettent de travailler un premier outil “web/app” directement depuis leur interface commune.',
  },
  {
    id: 'ide',
    kicker: 'IDE',
    title: 'Codex / Claude / Gemini',
    icon: '/img/ico-ide.webp',
    shots: ['/img/shot-ide.webp'],
    alt: 'Capture d’écran d’un éditeur de code avec une extension IA intégrée',
    text: 'Sur la base d’un outil de développement classique, on vient travailler directement avec une extension IA intégrée à l’outil le code de l’app.',
  },
  {
    id: 'cli',
    kicker: 'Terminal',
    title: 'CLI',
    icon: '/img/ico-terminal.webp',
    shots: ['/img/shot-cli.webp'],
    alt: 'Capture d’écran d’un terminal exécutant un agent IA en ligne de commande',
    text: 'Exploite “claude code” ou “codex” depuis un terminal (CLI).',
  },
];

export const useCases = [
  {
    lead: 'Modifier et améliorer vos docs',
    text: 'Excel, PowerPoint, Google Sheet… (intégré aux outils ou méthode CLI)',
  },
  {
    lead: 'Booster le SEO et le GEO',
    text: 'coordonner les informations de Bing, Analytics, Webmaster tool, chercher des niches, écrire des articles “PAC” pour le GEO…',
  },
  {
    lead: 'Retraiter des données',
    text: 'des questionnaires, archiver les interviews, classer, préparer les documents de restitution…',
  },
  {
    lead: 'Prompt to prompt',
    text: 'utiliser Claude/Codex pour prompter Figma Make, FigJam… pour préparer le travail (ex : réaliser des sitemaps, cartographies…)',
  },
  {
    lead: 'Vibe coding',
    text: 'site web, app (native ou PWA), logiciel Windows ou Mac, petits exécutables (ex : bouge souris, suivi conso IA, refonte logiciel ou plugin…)',
  },
];

export const useCaseLogos = [
  ['analytics', 'Google Analytics'],
  ['react', 'React'],
  ['powerpoint', 'PowerPoint'],
  ['excel', 'Excel'],
  ['google', 'Google'],
  ['vscode', 'VS Code'],
  ['antigravity', 'Antigravity'],
  ['wordpress', 'WordPress'],
  ['vercel', 'Vercel'],
  ['supabase', 'Supabase'],
  ['resend', 'Resend'],
  ['github', 'GitHub'],
  ['sheets', 'Google Sheets'],
  ['gbp', 'Google Business Profile'],
  ['chatgpt', 'ChatGPT'],
  ['claude', 'Claude'],
  ['notion', 'Notion'],
  ['gemini', 'Gemini'],
  ['figma', 'Figma'],
];

export const suite = [
  { name: 'IA', logo: '/img/ico-ia.webp', text: 'Codex, Claude, Gemini : l’agent qui produit le code.' },
  { name: 'IDE', logo: '/img/logo-vscode.webp', text: 'Éditeur de code. Fonctionne quel que soit le langage.' },
  { name: 'Github', logo: '/img/logo-github.webp', text: 'Sauvegarder le code et les docs dans un dépôt distant.' },
  { name: 'Supabase', logo: '/img/logo-supabase.webp', text: 'Base de données, authentification, connexions externes.' },
  { name: 'Resend', logo: '/img/logo-resend.webp', text: 'Envoi d’email, gestion SMTP.' },
  { name: 'Vercel', logo: '/img/logo-vercel.webp', text: 'Plateforme d’hébergement pour app web, à déploiement automatique.' },
];

export const tips = [
  { n: '01', id: 'tip-models', title: 'Models', img: '/img/models-menu.webp' },
  { n: '02', id: 'tip-contexte', title: 'Contexte et MD', img: '/img/tree-2.webp' },
  { n: '03', id: 'tip-skills', title: 'Skills ou pas skills ?', img: '/img/skill-uxui.webp' },
  { n: '04', id: 'tip-methode', title: 'Méthodo UX appliquée au vibecoding IA', img: '/img/half-circles.webp' },
  { n: '05', id: 'tip-vocal', title: 'Vocal + UX designer + Claude', img: '/img/ico-eye.webp' },
  { n: '06', id: 'tip-publication', title: 'Publication (code > git > vercel + resend + supabase, etc.)', img: '/img/logo-vercel.webp' },
];

export const skillsSteps = [
  { label: 'Sans skill', img: '/img/skill-wireframe.webp', caption: 'Skill “wireframe”', alt: 'Interface Astrolabe produite avec un skill wireframe : structure brute en niveaux de gris' },
  { label: '+ DS / Skills', img: '/img/skill-ds.webp', caption: '+ DS / Skills', alt: 'La même interface après ajout du design system : couleurs et composants' },
  { label: '+ Skills généraliste', img: '/img/skill-generaliste.webp', caption: '+ Skills généraliste', alt: 'La même interface avec un skill généraliste : hiérarchie plus nette' },
  { label: '+ Skills UX/UI spécialistes', img: '/img/skill-uxui.webp', caption: '+ Skills UX/UI spécialistes', alt: 'La même interface avec des skills UX/UI spécialistes : chiffres clés et mise en page soignée', note: 'uxuimaxpro, impeccable, frontend ui, tasteskill' },
];

export const uxSteps = [
  {
    n: 'Étape 1',
    title: 'Recherche utilisateur',
    text: 'Interviews, questionnaires, collecte des irritants et observation en shadowing.',
    strong: 'Tout est fourni à Claude : transcriptions, notes FigJam, réponses des questionnaires (Google Sheets), pour donner du contexte à l’IA.',
  },
  {
    n: 'Étape 2',
    title: 'Co-construction',
    text: 'Sitemaps, parcours, contexte et allotissement des besoins.',
    strong: 'En partie à la main, en partie avec Claude : synthèse des données, restitution de la recherche, prompts pour Figma, FigJam et Figma Slides.',
  },
  {
    n: 'Étape 3',
    title: 'Wireframes en code',
    text: 'Claude produit une version rapide et sale, en code.',
    strong: 'Support pour tests aux utilisateurs et valider les parcours, la présence des infos et la hiérarchie des contenus.',
  },
  {
    n: 'Étape 4',
    title: 'Front livré aux devs',
    text: 'Travail direct sur le front dev plutôt que des maquettes : pages, parcours, design system, hiérarchie des textes, aux standards de l’entreprise.',
    strong: 'L’accessibilité est traitée dès le départ.',
  },
  { n: 'Étape 5', title: 'Recette UX/UI', struck: true },
];

export const pipeline = [
  { n: 1, kicker: 'Poste local', name: 'VS Code · Claude', sub: 'Code local, terminal', logo: '/img/logo-vscode.webp' },
  { n: 2, kicker: 'GitHub', name: 'GitHub', sub: 'Dépôt distant, code + docs', logo: '/img/logo-github.webp' },
  { n: 3, kicker: 'Vercel', name: 'Vercel', sub: 'Déploiement, React, Next.js', logo: '/img/logo-vercel.webp' },
  { n: 4, kicker: 'Base de données', name: 'Supabase', sub: 'Données, authentification', logo: '/img/logo-supabase.webp' },
  { n: 5, kicker: 'Emails', name: 'Resend', sub: 'Envoi d’emails', logo: '/img/logo-resend.webp' },
  { n: 6, kicker: 'Mesure & SEO', name: 'GA4 · GSC · GBP · Bing', sub: 'Trafic, indexation', logo: '/img/logo-analytics.webp' },
];

export const flow = [
  { stage: 'Dev', name: 'VS Code, Claude', link: 'git push' },
  { stage: 'Dépôt', name: 'GitHub', link: 'build auto' },
  { stage: 'Déploiement', name: 'Vercel', link: 'requêtes' },
  { stage: 'Données', name: 'Supabase', link: 'échanges' },
  { stage: 'Services', name: 'Resend, GA4, GSC' },
];
