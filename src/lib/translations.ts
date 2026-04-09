export type Lang = "en" | "fr";

export const t = {
  // ── Navbar ──────────────────────────────────────────────
  nav: {
    home:    { en: "Home",    fr: "Accueil" },
    services:{ en: "Services",fr: "Services" },
    about:   { en: "About",   fr: "À propos" },
    contact: { en: "Contact", fr: "Contact" },
    cta:     { en: "Get a free demo", fr: "Démo gratuite" },
  },

  // ── Footer ───────────────────────────────────────────────
  footer: {
    tagline: {
      en: "We build AI-powered websites that capture leads, book appointments, and follow up automatically — so you never lose a client again.",
      fr: "Nous créons des sites web propulsés par l'IA qui capturent des prospects, réservent des rendez-vous et assurent le suivi automatiquement — pour ne plus jamais perdre un client.",
    },
    pages:   { en: "Pages",   fr: "Pages" },
    contact: { en: "Contact", fr: "Contact" },
    reply:   { en: "Response within 24 hours.", fr: "Réponse sous 24 heures." },
    rights:  { en: "All rights reserved.", fr: "Tous droits réservés." },
    built:   { en: "Built with AI. Designed for growth.", fr: "Conçu avec l'IA. Pensé pour la croissance." },
  },

  // ── Home ─────────────────────────────────────────────────
  home: {
    badge: {
      en: "AI-Powered Web Agency — Built for Local Businesses",
      fr: "Agence Web IA — Pour les entreprises locales",
    },
    heroTitle1: { en: "Your website should", fr: "Votre site web devrait" },
    heroAccent: { en: "work for you", fr: "travailler pour vous" },
    heroTitle2: { en: "while you sleep.", fr: "pendant que vous dormez." },
    heroSub: {
      en: "We build modern websites with built-in AI that answers questions, captures leads, and books appointments — 24/7. No extra staff needed.",
      fr: "Nous créons des sites modernes dotés d'une IA intégrée qui répond aux questions, capture des prospects et réserve des rendez-vous — 24h/24. Sans personnel supplémentaire.",
    },
    ctaPrimary:   { en: "Get your free demo",  fr: "Obtenir une démo gratuite" },
    ctaSecondary: { en: "See what we build",   fr: "Voir nos réalisations" },
    trust1: { en: "No contract lock-in",    fr: "Sans engagement" },
    trust2: { en: "2-week delivery",        fr: "Livraison en 2 semaines" },
    trust3: { en: "Money-back guarantee",   fr: "Garantie satisfait ou remboursé" },

    statsLabel: [
      { en: "More leads captured",    fr: "Plus de prospects capturés" },
      { en: "AI assistant online",    fr: "Assistant IA disponible" },
      { en: "Lead response time",     fr: "Temps de réponse" },
      { en: "Average delivery",       fr: "Délai de livraison" },
    ],

    whatYouGet:  { en: "What you get",  fr: "Ce que vous obtenez" },
    servicesTitle: {
      en: "Everything a business needs to grow online",
      fr: "Tout ce dont une entreprise a besoin pour croître en ligne",
    },
    servicesSub: {
      en: "Not just a website — a complete system that brings in leads and converts them automatically.",
      fr: "Pas seulement un site — un système complet qui attire des prospects et les convertit automatiquement.",
    },
    viewPackages: { en: "View full packages & pricing", fr: "Voir les forfaits complets" },

    processLabel: { en: "The process",  fr: "Le processus" },
    processTitle: { en: "From zero to live in 2 weeks", fr: "De zéro à en ligne en 2 semaines" },
    processSub: {
      en: "Simple, fast, and zero technical knowledge required from your side.",
      fr: "Simple, rapide, et aucune connaissance technique requise de votre côté.",
    },

    resultsLabel: { en: "Client results",          fr: "Résultats clients" },
    resultsTitle: { en: "Real businesses, real results", fr: "De vraies entreprises, de vrais résultats" },

    ctaBannerLabel: { en: "Limited spots available", fr: "Places limitées" },
    ctaBannerTitle: {
      en: "Ready to get your first AI-powered website?",
      fr: "Prêt à obtenir votre premier site web propulsé par l'IA ?",
    },
    ctaBannerSub: {
      en: "Book a free 20-minute demo call. We'll show you exactly what your business website could look like with AI built in.",
      fr: "Réservez un appel démo gratuit de 20 minutes. Nous vous montrerons exactement à quoi pourrait ressembler votre site avec l'IA intégrée.",
    },
    ctaBannerBtn: { en: "Book a free demo call", fr: "Réserver un appel démo gratuit" },
  },

  // ── Services ─────────────────────────────────────────────
  services: {
    label: { en: "What we build", fr: "Ce que nous créons" },
    title: {
      en: "Two packages. One goal: more clients.",
      fr: "Deux forfaits. Un objectif : plus de clients.",
    },
    sub: {
      en: "Every project is scoped and priced after a free discovery call — so you only pay for exactly what your business needs.",
      fr: "Chaque projet est évalué lors d'un appel découverte gratuit — vous ne payez que ce dont votre entreprise a besoin.",
    },
    starterName: { en: "Netalaz Starter", fr: "Netalaz Démarrage" },
    starterTitle: {
      en: "Professional website + AI lead capture",
      fr: "Site professionnel + capture de prospects IA",
    },
    starterDesc: {
      en: "Perfect for clinics, law firms, and local service businesses that want a fast, professional website with an AI assistant that captures leads 24/7.",
      fr: "Idéal pour les cliniques, cabinets juridiques et entreprises de services locaux qui souhaitent un site rapide et professionnel avec un assistant IA qui capture des prospects 24h/24.",
    },
    proName:  { en: "Netalaz Pro", fr: "Netalaz Pro" },
    proTitle: {
      en: "Full AI client acquisition system",
      fr: "Système complet d'acquisition clients par IA",
    },
    proDesc: {
      en: "For businesses ready to automate their entire pipeline — from first website visit to booked appointment, with zero manual follow-up.",
      fr: "Pour les entreprises prêtes à automatiser leur pipeline complet — de la première visite à la prise de rendez-vous, sans suivi manuel.",
    },
    getQuote:    { en: "Get a free quote",   fr: "Obtenir un devis gratuit" },
    mostPopular: { en: "Most Popular",       fr: "Le plus populaire" },
    quoteNote: {
      en: "Pricing is custom to your project. We scope every engagement on a free 20-minute call — so you get a precise quote, not a surprise invoice. No commitment required.",
      fr: "Le tarif est personnalisé selon votre projet. Nous évaluons chaque engagement lors d'un appel gratuit de 20 minutes — pour un devis précis, sans mauvaise surprise. Sans engagement.",
    },
    addonsTitle: { en: "Optional add-ons",        fr: "Options supplémentaires" },
    addonsSub:   { en: "Enhance any package based on what your business needs.", fr: "Améliorez n'importe quel forfait selon les besoins de votre entreprise." },
    faqTitle:    { en: "Frequently asked questions", fr: "Questions fréquentes" },
    notSure:     { en: "Ready to get a quote?",   fr: "Prêt à obtenir un devis ?" },
    notSureSub:  {
      en: "Book a free 20-minute call. We'll understand your business and send you a clear proposal the same day.",
      fr: "Réservez un appel gratuit de 20 minutes. Nous comprendrons votre activité et vous enverrons une proposition claire le jour même.",
    },
    bookCall: { en: "Book a free call", fr: "Réserver un appel gratuit" },
  },

  // ── About ────────────────────────────────────────────────
  about: {
    label: { en: "About Netalaz", fr: "À propos de Netalaz" },
    title: {
      en: "We build websites that generate revenue",
      fr: "Nous créons des sites web qui génèrent des revenus",
    },
    sub: {
      en: "Netalaz is an AI-powered web agency focused on one thing: helping local service businesses get more clients without hiring more staff.",
      fr: "Netalaz est une agence web propulsée par l'IA, focalisée sur une chose : aider les entreprises de services locaux à obtenir plus de clients sans recruter davantage.",
    },
    problemTitle: { en: "The problem we solve", fr: "Le problème que nous résolvons" },
    p1: {
      en: "Most local businesses — dental clinics, law firms, real estate agents, med spas — lose 40–60% of potential clients simply because no one responds fast enough. A visitor arrives at 9pm, has a question, and leaves to find the next clinic on Google.",
      fr: "La plupart des entreprises locales — cliniques dentaires, cabinets d'avocats, agents immobiliers, instituts de beauté — perdent 40 à 60 % de leurs clients potentiels simplement parce que personne ne répond assez vite. Un visiteur arrive à 21h, a une question, et repart trouver la prochaine clinique sur Google.",
    },
    p2: {
      en: "Generic agencies charge $5,000+ and deliver a brochure website. Freelancers on Fiverr deliver cheap templates with no strategy. Neither solves the actual problem:",
      fr: "Les agences génériques facturent 5 000 $ et plus pour livrer un site vitrine. Les freelances sur Fiverr livrent des templates bon marché sans stratégie. Aucun ne résout le vrai problème :",
    },
    p2strong: {
      en: "converting visitors into booked clients.",
      fr: "convertir les visiteurs en clients confirmés.",
    },
    p3: {
      en: "We built Netalaz to fill that gap. Every project includes an AI assistant that works 24/7, capturing leads and booking appointments — even when you're asleep.",
      fr: "Nous avons créé Netalaz pour combler ce vide. Chaque projet inclut un assistant IA disponible 24h/24, qui capture des prospects et réserve des rendez-vous — même quand vous dormez.",
    },
    howWeWork:  { en: "How we work",       fr: "Notre façon de travailler" },
    principles: { en: "Our principles on every project.", fr: "Nos principes sur chaque projet." },
    techStack:  { en: "Tech stack",        fr: "Stack technique" },
    techSub:    { en: "Modern, proven tools — not trendy experiments.", fr: "Des outils modernes et éprouvés — pas des expériences à la mode." },
    together:   { en: "Let's build something together", fr: "Construisons quelchose ensemble" },
    togetherSub:{ en: "Book a free call and let's talk about your business.", fr: "Réservez un appel gratuit et parlons de votre activité." },
    getInTouch: { en: "Get in touch", fr: "Nous contacter" },
  },

  // ── Contact ──────────────────────────────────────────────
  contact: {
    label:    { en: "Get in touch",       fr: "Nous contacter" },
    title:    { en: "Book your free demo call", fr: "Réservez votre appel démo gratuit" },
    sub: {
      en: "20 minutes. No pitch. We'll show you a live demo of what your business's AI-powered website could look like.",
      fr: "20 minutes. Sans pression. Nous vous montrerons une démo en direct de ce que pourrait être votre site web propulsé par l'IA.",
    },
    emailLabel:   { en: "Email",         fr: "E-mail" },
    nextSteps:    { en: "What happens next", fr: "Prochaines étapes" },
    step1: { en: "We review your message within 24h",       fr: "Nous examinons votre message sous 24h" },
    step2: { en: "We send a Calendly link to book a 20-min call", fr: "Nous envoyons un lien Calendly pour un appel de 20 min" },
    step3: { en: "We show you a live demo for your industry", fr: "Nous vous présentons une démo en direct pour votre secteur" },
    step4: { en: "You decide — zero pressure",              fr: "Vous décidez — sans pression" },
    foundingTitle: { en: "Founding client offer",  fr: "Offre client fondateur" },
    foundingDesc: {
      en: "First 5 clients get 40% off the one-time fee. Mention this when you reach out.",
      fr: "Les 5 premiers clients bénéficient de 40 % de réduction sur le tarif unique. Mentionnez-le lors de votre prise de contact.",
    },
    fieldName:     { en: "Your name",       fr: "Votre nom" },
    fieldEmail:    { en: "Email",           fr: "E-mail" },
    fieldBusiness: { en: "Business name",   fr: "Nom de l'entreprise" },
    fieldBudget:   { en: "Budget range",    fr: "Fourchette de budget" },
    fieldMsg:      { en: "Tell us about your business", fr: "Parlez-nous de votre entreprise" },
    fieldMsgPlaceholder: {
      en: "What do you do, who are your customers, and what's your biggest challenge with getting new clients?",
      fr: "Que faites-vous, qui sont vos clients, et quel est votre principal défi pour obtenir de nouveaux clients ?",
    },
    budgetOpt1: { en: "Starter package",   fr: "Forfait Démarrage" },
    budgetOpt2: { en: "Pro package",       fr: "Forfait Pro" },
    budgetOpt3: { en: "Custom / Not sure yet", fr: "Personnalisé / Pas encore sûr" },
    send:        { en: "Send message",     fr: "Envoyer le message" },
    sending:     { en: "Sending...",       fr: "Envoi en cours..." },
    successTitle:{ en: "Message received!", fr: "Message reçu !" },
    successSub: {
      en: "We'll get back to you within 24 hours with a link to book your free demo call.",
      fr: "Nous vous répondrons sous 24 heures avec un lien pour réserver votre appel démo gratuit.",
    },
    replyTime: { en: "Reply within 24 hours", fr: "Réponse sous 24 heures" },
  },

  // ── Shared service cards ─────────────────────────────────
  serviceCards: [
    {
      title:   { en: "Modern Website",    fr: "Site Web Moderne" },
      desc:    { en: "Fast, mobile-first design built to convert visitors into enquiries.", fr: "Design rapide et mobile-first conçu pour convertir les visiteurs en contacts." },
    },
    {
      title:   { en: "AI Assistant",      fr: "Assistant IA" },
      desc:    { en: "Trained on your business — answers questions and captures leads 24/7.", fr: "Entraîné sur votre activité — répond aux questions et capture des prospects 24h/24." },
    },
    {
      title:   { en: "Auto Booking",      fr: "Réservation Automatique" },
      desc:    { en: "AI books appointments directly into your calendar. Zero phone calls.", fr: "L'IA réserve des rendez-vous directement dans votre agenda. Zéro appel téléphonique." },
    },
    {
      title:   { en: "Lead Follow-Up",    fr: "Suivi des Prospects" },
      desc:    { en: "Automatic email/SMS follow-up within 5 minutes of every new lead.", fr: "Suivi automatique par e-mail/SMS dans les 5 minutes suivant chaque nouveau prospect." },
    },
    {
      title:   { en: "Analytics Dashboard", fr: "Tableau de Bord" },
      desc:    { en: "See traffic, leads, and conversions in one clear monthly report.", fr: "Trafic, prospects et conversions réunis dans un rapport mensuel clair." },
    },
    {
      title:   { en: "SEO Foundation",   fr: "Base SEO" },
      desc:    { en: "Structured data, meta tags, and Google Business optimization included.", fr: "Données structurées, balises méta et optimisation Google Business incluses." },
    },
  ],

  // ── Steps ────────────────────────────────────────────────
  steps: [
    {
      title: { en: "Discovery call",          fr: "Appel découverte" },
      desc:  { en: "We learn your business, goals, and target customers in a 20-minute call.", fr: "Nous apprenons à connaître votre activité, vos objectifs et vos clients en 20 minutes." },
    },
    {
      title: { en: "We build & integrate",    fr: "Nous construisons et intégrons" },
      desc:  { en: "Your site + AI assistant is live within 2 weeks. No back-and-forth hassle.", fr: "Votre site + assistant IA est en ligne en 2 semaines. Sans allers-retours fastidieux." },
    },
    {
      title: { en: "You get leads on autopilot", fr: "Des prospects en pilote automatique" },
      desc:  { en: "The AI captures, qualifies, and follows up with every lead automatically.", fr: "L'IA capture, qualifie et assure le suivi de chaque prospect automatiquement." },
    },
  ],

  // ── Testimonials ─────────────────────────────────────────
  testimonials: [
    {
      quote: {
        en: "The AI chatbot books 3–4 appointments a week that I would have missed. It paid for itself in the first month.",
        fr: "Le chatbot IA réserve 3 à 4 rendez-vous par semaine que j'aurais manqués. Il s'est amorti dès le premier mois.",
      },
      name: "Dr. Sarah M.", role: { en: "Dental Clinic Owner", fr: "Propriétaire de clinique dentaire" }, initials: "SM", color: "bg-violet-500",
    },
    {
      quote: {
        en: "I used to lose leads because nobody answered after 6pm. Now the AI handles everything and I wake up to filled slots.",
        fr: "Je perdais des prospects faute de réponse après 18h. Maintenant l'IA gère tout et je me réveille avec des créneaux remplis.",
      },
      name: "James T.", role: { en: "Real Estate Agent", fr: "Agent immobilier" }, initials: "JT", color: "bg-blue-500",
    },
    {
      quote: {
        en: "Professional website, fast delivery, and the automated follow-up alone doubled my conversion rate.",
        fr: "Site professionnel, livraison rapide, et le suivi automatisé a à lui seul doublé mon taux de conversion.",
      },
      name: "Leila R.", role: { en: "Med Spa Director", fr: "Directrice d'institut de beauté" }, initials: "LR", color: "bg-emerald-500",
    },
  ],

  // ── Values (About page) ──────────────────────────────────
  values: [
    { title: { en: "Results first",  fr: "Les résultats avant tout" }, desc: { en: "We measure success in leads and bookings, not page views or design awards.", fr: "Nous mesurons le succès en prospects et réservations, pas en vues de page ou prix de design." } },
    { title: { en: "AI-native",      fr: "Natif IA" },                 desc: { en: "Every project is built with automation in mind from day one — not bolted on after.", fr: "Chaque projet est conçu avec l'automatisation en tête dès le premier jour — pas ajoutée après coup." } },
    { title: { en: "Clean code",     fr: "Code propre" },              desc: { en: "Fast, accessible, and maintainable. Your site won't slow down as you grow.", fr: "Rapide, accessible et maintenable. Votre site ne ralentira pas avec votre croissance." } },
    { title: { en: "Speed of execution", fr: "Rapidité d'exécution" }, desc: { en: "From signed contract to live site in 2 weeks. We move fast and ship on time.", fr: "Du contrat signé au site en ligne en 2 semaines. Nous allons vite et livrons dans les délais." } },
  ],

  // ── FAQ (Services page) ──────────────────────────────────
  faqs: [
    {
      q: { en: "Do I need to understand AI or tech to work with you?", fr: "Dois-je comprendre l'IA ou la technologie pour travailler avec vous ?" },
      a: { en: "No. We handle everything technical. You just answer our questions about your business, and we build the rest.", fr: "Non. Nous gérons tout l'aspect technique. Vous répondez simplement à nos questions sur votre activité, et nous construisons le reste." },
    },
    {
      q: { en: "How long does it take to go live?", fr: "Combien de temps faut-il pour être en ligne ?" },
      a: { en: "Typically 2 weeks from the day we start. We move fast and keep you updated throughout.", fr: "En général 2 semaines à partir du jour de démarrage. Nous avançons rapidement et vous tenons informé tout au long du processus." },
    },
    {
      q: { en: "How does the AI chatbot work?", fr: "Comment fonctionne le chatbot IA ?" },
      a: { en: "We train it on your services, FAQ, hours, and business info. It answers visitor questions and collects their contact details automatically — 24/7.", fr: "Nous l'entraînons sur vos services, FAQ, horaires et informations d'entreprise. Il répond aux questions des visiteurs et collecte leurs coordonnées automatiquement — 24h/24." },
    },
    {
      q: { en: "Can I cancel the monthly retainer?", fr: "Puis-je annuler le forfait mensuel ?" },
      a: { en: "Yes, any time. No long-term contracts. We want to earn your business every month.", fr: "Oui, à tout moment. Pas de contrat à long terme. Nous voulons mériter votre confiance chaque mois." },
    },
    {
      q: { en: "What if I already have a website?", fr: "Et si j'ai déjà un site web ?" },
      a: { en: "We can redesign it completely or add AI features to your existing setup — whatever makes the most sense for your situation.", fr: "Nous pouvons le refondre complètement ou ajouter des fonctionnalités IA à votre configuration existante — selon ce qui convient le mieux à votre situation." },
    },
    {
      q: { en: "How is pricing determined?", fr: "Comment le prix est-il déterminé ?" },
      a: { en: "Every business is different. Pricing depends on your goals, the size of the project, and the features you need. Book a free call and we'll give you a clear quote — no surprises.", fr: "Chaque entreprise est différente. Le tarif dépend de vos objectifs, de l'envergure du projet et des fonctionnalités requises. Réservez un appel gratuit et nous vous ferons un devis clair — sans mauvaises surprises." },
    },
  ],

  // ── Starter features ─────────────────────────────────────
  starterFeatures: [
    { en: "5-page custom website",           fr: "Site personnalisé de 5 pages" },
    { en: "Mobile-first responsive design",  fr: "Design responsive mobile-first" },
    { en: "AI chatbot (FAQ + lead capture)", fr: "Chatbot IA (FAQ + capture de prospects)" },
    { en: "Contact form + CRM integration", fr: "Formulaire de contact + intégration CRM" },
    { en: "Google Business optimization",   fr: "Optimisation Google Business" },
    { en: "SSL, custom domain setup",       fr: "SSL, configuration de domaine personnalisé" },
    { en: "Lighthouse score 90+",           fr: "Score Lighthouse 90+" },
    { en: "Monthly maintenance & updates",  fr: "Maintenance et mises à jour mensuelles" },
    { en: "Monthly performance report",     fr: "Rapport de performance mensuel" },
  ],

  proFeatures: [
    { en: "Everything in Starter",                      fr: "Tout le forfait Démarrage" },
    { en: "8–10 pages + blog setup",                    fr: "8 à 10 pages + configuration du blog" },
    { en: "AI booking assistant (Google Calendar)",     fr: "Assistant de réservation IA (Google Agenda)" },
    { en: "Email/SMS follow-up sequences",              fr: "Séquences de suivi e-mail/SMS" },
    { en: "Analytics dashboard",                        fr: "Tableau de bord analytique" },
    { en: "2 AI-written blog posts/month",              fr: "2 articles de blog rédigés par IA/mois" },
    { en: "Google Ads landing page",                    fr: "Page d'atterrissage Google Ads" },
    { en: "Priority support",                           fr: "Support prioritaire" },
    { en: "Chatbot retraining as needed",               fr: "Réentraînement du chatbot selon les besoins" },
  ],

  addons: [
    { en: "Google Ads landing page",              fr: "Page d'atterrissage Google Ads" },
    { en: "Social media content pack (monthly)",  fr: "Pack de contenu réseaux sociaux (mensuel)" },
    { en: "Custom AI workflow",                   fr: "Flux de travail IA personnalisé" },
    { en: "Extra pages",                          fr: "Pages supplémentaires" },
    { en: "Logo & brand kit",                     fr: "Logo et kit de marque" },
    { en: "Email newsletter setup",               fr: "Configuration de newsletter" },
  ],

  // ── ChatBot ──────────────────────────────────────────────
  chatbot: {
    online:      { en: "Online now",   fr: "En ligne" },
    placeholder: { en: "Ask anything about our services...", fr: "Posez une question sur nos services..." },
    powered:     { en: "Powered by Claude AI · Netalaz", fr: "Propulsé par Claude IA · Netalaz" },
    initial: {
      en: "Hi! I'm the Netalaz AI assistant. Want to see how an AI-powered website could work for your business? Ask me anything, or I can book you a free demo call.",
      fr: "Bonjour ! Je suis l'assistant IA de Netalaz. Vous voulez voir comment un site web propulsé par l'IA peut fonctionner pour votre entreprise ? Posez-moi n'importe quelle question, ou je peux vous réserver un appel démo gratuit.",
    },
    error: {
      en: "Sorry, something went wrong. Please email us at hello@netalaz.com and we'll get back to you quickly.",
      fr: "Désolé, une erreur s'est produite. Veuillez nous écrire à hello@netalaz.com et nous vous répondrons rapidement.",
    },
  },
} as const;

export function tr<T extends { en: string; fr: string }>(obj: T, lang: Lang): string {
  return obj[lang];
}
