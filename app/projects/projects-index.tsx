'use client'

import Link from 'next/link'
import { useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { projects, projectCounts } from '@/lib/projects-data'
import { useLang } from '@/lib/i18n'
import { localizeProject } from '@/lib/project-i18n'
import { LangSwitcher } from '@/components/lang-switcher'

export function ProjectsIndex() {
  const { t, lang } = useLang()
  const [filter, setFilter] = useState<'All' | 'Web' | 'Mobile' | 'Desktop'>('All')
  const [menuOpen, setMenuOpen] = useState(false)
  const filtered = filter === 'All' ? projects : projects.filter((p) => p.kind === filter)

  return (
    <>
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
        <section className="section" style={{ paddingTop: 56 }}>
          <div className="wrap">
            <div className="section-heading" style={{ position: 'static', marginBottom: 26 }}>
              <span>{t.projects.number} / 06</span>
              <h2>{t.projects.title}</h2>
            </div>
            <div className="project-summary">
              <span>{projectCounts.All} {t.projects.projectWord}</span>
              <span>{projectCounts.Web} {t.projects.webCount} · {projectCounts.Mobile} {t.projects.mobileCount} · {projectCounts.Desktop} {t.projects.desktopCount}</span>
            </div>
            <div className="project-filters" role="group" aria-label="Filter projects">
              {([
                ['All', t.projects.all],
                ['Web', t.projects.web],
                ['Mobile', t.projects.mobile],
                ['Desktop', t.projects.desktop],
              ] as const).map(([f, label]) => (
                <button
                  className={filter === f ? 'selected' : ''}
                  onClick={() => setFilter(f)}
                  key={f}
                  aria-pressed={filter === f}
                >
                  {label}<span>{projectCounts[f]}</span>
                </button>
              ))}
            </div>

            <div className="project-grid">
              {filtered.map((project) => {
                const p = localizeProject(project, lang)
                return (
                <Link
                  href={`/projects/${project.slug}`}
                  key={project.slug}
                  className="project-card-link"
                  aria-label={p.subtitle}
                >
                  <article className={`project-card ${project.color}`}>
                    <div className="project-art">
                      <span className="project-number">{project.number} / {String(projects.length).padStart(2, '0')}</span>
                      <span className="project-art-title">{project.name}<i>.</i></span>
                      <div className="project-art-lines" aria-hidden="true"><span /><span /><span /></div>
                      <span className="project-art-kind">{project.kind} {t.projects.kindDevelopment}</span>
                    </div>
                    <div className="project-card-info">
                      <div className="project-title-row">
                        <div>
                          <span className="project-kind">{project.kind}</span>
                          <h3>{p.subtitle}</h3>
                        </div>
                        <span className="project-open" aria-hidden="true"><ArrowUpRight /></span>
                      </div>
                      <p>{p.description}</p>
                      <div className="project-tags">
                        {project.technologies.map((tech) => <span key={tech}>{tech}</span>)}
                      </div>
                    </div>
                  </article>
                </Link>
                )
              })}
            </div>

            <p className="project-disclaimer">{t.projects.disclaimer}</p>
          </div>
        </section>
      </main>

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
