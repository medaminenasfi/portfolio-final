import type { Project } from './projects-data'

export type ProjectTranslation = Pick<Project, 'subtitle' | 'description' | 'features' | 'challenges'>

export const projectsFr: Record<string, ProjectTranslation> = {
  applyflow: {
    subtitle: 'Suivi des candidatures + Autofill Chrome',
    description:
      'Un assistant de recherche d\u2019emploi full-stack avec suivi des candidatures en Kanban, gestion de profil et de CV multiples, snippets Answer Vault réutilisables, et une extension Chrome Manifest V3 pour l\u2019autofill des formulaires d\u2019emploi. Développé avec Next.js, NestJS, MongoDB et un modèle freemium compatible Stripe.',
    features: [
      'Authentification JWT et Google OAuth',
      'Suivi des candidatures en Kanban (CRUD + glisser-déposer)',
      'Gestion du profil et envoi de CV PDF multiples',
      'Answer Vault — snippets de réponses réutilisables',
      'Autofill via l\u2019extension Chrome (Manifest V3)',
      'Enregistrement des candidatures directement depuis l\u2019extension',
      'Panneau d\u2019administration (utilisateurs, candidatures, feedback)',
      'Modèle freemium avec intégration Stripe',
      'Bilingue EN / FR (web + extension)',
    ],
    challenges:
      'Rendre l\u2019autofill MV3 fiable sur des structures de formulaires variées, sécuriser la synchronisation JWT entre l\u2019application web et l\u2019extension Chrome, et concevoir une architecture freemium scalable avec contrôle premium côté serveur.',
  },
  'eventify-platform': {
    subtitle: 'Plateforme de réservation d\u2019événements Full-Stack',
    description:
      'Une plateforme de réservation d\u2019événements full-stack permettant de parcourir les événements, d\u2019acheter des billets en toute sécurité, de recevoir des notifications par e-mail et SMS et de gérer les profils. Inclut un tableau de bord admin React pour la gestion des événements, des utilisateurs et des statistiques, adossé à une API REST Node.js avec PostgreSQL.',
    features: [
      'Authentification et autorisation des utilisateurs (JWT)',
      'Système de gestion des événements (CRUD)',
      'Intégration de la passerelle de paiement Stripe',
      'Vérification OTP via SMS Twilio',
      'Notifications par e-mail avec Nodemailer',
      'Tableau de bord analytique admin',
      'Gestion des rôles utilisateur et admin',
      'Architecture API RESTful',
      'Conception de base de données PostgreSQL',
    ],
    challenges:
      'Concevoir un flux de paiement sécurisé avec Stripe, orchestrer la vérification OTP avec les notifications e-mail/SMS, et construire une API REST scalable partagée entre l\u2019admin web et les clients mobiles.',
  },
  'eventify-mobile': {
    subtitle: 'Application mobile de réservation d\u2019événements cross-platform',
    description:
      'Une application mobile cross-platform qui étend l\u2019écosystème Eventify, donnant aux utilisateurs accès à la découverte d\u2019événements et à la réservation de billets via une interface mobile. Comprend la navigation dans les événements, la sélection des billets, le paiement sécurisé Stripe, et la gestion des réservations et des profils, le tout connecté à l\u2019API backend Eventify partagée.',
    features: [
      'Parcourir et découvrir des événements',
      'Sélection des billets et paiement sécurisé',
      'Intégration du paiement Stripe',
      'Gestion du profil utilisateur et des réservations',
      'Flux de vérification OTP',
      'Cross-platform iOS et Android',
      'Intégration de l\u2019API REST',
      'Interface moderne en Material Design',
    ],
    challenges:
      'Construire une UI Flutter réactive synchronisée avec l\u2019API REST, gérer les flux de paiement sécurisés sur mobile, et maintenir un état cohérent entre l\u2019authentification et l\u2019achat de billets.',
  },
  'rental-management': {
    subtitle: 'Système de gestion de location — Application desktop',
    description:
      'Une application Windows offline-first pour la gestion de locations de lits et d\u2019équipements. Les administrateurs gèrent les produits, les locataires, les contrats mensuels et annuels, les paiements, les rapports financiers et les sauvegardes SQLite en un clic via une interface PyQt5 en français, avec prise en charge de la devise TND.',
    features: [
      'Authentification admin sécurisée et gestion de session',
      'Gestion des produits (lits et équipements)',
      'Contrats de location mensuels et annuels',
      'Gestion des locataires avec recherche et filtrage',
      'Tableau de bord financier et statistiques en temps réel',
      'Calculs de dépôt, remises et solde restant',
      'Suivi du statut des paiements (payé / impayé)',
      'Sauvegarde et restauration de la base en un clic',
      'Architecture SQLite offline-first',
      'Distribution d\u2019un exécutable Windows via PyInstaller',
    ],
    challenges:
      'Implémenter une logique financière précise pour les périodes mensuelles et annuelles, concevoir une architecture SQLite offline-first avec sauvegardes horodatées, et construire une UI PyQt5 multi-modules avec tableau de bord auto-actualisé.',
  },
  'club-rendement': {
    subtitle: 'Club Rendement+ — Plateforme d\u2019investissement immobilier',
    description:
      'Une plateforme d\u2019investissement immobilier reliant les investisseurs à des opportunités de location en Tunisie. Comprend des pages destinées aux investisseurs, des profils, des journaux d\u2019investissement, des fonctionnalités communautaires, une gestion des leads et un tableau de bord admin — déployée en production sur un VPS Linux avec Nginx, SSL et des workflows automatisés de scraping de données immobilières.',
    features: [
      'Parcours d\u2019onboarding des investisseurs',
      'Tableau de bord administrateur',
      'Système de gestion des leads',
      'Formulaires dynamiques et collecte de données',
      'UI/UX responsive',
      'Architecture SaaS scalable',
      'Structure compatible CRM',
    ],
    challenges:
      'Concevoir une architecture scalable et mettre en place des workflows de gestion des leads flexibles. Déployée sur VPS avec reverse proxy Nginx, SSL et scraping automatisé des données immobilières.',
  },
  'ais-medical': {
    subtitle: 'Plateforme médicale AIS Advanced Implant Services',
    description:
      'Le site officiel d\u2019AIS, représentant exclusif d\u2019OSSTEM Implant en Tunisie — une présence digitale professionnelle pour une entreprise spécialisée en équipements dentaires et médicaux. Comprend un catalogue produits couvrant les implants dentaires, les solutions numériques et les équipements, des informations techniques et scientifiques sur les produits, et des workflows de découverte, de demande de devis et de contact.',
    features: [
      'Catalogue produits dynamique',
      'Système de demande de devis',
      'Pages produits techniques',
      'Design responsive',
      'Navigation structurée',
      'UI/UX moderne',
      'Architecture prête pour l\u2019administration',
    ],
    challenges:
      'Construire une gestion de produits scalable et créer un workflow de demande de devis intuitif. Intégrer le contenu scientifique et technique complexe d\u2019OSSTEM France dans une expérience digitale claire.',
  },
  'real-estate-landing': {
    subtitle: 'Syndik — Site web de gestion immobilière',
    description:
      'Un site web moderne pour Syndik, un prestataire de services de gestion immobilière — axé sur la conversion, une communication claire des services, des composants réutilisables, un contenu optimisé SEO et un design responsive.',
    features: [
      'Interface SaaS moderne',
      'Design responsive',
      'Composants réutilisables',
      'Animations fluides',
      'Parcours de conversion optimisé',
      'Mise en page axée sur les CTA',
      'Expérience utilisateur épurée',
    ],
    challenges:
      'Créer une mise en page à fort taux de conversion tout en maintenant performances et scalabilité. Structure de contenu optimisée SEO pour des temps de chargement rapides et la génération de leads.',
  },
  'universal-scraper': {
    subtitle: 'Web Scraper universel — Extraction automatisée de données',
    description:
      'Un système de scraping web automatisé qui extrait des données structurées de sites statiques et dynamiques à partir d\u2019une URL.',
    features: [
      'Prise en charge des sites statiques et dynamiques',
      'Extraction automatisée de données',
      'Collecte d\u2019images et de médias',
      'Extraction de tableaux et de liens',
      'Détection de téléchargement de documents',
      'Sortie JSON structurée',
      'Workflow de scraping scalable',
    ],
    challenges:
      'Gérer les sites dynamiques et construire une logique d\u2019extraction universelle adaptable à plusieurs structures de sites.',
  },
  'ecommerce-api': {
    subtitle: 'Backend — API E-commerce',
    description:
      'Une API backend e-commerce complète développée avec TypeScript, avec authentification utilisateur, gestion des produits, traitement des commandes et intégration de paiement.',
    features: [
      'Authentification et autorisation des utilisateurs',
      'Opérations CRUD sur les produits',
      'Gestion du panier',
      'Système de traitement des commandes',
      'Intégration du paiement Stripe',
      'Tableau de bord administrateur',
      'Conception d\u2019API RESTful',
    ],
    challenges:
      'Implémenter un traitement de paiement sécurisé et concevoir un schéma de base de données scalable.',
  },
  ecotourisme: {
    subtitle: 'Ecotourisme TN — Plateforme d\u2019écotourisme',
    description:
      'Une plateforme digitale promouvant l\u2019écotourisme et les expériences de voyage durable en Tunisie, avec un système de réservation et des cartes interactives.',
    features: [
      'Cartes touristiques interactives (Leaflet)',
      'Système de réservation',
      'Support chat en temps réel',
      'Support multilingue',
      'Design responsive mobile',
      'Intégration de passerelle de paiement',
      'Système d\u2019avis et de notation',
    ],
    challenges:
      'Intégrer des fonctionnalités en temps réel et optimiser les performances mobile.',
  },
  'xml-generator': {
    subtitle: 'Générateur XML',
    description:
      'Une application qui convertit des fichiers Excel et des requêtes SQL au format XML avec validation de schéma personnalisé et traitement par lots.',
    features: [
      'Conversion Excel vers XML',
      'Export de requêtes SQL vers XML',
      'Validation de schéma personnalisé',
      'Traitement de fichiers par lots',
      'Gestion des uploads',
      'Gestion et journalisation des erreurs',
      'Aperçu de l\u2019export',
    ],
    challenges:
      'Gérer les gros uploads de fichiers et la validation de schémas XML complexes.',
  },
  glooms: {
    subtitle: 'Glooms E-Commerce',
    description:
      'Une plateforme e-commerce de vêtements full-stack moderne pour tous les âges, avec filtrage avancé et recommandations de produits.',
    features: [
      'Catalogue produits avec filtres',
      'Profils utilisateurs et listes de souhaits',
      'Panier et commande',
      'Suivi des commandes',
      'Panneau d\u2019administration',
      'Upload et gestion d\u2019images',
      'Design responsive',
    ],
    challenges:
      'Implémenter un filtrage de produits complexe et optimiser le chargement des images.',
  },
  traducode: {
    subtitle: 'Convertisseur de pseudocode vers code',
    description:
      'Une application web qui convertit le pseudocode algorithmique en code de programmation dans plusieurs langages.',
    features: [
      'Génération de code multi-langages',
      'Coloration syntaxique',
      'Intégration d\u2019un éditeur de code',
      'Visualisation d\u2019algorithmes',
      'Fonctionnalité d\u2019export',
      'Validation du code',
      'Exemples interactifs',
    ],
    challenges:
      'Analyser des algorithmes complexes et générer du code syntaxiquement correct.',
  },
  'bmi-calculator': {
    subtitle: 'Calculateur d\u2019IMC',
    description:
      'Un calculateur d\u2019Indice de Masse Corporelle simple et élégant, développé avec Flutter et Dart.',
    features: [
      'Calcul d\u2019IMC facile',
      'Prise en charge des unités métriques (kg, cm)',
      'Affichage de la catégorie de santé',
      'Mise en page propre et responsive',
    ],
    challenges:
      'Garantir la précision du calcul de l\u2019IMC et maintenir une mise en page responsive épurée.',
  },
  'digital-wallet': {
    subtitle: 'Application de portefeuille numérique Flutter',
    description:
      'Une application Flutter de finances personnelles avec convertisseur de devises et simulateur de budget mensuel.',
    features: [
      'Convertisseur de devises avec taux fixes',
      'Simulateur de budget mensuel',
      'Affichage du solde restant après dépenses',
      'Navigation simple et fluide',
    ],
    challenges:
      'Concevoir une interface fluide et intuitive avec des calculs fiables.',
  },
  'weather-app': {
    subtitle: 'Application de prévisions météo (en cours)',
    description:
      'Une application Flutter en cours de développement pour les mises à jour météo en temps réel et les prévisions détaillées, avec une UI animée.',
    features: [
      'Données météo en temps réel (en cours)',
      'Prévisions sur 7 jours (en cours)',
      'Détection météo basée sur la localisation',
      'Animations d\u2019UI fluides',
    ],
    challenges:
      'Intégrer des APIs en direct et optimiser les performances d\u2019animation tout en gérant les permissions de localisation.',
  },
}
