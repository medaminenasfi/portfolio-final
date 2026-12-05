'use client'

import type { CSSProperties, ReactNode } from 'react'
import { useLang } from '@/lib/i18n'

export interface SkillGroup {
  id: string
  title: string
  note: string
  items: string[]
}

export const skillGroups: SkillGroup[] = [
  {
    id: 'frontend',
    title: 'Frontend',
    note: 'Building beautiful, interactive user interfaces.',
    items: [
      'HTML5',
      'CSS3',
      'JavaScript',
      'TypeScript',
      'React',
      'Next.js',
      'Angular',
      'Redux',
      'Tailwind CSS',
      'Bootstrap',
      'Leaflet.js',
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    note: 'Server-side logic, APIs, and business rules.',
    items: [
      'Node.js',
      'Express.js',
      'NestJS',
      'Python',
      'PHP',
      'Java',
      'Next.js API',
      'RESTful API',
      'JWT Auth',
      'Socket.io',
      'Webhooks',
      'Nodemailer',
      'Twilio',
      'Stripe API',
      'Selenium',
      'OpenAI API',
    ],
  },
  {
    id: 'database',
    title: 'Database',
    note: 'Data modeling, storage, and management.',
    items: ['MongoDB', 'PostgreSQL', 'MySQL', 'SQLite', 'Redis'],
  },
  {
    id: 'mobile',
    title: 'Mobile',
    note: 'Cross-platform mobile app development.',
    items: ['Flutter', 'Dart', 'React Native', 'Expo', 'Firebase'],
  },
  {
    id: 'tools',
    title: 'Tools & Design',
    note: 'Development tools and design systems.',
    items: [
      'Git',
      'GitHub',
      'Figma',
      'VS Code',
      'Postman',
      'Chrome DevTools',
      'Android Studio',
      'XAMPP',
      'PyQt5',
      'PyInstaller',
    ],
  },
  {
    id: 'devops',
    title: 'DevOps & Cloud',
    note: 'Containerization, orchestration, and cloud infrastructure.',
    items: ['Docker', 'Nginx', 'GitHub Actions', 'AWS', 'VPS Deployment', 'SSL'],
  },
]

export function TechLogo({ name }: { name: string }) {
  return (
    <span className="stack-logo-icon" aria-hidden="true">
      {getTechIcon(name)}
    </span>
  )
}

function getTechIcon(name: string): ReactNode {
  switch (name) {
    /* ── Frontend ── */
    case 'HTML5':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 3h16l-1.5 15.5L12 21l-6.5-2.5L4 3Z" />
          <path d="M16 7.5H8.5l.5 4h6.5l-.5 4.5-3 .9-3-.9-.2-2" />
        </svg>
      )
    case 'CSS3':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 3h16l-1.5 15.5L12 21l-6.5-2.5L4 3Z" />
          <path d="M8 7.5h8l-.5 4H9m6.2 0-.4 4.5-2.8.9-2.8-.9-.2-2" />
        </svg>
      )
    case 'JavaScript':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <path d="M10.5 11v5.2a1.8 1.8 0 0 1-3.4.8" />
          <path d="M17.2 12.4a2 1.6 0 0 0-3.2.4c0 1.8 3.4 1.2 3.4 3.2a2 1.8 0 0 1-3.5.7" />
        </svg>
      )
    case 'TypeScript':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <path d="M6.5 11.5h5M9 11.5V18" />
          <path d="M17.2 12.6a2 1.5 0 0 0-3.1.4c0 1.7 3.2 1.1 3.2 3a1.9 1.7 0 0 1-3.4.7" />
        </svg>
      )
    case 'React':
    case 'React Native':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
          <circle cx="12" cy="12" r="1.8" fill="currentColor" stroke="none" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" />
        </svg>
      )
    case 'Next.js':
    case 'Next.js API':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="9.5" />
          <path d="M9 16V8.5l8 10.2" />
          <path d="M15 8.5v4.5" />
        </svg>
      )
    case 'Angular':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 3 4 19h4.2L12 10.5 15.8 19H20L12 3Z" />
          <path d="M12 10.5V19" />
        </svg>
      )
    case 'Redux':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
          <path d="M15.5 8.2a5.5 5.5 0 1 0 1.8 6.8" />
          <path d="M9.8 17.5a5.5 5.5 0 1 0 2.7-10.2" />
          <circle cx="9.2" cy="15.2" r="1.2" fill="currentColor" stroke="none" />
          <circle cx="15.2" cy="15.2" r="1.2" fill="currentColor" stroke="none" />
          <circle cx="12" cy="8.2" r="1.2" fill="currentColor" stroke="none" />
        </svg>
      )
    case 'Tailwind CSS':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <path d="M6 10.5c1-2.6 2.8-3.8 5.2-3.5 1.8.2 2.7 1.4 3.6 2.3 1.2 1.2 2.4 1.7 4.2.7-1 2.6-2.8 3.8-5.2 3.5-1.8-.2-2.7-1.4-3.6-2.3-1.2-1.2-2.4-1.7-4.2-.7Z" />
          <path d="M3 16c1-2.6 2.8-3.8 5.2-3.5 1.8.2 2.7 1.4 3.6 2.3 1.2 1.2 2.4 1.7 4.2.7-1 2.6-2.8 3.8-5.2 3.5-1.8-.2-2.7-1.4-3.6-2.3C6 15.5 4.8 15 3 16Z" />
        </svg>
      )
    case 'Bootstrap':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3.5" y="4" width="17" height="16" rx="3.5" />
          <path d="M9 8h3.5a2 2 0 0 1 0 4H9V8Zm0 4h4a2 2 0 0 1 0 4H9v-4Z" />
        </svg>
      )
    case 'Leaflet.js':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <path d="M19 4C11.5 4 6 8.5 6 16c0 1.4.3 2.7.8 3.8C14.3 19.5 19 14.5 19 4Z" />
          <path d="M5 20c2.5-3.2 5.8-6.4 10-9.5" />
        </svg>
      )

    /* ── Backend ── */
    case 'Node.js':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 2.5 20 7v10l-8 4.5L4 17V7l8-4.5Z" />
          <path d="M9.5 15V9l5 6V9" />
        </svg>
      )
    case 'Express.js':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3.5 12h7.5M3.5 12c0-2.8 1.8-4.5 4-4.5s3.5 1.7 3.5 4.5M3.5 12c0 2.8 1.8 4.5 4 4.5 1.4 0 2.5-.6 3.2-1.5" />
          <path d="m14 7.5 6.5 9M20.5 7.5 14 16.5" />
        </svg>
      )
    case 'NestJS':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <path d="M5 5l3 3.5c2.4-1 5.6-1 8 0L19 5v7.5c0 4.5-3 7.5-7 8.5-4-1-7-4-7-8.5V5Z" />
          <circle cx="9.5" cy="12" r=".9" fill="currentColor" stroke="none" />
          <circle cx="14.5" cy="12" r=".9" fill="currentColor" stroke="none" />
        </svg>
      )
    case 'Python':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 3c-3.2 0-3.5 1.4-3.5 2.8V8h4.5v1H7.2C5.2 9 4 10.4 4 12.5S5.2 16 7 16h1.5v-2.2c0-1.6 1.2-2.8 3-2.8h4c1.4 0 2.5-1 2.5-2.5V5.8C18 4.2 16.2 3 12 3Z" />
          <path d="M12 21c3.2 0 3.5-1.4 3.5-2.8V16H11v-1h5.8c2 0 3.2-1.4 3.2-3.5S18.8 8 17 8h-1.5v2.2c0 1.6-1.2 2.8-3 2.8h-4C7.1 13 6 14 6 15.5v2.7C6 19.8 7.8 21 12 21Z" />
          <circle cx="10" cy="5.8" r=".7" fill="currentColor" stroke="none" />
          <circle cx="14" cy="18.2" r=".7" fill="currentColor" stroke="none" />
        </svg>
      )
    case 'PHP':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">
          <ellipse cx="12" cy="12" rx="10" ry="6" />
          <path d="M6.5 14v-4h1.8a1.2 1.2 0 0 1 0 2.4H6.5M11 10v4M13.5 10v4M11 12h2.5M16 14v-4h1.8a1.2 1.2 0 0 1 0 2.4H16" />
        </svg>
      )
    case 'Java':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <path d="M6 12h10v3.5a4.5 4.5 0 0 1-9 0V12Z" />
          <path d="M16 12.5h1.8a1.7 1.7 0 0 1 0 3.4H16" />
          <path d="M5 20h12M9.5 4.5c-.8 1.2.8 2 0 3.2M13 4c-.8 1.2.8 2 0 3.2" />
        </svg>
      )
    case 'RESTful API':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <path d="M8 5.5C6.5 5.5 6 6.5 6 8v2.2c0 1-.8 1.8-1.8 1.8 1 0 1.8.8 1.8 1.8V16c0 1.5.5 2.5 2 2.5" />
          <path d="M16 5.5c1.5 0 2 1 2 2.5v2.2c0 1 .8 1.8 1.8 1.8-1 0-1.8.8-1.8 1.8V16c0 1.5-.5 2.5-2 2.5" />
          <circle cx="12" cy="12" r="1.2" fill="currentColor" stroke="none" />
        </svg>
      )
    case 'JWT Auth':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round">
          <path d="M12 3v6M12 15v6M4.2 7.5l5.2 3M14.6 13.5l5.2 3M19.8 7.5l-5.2 3M9.4 13.5l-5.2 3" />
        </svg>
      )
    case 'Socket.io':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="9.2" />
          <path d="M13.2 7 9.5 12.2h3.2L10.8 17l4.2-5.4h-3L13.2 7Z" />
        </svg>
      )
    case 'Webhooks':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="6.5" r="2.5" />
          <circle cx="6.5" cy="17" r="2.5" />
          <circle cx="17.5" cy="17" r="2.5" />
          <path d="M10.8 8.7 7.7 14.8M13.2 8.7l3.1 6.1M9 17h6" />
        </svg>
      )
    case 'Nodemailer':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <rect x="7" y="6" width="14" height="12" rx="2" />
          <path d="m7.5 7 6.5 5 6.5-5" />
          <path d="M3 9h2M2 12h3M3 15h2" />
        </svg>
      )
    case 'Twilio':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
          <circle cx="12" cy="12" r="9" />
          <circle cx="9.2" cy="9.2" r="1.4" fill="currentColor" stroke="none" />
          <circle cx="14.8" cy="9.2" r="1.4" fill="currentColor" stroke="none" />
          <circle cx="9.2" cy="14.8" r="1.4" fill="currentColor" stroke="none" />
          <circle cx="14.8" cy="14.8" r="1.4" fill="currentColor" stroke="none" />
        </svg>
      )
    case 'Stripe API':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <rect x="4" y="4" width="16" height="16" rx="3" />
          <path d="M14.8 9.2c-.7-.5-1.7-.7-2.8-.7-1.6 0-2.6.7-2.6 1.8 0 2.1 5.4 1.2 5.4 3.9 0 1.2-1.1 2-2.9 2-1.3 0-2.4-.3-3.2-.9" />
        </svg>
      )
    case 'Selenium':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3.5" y="3.5" width="17" height="17" rx="2.5" />
          <path d="m8 11.5 2.8 2.8 5.5-5.8" />
          <path d="M7.5 17h4" />
        </svg>
      )
    case 'OpenAI API':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 3.5a4 4 0 0 1 3.5 2.1 4 4 0 0 1 4.2 5.2 4 4 0 0 1-1.2 5.8 4 4 0 0 1-5 3.6 4 4 0 0 1-5.8-1.4 4 4 0 0 1-3.4-5.2A4 4 0 0 1 5.8 7.8 4 4 0 0 1 12 3.5Z" />
          <circle cx="12" cy="12" r="2.5" />
        </svg>
      )

    /* ── Database ── */
    case 'MongoDB':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 2.5c3.8 3.6 5.5 7.2 5.5 10.6 0 3.4-2.1 5.8-5.5 7.4-3.4-1.6-5.5-4-5.5-7.4C6.5 9.7 8.2 6.1 12 2.5Z" />
          <path d="M12 10v11.5" />
        </svg>
      )
    case 'PostgreSQL':
    case 'MySQL':
    case 'SQLite':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <ellipse cx="12" cy="6.5" rx="7" ry="3" />
          <path d="M5 6.5v5.5c0 1.7 3.1 3 7 3s7-1.3 7-3V6.5" />
          <path d="M5 12v5.5c0 1.7 3.1 3 7 3s7-1.3 7-3V12" />
        </svg>
      )
    case 'Redis':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <path d="m12 4 8 3.5-8 3.5-8-3.5L12 4Z" />
          <path d="m4 12 8 3.5 8-3.5" />
          <path d="m4 16.5 8 3.5 8-3.5" />
        </svg>
      )

    /* ── Mobile ── */
    case 'Flutter':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <path d="M14 3 5 12l2.8 2.8L19.6 3H14Z" />
          <path d="m14 11-4.8 4.8L14 20.6h5.6l-4.8-4.8L19.6 11H14Z" />
        </svg>
      )
    case 'Dart':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <path d="m4 11 7-7h7l2 2v9l-4 4H8l-4-4v-4Z" />
          <path d="M7 7 18 18" />
        </svg>
      )
    case 'Expo':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4.5 19 10.7 6.2a1.4 1.4 0 0 1 2.6 0L19.5 19" />
        </svg>
      )
    case 'Firebase':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <path d="M6.5 18 8.5 4.5l4.2 5.2L15.8 6 18 18l-6 3.5L6.5 18Z" />
          <path d="M6.5 18 15.8 6" />
        </svg>
      )

    /* ── Tools & Design ── */
    case 'Git':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="7" cy="6.5" r="2" />
          <circle cx="7" cy="17.5" r="2" />
          <circle cx="17" cy="9.5" r="2" />
          <path d="M7 8.5v7M9 6.5h3.5a2.5 2.5 0 0 1 2.5 2.5v0" />
        </svg>
      )
    case 'GitHub':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <path d="M9 19c-4 1.2-4-2-6-2.5m12 4.5v-3.2a2.8 2.8 0 0 0-.8-2.2c2.7-.3 5.5-1.3 5.5-6a4.7 4.7 0 0 0-1.3-3.3 4.3 4.3 0 0 0-.1-3.2s-1-.3-3.4 1.2a11.7 11.7 0 0 0-6.2 0C6.3 2.8 5.3 3.1 5.3 3.1a4.3 4.3 0 0 0-.1 3.2A4.7 4.7 0 0 0 3.9 9.6c0 4.7 2.8 5.7 5.5 6a2.8 2.8 0 0 0-.8 2.2V21" />
        </svg>
      )
    case 'Figma':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <path d="M9 3h3v6H9a3 3 0 0 1 0-6Z" />
          <path d="M12 3h3a3 3 0 0 1 0 6h-3V3Z" />
          <path d="M9 9h3v6H9a3 3 0 0 1 0-6Z" />
          <circle cx="15" cy="12" r="3" />
          <path d="M9 15h3v3a3 3 0 1 1-3-3Z" />
        </svg>
      )
    case 'VS Code':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <path d="m16.5 3.5 4 2v13l-4 2-9-8.5 9-8.5Z" />
          <path d="m3.5 8 4 4-4 4 2.5 1.5L16.5 6.5M6 6.5l10.5 11" />
        </svg>
      )
    case 'Postman':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="9" />
          <path d="m9 15 6.5-6.5M12 8.5h3.5V12" />
        </svg>
      )
    case 'Chrome DevTools':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="9" />
          <circle cx="12" cy="12" r="3.5" />
          <path d="M12 8.5h8.2M8.9 13.8l-4.1-7.1M15.1 13.8l-4.1 7.1" />
        </svg>
      )
    case 'Android Studio':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <path d="M6 11a6 6 0 0 1 12 0v6a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2v-6Z" />
          <path d="M8.5 5.5 7 3.5M15.5 5.5 17 3.5M6 11h12" />
          <circle cx="9.8" cy="8.5" r=".7" fill="currentColor" stroke="none" />
          <circle cx="14.2" cy="8.5" r=".7" fill="currentColor" stroke="none" />
        </svg>
      )
    case 'XAMPP':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <rect x="4" y="4" width="16" height="16" rx="3" />
          <path d="m8.5 8.5 7 7M15.5 8.5l-7 7" />
        </svg>
      )
    case 'PyQt5':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3.5" y="4.5" width="17" height="15" rx="2.5" />
          <circle cx="9.5" cy="12" r="2.7" />
          <path d="M11 13.5 12.5 15M15 9.5v5M13.5 11h3" />
        </svg>
      )
    case 'PyInstaller':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 3 4 7.5v9L12 21l8-4.5v-9L12 3Z" />
          <path d="M4 7.5 12 12l8-4.5M12 12v9" />
        </svg>
      )

    /* ── DevOps & Cloud ── */
    case 'Docker':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 13.5h15.5c1.5 0 2.5-1 2.5-2.5-.8-.4-1.8-.3-2.5.2M5 13.5c0 4 3 6.5 7.5 6.5 4.2 0 7-2.2 8-6.5" />
          <path d="M6 10h2.5v3.5H6zM9.5 10H12v3.5H9.5zM13 10h2.5v3.5H13zM9.5 6.5H12V10H9.5z" />
        </svg>
      )
    case 'Nginx':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 2.5 20 7v10l-8 4.5L4 17V7l8-4.5Z" />
          <path d="M9 15.5v-7l6 7v-7" />
        </svg>
      )
    case 'GitHub Actions':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="7" cy="7" r="3" />
          <path d="m6.2 5.8 2 1.2-2 1.2V5.8Z" fill="currentColor" stroke="none" />
          <circle cx="17.5" cy="7" r="2" />
          <circle cx="17.5" cy="17" r="2" />
          <path d="M10 7h5.5M7 10v4a3 3 0 0 0 3 3h5.5" />
        </svg>
      )
    case 'AWS':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <path d="M6.5 13.5A3.5 3.5 0 0 1 8 7a4.5 4.5 0 0 1 8.5 1.2A3 3 0 0 1 17.5 14" />
          <path d="M5 17.5c4 2.5 10 2.5 14 0M17.5 16l2 1.4-1.4 2" />
        </svg>
      )
    case 'VPS Deployment':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3.5" y="4" width="17" height="6.5" rx="1.5" />
          <rect x="3.5" y="13.5" width="17" height="6.5" rx="1.5" />
          <circle cx="7" cy="7.2" r=".8" fill="currentColor" stroke="none" />
          <circle cx="7" cy="16.7" r=".8" fill="currentColor" stroke="none" />
        </svg>
      )
    case 'SSL':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <rect x="5" y="10.5" width="14" height="10" rx="2" />
          <path d="M8 10.5V7.5a4 4 0 0 1 8 0v3" />
          <circle cx="12" cy="15.5" r="1.2" fill="currentColor" stroke="none" />
        </svg>
      )
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="16 18 22 12 16 6" />
          <polyline points="8 6 2 12 8 18" />
        </svg>
      )
  }
}

/**
 * Infinite horizontal tech-stack marquee that updates dynamically
 * to match the active skill category (Frontend, Backend, etc.).
 */
export function TechStackMarquee({
  items,
  label,
}: {
  items: string[]
  label: string
}) {
  const { t } = useLang()
  // Repeat small lists enough times per half so the marquee never shows empty gaps
  const repeatCount = Math.max(1, Math.ceil(8 / items.length))
  const halfTrack = Array.from({ length: repeatCount }, () => items).flat()
  const durationSeconds = Math.max(18, halfTrack.length * 2.6)

  return (
    <div className="stack-marquee" key={label} aria-label={`${label} technology logos`}>
      <div className="stack-marquee-head">
        <span className="stack-marquee-badge">
          <i aria-hidden="true" />
          {label} stack
        </span>
        <span className="stack-marquee-count">
          {String(items.length).padStart(2, '0')} {t.skills.technologies}
        </span>
      </div>

      <div className="stack-marquee-viewport">
        <div
          className="stack-marquee-track"
          style={{ '--marquee-duration': `${durationSeconds}s` } as CSSProperties}
        >
          {[0, 1].map((copy) => (
            <div className="stack-marquee-group" key={copy} aria-hidden={copy === 1}>
              {halfTrack.map((tech, idx) => (
                <div className="stack-logo-pill" key={`${copy}-${tech}-${idx}`}>
                  <TechLogo name={tech} />
                  <span>{tech}</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
