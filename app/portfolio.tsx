'use client'

import Link from 'next/link'
import { useCallback, useEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowDownRight, ArrowUpRight, Check, Copy, Mail, MapPin, Menu, Phone, X, ChevronDown } from 'lucide-react'
import { projects, projectCounts } from '@/lib/projects-data'
import { skillGroups, TechLogo, TechStackMarquee } from '@/components/tech-stack-marquee'
import { OWNER } from '@/lib/site-config'
import { useLang } from '@/lib/i18n'
import { localizeProject } from '@/lib/project-i18n'
import { LangSwitcher } from '@/components/lang-switcher'
import { ServiceInquiry } from '@/components/service-inquiry'
import { submitContactForm } from '@/lib/contact-submit'

/* ─────────────────────────── helpers ─────────────────────────── */

/** Counts from 0 to `target` over `duration` ms once `active` becomes true */
function useCountUp(target: number, duration = 1400, active = false) {
  const [value, setValue] = useState(0)
  useEffect(() => {
    if (!active) return
    let start: number | null = null
    let raf: number
    const step = (ts: number) => {
      if (!start) start = ts
      const progress = Math.min((ts - start) / duration, 1)
      // ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3)
      setValue(Math.round(eased * target))
      if (progress < 1) raf = requestAnimationFrame(step)
    }
    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [active, target, duration])
  return value
}

/** Fires `onEnter` once when the ref element enters the viewport */
function useOnceVisible(ref: React.RefObject<HTMLElement | null>, onEnter: () => void) {
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { onEnter(); obs.disconnect() } },
      { threshold: 0.3 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [ref, onEnter])
}

/* ─────────────────────────── static data ─────────────────────── */

const socialLinks = [
  { label: 'GitHub',   href: OWNER.github,   external: true },
  { label: 'LinkedIn', href: OWNER.linkedin, external: true },
  { label: 'Upwork',   href: OWNER.upwork,   external: true },
]

/* ─────────────────────────── component ───────────────────────── */

export function Portfolio() {
  const { t, lang } = useLang()
  const [introVisible,  setIntroVisible]  = useState(true)
  const [introLeaving,  setIntroLeaving]  = useState(false)
  const [menuOpen,      setMenuOpen]      = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const [activeSkill,   setActiveSkill]   = useState(0)
  const [skillAnim,     setSkillAnim]     = useState(false)
  const [projectFilter, setProjectFilter] = useState<'All' | 'Web' | 'Mobile' | 'Desktop'>('All')
  const [servicePick,    setServicePick]    = useState('')
  const [showAll,       setShowAll]       = useState(false)
  const [formState,     setFormState]     = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const [formError,     setFormError]     = useState('')
  const [fallbackMailto, setFallbackMailto] = useState(`mailto:${OWNER.email}`)
  const [copiedField,   setCopiedField]   = useState<'email' | 'phone' | null>(null)
  const [statsInView,   setStatsInView]   = useState(false)
  const [previewCount,  setPreviewCount]  = useState(3)
  const introDismissed = useRef(false)
  const statsRef = useRef<HTMLElement>(null)

  /* ── Stat counters (wait until intro lifts so animation isn't hidden) ── */
  const statsActive  = statsInView && (!introVisible || introLeaving)
  const clients      = useCountUp(4,   1200, statsActive)
  const projectStat  = useCountUp(6,   1400, statsActive)
  const satisfaction = useCountUp(100, 1600, statsActive)
  useOnceVisible(statsRef, useCallback(() => setStatsInView(true), []))

  /* ── Scroll spy ── */
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) { introDismissed.current = true; setIntroVisible(false) }
    const onScroll = () => {
      const sections = [...document.querySelectorAll<HTMLElement>('main section[id]')]
      let current = 'home'
      sections.forEach((s) => { if (s.getBoundingClientRect().top < window.innerHeight * 0.42) current = s.id })
      setActiveSection(current)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const dismissIntro = useCallback(() => {
    if (introDismissed.current) return
    introDismissed.current = true
    setIntroLeaving(true)
    window.setTimeout(() => setIntroVisible(false), 800)
  }, [])

  useEffect(() => {
    if (!introVisible) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') dismissIntro()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [introVisible, dismissIntro])

  /* ── Scroll reveal: fade-up elements as they enter the viewport ── */
  useEffect(() => {
    // Language switches remount keyed cards (translated keys) — re-scan for
    // elements that haven't been revealed yet so they don't stay invisible.
    const els = document.querySelectorAll('.reveal:not(.in)')
    if (!els.length) return
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in')
            obs.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' }
    )
    els.forEach((el) => obs.observe(el))
    return () => obs.disconnect()
  }, [lang])

  /* ── Skill tab with animation ── */
  const switchSkill = (index: number) => {
    if (index === activeSkill) return
    setSkillAnim(false)
    // small pause so the exit plays, then set new tab
    requestAnimationFrame(() => {
      setActiveSkill(index)
      requestAnimationFrame(() => setSkillAnim(true))
    })
  }
  // trigger animation on first mount
  useEffect(() => { const t = setTimeout(() => setSkillAnim(true), 400); return () => clearTimeout(t) }, [])

  /* ── Responsive preview count: 4 on 2-col grid (laptop), 3 on 1-col (mobile) ── */
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 940px)')
    const update = () => setPreviewCount(mq.matches ? 4 : 3)
    update()
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])

  /* ── Projects ── */
  const filtered = projectFilter === 'All' ? projects : projects.filter((p) => p.kind === projectFilter)
  const visibleProjects = showAll ? filtered : filtered.slice(0, previewCount)
  const hasMore = filtered.length > previewCount

  // reset show-all when filter changes
  useEffect(() => setShowAll(false), [projectFilter])

  async function submitContact(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (formState === 'sending') return

    const formEl = e.currentTarget
    const rawForm = new FormData(formEl)
    const name = String(rawForm.get('name') || '').trim()
    const email = String(rawForm.get('email') || '').trim()
    const subject = String(rawForm.get('subject') || '').trim() || 'Portfolio enquiry'
    const message = String(rawForm.get('message') || '').trim()

    const mailtoUrl = `mailto:${OWNER.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`)}`
    setFallbackMailto(mailtoUrl)
    setFormError('')
    setFormState('sending')

    try {
      await submitContactForm({ name, email, subject, message })
      formEl.reset()
      setFormState('sent')
    } catch (err) {
      const isTimeout = err instanceof DOMException && err.name === 'AbortError'
      setFormError(
        isTimeout
          ? 'Request timed out (8s).'
          : err instanceof Error && err.message
            ? err.message
            : 'Could not send automatically.'
      )
      setFormState('error')
    }
  }

  async function copyContact(field: 'email' | 'phone', value: string) {
    try {
      await navigator.clipboard.writeText(value)
      setCopiedField(field)
      window.setTimeout(() => {
        setCopiedField((prev) => (prev === field ? null : prev))
      }, 2200)
    } catch {
      // Clipboard may be unavailable in restricted contexts
    }
  }

  return (
    <>
      {/* ── Intro ── */}
      {introVisible && (
        <div className={`intro${introLeaving ? ' leaving' : ''}`} aria-label="Introduction">
          <div className="intro-words" aria-label="Mohamed Amine Nasfi">
            {['Mohamed', 'Amine', 'Nasfi'].map((word, i) => (
              <span className="intro-word" key={word}>
                <span style={{ animationDelay: `${i * 0.38 + 0.1}s` }}>{word}</span>
              </span>
            ))}
          </div>
          <button className="skip-intro" onClick={dismissIntro}>{t.intro.skip}</button>
          <IntroTimer dismiss={dismissIntro} />
        </div>
      )}

      {/* ── Header ── */}
      <header className="site-header">
        <div className="wrap header-inner">
          <a className="logo" href="#home" aria-label="Mohamed Amine Nasfi home">MA<span>.</span></a>
          <button className="menu-toggle" aria-expanded={menuOpen} aria-controls="main-navigation" onClick={() => setMenuOpen(!menuOpen)}>
            <span>{menuOpen ? 'Close' : 'Menu'}</span>
            {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
          <nav className={`nav-links ${menuOpen ? 'open' : ''}`} id="main-navigation" aria-label="Main navigation">
            {[
              [t.nav.about, 'about'],
              [t.nav.experience, 'experience'],
              [t.nav.projects, 'projects'],
              [t.nav.skills, 'skills'],
              [t.nav.services, 'services'],
              [t.nav.process, 'process'],
              [t.nav.education, 'education'],
              [t.nav.contact, 'contact'],
              [t.nav.faq, 'faq'],
            ].map(([label, id]) => (
              <a className={activeSection === id ? 'active' : ''} href={`#${id}`} key={id} onClick={() => setMenuOpen(false)}>{label}</a>
            ))}
            <LangSwitcher />
            <a className="nav-hire" href="#contact" onClick={() => setMenuOpen(false)}>{t.nav.hireMe} <ArrowUpRight aria-hidden="true" /></a>
          </nav>
        </div>
      </header>

      <main id="main-content">
        {/* ── Hero ── */}
        <section className="hero" id="home">
          <div className="wrap hero-topline">
            <span>{t.hero.tagline}</span>
            <span className="availability"><i />{t.hero.available}</span>
          </div>
          <div className="wrap hero-main">
            <p className="eyebrow">{t.hero.eyebrow}</p>
            <h1>
              <span>Mohamed</span>
              <span className="hero-line-two">Amine</span>
              <span className="hero-line-three highlight">Nasfi<span className="hero-period">.</span></span>
            </h1>
            <div className="hero-bottom">
              <p>{t.hero.paragraph}</p>
              <div className="hero-actions">
                <a className="button" href="#contact">{t.hero.getInTouch} <ArrowUpRight aria-hidden="true" /></a>
                <a className="text-link" href="#projects">{t.hero.exploreWork} <ArrowDown aria-hidden="true" /></a>
              </div>
            </div>
          </div>
          <div className="wrap hero-foot">
            <span>Tunisia</span>
            <span>{t.hero.scroll} <ArrowDown aria-hidden="true" /></span>
          </div>
        </section>

        {/* ── Stats band (animated) ── */}
        <section className="stats-band" aria-label="Portfolio highlights" ref={statsRef}>
          <div className="wrap stats-grid">
            <div className={`stat${statsActive ? ' stat--animated' : ''}`} style={{ '--delay': '0s' } as React.CSSProperties}>
              <strong className="stat-num">
                {String(clients).padStart(2, '0')}<span>+</span>
              </strong>
              <span>{t.stats.clients}</span>
            </div>
            <div className={`stat${statsActive ? ' stat--animated' : ''}`} style={{ '--delay': '0.15s' } as React.CSSProperties}>
              <strong className="stat-num">
                {String(projectStat).padStart(2, '0')}<span>+</span>
              </strong>
              <span>{t.stats.projects}</span>
            </div>
            <div className={`stat${statsActive ? ' stat--animated' : ''}`} style={{ '--delay': '0.3s' } as React.CSSProperties}>
              <strong className="stat-num">
                {satisfaction}<span>%</span>
              </strong>
              <span>{t.stats.satisfaction}</span>
            </div>
            <p className={`stats-note${statsActive ? ' stats-note--animated' : ''}`}>
              {t.stats.note.split('\n').map((line, i) => (
                <span key={i}>{line}{i === 0 && <br />}</span>
              ))}
            </p>
          </div>
        </section>

        {/* ── About ── */}
        <section className="section" id="about">
          <div className="wrap section-grid">
            <SectionHeading number="01" title={t.about.title} />
            <div className="about-content">
              <p className="section-lead reveal">{t.about.lead}</p>
              <p className="reveal">{t.about.p1}</p>
              <p className="reveal" style={{ '--reveal-delay': '.08s' } as React.CSSProperties}>{t.about.p2}</p>
              <p className="reveal" style={{ '--reveal-delay': '.16s' } as React.CSSProperties}>{t.about.p3}</p>
              <div className="about-bottom reveal" style={{ '--reveal-delay': '.24s' } as React.CSSProperties}>
                <h3>{t.about.keyTech}</h3>
                <div className="tech-chips">
                  {['JavaScript', 'TypeScript', 'React', 'Next.js', 'Node.js', 'Express.js', 'NestJS', 'MongoDB', 'PostgreSQL', 'Tailwind CSS', 'Docker', 'Git'].map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── Experience ── */}
        <section className="section experience-section" id="experience">
          <div className="wrap section-grid">
            <SectionHeading number="02" title={t.experience.title} />
            <div className="experience-list">
              {t.experience.items.map((job, i) => (
                <article className="experience-card reveal" key={job.role} style={{ '--reveal-delay': `${i * 0.07}s` } as React.CSSProperties}>
                  <div className="experience-meta">
                    <span>{job.date}</span>
                    <span className="remote">{job.location}</span>
                  </div>
                  <div>
                    <p className="company-name">{job.company}</p>
                    <h3>{job.role}</h3>
                    <p className="experience-detail">{job.detail}</p>
                  </div>
                  <ArrowDownRight className="experience-arrow" aria-hidden="true" />
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ── Projects ── */}
        <section className="section projects-section" id="projects">
          <div className="wrap">
            <div className="projects-heading">
              <SectionHeading number={t.projects.number} title={t.projects.title} />
              <a className="text-link all-projects" href="#contact">
                {t.projects.discuss} <ArrowUpRight aria-hidden="true" />
              </a>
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
              ] as const).map(([filter, label]) => (
                <button className={projectFilter === filter ? 'selected' : ''} onClick={() => setProjectFilter(filter)} key={filter} aria-pressed={projectFilter === filter}>
                  {label}<span>{projectCounts[filter]}</span>
                </button>
              ))}
            </div>

            <div className="project-grid">
              {visibleProjects.map((project, i) => {
                const p = localizeProject(project, lang)
                return (
                <Link
                  href={`/projects/${project.slug}`}
                  key={project.number}
                  className="project-card-link"
                  aria-label={`${p.subtitle}`}
                  style={{ '--card-delay': `${i * 0.07}s` } as React.CSSProperties}
                >
                  <article className={`project-card ${project.color} project-card--reveal`}>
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

            {/* ── Show more / less ── */}
            {hasMore && (
              <div className="projects-toggle-row">
                <button
                  className="projects-toggle-btn"
                  onClick={() => setShowAll((v) => !v)}
                  aria-expanded={showAll}
                >
                  {showAll ? (
                    <>{t.projects.showLess}<ChevronDown style={{ transform: 'rotate(180deg)' }} aria-hidden="true" /></>
                  ) : (
                    <>{t.projects.showAll} {filtered.length} {t.projects.projectWord}<ChevronDown aria-hidden="true" /></>
                  )}
                </button>
                <span className="projects-toggle-hint">
                  {showAll
                    ? `${t.projects.showing} ${filtered.length}`
                    : `${t.projects.showing} ${previewCount} ${t.projects.of} ${filtered.length}`}
                </span>
              </div>
            )}

            <p className="project-disclaimer">{t.projects.disclaimer}</p>
          </div>
        </section>

        {/* ── Skills ── */}
        <section className="section skills-section" id="skills">
          <div className="wrap section-grid">
            <SectionHeading number={t.skills.number} title={t.skills.title} />
            <div className="skills-content">
              <div className="skill-tabs" role="tablist" aria-label="Skill categories">
                {skillGroups.map((group, index) => (
                  <button
                    role="tab"
                    aria-selected={activeSkill === index}
                    aria-controls="skill-panel"
                    id={`skill-tab-${index}`}
                    className={activeSkill === index ? 'selected' : ''}
                    onClick={() => switchSkill(index)}
                    onKeyDown={(e) => {
                      if (e.key === 'ArrowRight') {
                        e.preventDefault()
                        switchSkill((index + 1) % skillGroups.length)
                      } else if (e.key === 'ArrowLeft') {
                        e.preventDefault()
                        switchSkill((index - 1 + skillGroups.length) % skillGroups.length)
                      }
                    }}
                    key={group.title}
                  >
                    {t.skills.tabs[group.id as keyof typeof t.skills.tabs]}
                    <span>{String(group.items.length).padStart(2, '0')}</span>
                  </button>
                ))}
              </div>
              <div
                className={`skill-panel${skillAnim ? ' skill-panel--in' : ''}`}
                id="skill-panel"
                role="tabpanel"
                aria-labelledby={`skill-tab-${activeSkill}`}
              >
                <p>{t.skills.notes[skillGroups[activeSkill].id as keyof typeof t.skills.notes]}</p>
                <TechStackMarquee
                  items={skillGroups[activeSkill].items}
                  label={t.skills.tabs[skillGroups[activeSkill].id as keyof typeof t.skills.tabs]}
                />
                <div className="skill-list">
                  {skillGroups[activeSkill].items.map((skill, i) => (
                    <div
                      className={`skill-item${skillAnim ? ' skill-item--in' : ''}`}
                      key={`${skillGroups[activeSkill].id}-${skill}`}
                      style={{ '--si': i } as React.CSSProperties}
                    >
                      <span>{String(i + 1).padStart(2, '0')}</span>
                      <span className="skill-item-logo">
                        <TechLogo name={skill} />
                      </span>
                      <strong>{skill}</strong>
                      <Check aria-hidden="true" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── Services ── */}
        <section className="section services-section" id="services">
          <div className="wrap section-grid">
            <SectionHeading number={t.services.number} title={t.services.title} />
            <div className="services-content">
              <p className="section-lead reveal">{t.services.lead}</p>
              <div className="services-grid">
                {t.services.items.map((service, i) => (
                  <article
                    className="service-card reveal"
                    key={service.title}
                    style={{ '--reveal-delay': `${i * 0.06}s` } as React.CSSProperties}
                    role="button"
                    tabIndex={0}
                    aria-pressed={servicePick === service.title}
                    onClick={() => {
                      setServicePick(service.title)
                      document.getElementById('service-inquiry')?.scrollIntoView({ behavior: 'smooth', block: 'center' })
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault()
                        setServicePick(service.title)
                        document.getElementById('service-inquiry')?.scrollIntoView({ behavior: 'smooth', block: 'center' })
                      }
                    }}
                  >
                    <span className="service-num">{String(i + 1).padStart(2, '0')}</span>
                    <h3>{service.title}</h3>
                    <p>{service.desc}</p>
                  </article>
                ))}
              </div>
              <p className="services-hint reveal">{t.services.clickHint}</p>
              <ServiceInquiry selectedService={servicePick} />
            </div>
          </div>
        </section>

        {/* ── Process ── */}
        <section className="section process-section" id="process">
          <div className="wrap section-grid">
            <SectionHeading number={t.process.number} title={t.process.title} />
            <div className="process-content">
              <p className="section-lead reveal">{t.process.lead}</p>
              <ol className="process-steps">
                {t.process.steps.map((step, i) => (
                  <li className="process-step reveal" key={step.title} style={{ '--reveal-delay': `${i * 0.08}s` } as React.CSSProperties}>
                    <span className="process-step-num">{String(i + 1).padStart(2, '0')}</span>
                    <div>
                      <h3>{step.title}</h3>
                      <p>{step.desc}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* ── Education ── */}
        <section className="section education-section" id="education">
          <div className="wrap section-grid">
            <SectionHeading number={t.education.number} title={t.education.title} />
            <div className="education-content">
              <div className="education-list">
                {t.education.items.map((item, i) => (
                  <article className="education-card reveal" key={item.name} style={{ '--reveal-delay': `${i * 0.08}s` } as React.CSSProperties}>
                    <span className="education-years">{item.years}</span>
                    <div>
                      <h3>{item.name}</h3>
                      <p className="education-place">{item.place}</p>
                      <p>{item.detail}</p>
                    </div>
                  </article>
                ))}
              </div>
              <div className="certifications reveal" style={{ '--reveal-delay': '.15s' } as React.CSSProperties}>
                <h3>{t.education.certifications}</h3>
                <ul>
                  {t.education.certs.map((item) => (
                    <li key={item}><Check aria-hidden="true" />{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ── Contact ── */}
        <section className="section contact-section" id="contact">
          <div className="wrap section-grid">
            <SectionHeading number={t.contact.number} title={t.contact.title} />
            <div className="contact-content">
              <p className="section-lead reveal">{t.contact.lead}</p>
              <p className="contact-copy reveal" style={{ '--reveal-delay': '.08s' } as React.CSSProperties}>{t.contact.copy}</p>
              <form className="contact-form" onSubmit={submitContact}>
                <label>{t.contact.name} <span>*</span><input name="name" autoComplete="name" required placeholder={t.contact.namePlaceholder} /></label>
                <label>{t.contact.email} <span>*</span><input name="email" type="email" autoComplete="email" required placeholder={t.contact.emailPlaceholder} /></label>
                <label className="form-wide">{t.contact.subject}<input name="subject" placeholder={t.contact.subjectPlaceholder} /></label>
                <label className="form-wide">{t.contact.message} <span>*</span><textarea name="message" required rows={4} placeholder={t.contact.messagePlaceholder} /></label>
                <div className="form-wide contact-form-actions">
                  <button className="button" type="submit" disabled={formState === 'sending'}>
                    {formState === 'sending' ? t.contact.sending : t.contact.send} <ArrowUpRight aria-hidden="true" />
                  </button>
                  {formState === 'sent' && (
                    <p className="contact-status contact-status--ok" role="status">
                      <Check aria-hidden="true" />
                      {t.contact.sentTo} {OWNER.email}{t.contact.sentSuffix}
                    </p>
                  )}
                  {formState === 'error' && (
                    <p className="contact-status contact-status--err" role="alert">
                      {formError || t.contact.errorPrefix}{' '}
                      <a href={fallbackMailto}>{t.contact.openMail}</a>.
                    </p>
                  )}
                </div>
              </form>
              <div className="contact-details reveal" style={{ '--reveal-delay': '.15s' } as React.CSSProperties}>
                <div className="contact-detail-card">
                  <a href={`mailto:${OWNER.email}`} className="contact-detail-main" title={OWNER.email}>
                    <Mail aria-hidden="true" />
                    <span className="contact-detail-text"><small>{t.contact.emailLabel}</small><strong>{OWNER.email}</strong></span>
                  </a>
                  <button
                    type="button"
                    className="contact-copy-btn"
                    onClick={() => copyContact('email', OWNER.email)}
                    aria-label={`Copy ${OWNER.email}`}
                    title={copiedField === 'email' ? 'Copied!' : 'Copy email'}
                  >
                    {copiedField === 'email' ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
                  </button>
                </div>
                <div className="contact-detail-card">
                  <a href={OWNER.phoneHref} className="contact-detail-main" title={OWNER.phone}>
                    <Phone aria-hidden="true" />
                    <span className="contact-detail-text"><small>{t.contact.phoneLabel}</small><strong>{OWNER.phone}</strong></span>
                  </a>
                  <button
                    type="button"
                    className="contact-copy-btn"
                    onClick={() => copyContact('phone', OWNER.phone)}
                    aria-label={`Copy ${OWNER.phone}`}
                    title={copiedField === 'phone' ? 'Copied!' : 'Copy phone'}
                  >
                    {copiedField === 'phone' ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
                  </button>
                </div>
                <div>
                  <MapPin aria-hidden="true" />
                  <span className="contact-detail-text"><small>{t.contact.locationLabel}</small><strong>{OWNER.location}</strong></span>
                </div>
              </div>
              <div className="social-row">
                <span>{t.contact.connectWith}</span>
                {socialLinks.map((link) => (
                  <a href={link.href} target="_blank" rel="noopener noreferrer" key={link.label}>
                    {link.label}<ArrowUpRight aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── FAQ ── */}
        <section className="section faq-section" id="faq">
          <div className="wrap section-grid">
            <SectionHeading number={t.faq.number} title={t.faq.title} />
            <div className="faq-content">
              <p className="section-lead reveal">{t.faq.lead}</p>
              <div className="faq-list">
                {t.faq.items.map((item, i) => (
                  <details className="faq-item reveal" key={item.q} style={{ '--reveal-delay': `${i * 0.05}s` } as React.CSSProperties}>
                    <summary>
                      {item.q}
                      <ChevronDown aria-hidden="true" />
                    </summary>
                    <p>{item.a}</p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── Availability CTA ── */}
        <section className="availability-band">
          <div className="wrap availability-inner reveal">
            <div>
              <span className="availability-label"><i />{t.availability.label}</span>
              <h2>{t.availability.titleA}<br /><span>{t.availability.titleB}</span></h2>
              <p>{t.availability.services}</p>
            </div>
            <a className="availability-cta" href={OWNER.upwork} target="_blank" rel="noopener noreferrer">
              {t.availability.cta} <ArrowUpRight aria-hidden="true" />
            </a>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="wrap footer-inner">
          <a className="logo" href="#home">MA<span>.</span></a>
          <span>{t.footer.tagline}</span>
          <span>{t.footer.rights}</span>
          <a href="#home" aria-label={t.footer.backTop}>{t.footer.backTop} ↑</a>
        </div>
      </footer>
    </>
  )
}

function SectionHeading({ number, title }: { number: string; title: string }) {
  return (
    <div className="section-heading reveal">
      <span>{number} / 09</span>
      <h2>{title}</h2>
    </div>
  )
}

function IntroTimer({ dismiss }: { dismiss: () => void }) {
  useEffect(() => {
    const timer = window.setTimeout(dismiss, 2600)
    return () => window.clearTimeout(timer)
  }, [dismiss])
  return null
}
