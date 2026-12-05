'use client'

import Link from 'next/link'
import { useCallback, useEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowDownRight, ArrowUpRight, Check, Copy, Mail, MapPin, Menu, Phone, X, ChevronDown } from 'lucide-react'
import { projects, projectCounts } from '@/lib/projects-data'
import { skillGroups, TechLogo, TechStackMarquee } from '@/components/tech-stack-marquee'
import { OWNER, WEB3FORMS_KEY } from '@/lib/site-config'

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

const experience = [
  { date: '02 / 2026', company: 'Freelance', role: 'Freelance Web Developer — Syndik', location: 'Remote', detail: 'Designed and developed a modern website for Syndik, a property management service provider. Delivered a responsive, mobile-first interface with structured service pages, conversion-focused contact sections, and performance and SEO improvements.' },
  { date: '11 / 2025 — Present', company: 'Freelance', role: 'Freelance Full-Stack Developer — Club Rendement+', location: 'Remote', detail: 'Designed and developed a real-estate investment platform focused on rental investment opportunities in Tunisia. Built investor-facing pages, profiles, investment journals, and community features; implemented backend functionality for user roles, lead management, and administration; configured production infrastructure with Linux VPS, Nginx, SSL, and reverse proxy; and automated property-data collection and scraping workflows.' },
  { date: '12 / 2025', company: 'Freelance', role: 'Freelance Full-Stack Developer — Advanced Implant Services (AIS)', location: 'Remote', detail: 'Designed and developed the official website for AIS, the exclusive representative of OSSTEM Implant in Tunisia. Created a professional digital presence for a specialized dental and medical equipment business, including a product catalog covering implants, digital solutions, and equipment, integrated technical and scientific product information, and designed product discovery, quotation, and contact workflows.' },
  { date: '02 / 2025 — 06 / 2025', company: 'Laghazala du Désert', role: 'Full-Stack Developer — Graduation Project (PFE)', location: 'Gabes, Tunisia', detail: 'Developed a digital platform for managing and discovering eco-friendly hiking and tourism experiences across Tunisia. Built an interactive tourism platform with Leaflet.js maps, weather-based filtering, reservation functionality, dedicated interfaces for guides and local artisans, and authentication and backend services using JWT and REST APIs.' },
  { date: '07 / 2024 — 08 / 2024', company: 'Tunisian Chemical Group', role: 'Web Developer Intern — GCT', location: 'Tunisia', detail: 'Contributed to the development of an internal tool designed to simplify data processing and XML generation. Developed an XML generation tool using Excel files, web forms, and SQL queries, built interfaces for data entry and automated XML conversion, and collaborated with the team on interface design, usability improvements, and streamlined data-entry workflows.' },
]

const education = [
  { years: '2022 — 2025', name: "Bachelor's Degree in Business Information Systems", place: 'Higher School of Applied Sciences and Technology (ESSAT) · Gabes, Tunisia', detail: 'Graduated with distinction, specializing in Business Information Systems, with a strong focus on software development and information systems.' },
  { years: '2021 — 2022', name: 'Scientific Baccalaureate', place: 'Abou Loubaba-Gabès High School · Gabes, Tunisia', detail: 'Completed scientific track with focus on mathematics and sciences.' },
]

const certifications = [
  'Generative AI & Prompt Engineering for Enhanced Professional Productivity — Abdulla Al Ghurair Foundation & Fondation Tunisie (2026)',
  'French Language Certification — TCF TP (B2)',
  'React Basics — Coursera',
  'Web Development with HTML, CSS & JavaScript — Coursera',
  'Introduction to Java — Coursera',
  'User Interface & User Experience Design — Coursera',
  'Soft Skills — We Youth Organization',
  'Google Developer Groups — DevFest',
]

const socialLinks = [
  { label: 'GitHub',   href: OWNER.github,   external: true },
  { label: 'LinkedIn', href: OWNER.linkedin, external: true },
  { label: 'Upwork',   href: OWNER.upwork,   external: true },
]

/* ─────────────────────────── component ───────────────────────── */

export function Portfolio() {
  const [introVisible,  setIntroVisible]  = useState(true)
  const [introLeaving,  setIntroLeaving]  = useState(false)
  const [menuOpen,      setMenuOpen]      = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const [activeSkill,   setActiveSkill]   = useState(0)
  const [skillAnim,     setSkillAnim]     = useState(false)
  const [projectFilter, setProjectFilter] = useState<'All' | 'Web' | 'Mobile' | 'Desktop'>('All')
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
    const els = document.querySelectorAll('.reveal')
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
  }, [])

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

    const controller = new AbortController()
    const timeoutId = window.setTimeout(() => controller.abort(), 8000)

    try {
      let res: Response

      if (WEB3FORMS_KEY) {
        const payload = new FormData()
        payload.append('access_key', WEB3FORMS_KEY)
        payload.append('name', name)
        payload.append('email', email)
        payload.append('subject', `[Portfolio] ${subject}`)
        payload.append('message', message)
        payload.append('from_name', `${name} (Portfolio)`)
        payload.append('replyto', email)

        res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          body: payload,
          signal: controller.signal,
        })
      } else {
        const endpoint =
          process.env.NEXT_PUBLIC_CONTACT_ENDPOINT ||
          `https://formsubmit.co/ajax/${OWNER.email}`
        const payload = new FormData()
        payload.append('name', name)
        payload.append('email', email)
        payload.append('subject', subject)
        payload.append('message', message)
        payload.append('_subject', `[Portfolio] ${subject}`)
        payload.append('_replyto', email)
        payload.append('_template', 'table')

        res = await fetch(endpoint, {
          method: 'POST',
          headers: { Accept: 'application/json' },
          body: payload,
          signal: controller.signal,
        })
      }

      const data = await res.json().catch(() => ({}))
      if (!res.ok || data.success === false || data.success === 'false') {
        throw new Error(typeof data.message === 'string' ? data.message : 'Mail service unavailable')
      }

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
    } finally {
      window.clearTimeout(timeoutId)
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
          <button className="skip-intro" onClick={dismissIntro}>Skip intro</button>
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
            {[['About','about'],['Experience','experience'],['Projects','projects'],['Skills','skills'],['Education','education'],['Contact','contact']].map(([label, id]) => (
              <a className={activeSection === id ? 'active' : ''} href={`#${id}`} key={id} onClick={() => setMenuOpen(false)}>{label}</a>
            ))}
            <a className="nav-hire" href="#contact" onClick={() => setMenuOpen(false)}>Hire me <ArrowUpRight aria-hidden="true" /></a>
          </nav>
        </div>
      </header>

      <main id="main-content">
        {/* ── Hero ── */}
        <section className="hero" id="home">
          <div className="wrap hero-topline">
            <span>PORTFOLIO · 2026</span>
            <span className="availability"><i />Available for freelance projects</span>
          </div>
          <div className="wrap hero-main">
            <p className="eyebrow">Hi, my name is</p>
            <h1>
              <span>Mohamed</span>
              <span className="hero-line-two">Amine</span>
              <span className="hero-line-three highlight">Nasfi<span className="hero-period">.</span></span>
            </h1>
            <div className="hero-bottom">
              <p>I&apos;m a Full-Stack Developer specializing in building modern web platforms and cross-platform mobile applications. I transform ideas into functional, scalable, and user-friendly digital products — combining clean architecture, intuitive interfaces, and reliable backend systems.</p>
              <div className="hero-actions">
                <a className="button" href="#contact">Get in touch <ArrowUpRight aria-hidden="true" /></a>
                <a className="text-link" href="#projects">Explore my work <ArrowDown aria-hidden="true" /></a>
              </div>
            </div>
          </div>
          <div className="wrap hero-foot">
            <span>Tunisia</span>
            <span>Scroll to explore <ArrowDown aria-hidden="true" /></span>
          </div>
        </section>

        {/* ── Stats band (animated) ── */}
        <section className="stats-band" aria-label="Portfolio highlights" ref={statsRef}>
          <div className="wrap stats-grid">
            <div className={`stat${statsActive ? ' stat--animated' : ''}`} style={{ '--delay': '0s' } as React.CSSProperties}>
              <strong className="stat-num">
                {String(clients).padStart(2, '0')}<span>+</span>
              </strong>
              <span>Clients</span>
            </div>
            <div className={`stat${statsActive ? ' stat--animated' : ''}`} style={{ '--delay': '0.15s' } as React.CSSProperties}>
              <strong className="stat-num">
                {String(projectStat).padStart(2, '0')}<span>+</span>
              </strong>
              <span>Projects</span>
            </div>
            <div className={`stat${statsActive ? ' stat--animated' : ''}`} style={{ '--delay': '0.3s' } as React.CSSProperties}>
              <strong className="stat-num">
                {satisfaction}<span>%</span>
              </strong>
              <span>Client satisfaction</span>
            </div>
            <p className={`stats-note${statsActive ? ' stats-note--animated' : ''}`}>
              Engineering digital products<br />from concept to production.
            </p>
          </div>
        </section>

        {/* ── About ── */}
        <section className="section" id="about">
          <div className="wrap section-grid">
            <SectionHeading number="01" title="About me" />
            <div className="about-content">
              <p className="section-lead reveal">Developer by craft. Business-minded by education.</p>
              <p className="reveal">Hello! I&apos;m Mohamed Amine, a Full-Stack Developer with a Bachelor&apos;s degree in Business Information Systems. My background combines software development with an understanding of business processes, allowing me to approach technical challenges from both engineering and business perspectives.</p>
              <p className="reveal" style={{ '--reveal-delay': '.08s' } as React.CSSProperties}>I specialize in developing end-to-end digital solutions — from responsive web interfaces and backend architectures to database management, API integrations, and mobile applications. Throughout my academic journey and freelance experience, I&apos;ve worked on projects ranging from business platforms and SaaS applications to real-estate investment solutions and mobile applications.</p>
              <p className="reveal" style={{ '--reveal-delay': '.16s' } as React.CSSProperties}>I&apos;m passionate about solving real-world problems through technology, writing maintainable code, and continuously exploring new tools and development practices. I&apos;m currently seeking opportunities to contribute to ambitious projects and grow within a collaborative technical environment.</p>
              <div className="about-bottom reveal" style={{ '--reveal-delay': '.24s' } as React.CSSProperties}>
                <h3>Key technologies</h3>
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
            <SectionHeading number="02" title="Experience" />
            <div className="experience-list">
              {experience.map((job, i) => (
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
              <SectionHeading number="03" title="All projects" />
              <a className="text-link all-projects" href="#contact">
                Discuss a project <ArrowUpRight aria-hidden="true" />
              </a>
            </div>
            <div className="project-summary">
              <span>{projectCounts.All} projects</span>
              <span>{projectCounts.Web} web · {projectCounts.Mobile} mobile · {projectCounts.Desktop} desktop</span>
            </div>
            <div className="project-filters" role="group" aria-label="Filter projects">
              {(['All', 'Web', 'Mobile', 'Desktop'] as const).map((filter) => (
                <button className={projectFilter === filter ? 'selected' : ''} onClick={() => setProjectFilter(filter)} key={filter} aria-pressed={projectFilter === filter}>
                  {filter}<span>{projectCounts[filter]}</span>
                </button>
              ))}
            </div>

            <div className="project-grid">
              {visibleProjects.map((project, i) => (
                <Link
                  href={`/projects/${project.slug}`}
                  key={project.number}
                  className="project-card-link"
                  aria-label={`View details for ${project.subtitle}`}
                  style={{ '--card-delay': `${i * 0.07}s` } as React.CSSProperties}
                >
                  <article className={`project-card ${project.color} project-card--reveal`}>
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

            {/* ── Show more / less ── */}
            {hasMore && (
              <div className="projects-toggle-row">
                <button
                  className="projects-toggle-btn"
                  onClick={() => setShowAll((v) => !v)}
                  aria-expanded={showAll}
                >
                  {showAll ? (
                    <>Show less<ChevronDown style={{ transform: 'rotate(180deg)' }} aria-hidden="true" /></>
                  ) : (
                    <>Show all {filtered.length} projects<ChevronDown aria-hidden="true" /></>
                  )}
                </button>
                <span className="projects-toggle-hint">
                  {showAll ? `Showing all ${filtered.length}` : `Showing ${previewCount} of ${filtered.length}`}
                </span>
              </div>
            )}

            <p className="project-disclaimer">Portfolio projects · Freelance &amp; personal work — get in touch for details.</p>
          </div>
        </section>

        {/* ── Skills ── */}
        <section className="section skills-section" id="skills">
          <div className="wrap section-grid">
            <SectionHeading number="04" title="Skills & tech" />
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
                    {group.title}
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
                <p>{skillGroups[activeSkill].note}</p>
                <TechStackMarquee
                  items={skillGroups[activeSkill].items}
                  label={skillGroups[activeSkill].title}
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

        {/* ── Education ── */}
        <section className="section education-section" id="education">
          <div className="wrap section-grid">
            <SectionHeading number="05" title="Education" />
            <div className="education-content">
              <div className="education-list">
                {education.map((item, i) => (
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
                <h3>Certifications & training</h3>
                <ul>
                  {certifications.map((item) => (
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
            <SectionHeading number="06" title="Get in touch" />
            <div className="contact-content">
              <p className="section-lead reveal">Let&apos;s build something meaningful.</p>
              <p className="contact-copy reveal" style={{ '--reveal-delay': '.08s' } as React.CSSProperties}>I&apos;m currently open to new professional opportunities, freelance collaborations, and interesting development projects. Whether you&apos;re looking to develop a web platform, build a mobile application, or bring a digital idea to life, I&apos;d be happy to discuss how I can contribute.</p>
              <form className="contact-form" onSubmit={submitContact}>
                <label>Name <span>*</span><input name="name" autoComplete="name" required placeholder="Your name" /></label>
                <label>Email <span>*</span><input name="email" type="email" autoComplete="email" required placeholder="you@example.com" /></label>
                <label className="form-wide">Subject<input name="subject" placeholder="What would you like to discuss?" /></label>
                <label className="form-wide">Message <span>*</span><textarea name="message" required rows={4} placeholder="Tell me a little about your project..." /></label>
                <div className="form-wide contact-form-actions">
                  <button className="button" type="submit" disabled={formState === 'sending'}>
                    {formState === 'sending' ? 'Sending message…' : 'Send message'} <ArrowUpRight aria-hidden="true" />
                  </button>
                  {formState === 'sent' && (
                    <p className="contact-status contact-status--ok" role="status">
                      <Check aria-hidden="true" />
                      Message sent to {OWNER.email}! I&apos;ll get back to you soon.
                    </p>
                  )}
                  {formState === 'error' && (
                    <p className="contact-status contact-status--err" role="alert">
                      {formError || 'Could not send automatically.'}{' '}
                      <a href={fallbackMailto}>Open your email app instead</a>.
                    </p>
                  )}
                </div>
              </form>
              <div className="contact-details reveal" style={{ '--reveal-delay': '.15s' } as React.CSSProperties}>
                <div className="contact-detail-card">
                  <a href={`mailto:${OWNER.email}`} className="contact-detail-main" title={OWNER.email}>
                    <Mail aria-hidden="true" />
                    <span className="contact-detail-text"><small>Email</small><strong>{OWNER.email}</strong></span>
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
                    <span className="contact-detail-text"><small>Phone</small><strong>{OWNER.phone}</strong></span>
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
                  <span className="contact-detail-text"><small>Location</small><strong>{OWNER.location}</strong></span>
                </div>
              </div>
              <div className="social-row">
                <span>Connect with me</span>
                {socialLinks.map((link) => (
                  <a href={link.href} target="_blank" rel="noopener noreferrer" key={link.label}>
                    {link.label}<ArrowUpRight aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── Availability CTA ── */}
        <section className="availability-band">
          <div className="wrap availability-inner reveal">
            <div>
              <span className="availability-label"><i />Available for freelance projects</span>
              <h2>Have an idea?<br /><span>Let&apos;s turn it into reality.</span></h2>
              <p>Full-Stack Development · Web Applications · Mobile Applications · API Development</p>
            </div>
            <a className="availability-cta" href={OWNER.upwork} target="_blank" rel="noopener noreferrer">
              Hire me on Upwork <ArrowUpRight aria-hidden="true" />
            </a>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="wrap footer-inner">
          <a className="logo" href="#home">MA<span>.</span></a>
          <span>Full-Stack Development · Web &amp; Mobile Applications</span>
          <span>© 2026 Mohamed Amine Nasfi. All rights reserved.</span>
          <a href="#home" aria-label="Back to top">Back to top ↑</a>
        </div>
      </footer>
    </>
  )
}

function SectionHeading({ number, title }: { number: string; title: string }) {
  return (
    <div className="section-heading reveal">
      <span>{number} / 06</span>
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
