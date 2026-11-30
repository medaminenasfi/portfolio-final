'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowDownRight, ArrowUpRight, Check, Mail, MapPin, Menu, Phone, X } from 'lucide-react'

const projects = [
  {
    name: 'ApplyFlow',
    subtitle: 'Job Application Tracker + Chrome Autofill',
    kind: 'Web',
    number: '01',
    description: 'A full-stack job search assistant with Kanban application tracking, profile and multi-CV management, reusable Answer Vault snippets, and a Manifest V3 Chrome Extension for job-form autofill. Built with Next.js, NestJS, MongoDB, and a Stripe-ready freemium model.',
    technologies: ['Next.js', 'NestJS', 'TypeScript', 'MongoDB', 'Tailwind CSS', 'Chrome Extension', 'Stripe', 'JWT'],
    color: 'butter',
  },
  {
    name: 'Eventify',
    subtitle: 'Full-Stack Event Booking Platform',
    kind: 'Web',
    number: '02',
    description: 'A full-stack event booking platform for browsing events, purchasing tickets securely, receiving email and SMS notifications, and managing profiles. Includes a React admin dashboard for event management, user administration, and analytics, powered by a Node.js REST API with PostgreSQL.',
    technologies: ['React', 'Node.js', 'Express.js', 'PostgreSQL', 'REST API'],
    color: 'blue',
  },
  {
    name: 'Eventify',
    subtitle: 'Cross-Platform Mobile App',
    kind: 'Mobile',
    number: '03',
    description: 'A cross-platform Flutter app connected to the Eventify REST API. Users can discover events, select tickets, use secure Stripe checkout, and manage bookings through the same backend as the web admin dashboard.',
    technologies: ['Flutter', 'Dart', 'REST API', 'Stripe'],
    color: 'coral',
  },
  {
    name: 'Rental',
    subtitle: 'Rental Management System — Desktop Application',
    kind: 'Desktop',
    number: '04',
    description: 'An offline-first Windows application for managing bed and equipment rentals. Administrators manage products, tenants, monthly and yearly contracts, payments, financial reports, and one-click SQLite backups through a French PyQt5 interface with TND currency support.',
    technologies: ['Python', 'PyQt5', 'SQLite'],
    color: 'butter',
  },
  {
    name: 'Club+',
    subtitle: 'Club Rendement+ — Real Estate Investment Platform',
    kind: 'Web',
    number: '05',
    description: 'A scalable real-estate investment platform connecting investors with high-return rental opportunities in Tunisia. Features investor onboarding, dynamic forms, lead management, and an admin dashboard.',
    technologies: ['Next.js', 'React', 'Node.js'],
    color: 'blue',
  },
  {
    name: 'AIS',
    subtitle: 'Advanced Implant Services Medical Platform',
    kind: 'Web',
    number: '06',
    description: 'The official website for AIS, exclusive OSSTEM Implant representative in Tunisia. A full-stack medical platform with product catalog, quote-request system, and admin-ready architecture.',
    technologies: ['Next.js', 'React', 'Node.js'],
    color: 'coral',
  },
  {
    name: 'Real Estate',
    subtitle: 'Real Estate SaaS Landing Page',
    kind: 'Web',
    number: '07',
    description: 'A modern SaaS landing page for a real-estate management platform, focused on conversion, clean UI/UX, reusable components, and responsive design.',
    technologies: ['Next.js', 'React', 'Tailwind CSS'],
    color: 'butter',
  },
  {
    name: 'Scraper',
    subtitle: 'Universal Web Scraper — Automated Data Extraction',
    kind: 'Web',
    number: '08',
    description: 'An automated web-scraping system that extracts structured data from static and dynamic websites using a URL.',
    technologies: ['Python', 'Requests', 'BeautifulSoup'],
    color: 'blue',
  },
  {
    name: 'E-commerce',
    subtitle: 'Backend — E-commerce API',
    kind: 'Web',
    number: '09',
    description: 'A complete e-commerce backend API built with TypeScript, featuring user authentication, product management, order processing, and payment integration.',
    technologies: ['Node.js', 'TypeScript', 'MongoDB'],
    color: 'coral',
  },
  {
    name: 'Ecotourisme',
    subtitle: 'Ecotourisme TN — Eco-tourism Platform',
    kind: 'Web',
    number: '10',
    description: 'A digital platform promoting eco-tourism and sustainable travel experiences in Tunisia, with a booking system and interactive maps.',
    technologies: ['React.js', 'Node.js', 'Express.js'],
    color: 'butter',
  },
  {
    name: 'XML',
    subtitle: 'XML Generator',
    kind: 'Web',
    number: '11',
    description: 'An application that converts Excel files and SQL queries to XML, with custom schema validation and batch processing.',
    technologies: ['React.js', 'Node.js', 'Excel API'],
    color: 'blue',
  },
  {
    name: 'Glooms',
    subtitle: 'Glooms E-Commerce',
    kind: 'Web',
    number: '12',
    description: 'A modern full-stack clothing e-commerce platform for all age groups, with advanced filtering and product recommendations.',
    technologies: ['React.js', 'Node.js', 'MongoDB'],
    color: 'coral',
  },
  {
    name: 'TraduCode',
    subtitle: 'Pseudocode to Code Converter',
    kind: 'Web',
    number: '13',
    description: 'A web application that converts algorithmic pseudocode into programming code across multiple languages.',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    color: 'butter',
  },
  {
    name: 'BMI',
    subtitle: 'BMI Calculator',
    kind: 'Mobile',
    number: '14',
    description: 'A simple, elegant Body Mass Index calculator built with Flutter and Dart.',
    technologies: ['Flutter', 'Dart', 'Material Design'],
    color: 'blue',
  },
  {
    name: 'Wallet',
    subtitle: 'Digital Wallet Flutter App',
    kind: 'Mobile',
    number: '15',
    description: 'A Flutter personal-finance app with a currency converter and monthly budget simulator.',
    technologies: ['Flutter', 'Dart', 'Material Design'],
    color: 'coral',
  },
  {
    name: 'Weather',
    subtitle: 'Weather Forecast App (Ongoing)',
    kind: 'Mobile',
    number: '16',
    description: 'An in-progress Flutter app for real-time weather updates and detailed forecasts, with animated UI.',
    technologies: ['Flutter', 'Dart', 'REST API'],
    color: 'butter',
  },
]

const projectCounts = {
  All: projects.length,
  Web: projects.filter((project) => project.kind === 'Web').length,
  Mobile: projects.filter((project) => project.kind === 'Mobile').length,
  Desktop: projects.filter((project) => project.kind === 'Desktop').length,
}

const experience = [
  {
    date: '02 / 2026',
    company: 'Freelance',
    role: 'Web Developer — Syndik',
    location: 'Remote',
    detail: 'Designed and developed a modern landing page for Syndik property management services. Built a responsive, mobile-first UI with clear service highlights and contact conversion sections, plus SEO-friendly content and performance improvements for fast load times and lead generation.',
  },
  {
    date: '11 / 2025 — Present',
    company: 'Freelance',
    role: 'Full-Stack Web Developer — Club Rendement+',
    location: 'Remote',
    detail: 'Designed a real-estate investment platform for high-yield rental opportunities in Tunisia. Deployed the production stack on a VPS with Nginx reverse proxy, SSL, and automated property-data scraping; built the landing, investor profile, journal, and community, plus backend roles, leads, and admin features.',
  },
  {
    date: '12 / 2025',
    company: 'Freelance',
    role: 'Full-Stack Web Developer — Advanced Implant Services (AIS)',
    location: 'Remote',
    detail: 'Designed the official website for AIS, exclusive OSSTEM Implant representative in Tunisia. Created a high-credibility medical experience and product catalog for implants, digital solutions, and equipment; integrated scientific and technical content from OSSTEM France and designed quote, contact, and product-discovery flows.',
  },
  {
    date: '02 / 2025 — 06 / 2025',
    company: 'Laghazala du Désert',
    role: 'Full-Stack Developer — PFE Internship',
    location: 'Gabes, Tunisia',
    detail: 'Developed a web platform for managing eco-friendly hiking tours in Tunisia. Integrated Leaflet maps, weather filtering, reservations, and dedicated spaces for guides and artisans. Built with React.js, Node.js, Express.js, MongoDB, JWT, SSL, and Postman.',
  },
  {
    date: '07 / 2024 — 08 / 2024',
    company: 'Tunisian Chemical Group',
    role: 'Web Developer',
    location: 'Tunisia',
    detail: 'Created an XML generator from Excel files, web forms, and SQL queries. Developed a user-friendly interface for data entry and XML conversion, and collaborated with the design team on UI/UX improvements.',
  },
]

const skillGroups = [
  { title: 'Frontend', note: 'Building beautiful, interactive user interfaces.', items: ['HTML5', 'CSS3', 'JavaScript', 'TypeScript', 'React', 'Next.js', 'Redux', 'Tailwind CSS', 'Bootstrap', 'Leaflet.js'] },
  { title: 'Backend', note: 'Reliable APIs and application logic.', items: ['Node.js', 'Express.js', 'NestJS', 'REST APIs'] },
  { title: 'Database', note: 'Structured data for real products.', items: ['MongoDB', 'PostgreSQL'] },
  { title: 'Mobile', note: 'Cross-platform experiences.', items: ['Flutter', 'Dart'] },
  { title: 'Tools & Design', note: 'From a clear interface to a clean delivery.', items: ['Git', 'GitHub', 'UI/UX'] },
  { title: 'DevOps & Cloud', note: 'Deployments with practical production foundations.', items: ['VPS', 'Nginx', 'SSL'] },
]

const education = [
  { years: '2022 — 2025', name: "Bachelor's degree in Business Intelligence", place: 'Higher School of Applied Sciences and Technology · Gabes, Tunisia', detail: 'Graduated with honors in Business Information Systems, specialized in full-stack development.' },
  { years: '2021 — 2022', name: 'Scientific Baccalaureate', place: 'Abou Loubaba-Gabès High School · Gabes, Tunisia', detail: 'Completed scientific track with focus on mathematics and sciences.' },
]

const certifications = [
  'French Certification — TCF TP (B2 Level)',
  'Web Development with HTML, CSS & JavaScript — Coursera',
  'Introduction to Java — Coursera',
  'User Interface & Experience Design — Coursera',
  'React Basics — Coursera',
  'Soft Skills — We Youth Organization',
  'Google Developer Groups — DevFest',
]

const socialLinks = [
  { label: 'GitHub', href: 'https://github.com/', external: true },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/', external: true },
  { label: 'Upwork', href: 'https://www.upwork.com/', external: true },
]

export function Portfolio() {
  const [introVisible, setIntroVisible] = useState(true)
  const [introLeaving, setIntroLeaving] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const [activeSkill, setActiveSkill] = useState(0)
  const [projectFilter, setProjectFilter] = useState<'All' | 'Web' | 'Mobile' | 'Desktop'>('All')
  const [formSent, setFormSent] = useState(false)
  const introDismissed = useRef(false)

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) {
      introDismissed.current = true
      setIntroVisible(false)
    }
    const onScroll = () => {
      const sections = [...document.querySelectorAll<HTMLElement>('main section[id]')]
      let current = 'home'
      sections.forEach((section) => {
        if (section.getBoundingClientRect().top < window.innerHeight * 0.42) current = section.id
      })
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

  const visibleProjects = projectFilter === 'All' ? projects : projects.filter((project) => project.kind === projectFilter)

  function submitContact(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const subject = encodeURIComponent(String(form.get('subject') || 'Portfolio enquiry'))
    const body = encodeURIComponent(`Name: ${form.get('name')}\nEmail: ${form.get('email')}\n\n${form.get('message')}`)
    window.location.href = `mailto:medaminenasfy@gmail.com?subject=${subject}&body=${body}`
    setFormSent(true)
  }

  return (
    <>
      {introVisible && (
        <div className={`intro${introLeaving ? ' leaving' : ''}`} aria-label="Introduction">
          <div className="intro-words" aria-label="Mohamed Amine Nasfi">
            {['Mohamed', 'Amine', 'Nasfi'].map((word, index) => <span className="intro-word" key={word}><span style={{ animationDelay: `${index * 0.38 + 0.1}s` }}>{word}</span></span>)}
          </div>
          <button className="skip-intro" onClick={dismissIntro}>Skip intro</button>
          <IntroTimer dismiss={dismissIntro} />
        </div>
      )}

      <header className="site-header">
        <div className="wrap header-inner">
          <a className="logo" href="#home" aria-label="Mohamed Amine Nasfi home">MA<span>.</span></a>
          <button className="menu-toggle" aria-expanded={menuOpen} aria-controls="main-navigation" onClick={() => setMenuOpen(!menuOpen)}>
            <span>{menuOpen ? 'Close' : 'Menu'}</span>{menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
          <nav className={`nav-links ${menuOpen ? 'open' : ''}`} id="main-navigation" aria-label="Main navigation">
            {[['About', 'about'], ['Experience', 'experience'], ['Projects', 'projects'], ['Skills', 'skills'], ['Education', 'education'], ['Contact', 'contact']].map(([label, id]) => (
              <a className={activeSection === id ? 'active' : ''} href={`#${id}`} key={id} onClick={() => setMenuOpen(false)}>{label}</a>
            ))}
            <a className="nav-hire" href="#contact" onClick={() => setMenuOpen(false)}>Hire me <ArrowUpRight aria-hidden="true" /></a>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="wrap hero-topline"><span>PORTFOLIO · 2026</span><span className="availability"><i /> Available for freelance projects</span></div>
          <div className="wrap hero-main">
            <p className="eyebrow">Hi, my name is</p>
            <h1><span>Mohamed</span><span className="hero-line-two">Amine</span><span className="hero-line-three highlight">Nasfi<span className="hero-period">.</span></span></h1>
            <div className="hero-bottom">
              <p>I&apos;m a full-stack developer specializing in the <span className="highlight">MERN stack</span> and <span className="highlight">Flutter</span>. Currently, I&apos;m focused on building responsive web applications and cross-platform mobile apps.</p>
              <div className="hero-actions"><a className="button" href="#contact">Get in touch <ArrowUpRight aria-hidden="true" /></a><a className="text-link" href="#projects">Explore my work <ArrowDown aria-hidden="true" /></a></div>
            </div>
          </div>
          <div className="wrap hero-foot"><span>Gabes, Tunisia</span><span>Scroll to explore <ArrowDown aria-hidden="true" /></span></div>
        </section>

        <section className="stats-band" aria-label="Portfolio highlights"><div className="wrap stats-grid">
          <div className="stat"><strong>02<span>+</span></strong><span>Clients</span></div>
          <div className="stat"><strong>04<span>+</span></strong><span>Websites</span></div>
          <div className="stat"><strong>100<span>%</span></strong><span>Client satisfaction</span></div>
          <p className="stats-note">Building thoughtful digital products<br />from first idea to launch.</p>
        </div></section>

        <section className="section" id="about"><div className="wrap section-grid">
          <SectionHeading number="01" title="About me" />
          <div className="about-content">
            <p className="section-lead">Developer by craft. Business-minded by education.</p>
            <p>Hello! I&apos;m Mohamed Amine, a passionate Full-Stack Developer with a bachelor&apos;s degree in Business Information Systems, specialized in Full-Stack Development. My journey in web development began with a deep curiosity about how websites work — a curiosity that has evolved into a focused and professional career.</p>
            <p>I specialize in building exceptional digital experiences using the MERN stack (MongoDB, Express.js, React, Node.js). I&apos;m committed to creating efficient, scalable, and user-friendly applications that address real-world challenges.</p>
            <p>I&apos;m currently seeking opportunities to contribute my skills in a dynamic professional environment — whether in front-end, back-end, or full-stack development roles.</p>
            <div className="about-bottom"><h3>Key technologies</h3><div className="tech-chips">{['JavaScript (ES6+)', 'Next.js', 'Node.js', 'MongoDB', 'Express.js', 'TypeScript', 'Tailwind CSS', 'Git & GitHub'].map((tech) => <span key={tech}>{tech}</span>)}</div></div>
          </div>
        </div></section>

        <section className="section experience-section" id="experience"><div className="wrap section-grid">
          <SectionHeading number="02" title="Experience" />
          <div className="experience-list">{experience.map((job) => <article className="experience-card" key={job.role}>
            <div className="experience-meta"><span>{job.date}</span><span className="remote">{job.location}</span></div>
            <div><p className="company-name">{job.company}</p><h3>{job.role}</h3><p className="experience-detail">{job.detail}</p></div>
            <ArrowDownRight className="experience-arrow" aria-hidden="true" />
          </article>)}</div>
        </div></section>

        <section className="section projects-section" id="projects"><div className="wrap">
          <div className="projects-heading"><SectionHeading number="03" title="All projects" /><a className="text-link all-projects" href="mailto:medaminenasfy@gmail.com?subject=Portfolio%20project">Discuss a project <ArrowUpRight aria-hidden="true" /></a></div>
          <div className="project-summary"><span>{projectCounts.All} projects</span><span>{projectCounts.Web} web · {projectCounts.Mobile} mobile · {projectCounts.Desktop} desktop</span></div>
          <div className="project-filters" role="group" aria-label="Filter projects">{(['All', 'Web', 'Mobile', 'Desktop'] as const).map((filter) => <button className={projectFilter === filter ? 'selected' : ''} onClick={() => setProjectFilter(filter)} key={filter} aria-pressed={projectFilter === filter}>{filter}<span>{projectCounts[filter]}</span></button>)}</div>
          <div className="project-grid">{visibleProjects.map((project) => <article className={`project-card ${project.color}`} key={project.number}>
            <div className="project-art"><span className="project-number">{project.number} / {String(projects.length).padStart(2, '0')}</span><span className="project-art-title">{project.name}<i>.</i></span><div className="project-art-lines"><span /><span /><span /></div><span className="project-art-kind">{project.kind} development</span></div>
            <div className="project-card-info"><div className="project-title-row"><div><span className="project-kind">{project.kind}</span><h3>{project.subtitle}</h3></div><span className="project-open" aria-hidden="true"><ArrowUpRight /></span></div><p>{project.description}</p><div className="project-tags">{project.technologies.map((technology) => <span key={technology}>{technology}</span>)}</div></div>
          </article>)}</div>
          <p className="project-disclaimer">All 16 projects are listed here. Get in touch for a walkthrough or more technical details.</p>
        </div></section>

        <section className="section skills-section" id="skills"><div className="wrap section-grid">
          <SectionHeading number="04" title="Skills & tech" />
          <div className="skills-content"><div className="skill-tabs" role="tablist" aria-label="Skill categories">{skillGroups.map((group, index) => <button role="tab" aria-selected={activeSkill === index} aria-controls="skill-panel" id={`skill-tab-${index}`} className={activeSkill === index ? 'selected' : ''} onClick={() => setActiveSkill(index)} key={group.title}>{group.title}</button>)}</div>
            <div className="skill-panel" id="skill-panel" role="tabpanel" aria-labelledby={`skill-tab-${activeSkill}`}><p>{skillGroups[activeSkill].note}</p><div className="skill-list">{skillGroups[activeSkill].items.map((skill, index) => <div className="skill-item" key={skill}><span>{String(index + 1).padStart(2, '0')}</span><strong>{skill}</strong><Check aria-hidden="true" /></div>)}</div></div>
          </div>
        </div></section>

        <section className="section education-section" id="education"><div className="wrap section-grid">
          <SectionHeading number="05" title="Education" />
          <div className="education-content"><div className="education-list">{education.map((item) => <article className="education-card" key={item.name}><span className="education-years">{item.years}</span><div><h3>{item.name}</h3><p className="education-place">{item.place}</p><p>{item.detail}</p></div></article>)}</div>
            <div className="certifications"><h3>Certifications & training</h3><ul>{certifications.map((item) => <li key={item}><Check aria-hidden="true" />{item}</li>)}</ul></div>
          </div>
        </div></section>

        <section className="section contact-section" id="contact"><div className="wrap section-grid">
          <SectionHeading number="06" title="Get in touch" />
          <div className="contact-content"><p className="section-lead">Open to new opportunities and good conversations.</p><p className="contact-copy">I&apos;m currently looking for new opportunities. Whether you have a question or just want to say hi, I&apos;ll try my best to get back to you!</p>
            <form className="contact-form" onSubmit={submitContact}>
              <label>Name <span>*</span><input name="name" autoComplete="name" required placeholder="Your name" /></label>
              <label>Email <span>*</span><input name="email" type="email" autoComplete="email" required placeholder="you@example.com" /></label>
              <label className="form-wide">Subject<input name="subject" placeholder="What would you like to discuss?" /></label>
              <label className="form-wide">Message <span>*</span><textarea name="message" required rows={4} placeholder="Tell me a little about your project..." /></label>
              <button className="button form-wide" type="submit">{formSent ? 'Opening your email app…' : 'Send message'} <ArrowUpRight aria-hidden="true" /></button>
            </form>
            <div className="contact-details">
              <a href="mailto:medaminenasfy@gmail.com"><Mail aria-hidden="true" /><span><small>Email</small>medaminenasfy@gmail.com</span><ArrowUpRight aria-hidden="true" /></a>
              <a href="tel:+21627711810"><Phone aria-hidden="true" /><span><small>Phone</small>+216 27 711 810</span><ArrowUpRight aria-hidden="true" /></a>
              <div><MapPin aria-hidden="true" /><span><small>Location</small>Gabes, Tunisia</span></div>
            </div>
            <div className="social-row"><span>Connect with me</span>{socialLinks.map((link) => <a href={link.href} target="_blank" rel="noopener noreferrer" key={link.label}>{link.label}<ArrowUpRight aria-hidden="true" /></a>)}</div>
          </div>
        </div></section>

        <section className="availability-band"><div className="wrap availability-inner"><div><span className="availability-label"><i /> Available for freelance projects</span><h2>Have an idea?<br /><span>Let&apos;s make it real.</span></h2><p>MERN stack · Next.js · Node.js · Express.js · Flutter</p></div><a className="availability-cta" href="mailto:medaminenasfy@gmail.com?subject=Let%27s%20work%20together">Hire me on Upwork <ArrowUpRight aria-hidden="true" /></a></div></section>
      </main>

      <footer className="site-footer"><div className="wrap footer-inner"><a className="logo" href="#home">MA<span>.</span></a><span>Full-Stack Development · MERN Stack</span><span>© 2026 Mohamed Amine Nasfi. All rights reserved.</span><a href="#home" aria-label="Back to top">Back to top ↑</a></div></footer>
    </>
  )
}

function SectionHeading({ number, title }: { number: string; title: string }) {
  return <div className="section-heading"><span>{number} / 06</span><h2>{title}</h2></div>
}

function IntroTimer({ dismiss }: { dismiss: () => void }) {
  useEffect(() => {
    const timer = window.setTimeout(dismiss, 2600)
    return () => window.clearTimeout(timer)
  }, [dismiss])
  return null
}
