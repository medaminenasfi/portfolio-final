import type { Project } from './projects-data'

export type ProjectTranslation = Pick<Project, 'subtitle' | 'description' | 'features' | 'challenges'>

export const projectsIt: Record<string, ProjectTranslation> = {
  applyflow: {
    subtitle: 'Tracker di candidature + Autofill Chrome',
    description:
      'Un assistente full-stack per la ricerca di lavoro con tracciamento candidati in Kanban, gestione di profilo e curriculum multipli, snippet riutilizzabili in Answer Vault e una Chrome Extension Manifest V3 per l\'autocompletamento dei moduli di candidatura. Costruito con Next.js, NestJS, MongoDB e un modello freemium pronto per Stripe.',
    features: [
      'Autenticazione JWT e Google OAuth',
      'Tracciamento candidature in Kanban (CRUD + drag and drop)',
      'Gestione profilo e caricamento PDF di più CV',
      'Answer Vault — snippet di risposte riutilizzabili',
      'Autofill della Chrome Extension (Manifest V3)',
      'Salvataggio candidature direttamente dall\'estensione',
      'Pannello admin (utenti, candidature, feedback)',
      'Modello freemium con integrazione Stripe',
      'Bilingue EN / FR (web + estensione)',
    ],
    challenges:
      'Sviluppare un autofill MV3 affidabile su strutture di moduli diverse, proteggere la sincronizzazione JWT tra web app e Chrome Extension e progettare un\'architettura freemium scalabile con gate premium lato server.',
  },
  'eventify-platform': {
    subtitle: 'Piattaforma full-stack di prenotazione eventi',
    description:
      'Una piattaforma full-stack per la prenotazione di eventi: navigazione tra gli eventi, acquisto sicuro dei biglietti, notifiche via email e SMS e gestione dei profili. Include una dashboard admin in React per la gestione degli eventi, l\'amministrazione degli utenti e le analytics, supportata da un\'API REST Node.js con PostgreSQL.',
    features: [
      'Autenticazione e autorizzazione utenti (JWT)',
      'Sistema di gestione eventi (CRUD)',
      'Integrazione del gateway di pagamento Stripe',
      'Verifica OTP via SMS Twilio',
      'Notifiche email con Nodemailer',
      'Dashboard di analytics per admin',
      'Gestione dei ruoli utente e admin',
      'Architettura RESTful API',
      'Progettazione del database PostgreSQL',
    ],
    challenges:
      'Progettare un flusso di pagamento sicuro con Stripe, orchestrare la verifica OTP insieme alle notifiche email/SMS e costruire un\'API REST scalabile condivisa tra la web admin e i client mobile.',
  },
  'eventify-mobile': {
    subtitle: 'Applicazione mobile cross-platform di prenotazione eventi',
    description:
      'Un\'applicazione mobile cross-platform che estende l\'ecosistema Eventify, offrendo agli utenti l\'accesso alla scoperta di eventi e alla prenotazione dei biglietti tramite un\'interfaccia mobile. Include la navigazione degli eventi, la selezione dei biglietti, il pagamento sicuro con Stripe, la gestione di prenotazioni e profili, tutto collegato all\'API backend condivisa di Eventify.',
    features: [
      'Sfogliare e scoprire eventi',
      'Selezione dei biglietti e pagamento sicuro',
      'Integrazione del pagamento Stripe',
      'Gestione profilo utente e prenotazioni',
      'Flusso di verifica OTP',
      'Cross-platform iOS e Android',
      'Integrazione REST API',
      'Interfaccia moderna in Material Design',
    ],
    challenges:
      'Costruire una UI Flutter reattiva sincronizzata con l\'API REST, gestire flussi di pagamento sicuri su mobile e mantenere uno stato coerente tra autenticazione e acquisto dei biglietti.',
  },
  'rental-management': {
    subtitle: 'Sistema di gestione affitti — Applicazione desktop',
    description:
      'Un\'applicazione Windows offline-first per la gestione di affitti di letti e attrezzature. Gli amministratori gestiscono prodotti, inquilini, contratti mensili e annuali, pagamenti, report finanziari e backup SQLite con un click, tramite un\'interfaccia PyQt5 in francese con supporto alla valuta TND.',
    features: [
      'Autenticazione admin sicura e gestione delle sessioni',
      'Gestione prodotti (letti e attrezzature)',
      'Contratti di affitto mensili e annuali',
      'Gestione inquilini con ricerca e filtri',
      'Dashboard finanziaria e statistiche in tempo reale',
      'Calcoli di deposito, sconti e saldo residuo',
      'Tracciamento dello stato dei pagamenti (pagato / non pagato)',
      'Backup e ripristino del database con un click',
      'Architettura SQLite offline-first',
      'Distribuzione dell\'eseguibile Windows tramite PyInstaller',
    ],
    challenges:
      'Implementare una logica finanziaria precisa per periodi mensili e annuali, progettare un\'architettura SQLite offline-first con backup timestamped e costruire una UI PyQt5 multi-modulo con dashboard auto-aggiornante.',
  },
  'club-rendement': {
    subtitle: 'Club Rendement+ — Piattaforma di investimento immobiliare',
    description:
      'Una piattaforma di investimento immobiliare che mette in contatto gli investitori con opportunità di affitto immobiliare in Tunisia. Include pagine e profili per gli investitori, diari di investimento, funzionalità community, gestione dei lead e una dashboard admin — distribuita in produzione su un VPS Linux con Nginx, SSL e workflow automatizzati di scraping dei dati immobiliari.',
    features: [
      'Percorso di onboarding per gli investitori',
      'Dashboard admin',
      'Sistema di gestione dei lead',
      'Moduli dinamici e raccolta dati',
      'UI/UX responsive',
      'Architettura SaaS scalabile',
      'Struttura pronta per un CRM',
    ],
    challenges:
      'Progettare un\'architettura scalabile e configurare workflow flessibili di gestione dei lead. Distribuito su VPS con reverse proxy Nginx, SSL e scraping automatizzato dei dati immobiliari.',
  },
  'ais-medical': {
    subtitle: 'Piattaforma medica AIS — Advanced Implant Services',
    description:
      'Il sito web ufficiale di AIS, rappresentante esclusiva OSSTEM Implant in Tunisia — una presenza digitale professionale per un\'attività specializzata di attrezzature dentali e mediche. Include un catalogo prodotti con impianti dentali, soluzioni digitali e attrezzature, informazioni tecniche e scientifiche integrate e workflow di scoperta, preventivazione e contatto dei prodotti.',
    features: [
      'Catalogo prodotti dinamico',
      'Sistema di richiesta preventivi',
      'Pagine tecniche dei prodotti',
      'Design responsive',
      'Navigazione strutturata',
      'UI/UX moderna',
      'Architettura pronta per l\'admin',
    ],
    challenges:
      'Costruire una gestione dei prodotti scalabile e creare un workflow intuitivo di richiesta preventivi. Integrare i contenuti scientifici e tecnici complessi di OSSTEM France in un\'esperienza digitale chiara.',
  },
  'real-estate-landing': {
    subtitle: 'Syndik — Sito web per la gestione immobiliare',
    description:
      'Un sito web moderno per Syndik, un fornitore di servizi di gestione immobiliare — focalizzato su conversione, comunicazione chiara dei servizi, componenti riutilizzabili, contenuti SEO-friendly e design responsive.',
    features: [
      'Interfaccia SaaS moderna',
      'Design responsive',
      'Componenti riutilizzabili',
      'Animazioni fluide',
      'Percorso di conversione ottimizzato',
      'Layout incentrato sulle CTA',
      'Esperienza utente pulita',
    ],
    challenges:
      'Creare un layout ad alta conversione mantenendo prestazioni e scalabilità. Struttura dei contenuti ottimizzata per SEO con tempi di caricamento rapidi e generazione di lead.',
  },
  'universal-scraper': {
    subtitle: 'Universal Web Scraper — Estrazione automatizzata di dati',
    description:
      'Un sistema automatizzato di web scraping che estrae dati strutturati da siti web statici e dinamici tramite un URL.',
    features: [
      'Supporto per siti statici e dinamici',
      'Estrazione automatizzata dei dati',
      'Raccolta di immagini e media',
      'Estrazione di tabelle e link',
      'Rilevamento del download di documenti',
      'Output JSON strutturato',
      'Workflow di scraping scalabile',
    ],
    challenges:
      'Gestire i siti dinamici e costruire una logica di estrazione universale adattabile a diverse strutture di siti.',
  },
  'ecommerce-api': {
    subtitle: 'Backend — API E-commerce',
    description:
      'Un\'API backend e-commerce completa costruita con TypeScript, con autenticazione utente, gestione dei prodotti, elaborazione degli ordini e integrazione dei pagamenti.',
    features: [
      'Autenticazione e autorizzazione utente',
      'Operazioni CRUD sui prodotti',
      'Gestione del carrello',
      'Sistema di elaborazione degli ordini',
      'Integrazione del pagamento Stripe',
      'Dashboard admin',
      'Progettazione RESTful API',
    ],
    challenges: 'Implementare un\'elaborazione sicura dei pagamenti e progettare uno schema di database scalabile.',
  },
  ecotourisme: {
    subtitle: 'Ecotourisme TN — Piattaforma di ecoturismo',
    description:
      'Una piattaforma digitale che promuove l\'ecoturismo e le esperienze di viaggio sostenibile in Tunisia, con sistema di prenotazione e mappe interattive.',
    features: [
      'Mappe turistiche interattive (Leaflet)',
      'Sistema di prenotazione',
      'Supporto chat in tempo reale',
      'Supporto multilingue',
      'Design mobile-responsive',
      'Integrazione del gateway di pagamento',
      'Sistema di recensioni e valutazioni',
    ],
    challenges: 'Integrare funzionalità in tempo reale e ottimizzare le prestazioni mobile.',
  },
  'xml-generator': {
    subtitle: 'Generatore XML',
    description:
      'Un\'applicazione che converte file Excel e query SQL in formato XML con validazione di schema personalizzata ed elaborazione batch.',
    features: [
      'Conversione da Excel a XML',
      'Esportazione di query SQL in XML',
      'Validazione di schema personalizzata',
      'Elaborazione batch di file',
      'Gestione dei caricamenti',
      'Gestione degli errori e logging',
      'Anteprima dell\'esportazione',
    ],
    challenges: 'Gestire caricamenti di file di grandi dimensioni e la validazione complessa degli schemi XML.',
  },
  glooms: {
    subtitle: 'E-commerce Glooms',
    description:
      'Una piattaforma e-commerce full-stack moderna di abbigliamento per tutte le fasce d\'età, con filtri avanzati e raccomandazioni di prodotti.',
    features: [
      'Catalogo prodotti con filtri',
      'Profili utente e liste dei desideri',
      'Carrello e checkout',
      'Tracciamento ordini',
      'Pannello admin',
      'Caricamento e gestione immagini',
      'Design responsive',
    ],
    challenges: 'Implementare filtri di prodotti complessi e ottimizzare il caricamento delle immagini.',
  },
  traducode: {
    subtitle: 'Convertitore da pseudocodice a codice',
    description:
      'Un\'applicazione web che converte pseudocodice algoritmico in codice di programmazione in diversi linguaggi.',
    features: [
      'Generazione di codice multi-linguaggio',
      'Syntax highlighting',
      'Integrazione con editor di codice',
      'Visualizzazione degli algoritmi',
      'Funzionalità di esportazione',
      'Validazione del codice',
      'Esempi interattivi',
    ],
    challenges: 'Fare il parsing di algoritmi complessi e generare codice sintatticamente corretto.',
  },
  'bmi-calculator': {
    subtitle: 'Calcolatore BMI',
    description: 'Un calcolatore dell\'Indice di Massa Corporea semplice ed elegante, costruito con Flutter e Dart.',
    features: [
      'Calcolo BMI semplice',
      'Supporto unità metriche (kg, cm)',
      'Visualizzazione della categoria di salute',
      'Layout responsive e pulito',
    ],
    challenges: 'Garantire l\'accuratezza del calcolo BMI e mantenere un layout responsive e pulito.',
  },
  'digital-wallet': {
    subtitle: 'App Flutter per portafoglio digitale',
    description:
      'Un\'app Flutter di finanza personale con convertitore di valuta e simulatore di budget mensile.',
    features: [
      'Convertitore di valuta con tassi fissi',
      'Simulatore di budget mensile',
      'Visualizzazione del saldo residuo dopo le spese',
      'Navigazione semplice e fluida',
    ],
    challenges: 'Progettare un\'interfaccia fluida e intuitiva con calcoli affidabili.',
  },
  'weather-app': {
    subtitle: 'App previsioni meteo (in corso)',
    description:
      'Un\'app Flutter in sviluppo per aggiornamenti meteo in tempo reale e previsioni dettagliate, con UI animata.',
    features: [
      'Dati meteo in tempo reale (in corso)',
      'Previsioni a 7 giorni (in corso)',
      'Rilevamento meteo basato sulla posizione',
      'Animazioni UI fluide',
    ],
    challenges:
      'Integrare API live e ottimizzare le prestazioni delle animazioni gestendo i permessi di localizzazione.',
  },
}
