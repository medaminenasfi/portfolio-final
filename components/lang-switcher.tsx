'use client'

import { languages, useLang, type Lang } from '@/lib/i18n'

function Flag({ code }: { code: Lang }) {
  if (code === 'fr') {
    return (
      <svg viewBox="0 0 18 12" aria-hidden="true">
        <rect width="6" height="12" fill="#0055A4" />
        <rect x="6" width="6" height="12" fill="#fff" />
        <rect x="12" width="6" height="12" fill="#EF4135" />
      </svg>
    )
  }
  if (code === 'it') {
    return (
      <svg viewBox="0 0 18 12" aria-hidden="true">
        <rect width="6" height="12" fill="#009246" />
        <rect x="6" width="6" height="12" fill="#fff" />
        <rect x="12" width="6" height="12" fill="#CE2B37" />
      </svg>
    )
  }
  // EN — simplified Union Jack
  return (
    <svg viewBox="0 0 60 40" aria-hidden="true">
      <rect width="60" height="40" fill="#012169" />
      <path d="M0,0 L60,40 M60,0 L0,40" stroke="#fff" strokeWidth="12" fill="none" />
      <path d="M0,0 L60,40 M60,0 L0,40" stroke="#C8102E" strokeWidth="4" fill="none" />
      <path d="M30,0 V40 M0,20 H60" stroke="#fff" strokeWidth="18" fill="none" />
      <path d="M30,0 V40 M0,20 H60" stroke="#C8102E" strokeWidth="6" fill="none" />
    </svg>
  )
}

export function LangSwitcher({ className = '' }: { className?: string }) {
  const { lang, setLang } = useLang()
  return (
    <div className={`lang-switcher ${className}`} role="group" aria-label="Language">
      {languages.map((l) => (
        <button
          key={l.code}
          className={lang === l.code ? 'selected' : ''}
          onClick={() => setLang(l.code)}
          aria-pressed={lang === l.code}
          aria-label={`Switch to ${l.label}`}
          title={l.label}
        >
          <Flag code={l.code} />
          <span>{l.label}</span>
        </button>
      ))}
    </div>
  )
}
