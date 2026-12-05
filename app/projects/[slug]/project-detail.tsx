'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight, ArrowLeft, ArrowRight, Check, ArrowUpRight as LinkIcon, Menu, X } from 'lucide-react'
import type { Project } from '@/lib/projects-data'
import { useLang } from '@/lib/i18n'
import { localizeProject } from '@/lib/project-i18n'
import { LangSwitcher } from '@/components/lang-switcher'

export function ProjectDetail({ project, allProjects }: { project: Project; allProjects: Project[] }) {
  const { t, lang } = useLang()
  const [menuOpen, setMenuOpen] = useState(false)
  const p = localizeProject(project, lang)
  const currentIndex = allProjects.findIndex((pr) => pr.slug === project.slug)
  const prevProject = currentIndex > 0 ? localizeProject(allProjects[currentIndex - 1], lang) : null
  const nextProject = currentIndex < allProjects.length - 1 ? localizeProject(allProjects[currentIndex + 1], lang) : null

  return (
    <>
      {/* ── Header (matching portfolio) ── */}
      <header className="site-header">
        <div className="wrap header-inner">
          <Link className="logo" href="/#home" aria-label="Mohamed Amine Nasfi home">
            MA<span>.</span>
          </Link>
          <button
            className="menu-toggle"
            aria-expanded={menuOpen}
            aria-controls="main-navigation"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span>{menuOpen ? 'Close' : 'Menu'}</span>
            {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
          <nav className={`nav-links ${menuOpen ? 'open' : ''}`} id="main-navigation" aria-label="Main navigation">
            {[
              [t.nav.about, '/#about'],
              [t.nav.experience, '/#experience'],
              [t.nav.projects, '/#projects'],
              [t.nav.skills, '/#skills'],
              [t.nav.education, '/#education'],
              [t.nav.contact, '/#contact'],
            ].map(([label, href]) => (
              <Link href={href} key={label} onClick={() => setMenuOpen(false)}>{label}</Link>
            ))}
            <LangSwitcher />
            <Link className="nav-hire" href="/#contact" onClick={() => setMenuOpen(false)}>
              {t.nav.hireMe} <ArrowUpRight aria-hidden="true" />
            </Link>
          </nav>
        </div>
      </header>

      <main id="main-content" style={{ paddingTop: 72 }}>
        {/* ── Back bar ── */}
        <div className="project-detail-back-bar">
          <div className="wrap project-detail-back-inner">
            <Link href="/#projects" className="text-link">
              <ArrowLeft style={{ width: 15, height: 15 }} aria-hidden="true" />
              {t.detail.backToProjects}
            </Link>
            <span className="project-detail-counter">
              {project.number} / {String(allProjects.length).padStart(2, '0')}
            </span>
          </div>
        </div>

        {/* ── Hero art banner ── */}
        <div className={`project-detail-hero project-detail-hero--${project.color}`}>
          <div className="wrap project-detail-hero-inner">
            <div className="project-detail-hero-art">
              <span className="project-detail-art-number">{project.number} / {String(allProjects.length).padStart(2, '0')}</span>
              <span className="project-detail-art-name">{project.name}<i>.</i></span>
              <div className="project-art-lines" aria-hidden="true">
                <span /><span /><span />
              </div>
              <span className="project-art-kind">{project.kind} {t.projects.kindDevelopment}</span>
            </div>
            <div className="project-detail-hero-info">
              <span className="project-kind">{project.kind}</span>
              <h1 className="project-detail-title">{p.subtitle}</h1>
              <p className="project-detail-desc">{p.description}</p>
              <div className="project-detail-actions">
                {project.demo && (
                  <a className="button" href={project.demo} target="_blank" rel="noopener noreferrer">
                    {t.detail.liveDemo} <LinkIcon aria-hidden="true" />
                  </a>
                )}
                {project.github && (
                  <a className="text-link" href={project.github} target="_blank" rel="noopener noreferrer">
                    {t.detail.viewSource} <ArrowUpRight aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* ── Media gallery + video ── */}
        <ProjectMedia project={project} subtitle={p.subtitle} />

        {/* ── Technologies ── */}
        <section className="section project-detail-section">
          <div className="wrap section-grid">
            <div className="section-heading">
              <span>01 / 03</span>
              <h2>{t.detail.techStack}</h2>
            </div>
            <div>
              <p className="section-lead" style={{ marginBottom: 24 }}>{t.detail.techStackLead}</p>
              <div className="tech-chips">
                {project.technologies.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── Features ── */}
        <section className="section project-detail-section" style={{ background: '#eeede7' }}>
          <div className="wrap section-grid">
            <div className="section-heading">
              <span>02 / 03</span>
              <h2>{t.detail.features}</h2>
            </div>
            <div>
              <p className="section-lead" style={{ marginBottom: 0 }}>{t.detail.featuresLead}</p>
              <ul className="project-detail-features">
                {p.features.map((f) => (
                  <li key={f}>
                    <Check aria-hidden="true" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* ── Challenges ── */}
        <section className="section project-detail-section" style={{ background: 'var(--ink)', color: 'var(--paper)' }}>
          <div className="wrap section-grid">
            <div className="section-heading" style={{ color: 'var(--paper)' }}>
              <span style={{ color: '#b7b7ae' }}>03 / 03</span>
              <h2>{t.detail.challenges}</h2>
            </div>
            <div>
              <p className="section-lead" style={{ marginBottom: 24, color: 'var(--paper)' }}>{t.detail.challengesLead}</p>
              <p style={{ color: '#c5c5bc', fontSize: 16, lineHeight: 1.8, maxWidth: '68ch' }}>{p.challenges}</p>
            </div>
          </div>
        </section>

        {/* ── Prev / Next navigation ── */}
        <nav className="project-detail-nav" aria-label="Project navigation">
          <div className="wrap project-detail-nav-inner">
            {prevProject ? (
              <Link href={`/projects/${prevProject.slug}`} className="project-nav-link project-nav-link--prev">
                <ArrowLeft aria-hidden="true" />
                <span>
                  <small>{t.detail.prevProject}</small>
                  {prevProject.subtitle}
                </span>
              </Link>
            ) : <div />}
            {nextProject ? (
              <Link href={`/projects/${nextProject.slug}`} className="project-nav-link project-nav-link--next">
                <span>
                  <small>{t.detail.nextProject}</small>
                  {nextProject.subtitle}
                </span>
                <ArrowUpRight aria-hidden="true" />
              </Link>
            ) : <div />}
          </div>
        </nav>
      </main>

      {/* ── Footer (same as portfolio) ── */}
      <footer className="site-footer">
        <div className="wrap footer-inner">
          <Link className="logo" href="/#home">MA<span>.</span></Link>
          <span>{t.footer.tagline}</span>
          <span>{t.footer.rights}</span>
          <Link href="/#home" aria-label={t.footer.backPortfolio}>{t.footer.backPortfolio} ↑</Link>
        </div>
      </footer>
    </>
  )
}

/* ─────────────────────────── media ─────────────────────────── */

function getVideoEmbed(url: string): { type: 'iframe' | 'video'; src: string } | null {
  try {
    const u = new URL(url)
    const host = u.hostname.replace('www.', '')
    if (host === 'youtu.be') {
      const id = u.pathname.slice(1).split('/')[0]
      return id ? { type: 'iframe', src: `https://www.youtube-nocookie.com/embed/${id}` } : null
    }
    if (host === 'youtube.com' || host === 'm.youtube.com') {
      const id = u.searchParams.get('v') || u.pathname.split('/').pop()
      return id && id !== 'watch' ? { type: 'iframe', src: `https://www.youtube-nocookie.com/embed/${id}` } : null
    }
    if (host === 'loom.com') {
      const id = u.pathname.split('/').filter(Boolean).pop()
      return id ? { type: 'iframe', src: `https://www.loom.com/embed/${id}` } : null
    }
    if (/\.(mp4|webm|mov|ogg)(\?|$)/i.test(u.pathname)) {
      return { type: 'video', src: url }
    }
    return null
  } catch {
    return null
  }
}

function ProjectMedia({ project, subtitle }: { project: Project; subtitle: string }) {
  const images = project.images?.length ? project.images : project.image ? [project.image] : []
  const [index, setIndex] = useState(0)
  const video = project.videoUrl ? getVideoEmbed(project.videoUrl) : null

  if (!images.length && !video) return null

  const prev = () => setIndex((i) => (i - 1 + images.length) % images.length)
  const next = () => setIndex((i) => (i + 1) % images.length)

  return (
    <>
      {images.length > 0 && (
        <section className="project-detail-preview">
          <div className="wrap">
            <div className="project-detail-shot project-detail-shot--carousel">
              <Image
                src={images[index]}
                alt={`${project.name} — ${subtitle} screenshot ${index + 1}`}
                fill
                sizes="(max-width: 1304px) 100vw, 1240px"
                style={{ objectFit: 'cover' }}
                priority={index === 0}
              />
              {images.length > 1 && (
                <>
                  <button className="carousel-btn carousel-btn--prev" onClick={prev} aria-label="Previous image">
                    <ArrowLeft aria-hidden="true" />
                  </button>
                  <button className="carousel-btn carousel-btn--next" onClick={next} aria-label="Next image">
                    <ArrowRight aria-hidden="true" />
                  </button>
                  <span className="carousel-counter">{index + 1} / {images.length}</span>
                </>
              )}
            </div>
            {images.length > 1 && (
              <div className="carousel-thumbs">
                {images.map((src, i) => (
                  <button
                    key={src}
                    className={i === index ? 'selected' : ''}
                    onClick={() => setIndex(i)}
                    aria-label={`Go to image ${i + 1}`}
                    aria-current={i === index}
                  >
                    <Image src={src} alt="" width={96} height={60} />
                  </button>
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {video && (
        <section className="project-detail-preview project-detail-video">
          <div className="wrap">
            <div className="project-detail-shot project-detail-shot--video">
              {video.type === 'iframe' ? (
                <iframe
                  src={video.src}
                  title={`${project.name} video`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : (
                <video src={video.src} controls playsInline />
              )}
            </div>
          </div>
        </section>
      )}
    </>
  )
}
