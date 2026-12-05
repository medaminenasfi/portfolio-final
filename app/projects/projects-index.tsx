'use client'

import Link from 'next/link'
import { useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { projects, projectCounts } from '@/lib/projects-data'

export function ProjectsIndex() {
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
            {[['About', '/#about'], ['Experience', '/#experience'], ['Projects', '/#projects'], ['Skills', '/#skills'], ['Education', '/#education'], ['Contact', '/#contact']].map(([label, href]) => (
              <Link href={href} key={label} onClick={() => setMenuOpen(false)}>{label}</Link>
            ))}
            <Link className="nav-hire" href="/#contact" onClick={() => setMenuOpen(false)}>
              Hire me <ArrowUpRight aria-hidden="true" />
            </Link>
          </nav>
        </div>
      </header>

      <main id="main-content" style={{ paddingTop: 72 }}>
        <section className="section" style={{ paddingTop: 56 }}>
          <div className="wrap">
            <div className="section-heading" style={{ position: 'static', marginBottom: 26 }}>
              <span>03 / 06</span>
              <h2>All projects</h2>
            </div>
            <div className="project-summary">
              <span>{projectCounts.All} projects</span>
              <span>{projectCounts.Web} web · {projectCounts.Mobile} mobile · {projectCounts.Desktop} desktop</span>
            </div>
            <div className="project-filters" role="group" aria-label="Filter projects">
              {(['All', 'Web', 'Mobile', 'Desktop'] as const).map((f) => (
                <button
                  className={filter === f ? 'selected' : ''}
                  onClick={() => setFilter(f)}
                  key={f}
                  aria-pressed={filter === f}
                >
                  {f}<span>{projectCounts[f]}</span>
                </button>
              ))}
            </div>

            <div className="project-grid">
              {filtered.map((project) => (
                <Link
                  href={`/projects/${project.slug}`}
                  key={project.slug}
                  className="project-card-link"
                  aria-label={`View details for ${project.subtitle}`}
                >
                  <article className={`project-card ${project.color}`}>
                    <div className="project-art">
                      <span className="project-number">{project.number} / {String(projects.length).padStart(2, '0')}</span>
                      <span className="project-art-title">{project.name}<i>.</i></span>
                      <div className="project-art-lines" aria-hidden="true"><span /><span /><span /></div>
                      <span className="project-art-kind">{project.kind} development</span>
                    </div>
                    <div className="project-card-info">
                      <div className="project-title-row">
                        <div>
                          <span className="project-kind">{project.kind}</span>
                          <h3>{project.subtitle}</h3>
                        </div>
                        <span className="project-open" aria-hidden="true"><ArrowUpRight /></span>
                      </div>
                      <p>{project.description}</p>
                      <div className="project-tags">
                        {project.technologies.map((t) => <span key={t}>{t}</span>)}
                      </div>
                    </div>
                  </article>
                </Link>
              ))}
            </div>

            <p className="project-disclaimer">Portfolio projects · Freelance &amp; personal work — get in touch for details.</p>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="wrap footer-inner">
          <Link className="logo" href="/#home">MA<span>.</span></Link>
          <span>Full-Stack Development · Web &amp; Mobile Applications</span>
          <span>© 2026 Mohamed Amine Nasfi. All rights reserved.</span>
          <Link href="/#home" aria-label="Back to portfolio">Back to portfolio ↑</Link>
        </div>
      </footer>
    </>
  )
}
