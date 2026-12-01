'use client'

import type { CSSProperties, ReactNode } from 'react'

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
      'Redux',
      'Tailwind CSS',
      'Bootstrap',
      'Leaflet.js',
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    note: 'Reliable APIs and application logic.',
    items: ['Node.js', 'Express.js', 'NestJS', 'REST APIs'],
  },
  {
    id: 'database',
    title: 'Database',
    note: 'Structured data for real products.',
    items: ['MongoDB', 'PostgreSQL'],
  },
  {
    id: 'mobile',
    title: 'Mobile',
    note: 'Cross-platform experiences.',
    items: ['Flutter', 'Dart'],
  },
  {
    id: 'tools',
    title: 'Tools & Design',
    note: 'From a clear interface to a clean delivery.',
    items: ['Git', 'GitHub', 'UI/UX'],
  },
  {
    id: 'devops',
    title: 'DevOps & Cloud',
    note: 'Deployments with practical production foundations.',
    items: ['VPS', 'Nginx', 'SSL'],
  },
]

function TechLogo({ name }: { name: string }) {
  const icon = getTechIcon(name)
  return (
    <span className="stack-logo-icon" aria-hidden="true">
      {icon}
    </span>
  )
}

function getTechIcon(name: string): ReactNode {
  switch (name) {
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
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
          <circle cx="12" cy="12" r="1.8" fill="currentColor" stroke="none" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" />
        </svg>
      )
    case 'Next.js':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="9.5" />
          <path d="M9 16V8.5l8 10.2" />
          <path d="M15 8.5v4.5" />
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
    case 'REST APIs':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <path d="M8 5.5C6.5 5.5 6 6.5 6 8v2.2c0 1-.8 1.8-1.8 1.8 1 0 1.8.8 1.8 1.8V16c0 1.5.5 2.5 2 2.5" />
          <path d="M16 5.5c1.5 0 2 1 2 2.5v2.2c0 1 .8 1.8 1.8 1.8-1 0-1.8.8-1.8 1.8V16c0 1.5-.5 2.5-2 2.5" />
          <circle cx="12" cy="12" r="1.2" fill="currentColor" stroke="none" />
        </svg>
      )
    case 'MongoDB':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 2.5c3.8 3.6 5.5 7.2 5.5 10.6 0 3.4-2.1 5.8-5.5 7.4-3.4-1.6-5.5-4-5.5-7.4C6.5 9.7 8.2 6.1 12 2.5Z" />
          <path d="M12 10v11.5" />
        </svg>
      )
    case 'PostgreSQL':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <ellipse cx="12" cy="6.5" rx="7" ry="3" />
          <path d="M5 6.5v5.5c0 1.7 3.1 3 7 3s7-1.3 7-3V6.5" />
          <path d="M5 12v5.5c0 1.7 3.1 3 7 3s7-1.3 7-3V12" />
        </svg>
      )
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
    case 'UI/UX':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3.5" y="4.5" width="17" height="15" rx="2" />
          <path d="M3.5 9.5h17M9.5 9.5v10" />
        </svg>
      )
    case 'VPS':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3.5" y="4" width="17" height="6.5" rx="1.5" />
          <rect x="3.5" y="13.5" width="17" height="6.5" rx="1.5" />
          <circle cx="7" cy="7.2" r=".8" fill="currentColor" stroke="none" />
          <circle cx="7" cy="16.7" r=".8" fill="currentColor" stroke="none" />
        </svg>
      )
    case 'Nginx':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 2.5 20 7v10l-8 4.5L4 17V7l8-4.5Z" />
          <path d="M9 15.5v-7l6 7v-7" />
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
 * to match the active skill category (All, Frontend, Backend, etc.).
 */
export function TechStackMarquee({
  items,
  label,
}: {
  items: string[]
  label: string
}) {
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
          {String(items.length).padStart(2, '0')} technologies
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
