export type ProjectKind = 'Web' | 'Mobile' | 'Desktop'
export type ProjectColor = 'butter' | 'blue' | 'coral'

export interface Project {
  slug: string
  name: string
  subtitle: string
  kind: ProjectKind
  number: string
  description: string
  technologies: string[]
  color: ProjectColor
  features: string[]
  challenges: string
  image?: string
  images?: string[]
  videoUrl?: string
  github?: string
  demo?: string
}

export const projects: Project[] = [
  {
    slug: 'applyflow',
    name: 'ApplyFlow',
    subtitle: 'Job Application Tracker + Chrome Autofill',
    kind: 'Web',
    number: '01',
    description:
      'A full-stack job search assistant with Kanban application tracking, profile and multi-CV management, reusable Answer Vault snippets, and a Manifest V3 Chrome Extension for job-form autofill. Built with Next.js, NestJS, MongoDB, and a Stripe-ready freemium model.',
    technologies: ['Next.js', 'NestJS', 'TypeScript', 'MongoDB', 'Tailwind CSS', 'Chrome Extension', 'Stripe', 'JWT'],
    color: 'butter',
    features: [
      'JWT and Google OAuth authentication',
      'Kanban application tracking (CRUD + drag and drop)',
      'Profile management and multi-CV PDF uploads',
      'Answer Vault — reusable response snippets',
      'Chrome Extension autofill (Manifest V3)',
      'Save applications directly from the extension',
      'Admin panel (users, applications, feedback)',
      'Freemium model with Stripe integration',
      'Bilingual EN / FR (web + extension)',
    ],
    challenges:
      'Building reliable MV3 autofill across varied form structures, securing JWT sync between the web app and Chrome Extension, and designing a scalable freemium architecture with server-side premium gating.',
  },
  {
    slug: 'eventify-platform',
    name: 'Eventify',
    subtitle: 'Full-Stack Event Booking Platform',
    kind: 'Web',
    number: '02',
    description:
      'A full-stack event booking platform for browsing events, purchasing tickets securely, receiving email and SMS notifications, and managing profiles. Includes a React admin dashboard for event management, user administration, and analytics, powered by a Node.js REST API with PostgreSQL.',
    technologies: ['React', 'Node.js', 'Express.js', 'PostgreSQL', 'Stripe', 'Twilio', 'JWT', 'REST API'],
    color: 'blue',
    features: [
      'User authentication and authorization (JWT)',
      'Event management system (CRUD)',
      'Stripe payment gateway integration',
      'OTP verification via Twilio SMS',
      'Email notifications with Nodemailer',
      'Admin analytics dashboard',
      'User and admin role management',
      'RESTful API architecture',
      'PostgreSQL database design',
    ],
    challenges:
      'Designing a secure payment flow with Stripe, orchestrating OTP verification alongside email/SMS notifications, and building a scalable REST API shared by the web admin and mobile clients.',
  },
  {
    slug: 'eventify-mobile',
    name: 'Eventify Mobile',
    subtitle: 'Cross-Platform Event Booking Application',
    kind: 'Mobile',
    number: '03',
    description:
      'A cross-platform mobile application extending the Eventify ecosystem, giving users access to event discovery and ticket booking through a mobile interface. Features event browsing, ticket selection, secure Stripe payment, booking and profile management, all connected to the shared Eventify backend API.',
    technologies: ['Flutter', 'Dart', 'REST API', 'Stripe', 'Material Design'],
    color: 'coral',
    features: [
      'Browse and discover events',
      'Ticket selection and secure payment',
      'Stripe payment integration',
      'User profile and booking management',
      'OTP verification flow',
      'Cross-platform iOS and Android',
      'REST API integration',
      'Modern Material Design interface',
    ],
    challenges:
      'Building a responsive Flutter UI synchronized with the REST API, managing secure payment flows on mobile, and maintaining consistent state across authentication and ticket purchasing.',
  },
  {
    slug: 'rental-management',
    name: 'Rental',
    subtitle: 'Rental Management System — Desktop Application',
    kind: 'Desktop',
    number: '04',
    description:
      'An offline-first Windows application for managing bed and equipment rentals. Administrators manage products, tenants, monthly and yearly contracts, payments, financial reports, and one-click SQLite backups through a French PyQt5 interface with TND currency support.',
    technologies: ['Python', 'PyQt5', 'SQLite', 'PyInstaller'],
    color: 'butter',
    features: [
      'Secure admin authentication and session management',
      'Product management (beds and equipment)',
      'Monthly and yearly rental contracts',
      'Tenant management with search and filtering',
      'Financial dashboard and real-time statistics',
      'Deposit, discount, and remaining balance calculations',
      'Payment status tracking (paid / unpaid)',
      'One-click database backup and restore',
      'Offline-first SQLite architecture',
      'Windows executable distribution via PyInstaller',
    ],
    challenges:
      'Implementing precise financial logic for monthly and yearly periods, designing an offline-first SQLite architecture with timestamped backups, and building a multi-module PyQt5 UI with an auto-refreshing dashboard.',
  },
  {
    slug: 'club-rendement',
    name: 'Club+',
    subtitle: 'Club Rendement+ — Real Estate Investment Platform',
    kind: 'Web',
    number: '05',
    description:
      'A real-estate investment platform connecting investors with rental investment opportunities in Tunisia. Features investor-facing pages, profiles, investment journals, community features, lead management, and an admin dashboard — deployed to production on a Linux VPS with Nginx, SSL, and automated property-data scraping workflows.',
    technologies: ['Next.js', 'React', 'Node.js', 'MongoDB', 'Nginx', 'VPS', 'SSL'],
    color: 'blue',
    features: [
      'Investor onboarding journey',
      'Admin dashboard',
      'Lead management system',
      'Dynamic forms and data collection',
      'Responsive UI/UX',
      'Scalable SaaS architecture',
      'CRM-ready structure',
    ],
    challenges:
      'Designing a scalable architecture and setting up flexible lead management workflows. Deployed on VPS with Nginx reverse proxy, SSL, and automated property-data scraping.',
  },
  {
    slug: 'ais-medical',
    name: 'AIS',
    subtitle: 'Advanced Implant Services Medical Platform',
    kind: 'Web',
    number: '06',
    description:
      'The official website for AIS, exclusive OSSTEM Implant representative in Tunisia — a professional digital presence for a specialized dental and medical equipment business. Includes a product catalog covering dental implants, digital solutions, and equipment, integrated technical and scientific product information, and product discovery, quotation, and contact workflows.',
    technologies: ['Next.js', 'React', 'Node.js', 'MongoDB', 'Tailwind CSS'],
    color: 'coral',
    features: [
      'Dynamic product catalog',
      'Quote request system',
      'Technical product pages',
      'Responsive design',
      'Structured navigation',
      'Modern UI/UX',
      'Admin-ready architecture',
    ],
    challenges:
      'Building scalable product management and creating an intuitive quote request workflow. Integrating complex OSSTEM France scientific and technical content into a clear digital experience.',
  },
  {
    slug: 'real-estate-landing',
    name: 'Real Estate',
    subtitle: 'Syndik — Property Management Website',
    kind: 'Web',
    number: '07',
    description:
      'A modern website for Syndik, a property management service provider — focused on conversion, clear service communication, reusable components, SEO-friendly content, and responsive design.',
    technologies: ['Next.js', 'React', 'Tailwind CSS'],
    color: 'butter',
    features: [
      'Modern SaaS interface',
      'Responsive design',
      'Reusable components',
      'Smooth animations',
      'Optimised conversion journey',
      'CTA-focused layout',
      'Clean user experience',
    ],
    challenges:
      'Creating a high-conversion layout while maintaining performance and scalability. SEO-optimised content structure for fast load times and lead generation.',
  },
  {
    slug: 'universal-scraper',
    name: 'Scraper',
    subtitle: 'Universal Web Scraper — Automated Data Extraction',
    kind: 'Web',
    number: '08',
    description:
      'An automated web-scraping system that extracts structured data from static and dynamic websites using a URL.',
    technologies: ['Python', 'Requests', 'BeautifulSoup', 'Selenium'],
    color: 'blue',
    features: [
      'Support for static and dynamic sites',
      'Automated data extraction',
      'Image and media collection',
      'Table and link extraction',
      'Document download detection',
      'Structured JSON output',
      'Scalable scraping workflow',
    ],
    challenges:
      'Handling dynamic sites and building universal extraction logic adaptable to multiple site structures.',
  },
  {
    slug: 'ecommerce-api',
    name: 'E-commerce',
    subtitle: 'Backend — E-commerce API',
    kind: 'Web',
    number: '09',
    description:
      'A complete e-commerce backend API built with TypeScript, featuring user authentication, product management, order processing, and payment integration.',
    technologies: ['Node.js', 'TypeScript', 'MongoDB', 'Express.js', 'Stripe', 'JWT'],
    color: 'coral',
    features: [
      'User authentication and authorization',
      'Product CRUD operations',
      'Shopping cart management',
      'Order processing system',
      'Stripe payment integration',
      'Admin dashboard',
      'RESTful API design',
    ],
    challenges: 'Implementing secure payment processing and designing a scalable database schema.',
  },
  {
    slug: 'ecotourisme',
    name: 'Ecotourisme',
    subtitle: 'Ecotourisme TN — Eco-tourism Platform',
    kind: 'Web',
    number: '10',
    description:
      'A digital platform promoting eco-tourism and sustainable travel experiences in Tunisia, with a booking system and interactive maps.',
    technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Leaflet.js', 'JWT', 'Socket.io'],
    color: 'butter',
    features: [
      'Interactive tourist maps (Leaflet)',
      'Booking system',
      'Real-time chat support',
      'Multilingual support',
      'Mobile-responsive design',
      'Payment gateway integration',
      'Review and rating system',
    ],
    challenges: 'Integrating real-time features and optimising mobile performance.',
  },
  {
    slug: 'xml-generator',
    name: 'XML',
    subtitle: 'XML Generator',
    kind: 'Web',
    number: '11',
    description:
      'An application that converts Excel files and SQL queries to XML format with custom schema validation and batch processing.',
    technologies: ['React.js', 'Node.js', 'Excel API', 'XML'],
    color: 'blue',
    features: [
      'Excel to XML conversion',
      'SQL query to XML export',
      'Custom schema validation',
      'Batch file processing',
      'Upload management',
      'Error handling and logging',
      'Export preview',
    ],
    challenges: 'Handling large file uploads and complex XML schema validation.',
  },
  {
    slug: 'glooms',
    name: 'Glooms',
    subtitle: 'Glooms E-Commerce',
    kind: 'Web',
    number: '12',
    description:
      'A modern full-stack clothing e-commerce platform for all age groups, with advanced filtering and product recommendations.',
    technologies: ['React.js', 'Node.js', 'MongoDB', 'Express.js', 'JWT'],
    color: 'coral',
    features: [
      'Product catalog with filters',
      'User profiles and wishlists',
      'Cart and checkout',
      'Order tracking',
      'Admin panel',
      'Image upload and management',
      'Responsive design',
    ],
    challenges: 'Implementing complex product filtering and optimising image loading.',
  },
  {
    slug: 'traducode',
    name: 'TraduCode',
    subtitle: 'Pseudocode to Code Converter',
    kind: 'Web',
    number: '13',
    description:
      'A web application that converts algorithmic pseudocode into programming code across multiple languages.',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    color: 'butter',
    features: [
      'Multi-language code generation',
      'Syntax highlighting',
      'Code editor integration',
      'Algorithm visualisation',
      'Export functionality',
      'Code validation',
      'Interactive examples',
    ],
    challenges: 'Parsing complex algorithms and generating syntactically correct code.',
  },
  {
    slug: 'bmi-calculator',
    name: 'BMI',
    subtitle: 'BMI Calculator',
    kind: 'Mobile',
    number: '14',
    description: 'A simple, elegant Body Mass Index calculator built with Flutter and Dart.',
    technologies: ['Flutter', 'Dart', 'Material Design'],
    color: 'blue',
    features: [
      'Easy BMI calculation',
      'Metric units support (kg, cm)',
      'Health category display',
      'Clean responsive layout',
    ],
    challenges: 'Ensuring BMI calculation accuracy and maintaining a clean responsive layout.',
  },
  {
    slug: 'digital-wallet',
    name: 'Wallet',
    subtitle: 'Digital Wallet Flutter App',
    kind: 'Mobile',
    number: '15',
    description:
      'A Flutter personal-finance app with a currency converter and monthly budget simulator.',
    technologies: ['Flutter', 'Dart', 'Material Design'],
    color: 'coral',
    features: [
      'Currency converter with fixed rates',
      'Monthly budget simulator',
      'Remaining balance display after expenses',
      'Simple and smooth navigation',
    ],
    challenges: 'Designing a smooth, intuitive interface with reliable calculations.',
  },
  {
    slug: 'weather-app',
    name: 'Weather',
    subtitle: 'Weather Forecast App (Ongoing)',
    kind: 'Mobile',
    number: '16',
    description:
      'An in-progress Flutter app for real-time weather updates and detailed forecasts, with animated UI.',
    technologies: ['Flutter', 'Dart', 'REST API'],
    color: 'butter',
    features: [
      'Real-time weather data (in progress)',
      '7-day forecast (in progress)',
      'Location-based weather detection',
      'Smooth UI animations',
    ],
    challenges:
      'Integrating live APIs and optimising animation performance while handling location permissions.',
  },
]

export const projectCounts = {
  All: projects.length,
  Web: projects.filter((p) => p.kind === 'Web').length,
  Mobile: projects.filter((p) => p.kind === 'Mobile').length,
  Desktop: projects.filter((p) => p.kind === 'Desktop').length,
}
