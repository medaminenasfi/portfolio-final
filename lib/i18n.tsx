'use client'

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'

export type Lang = 'en' | 'fr' | 'it'

export const languages: { code: Lang; label: string }[] = [
  { code: 'en', label: 'EN' },
  { code: 'fr', label: 'FR' },
  { code: 'it', label: 'IT' },
]

const en = {
  nav: {
    about: 'About',
    experience: 'Experience',
    projects: 'Projects',
    skills: 'Skills',
    services: 'Services',
    process: 'Process',
    faq: 'FAQ',
    education: 'Education',
    contact: 'Contact',
    hireMe: 'Hire me',
  },
  intro: { skip: 'Skip intro' },
  hero: {
    tagline: 'PORTFOLIO · 2026',
    available: 'Available for freelance projects',
    eyebrow: 'Hi, my name is',
    paragraph:
      "I'm a Full-Stack Developer specializing in building modern web platforms and cross-platform mobile applications. I transform ideas into functional, scalable, and user-friendly digital products — combining clean architecture, intuitive interfaces, and reliable backend systems.",
    getInTouch: 'Get in touch',
    exploreWork: 'Explore my work',
    scroll: 'Scroll to explore',
  },
  stats: {
    clients: 'Clients',
    projects: 'Projects',
    satisfaction: 'Client satisfaction',
    note: 'Engineering digital products\nfrom concept to production.',
  },
  about: {
    title: 'About me',
    lead: 'Developer by craft. Business-minded by education.',
    p1: "Hello! I'm Mohamed Amine, a Full-Stack Developer with a Bachelor's degree in Business Information Systems. My background combines software development with an understanding of business processes, allowing me to approach technical challenges from both engineering and business perspectives.",
    p2: "I specialize in developing end-to-end digital solutions — from responsive web interfaces and backend architectures to database management, API integrations, and mobile applications. Throughout my academic journey and freelance experience, I've worked on projects ranging from business platforms and SaaS applications to real-estate investment solutions and mobile applications.",
    p3: "I'm passionate about solving real-world problems through technology, writing maintainable code, and continuously exploring new tools and development practices. I'm currently seeking opportunities to contribute to ambitious projects and grow within a collaborative technical environment.",
    keyTech: 'Key technologies',
  },
  experience: {
    title: 'Experience',
    items: [
      {
        date: '02 / 2026', company: 'Freelance', role: 'Freelance Web Developer — Syndik', location: 'Remote',
        detail: 'Designed and developed a modern website for Syndik, a property management service provider. Delivered a responsive, mobile-first interface with structured service pages, conversion-focused contact sections, and performance and SEO improvements.',
      },
      {
        date: '11 / 2025 — Present', company: 'Freelance', role: 'Freelance Full-Stack Developer — Club Rendement+', location: 'Remote',
        detail: 'Designed and developed a real-estate investment platform focused on rental investment opportunities in Tunisia. Built investor-facing pages, profiles, investment journals, and community features; implemented backend functionality for user roles, lead management, and administration; configured production infrastructure with Linux VPS, Nginx, SSL, and reverse proxy; and automated property-data collection and scraping workflows.',
      },
      {
        date: '12 / 2025', company: 'Freelance', role: 'Freelance Full-Stack Developer — Advanced Implant Services (AIS)', location: 'Remote',
        detail: 'Designed and developed the official website for AIS, the exclusive representative of OSSTEM Implant in Tunisia. Created a professional digital presence for a specialized dental and medical equipment business, including a product catalog covering implants, digital solutions, and equipment, integrated technical and scientific product information, and designed product discovery, quotation, and contact workflows.',
      },
      {
        date: '02 / 2025 — 06 / 2025', company: 'Laghazala du Désert', role: 'Full-Stack Developer — Graduation Project (PFE)', location: 'Gabes, Tunisia',
        detail: 'Developed a digital platform for managing and discovering eco-friendly hiking and tourism experiences across Tunisia. Built an interactive tourism platform with Leaflet.js maps, weather-based filtering, reservation functionality, dedicated interfaces for guides and local artisans, and authentication and backend services using JWT and REST APIs.',
      },
      {
        date: '07 / 2024 — 08 / 2024', company: 'Tunisian Chemical Group', role: 'Web Developer Intern — GCT', location: 'Tunisia',
        detail: 'Contributed to the development of an internal tool designed to simplify data processing and XML generation. Developed an XML generation tool using Excel files, web forms, and SQL queries, built interfaces for data entry and automated XML conversion, and collaborated with the team on interface design, usability improvements, and streamlined data-entry workflows.',
      },
    ],
  },
  projects: {
    number: '03',
    title: 'All projects',
    discuss: 'Discuss a project',
    all: 'All',
    web: 'Web',
    mobile: 'Mobile',
    desktop: 'Desktop',
    webCount: 'web',
    mobileCount: 'mobile',
    desktopCount: 'desktop',
    projectWord: 'projects',
    showAll: 'Show all',
    showLess: 'Show less',
    showing: 'Showing',
    of: 'of',
    disclaimer: 'Portfolio projects · Freelance & personal work — get in touch for details.',
    kindDevelopment: 'development',
  },
  skills: {
    number: '04',
    title: 'Skills & tech',
    technologies: 'technologies',
    tabs: {
      frontend: 'Frontend',
      backend: 'Backend',
      database: 'Database',
      mobile: 'Mobile',
      tools: 'Tools & Design',
      devops: 'DevOps & Cloud',
    },
    notes: {
      frontend: 'Building beautiful, interactive user interfaces.',
      backend: 'Designing scalable server-side applications and reliable APIs.',
      database: 'Designing and managing structured and non-relational databases.',
      mobile: 'Developing cross-platform applications and integrating mobile experiences with backend services.',
      tools: 'Development tools, design systems, and workflow automation.',
      devops: 'Containerization, deployment, and cloud infrastructure.',
    },
  },
  education: {
    number: '07',
    title: 'Education',
    certifications: 'Certifications & training',
    items: [
      {
        years: '2022 — 2025',
        name: "Bachelor's Degree in Business Information Systems",
        place: 'Higher School of Applied Sciences and Technology (ESSAT) · Gabes, Tunisia',
        detail: 'Graduated with distinction, specializing in Business Information Systems, with a strong focus on software development and information systems.',
      },
      {
        years: '2021 — 2022',
        name: 'Scientific Baccalaureate',
        place: 'Abou Loubaba-Gabès High School · Gabes, Tunisia',
        detail: 'Completed scientific track with focus on mathematics and sciences.',
      },
    ],
    certs: [
      'Generative AI & Prompt Engineering for Enhanced Professional Productivity — Abdulla Al Ghurair Foundation & Fondation Tunisie (2026)',
      'French Language Certification — TCF TP (B2)',
      'React Basics — Coursera',
      'Web Development with HTML, CSS & JavaScript — Coursera',
      'Introduction to Java — Coursera',
      'User Interface & User Experience Design — Coursera',
      'Soft Skills — We Youth Organization',
      'Google Developer Groups — DevFest',
    ],
  },
  services: {
    number: '05',
    title: 'Services',
    lead: 'What I can build for you',
    items: [
      { title: 'Web Platforms', desc: 'Full-featured web applications — dashboards, marketplaces, SaaS products — designed, built, and deployed end to end.' },
      { title: 'SaaS Applications', desc: 'Subscription-based products with authentication, Stripe payments, admin panels, and scalable architecture.' },
      { title: 'Mobile Applications', desc: 'Cross-platform iOS & Android apps connected to your backend or built from scratch.' },
      { title: 'APIs & Integrations', desc: 'REST/GraphQL APIs, third-party integrations (payments, SMS, maps, AI), webhooks, and automation.' },
      { title: 'SEO & Performance', desc: 'Fast, searchable, accessible websites — Core Web Vitals, structured data, and conversion-focused UX.' },
      { title: 'Maintenance & Support', desc: 'Ongoing updates, monitoring, bug fixes, and feature iterations after launch.' },
    ],
    formTitle: 'Start a project',
    formLead: 'Tell me what you need — I reply within 24 hours.',
    serviceLabel: 'Service interested in',
    typeLabel: 'Project type',
    clickHint: 'Click a service to pre-fill the inquiry form below.',
    typeOptions: ['New project from scratch', 'Existing project / redesign', 'Bug fixes & improvements', 'Maintenance & support'],
    submit: 'Send inquiry',
    sending: 'Sending…',
    sent: 'Inquiry sent!',
    sentSuffix: "I'll get back to you within 24 hours.",
    error: 'Could not send automatically.',
  },
  process: {
    number: '06',
    title: 'How we work',
    lead: 'A clear process, no surprises',
    steps: [
      { title: 'Discovery call', desc: 'We discuss your idea, goals, audience, and constraints. You get honest advice on scope and feasibility.' },
      { title: 'Proposal & timeline', desc: 'You receive a clear proposal: features, tech stack, timeline, and cost — nothing hidden.' },
      { title: 'Design & development', desc: 'Weekly progress updates and staging links to review. Your feedback shapes every iteration.' },
      { title: 'Launch & support', desc: 'Deployment to production, handover documentation, and optional maintenance plans.' },
    ],
  },
  faq: {
    number: '09',
    title: 'FAQ',
    lead: 'Common questions, honest answers',
    items: [
      { q: 'How much does a project cost?', a: 'It depends on scope — a landing page is very different from a full platform. After a free discovery call, you get a fixed-price proposal with no surprises.' },
      { q: 'Do you work with Tunisian clients?', a: 'Absolutely — I\'m based in Tunisia and work remotely with clients worldwide. Invoicing and contracts are straightforward.' },
      { q: 'What is your tech stack?', a: 'My core stack is React/Next.js and Node.js/NestJS for web, Flutter for mobile, PostgreSQL and MongoDB for data, and Docker with Linux VPS for deployment. That said, I\'m not limited to it — I learn quickly and adapt to any stack or technology a project requires.' },
      { q: 'How long does a project take?', a: 'Every project is different — timelines depend on scope, features, and complexity, so I don\'t quote fixed durations upfront. During the free discovery call we discuss your requirements and you get an honest estimate with a clear timeline in the proposal before we start.' },
      { q: 'Do you offer maintenance after launch?', a: 'Yes — monthly maintenance plans or per-task support for updates, monitoring, and new features.' },
      { q: 'Can you sign an NDA?', a: 'Of course. Happy to sign an NDA or any standard agreement before we start.' },
    ],
  },
  contact: {
    number: '08',
    title: 'Get in touch',
    lead: "Let's build something meaningful.",
    copy: "I'm currently open to new professional opportunities, freelance collaborations, and interesting development projects. Whether you're looking to develop a web platform, build a mobile application, or bring a digital idea to life, I'd be happy to discuss how I can contribute.",
    name: 'Name',
    namePlaceholder: 'Your name',
    email: 'Email',
    emailPlaceholder: 'you@example.com',
    subject: 'Subject',
    subjectPlaceholder: 'What would you like to discuss?',
    message: 'Message',
    messagePlaceholder: 'Tell me a little about your project...',
    send: 'Send message',
    sending: 'Sending message…',
    sentTo: 'Message sent to',
    sentSuffix: "! I'll get back to you soon.",
    errorPrefix: 'Could not send automatically.',
    openMail: 'Open your email app instead',
    emailLabel: 'Email',
    phoneLabel: 'Phone',
    locationLabel: 'Location',
    connectWith: 'Connect with me',
  },
  availability: {
    label: 'Available for freelance projects',
    titleA: 'Have an idea?',
    titleB: "Let's turn it into reality.",
    services: 'Full-Stack Development · Web Applications · Mobile Applications · API Development',
    cta: 'Hire me on Upwork',
  },
  footer: {
    tagline: 'Full-Stack Development · Web & Mobile Applications',
    rights: '© 2026 Mohamed Amine Nasfi. All rights reserved.',
    backTop: 'Back to top',
    backPortfolio: 'Back to portfolio',
  },
  detail: {
    backToProjects: 'Back to all projects',
    techStack: 'Tech stack',
    techStackLead: 'Technologies used',
    features: 'Key features',
    featuresLead: 'What it does',
    challenges: 'Challenges',
    challengesLead: 'Technical challenges',
    prevProject: 'Previous project',
    nextProject: 'Next project',
    liveDemo: 'Live demo',
    viewSource: 'View source',
  },
}

export type Translations = typeof en

const fr: Translations = {
  nav: {
    about: 'À propos',
    experience: 'Expérience',
    projects: 'Projets',
    skills: 'Compétences',
    services: 'Services',
    process: 'Processus',
    faq: 'FAQ',
    education: 'Formation',
    contact: 'Contact',
    hireMe: "Me recruter",
  },
  intro: { skip: 'Passer' },
  hero: {
    tagline: 'PORTFOLIO · 2026',
    available: 'Disponible pour des projets freelance',
    eyebrow: 'Bonjour, je suis',
    paragraph:
      "Je suis Full-Stack Developer, spécialisé dans la conception de plateformes web modernes et d'applications mobiles multiplateformes. Je transforme les idées en produits digitaux fonctionnels, évolutifs et centrés utilisateur — alliant architecture propre, interfaces intuitives et systèmes backend fiables.",
    getInTouch: 'Me contacter',
    exploreWork: 'Voir mes projets',
    scroll: 'Défiler pour explorer',
  },
  stats: {
    clients: 'Clients',
    projects: 'Projets',
    satisfaction: 'Satisfaction client',
    note: 'Ingénierie de produits digitaux\nde la conception à la production.',
  },
  about: {
    title: 'À propos',
    lead: 'Développeur par passion. Esprit business par formation.',
    p1: "Bonjour ! Je suis Mohamed Amine, Full-Stack Developer diplômé d'une Licence en Systèmes d'Information de Gestion. Mon parcours combine le développement logiciel et la compréhension des processus métier, ce qui me permet d'aborder les défis techniques sous l'angle de l'ingénierie comme des affaires.",
    p2: "Je me spécialise dans le développement de solutions digitales de bout en bout — des interfaces web responsives et architectures backend à la gestion de bases de données, aux intégrations d'API et aux applications mobiles. Tout au long de mon parcours académique et professionnel, j'ai travaillé sur des projets allant des plateformes métier et applications SaaS aux solutions d'investissement immobilier et applications mobiles.",
    p3: "Je suis passionné par la résolution de problèmes concrets grâce à la technologie, l'écriture de code maintenable et l'exploration continue de nouveaux outils et pratiques de développement. Je recherche actuellement des opportunités pour contribuer à des projets ambitieux et évoluer dans un environnement technique collaboratif.",
    keyTech: 'Technologies clés',
  },
  experience: {
    title: 'Expérience',
    items: [
      {
        date: '02 / 2026', company: 'Freelance', role: 'Développeur Web Freelance — Syndik', location: 'À distance',
        detail: 'Conception et développement d\'un site web moderne pour Syndik, prestataire de gestion immobilière. Interface responsive mobile-first, pages de services structurées, sections de contact orientées conversion, et améliorations de performance et de SEO.',
      },
      {
        date: '11 / 2025 — Aujourd\'hui', company: 'Freelance', role: 'Développeur Full-Stack Freelance — Club Rendement+', location: 'À distance',
        detail: 'Conception et développement d\'une plateforme d\'investissement immobilier axée sur les opportunités locatives en Tunisie. Pages investisseur, profils, journaux d\'investissement et fonctionnalités communautaires ; backend pour les rôles utilisateurs, la gestion des leads et l\'administration ; infrastructure de production avec Linux VPS, Nginx, SSL et reverse proxy ; workflows automatisés de collecte et de scraping de données.',
      },
      {
        date: '12 / 2025', company: 'Freelance', role: 'Développeur Full-Stack Freelance — Advanced Implant Services (AIS)', location: 'À distance',
        detail: 'Conception et développement du site officiel d\'AIS, représentant exclusif d\'OSSTEM Implant en Tunisie. Présence digitale professionnelle pour une entreprise spécialisée en équipements dentaires et médicaux : catalogue produits (implants, solutions digitales, équipements), informations techniques et scientifiques intégrées, et workflows de découverte produit, devis et contact.',
      },
      {
        date: '02 / 2025 — 06 / 2025', company: 'Laghazala du Désert', role: 'Développeur Full-Stack — Projet de fin d\'études (PFE)', location: 'Gabès, Tunisie',
        detail: 'Développement d\'une plateforme digitale de gestion et de découverte d\'expériences de randonnée et de tourisme écoresponsables en Tunisie. Plateforme touristique interactive avec cartes Leaflet.js, filtrage météo, système de réservation, interfaces dédiées aux guides et artisans locaux, et services d\'authentification et backend avec JWT et API REST.',
      },
      {
        date: '07 / 2024 — 08 / 2024', company: 'Groupe Chimique Tunisien', role: 'Stagiaire Développeur Web — GCT', location: 'Tunisie',
        detail: 'Participation au développement d\'un outil interne de traitement de données et de génération XML. Développement d\'un générateur XML à partir de fichiers Excel, formulaires web et requêtes SQL, interfaces de saisie et conversion XML automatisée, et collaboration avec l\'équipe sur le design d\'interface, l\'ergonomie et l\'optimisation des workflows de saisie.',
      },
    ],
  },
  projects: {
    number: '03',
    title: 'Tous les projets',
    discuss: 'Discuter d\'un projet',
    all: 'Tous',
    web: 'Web',
    mobile: 'Mobile',
    desktop: 'Desktop',
    webCount: 'web',
    mobileCount: 'mobile',
    desktopCount: 'desktop',
    projectWord: 'projets',
    showAll: 'Tout afficher',
    showLess: 'Réduire',
    showing: 'Affichage',
    of: 'sur',
    disclaimer: 'Projets de portfolio · Freelance & projets personnels — contactez-moi pour plus de détails.',
    kindDevelopment: 'développement',
  },
  skills: {
    number: '04',
    title: 'Compétences & technologies',
    technologies: 'technologies',
    tabs: {
      frontend: 'Frontend',
      backend: 'Backend',
      database: 'Base de données',
      mobile: 'Mobile',
      tools: 'Outils & Design',
      devops: 'DevOps & Cloud',
    },
    notes: {
      frontend: 'Création d\'interfaces utilisateur belles et interactives.',
      backend: 'Conception d\'applications serveur évolutives et d\'API fiables.',
      database: 'Conception et gestion de bases de données relationnelles et non relationnelles.',
      mobile: 'Développement d\'applications multiplateformes et intégration d\'expériences mobiles avec les services backend.',
      tools: 'Outils de développement, design systems et automatisation des workflows.',
      devops: 'Conteneurisation, déploiement et infrastructure cloud.',
    },
  },
  education: {
    number: '07',
    title: 'Formation',
    certifications: 'Certifications & formations',
    items: [
      {
        years: '2022 — 2025',
        name: 'Licence en Systèmes d\'Information de Gestion',
        place: 'École Supérieure des Sciences et Technologies Appliquées (ESSAT) · Gabès, Tunisie',
        detail: 'Diplômé avec mention, en Systèmes d\'Information de Gestion, avec un fort accent sur le développement logiciel et les systèmes d\'information.',
      },
      {
        years: '2021 — 2022',
        name: 'Baccalauréat Sciences Expérimentales',
        place: 'Lycée Abou Loubaba-Gabès · Gabès, Tunisie',
        detail: 'Filière scientifique avec un accent sur les mathématiques et les sciences.',
      },
    ],
    certs: [
      'IA Générative & Prompt Engineering pour la productivité professionnelle — Fondation Abdulla Al Ghurair & Fondation Tunisie (2026)',
      'Certification de langue française — TCF TP (Niveau B2)',
      'React Basics — Coursera',
      'Développement Web avec HTML, CSS & JavaScript — Coursera',
      'Introduction à Java — Coursera',
      'Conception d\'interface et d\'expérience utilisateur — Coursera',
      'Soft Skills — We Youth Organization',
      'Google Developer Groups — DevFest',
    ],
  },
  services: {
    number: '05',
    title: 'Services',
    lead: 'Ce que je peux construire pour vous',
    items: [
      { title: 'Plateformes Web', desc: 'Applications web complètes — dashboards, marketplaces, produits SaaS — conçues, développées et déployées de bout en bout.' },
      { title: 'Applications SaaS', desc: 'Produits par abonnement avec authentification, paiements Stripe, panneaux d\'administration et architecture évolutive.' },
      { title: 'Applications Mobiles', desc: 'Applications iOS & Android multiplateformes connectées à votre backend ou développées de zéro.' },
      { title: 'API & Intégrations', desc: 'API REST/GraphQL, intégrations tierces (paiements, SMS, cartographie, IA), webhooks et automatisation.' },
      { title: 'SEO & Performance', desc: 'Sites rapides, référençables et accessibles — Core Web Vitals, données structurées et UX orientée conversion.' },
      { title: 'Maintenance & Support', desc: 'Mises à jour continues, surveillance, corrections de bugs et itérations de fonctionnalités après le lancement.' },
    ],
    formTitle: 'Démarrer un projet',
    formLead: 'Dites-moi ce dont vous avez besoin — je réponds sous 24h.',
    serviceLabel: 'Service souhaité',
    typeLabel: 'Type de projet',
    clickHint: 'Cliquez sur un service pour pré-remplir le formulaire ci-dessous.',
    typeOptions: ['Nouveau projet de zéro', 'Projet existant / refonte', 'Corrections & améliorations', 'Maintenance & support'],
    submit: 'Envoyer la demande',
    sending: 'Envoi…',
    sent: 'Demande envoyée !',
    sentSuffix: 'Je vous réponds sous 24 heures.',
    error: 'Envoi automatique impossible.',
  },
  process: {
    number: '06',
    title: 'Comment nous travaillons',
    lead: 'Un processus clair, sans surprises',
    steps: [
      { title: 'Appel découverte', desc: 'Nous discutons de votre idée, vos objectifs, votre audience et vos contraintes. Vous recevez des conseils honnêtes sur le périmètre et la faisabilité.' },
      { title: 'Proposition & planning', desc: 'Vous recevez une proposition claire : fonctionnalités, stack technique, planning et coût — rien de caché.' },
      { title: 'Design & développement', desc: 'Points d\'avancement hebdomadaires et liens de préproduction pour review. Vos retours guident chaque itération.' },
      { title: 'Lancement & support', desc: 'Déploiement en production, documentation de passation et plans de maintenance optionnels.' },
    ],
  },
  faq: {
    number: '09',
    title: 'FAQ',
    lead: 'Questions fréquentes, réponses honnêtes',
    items: [
      { q: 'Combien coûte un projet ?', a: 'Cela dépend du périmètre — une landing page est très différente d\'une plateforme complète. Après un appel découverte gratuit, vous recevez une proposition à prix fixe sans surprises.' },
      { q: 'Travaillez-vous avec des clients tunisiens ?', a: 'Absolument — je suis basé en Tunisie et travaille à distance avec des clients du monde entier. Facturation et contrats sont simples.' },
      { q: 'Quelle est votre stack technique ?', a: 'Ma stack principale : React/Next.js et Node.js/NestJS pour le web, Flutter pour le mobile, PostgreSQL et MongoDB pour les données, Docker et Linux VPS pour le déploiement. Cela dit, je ne suis pas limité à cela — j\'apprends vite et je m\'adapte à n\'importe quelle stack ou technologie requise par un projet.' },
      { q: 'Combien de temps prend un projet ?', a: 'Chaque projet est différent — les délais dépendent du périmètre, des fonctionnalités et de la complexité, donc je ne donne pas de durée fixe à l\'avance. Lors de l\'appel découverte gratuit, nous discutons de vos besoins et vous recevez une estimation honnête avec un planning clair dans la proposition avant de commencer.' },
      { q: 'Proposez-vous de la maintenance après le lancement ?', a: 'Oui — plans de maintenance mensuels ou support à la tâche pour les mises à jour, la surveillance et les nouvelles fonctionnalités.' },
      { q: 'Pouvez-vous signer un NDA ?', a: 'Bien sûr. Je signe un NDA ou tout accord standard avant de commencer.' },
    ],
  },
  contact: {
    number: '08',
    title: 'Me contacter',
    lead: 'Construisons quelque chose de concret.',
    copy: 'Je suis actuellement ouvert aux nouvelles opportunités professionnelles, collaborations freelance et projets de développement intéressants. Que vous souhaitiez développer une plateforme web, créer une application mobile ou donner vie à une idée digitale, je serais ravi d\'en discuter.',
    name: 'Nom',
    namePlaceholder: 'Votre nom',
    email: 'Email',
    emailPlaceholder: 'vous@exemple.com',
    subject: 'Sujet',
    subjectPlaceholder: 'Que souhaitez-vous discuter ?',
    message: 'Message',
    messagePlaceholder: 'Parlez-moi un peu de votre projet...',
    send: 'Envoyer le message',
    sending: 'Envoi du message…',
    sentTo: 'Message envoyé à',
    sentSuffix: ' ! Je vous répondrai rapidement.',
    errorPrefix: 'Envoi automatique impossible.',
    openMail: 'Ouvrez votre application email à la place',
    emailLabel: 'Email',
    phoneLabel: 'Téléphone',
    locationLabel: 'Localisation',
    connectWith: 'Retrouvez-moi',
  },
  availability: {
    label: 'Disponible pour des projets freelance',
    titleA: 'Vous avez une idée ?',
    titleB: 'Donnons-lui vie.',
    services: 'Développement Full-Stack · Applications Web · Applications Mobiles · Développement d\'API',
    cta: 'Me recruter sur Upwork',
  },
  footer: {
    tagline: 'Développement Full-Stack · Applications Web & Mobiles',
    rights: '© 2026 Mohamed Amine Nasfi. Tous droits réservés.',
    backTop: 'Haut de page',
    backPortfolio: 'Retour au portfolio',
  },
  detail: {
    backToProjects: 'Retour à tous les projets',
    techStack: 'Stack technique',
    techStackLead: 'Technologies utilisées',
    features: 'Fonctionnalités clés',
    featuresLead: 'Ce qu\'il fait',
    challenges: 'Défis',
    challengesLead: 'Défis techniques',
    prevProject: 'Projet précédent',
    nextProject: 'Projet suivant',
    liveDemo: 'Démo en ligne',
    viewSource: 'Voir le code',
  },
}

const it: Translations = {
  nav: {
    about: 'Chi sono',
    experience: 'Esperienza',
    projects: 'Progetti',
    skills: 'Competenze',
    services: 'Servizi',
    process: 'Processo',
    faq: 'FAQ',
    education: 'Formazione',
    contact: 'Contatti',
    hireMe: 'Assumimi',
  },
  intro: { skip: 'Salta' },
  hero: {
    tagline: 'PORTFOLIO · 2026',
    available: 'Disponibile per progetti freelance',
    eyebrow: 'Ciao, sono',
    paragraph:
      'Sono un Full-Stack Developer specializzato nella creazione di piattaforme web moderne e applicazioni mobile multipiattaforma. Trasformo le idee in prodotti digitali funzionali, scalabili e user-friendly — unendo architettura pulita, interfacce intuitive e sistemi backend affidabili.',
    getInTouch: 'Contattami',
    exploreWork: 'Scopri i miei lavori',
    scroll: 'Scorri per esplorare',
  },
  stats: {
    clients: 'Clienti',
    projects: 'Progetti',
    satisfaction: 'Soddisfazione clienti',
    note: 'Progettazione di prodotti digitali\ndal concept alla produzione.',
  },
  about: {
    title: 'Chi sono',
    lead: 'Sviluppatore per passione. Mentalità business per formazione.',
    p1: 'Ciao! Sono Mohamed Amine, Full-Stack Developer con laurea in Sistemi Informativi per l\'Impresa. Il mio background unisce sviluppo software e comprensione dei processi aziendali, permettendomi di affrontare le sfide tecniche sia dal punto di vista ingegneristico che business.',
    p2: 'Mi specializzo nello sviluppo di soluzioni digitali end-to-end — dalle interfacce web responsive e architetture backend alla gestione dei database, alle integrazioni API e alle applicazioni mobile. Nel corso del mio percorso accademico e professionale ho lavorato a progetti che spaziano da piattaforme aziendali e applicazioni SaaS a soluzioni di investimento immobiliare e app mobile.',
    p3: 'Sono appassionato di risolvere problemi concreti attraverso la tecnologia, scrivere codice manutenibile ed esplorare continuamente nuovi strumenti e pratiche di sviluppo. Attualmente cerco opportunità per contribuire a progetti ambiziosi e crescere in un ambiente tecnico collaborativo.',
    keyTech: 'Tecnologie principali',
  },
  experience: {
    title: 'Esperienza',
    items: [
      {
        date: '02 / 2026', company: 'Freelance', role: 'Web Developer Freelance — Syndik', location: 'Remoto',
        detail: 'Progettazione e sviluppo di un sito web moderno per Syndik, fornitore di servizi di property management. Interfaccia responsive mobile-first, pagine servizi strutturate, sezioni contatti orientate alla conversione e miglioramenti di performance e SEO.',
      },
      {
        date: '11 / 2025 — Presente', company: 'Freelance', role: 'Full-Stack Developer Freelance — Club Rendement+', location: 'Remoto',
        detail: 'Progettazione e sviluppo di una piattaforma di investimento immobiliare focalizzata su opportunità di affitto in Tunisia. Pagine per investitori, profili, registri degli investimenti e funzionalità community; backend per ruoli utente, gestione lead e amministrazione; infrastruttura di produzione con Linux VPS, Nginx, SSL e reverse proxy; workflow automatizzati di raccolta e scraping dati.',
      },
      {
        date: '12 / 2025', company: 'Freelance', role: 'Full-Stack Developer Freelance — Advanced Implant Services (AIS)', location: 'Remoto',
        detail: 'Progettazione e sviluppo del sito ufficiale di AIS, rappresentante esclusiva di OSSTEM Implant in Tunisia. Presenza digitale professionale per un\'azienda specializzata in apparecchiature dentali e medicali: catalogo prodotti (impianti, soluzioni digitali, apparecchiature), informazioni tecniche e scientifiche integrate e workflow di scoperta prodotto, preventivi e contatti.',
      },
      {
        date: '02 / 2025 — 06 / 2025', company: 'Laghazala du Désert', role: 'Full-Stack Developer — Progetto di Laurea (PFE)', location: 'Gabès, Tunisia',
        detail: 'Sviluppo di una piattaforma digitale per la gestione e scoperta di esperienze di trekking ed escursionismo ecoturistico in Tunisia. Piattaforma turistica interattiva con mappe Leaflet.js, filtri meteo, sistema di prenotazioni, interfacce dedicate a guide e artigiani locali e servizi di autenticazione e backend con JWT e API REST.',
      },
      {
        date: '07 / 2024 — 08 / 2024', company: 'Gruppo Chimico Tunisino (GCT)', role: 'Tirocinante Web Developer — GCT', location: 'Tunisia',
        detail: 'Contributo allo sviluppo di uno strumento interno per semplificare l\'elaborazione dati e la generazione XML. Sviluppo di un generatore XML da file Excel, moduli web e query SQL, interfacce di inserimento dati e conversione XML automatizzata, e collaborazione con il team su design interfacce, usabilità e ottimizzazione dei flussi di inserimento.',
      },
    ],
  },
  projects: {
    number: '03',
    title: 'Tutti i progetti',
    discuss: 'Parla di un progetto',
    all: 'Tutti',
    web: 'Web',
    mobile: 'Mobile',
    desktop: 'Desktop',
    webCount: 'web',
    mobileCount: 'mobile',
    desktopCount: 'desktop',
    projectWord: 'progetti',
    showAll: 'Mostra tutti',
    showLess: 'Mostra meno',
    showing: 'Visualizzati',
    of: 'di',
    disclaimer: 'Progetti portfolio · Lavori freelance e personali — contattami per i dettagli.',
    kindDevelopment: 'sviluppo',
  },
  skills: {
    number: '04',
    title: 'Competenze e tecnologie',
    technologies: 'tecnologie',
    tabs: {
      frontend: 'Frontend',
      backend: 'Backend',
      database: 'Database',
      mobile: 'Mobile',
      tools: 'Strumenti & Design',
      devops: 'DevOps & Cloud',
    },
    notes: {
      frontend: 'Creazione di interfacce utente belle e interattive.',
      backend: 'Progettazione di applicazioni server-side scalabili e API affidabili.',
      database: 'Progettazione e gestione di database relazionali e non relazionali.',
      mobile: 'Sviluppo di applicazioni multipiattaforma e integrazione di esperienze mobile con i servizi backend.',
      tools: 'Strumenti di sviluppo, design system e automazione dei workflow.',
      devops: 'Containerizzazione, deployment e infrastruttura cloud.',
    },
  },
  education: {
    number: '07',
    title: 'Formazione',
    certifications: 'Certificazioni e formazione',
    items: [
      {
        years: '2022 — 2025',
        name: 'Laurea in Sistemi Informativi per l\'Impresa',
        place: 'Istituto Superiore di Scienze e Tecnologie Applicate (ESSAT) · Gabès, Tunisia',
        detail: 'Laureato con lode in Sistemi Informativi per l\'Impresa, con forte focus su sviluppo software e sistemi informativi.',
      },
      {
        years: '2021 — 2022',
        name: 'Baccellierato Scientifico',
        place: 'Liceo Abou Loubaba-Gabès · Gabès, Tunisia',
        detail: 'Indirizzo scientifico con focus su matematica e scienze.',
      },
    ],
    certs: [
      'IA Generativa e Prompt Engineering per la produttività professionale — Fondazione Abdulla Al Ghurair & Fondazione Tunisia (2026)',
      'Certificazione Lingua Francese — TCF TP (Livello B2)',
      'React Basics — Coursera',
      'Sviluppo Web con HTML, CSS e JavaScript — Coursera',
      'Introduzione a Java — Coursera',
      'Progettazione di interfacce e user experience — Coursera',
      'Soft Skills — We Youth Organization',
      'Google Developer Groups — DevFest',
    ],
  },
  services: {
    number: '05',
    title: 'Servizi',
    lead: 'Cosa posso costruire per te',
    items: [
      { title: 'Piattaforme Web', desc: 'Applicazioni web complete — dashboard, marketplace, prodotti SaaS — progettate, sviluppate e rilasciate end-to-end.' },
      { title: 'Applicazioni SaaS', desc: 'Prodotti in abbonamento con autenticazione, pagamenti Stripe, pannelli admin e architettura scalabile.' },
      { title: 'Applicazioni Mobile', desc: 'App iOS e Android multipiattaforma collegate al tuo backend o sviluppate da zero.' },
      { title: 'API e Integrazioni', desc: 'API REST/GraphQL, integrazioni di terze parti (pagamenti, SMS, mappe, AI), webhook e automazione.' },
      { title: 'SEO e Performance', desc: 'Siti veloci, ricercabili e accessibili — Core Web Vitals, dati strutturati e UX orientata alla conversione.' },
      { title: 'Manutenzione e Supporto', desc: 'Aggiornamenti continui, monitoraggio, correzioni bug e iterazioni di funzionalità dopo il lancio.' },
    ],
    formTitle: 'Inizia un progetto',
    formLead: 'Dimmi di cosa hai bisogno — rispondo entro 24 ore.',
    serviceLabel: 'Servizio di interesse',
    typeLabel: 'Tipo di progetto',
    clickHint: 'Clicca su un servizio per precompilare il modulo qui sotto.',
    typeOptions: ['Nuovo progetto da zero', 'Progetto esistente / redesign', 'Correzioni e miglioramenti', 'Manutenzione e supporto'],
    submit: 'Invia richiesta',
    sending: 'Invio…',
    sent: 'Richiesta inviata!',
    sentSuffix: 'Ti risponderò entro 24 ore.',
    error: 'Invio automatico non riuscito.',
  },
  process: {
    number: '06',
    title: 'Come lavoriamo',
    lead: 'Un processo chiaro, senza sorprese',
    steps: [
      { title: 'Discovery call', desc: 'Parliamo della tua idea, obiettivi, pubblico e vincoli. Ricevi consigli onesti su ambito e fattibilità.' },
      { title: 'Proposta e timeline', desc: 'Ricevi una proposta chiara: funzionalità, stack tecnico, timeline e costo — niente di nascosto.' },
      { title: 'Design e sviluppo', desc: 'Aggiornamenti settimanali e link di staging da revisionare. Il tuo feedback guida ogni iterazione.' },
      { title: 'Lancio e supporto', desc: 'Deployment in produzione, documentazione di consegna e piani di manutenzione opzionali.' },
    ],
  },
  faq: {
    number: '09',
    title: 'FAQ',
    lead: 'Domande frequenti, risposte oneste',
    items: [
      { q: 'Quanto costa un progetto?', a: 'Dipende dall\'ambito — una landing page è molto diversa da una piattaforma completa. Dopo una discovery call gratuita, ricevi una proposta a prezzo fisso senza sorprese.' },
      { q: 'Lavorate con clienti tunisini?', a: 'Assolutamente — sono basato in Tunisia e lavoro da remoto con clienti in tutto il mondo. Fatturazione e contratti sono semplici.' },
      { q: 'Qual è il tuo stack tecnico?', a: 'Il mio stack principale è React/Next.js e Node.js/NestJS per il web, Flutter per il mobile, PostgreSQL e MongoDB per i dati, Docker e Linux VPS per il deployment. Detto questo, non sono limitato ad esso — imparo in fretta e mi adatto a qualsiasi stack o tecnologia richiesta da un progetto.' },
      { q: 'Quanto dura un progetto?', a: 'Ogni progetto è diverso — le tempistiche dipendono da ambito, funzionalità e complessità, quindi non do durate fisse in anticipo. Durante la discovery call gratuita discutiamo le tue esigenze e ricevi una stima onesta con una timeline chiara nella proposta prima di iniziare.' },
      { q: 'Offrite manutenzione dopo il lancio?', a: 'Sì — piani di manutenzione mensili o supporto per singolo task per aggiornamenti, monitoraggio e nuove funzionalità.' },
      { q: 'Potete firmare un NDA?', a: 'Certo. Felice di firmare un NDA o qualsiasi accordo standard prima di iniziare.' },
    ],
  },
  contact: {
    number: '08',
    title: 'Contattami',
    lead: 'Costruiamo qualcosa di concreto.',
    copy: 'Sono attualmente aperto a nuove opportunità professionali, collaborazioni freelance e progetti di sviluppo interessanti. Che tu voglia sviluppare una piattaforma web, creare un\'applicazione mobile o dare vita a un\'idea digitale, sarò felice di parlarne.',
    name: 'Nome',
    namePlaceholder: 'Il tuo nome',
    email: 'Email',
    emailPlaceholder: 'tu@esempio.com',
    subject: 'Oggetto',
    subjectPlaceholder: 'Di cosa vorresti parlare?',
    message: 'Messaggio',
    messagePlaceholder: 'Parlami un po\' del tuo progetto...',
    send: 'Invia messaggio',
    sending: 'Invio in corso…',
    sentTo: 'Messaggio inviato a',
    sentSuffix: '! Ti risponderò al più presto.',
    errorPrefix: 'Invio automatico non riuscito.',
    openMail: 'Apri la tua app email',
    emailLabel: 'Email',
    phoneLabel: 'Telefono',
    locationLabel: 'Posizione',
    connectWith: 'Resta in contatto',
  },
  availability: {
    label: 'Disponibile per progetti freelance',
    titleA: 'Hai un\'idea?',
    titleB: 'Diamo vita alla tua idea.',
    services: 'Sviluppo Full-Stack · Applicazioni Web · Applicazioni Mobile · Sviluppo API',
    cta: 'Assumimi su Upwork',
  },
  footer: {
    tagline: 'Sviluppo Full-Stack · Applicazioni Web e Mobile',
    rights: '© 2026 Mohamed Amine Nasfi. Tutti i diritti riservati.',
    backTop: 'Torna su',
    backPortfolio: 'Torna al portfolio',
  },
  detail: {
    backToProjects: 'Torna a tutti i progetti',
    techStack: 'Stack tecnico',
    techStackLead: 'Tecnologie utilizzate',
    features: 'Funzionalità principali',
    featuresLead: 'Cosa fa',
    challenges: 'Sfide',
    challengesLead: 'Sfide tecniche',
    prevProject: 'Progetto precedente',
    nextProject: 'Progetto successivo',
    liveDemo: 'Demo live',
    viewSource: 'Vedi il codice',
  },
}

export const translations: Record<Lang, Translations> = { en, fr, it }

interface LanguageContextValue {
  lang: Lang
  setLang: (lang: Lang) => void
  t: Translations
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: 'en',
  setLang: () => {},
  t: en,
})

const STORAGE_KEY = 'portfolio-lang'

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>('en')

  useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY) as Lang | null
    if (saved === 'en' || saved === 'fr' || saved === 'it') setLangState(saved)
  }, [])

  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  const setLang = (next: Lang) => {
    setLangState(next)
    window.localStorage.setItem(STORAGE_KEY, next)
  }

  return (
    <LanguageContext.Provider value={{ lang, setLang, t: translations[lang] }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLang() {
  return useContext(LanguageContext)
}
