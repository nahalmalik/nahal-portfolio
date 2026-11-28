import { useCallback, useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import {
  ArrowUpRight, Check, Copy, ExternalLink, Menu, X, GitBranch,
  ChevronRight, Circle
} from 'lucide-react'

const navItems = ['Home', 'About', 'Skills', 'Projects', 'Experience', 'Contact']

const projects = [
  {
    name: 'Mentor Craft',
    category: 'Full-stack mentoring platform',
    description: 'A course and mentoring platform built with a React frontend and Django/Firebase integration.',
    stack: ['React', 'Django', 'Firebase'],
    image: '/images/projects/mentor-craft/main.PNG',
    gallery: [
      '/images/projects/mentor-craft/main.PNG',
      '/images/projects/mentor-craft/dashboard.PNG',
      '/images/projects/mentor-craft/feature-2.PNG',
      '/images/projects/mentor-craft/feature-3.PNG',
    ],
  },
  {
    name: 'ShopLite',
    category: 'Cloud / Full-stack',
    description: 'A containerized commerce platform deployed on AWS with a multi-service application stack.',
    stack: ['React', 'Docker', 'Node.js', 'Go', 'Java', 'Spring Boot', 'PostgreSQL', 'AWS EC2', 'Linux', 'Nginx'],
    image: '/images/projects/shoplite.jpeg',
    github: 'https://github.com/nahalmalik/shoplite',
    live: 'https://shoptrix.duckdns.org/',
  },
  {
    name: 'ShipIt Falcon',
    category: 'Infrastructure',
    description: 'A collaborative DevOps team project focused on Linux deployment and verification.',
    stack: ['AWS EC2', 'Ubuntu', 'GitHub Actions', 'Bash', 'Nginx'],
    image: '/images/projects/shipit-falcon.jpeg',
    github: 'https://github.com/nahalmalik/shipit-falcon-showcase',
    live: 'https://devopwarriors.duckdns.org/',
  },
  {
    name: 'Invoice / Quotation System',
    category: 'Business web application',
    description: 'A web-based system for managing invoices and quotations with a React and Django stack.',
    stack: ['React', 'Django', 'REST APIs'],
    image: '/images/projects/invoice-system.PNG',
  },
  {
    name: 'Meeting Calendar',
    category: 'Scheduling application',
    description: 'A calendar interface for selecting consultation types, dates, and times.',
    stack: [],
    image: '/images/projects/meeting-calendar.PNG',
  },
]

const websiteProjects = [
  { name: 'Laleen Beauty', description: 'Responsive website development and customization.' },
  { name: 'ZB Consultant' },
  { name: 'Desire of Good' },
]

const timtimProject = {
  name: 'TimTim Accessories',
  category: 'WordPress / E-commerce',
  description: 'A freelance WordPress e-commerce website project.',
  stack: ['WordPress', 'WooCommerce'],
  image: '/images/projects/timtim.jpeg',
}

const wsspProject = {
  name: 'WSSP',
  category: 'Project details to be added',
  gallery: [
    '/images/projects/wssp/0.PNG',
    '/images/projects/wssp/0.1.PNG',
    '/images/projects/wssp/1.PNG',
  ],
}

const allProjects = [...projects, timtimProject, wsspProject, ...websiteProjects]
const featuredProjectNames = new Set([
  'Mentor Craft',
  'ShopLite',
  'Invoice / Quotation System',
  'TimTim Accessories',
])
const featuredProjects = allProjects.filter((project) => featuredProjectNames.has(project.name))
const remainingProjects = allProjects.filter((project) => !featuredProjectNames.has(project.name))

const technologyRows = [
  [
    ['JS', 'JavaScript'], ['R', 'React'], ['Py', 'Python'], ['Dj', 'Django'],
    ['N', 'Node.js'], ['Go', 'Go'], ['Jv', 'Java'], ['Sp', 'Spring Boot'],
    ['DB', 'PostgreSQL'], ['Fb', 'Firebase'], ['</>', 'REST APIs'], ['5', 'HTML5'], ['3', 'CSS3'],
  ],
  [
    ['Lx', 'Linux'], ['Ub', 'Ubuntu'], ['Dk', 'Docker'], ['AWS', 'AWS EC2'],
    ['Ng', 'Nginx'], ['GH', 'GitHub'], ['CI', 'GitHub Actions'], ['Git', 'Git'],
    ['Sh', 'SSH'], ['$ _', 'Bash'], ['WP', 'WordPress'], ['Wc', 'WooCommerce'],
    ['J', 'Jira'], ['VS', 'VS Code'],
  ],
]

function Reveal({ children, className = '' }) {
  const reduceMotion = useReducedMotion()
  return (
    <motion.div
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y: 26 }}
      whileInView={reduceMotion ? {} : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

function Screenshot({ src, alt, className = '' }) {
  const [unavailable, setUnavailable] = useState(false)

  if (unavailable) {
    return <div className={`screenshot-placeholder ${className}`} role="img" aria-label={`${alt} screenshot will appear here when added`}><span>SCREENSHOT SLOT</span><strong>{alt}</strong></div>
  }

  return <img className={`screenshot-image ${className}`} src={src} alt={alt} loading="lazy" onError={() => setUnavailable(true)} />
}

function ProjectLinks({ project }) {
  return (
    <div className="project-actions">
      {project.github && <a href={project.github} target="_blank" rel="noreferrer"><GitBranch /> GitHub <ArrowUpRight /></a>}
      {project.live && <a className="live" href={project.live} target="_blank" rel="noreferrer"><ExternalLink /> Live demo <ArrowUpRight /></a>}
    </div>
  )
}

function TechnologyMarquee() {
  return (
    <div className="technology-marquee" aria-label="Technology stack">
      {technologyRows.map((row, index) => (
        <div className={`ticker-lane ${index === 1 ? 'ticker-reverse' : ''}`} key={index}>
          <div className="ticker-track">
            {[0, 1].map((copy) => (
              <div className="ticker-set" key={copy} aria-hidden={copy === 1}>
                {row.map(([mark, name]) => (
                  <span className="ticker-item" key={name}>
                    <span className="ticker-mark" aria-hidden="true">{mark}</span>
                    <span>{name}</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

function ProjectPreview({ project, onDetails, className = '' }) {
  const image = project.image || project.gallery?.[0]

  return (
    <div className={`project-preview ${className}`}>
      {image ? (
        <Screenshot src={image} alt="" className="project-preview-image" />
      ) : (
        <div className="project-preview-type" aria-hidden="true">
          <span>WEB EXPERIENCE</span>
          <strong>{project.name}</strong>
        </div>
      )}
      <div className="project-preview-shade" />
      <div className="project-preview-copy">
        <span className="project-preview-category">{project.category || 'WordPress website'}</span>
        <h3>{project.name}</h3>
        <p>{project.description || 'Project details have not been provided yet.'}</p>
        <div className="project-preview-meta">
          {project.stack?.slice(0, 4).map((technology) => <span key={technology}>{technology}</span>)}
        </div>
        <button type="button" className="project-preview-link" onClick={() => onDetails(project)}>
          See details <ArrowUpRight />
        </button>
      </div>
    </div>
  )
}

function ProjectDetailModal({ project, onClose }) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [closing, setClosing] = useState(false)
  const closeTimer = useRef(null)
  const isClosing = useRef(false)
  const gallery = project.gallery?.length ? project.gallery : project.image ? [project.image] : []
  const handleClose = useCallback(() => {
    if (isClosing.current) return
    isClosing.current = true
    setClosing(true)
    closeTimer.current = window.setTimeout(onClose, 180)
  }, [onClose])

  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') handleClose()
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => {
      window.clearTimeout(closeTimer.current)
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', closeOnEscape)
    }
  }, [handleClose])

  return (
    <motion.div
      className={`project-modal-backdrop ${closing ? 'closing' : ''}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: closing ? 0 : 1 }}
      transition={{ duration: .18 }}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) handleClose()
      }}
    >
      <motion.section
        className="project-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        initial={{ opacity: 0, y: 24, scale: .985 }}
        animate={closing ? { opacity: 0, y: 18, scale: .99 } : { opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: .24, ease: 'easeOut' }}
      >
        <header className="project-modal-header">
          <span>PROJECT / {project.category || 'WORDPRESS WEBSITE'}</span>
          <button type="button" onClick={handleClose} aria-label="Close project details"><X /></button>
        </header>
        <div className="project-modal-scroll">
          {gallery.length > 0 && (
            <div className="project-modal-gallery">
              <div className="project-modal-main-image">
                <Screenshot src={gallery[activeIndex]} alt={`${project.name} screenshot ${activeIndex + 1}`} />
                {gallery.length > 1 && <span>{String(activeIndex + 1).padStart(2, '0')} / {String(gallery.length).padStart(2, '0')}</span>}
              </div>
              {gallery.length > 1 && (
                <div className="project-modal-thumbnails" aria-label={`${project.name} screenshot gallery`}>
                  {gallery.map((image, index) => (
                    <button
                      type="button"
                      key={image}
                      className={index === activeIndex ? 'active' : ''}
                      aria-label={`Show ${project.name} screenshot ${index + 1}`}
                      aria-pressed={index === activeIndex}
                      onClick={() => setActiveIndex(index)}
                    >
                      <Screenshot src={image} alt="" />
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
          <div className={`project-modal-content ${gallery.length ? '' : 'text-only'}`}>
            <div>
              <span className="project-modal-category">{project.category || 'WordPress website'}</span>
              <h2 id="project-modal-title">{project.name}</h2>
            </div>
            <div className="project-modal-overview">
              <span>OVERVIEW</span>
              <p>{project.description || 'Project information has not been provided yet.'}</p>
              {project.stack?.length > 0 && (
                <div className="project-modal-tech">
                  <span>TECHNOLOGIES</span>
                  <p>{project.stack.join(' / ')}</p>
                </div>
              )}
              {(project.github || project.live) && <ProjectLinks project={project} />}
            </div>
          </div>
        </div>
      </motion.section>
    </motion.div>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('Home')
  const [copied, setCopied] = useState(false)
  const [formStatus, setFormStatus] = useState('')
  const [allProjectsOpen, setAllProjectsOpen] = useState(false)
  const [activeProject, setActiveProject] = useState(null)
  const [shipitProject, meetingProject, archivedWsspProject, ...archivedWebsites] = remainingProjects
  const closeProject = useCallback(() => setActiveProject(null), [])

  useEffect(() => {
    const sections = navItems.map((item) => document.getElementById(item.toLowerCase().replaceAll(' ', '-'))).filter(Boolean)
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const match = navItems.find((item) => item.toLowerCase().replaceAll(' ', '-') === entry.target.id)
          if (match) setActiveSection(match)
        }
      })
    }, { rootMargin: '-25% 0px -65% 0px' })
    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!menuOpen) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', closeOnEscape)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', closeOnEscape)
    }
  }, [menuOpen])

  const scrollTo = (item) => {
    document.getElementById(item.toLowerCase().replaceAll(' ', '-'))?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  const copyEmail = async () => {
    await navigator.clipboard.writeText('ADD_MY_EMAIL_HERE')
    setCopied(true)
    setTimeout(() => setCopied(false), 1600)
  }

  const submitContact = (event) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const name = data.get('name')
    const email = data.get('email')
    const subject = data.get('subject')
    const message = data.get('message')
    if (!name || !email || !subject || !message) {
      setFormStatus('Please complete every field.')
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setFormStatus('Please enter a valid email address.')
      return
    }
    setFormStatus('Opening your email client...')
    window.location.href = `mailto:ADD_MY_EMAIL_HERE?subject=${encodeURIComponent(subject)}&body=From: ${name} (${email})%0D%0A%0D%0A${encodeURIComponent(message)}`
  }

  return (
    <div className="site-shell">
      <div className="technical-backdrop" aria-hidden="true">
        <picture>
          <source media="(max-width: 820px)" srcSet="/images/engineering-atmosphere-mobile.svg" />
          <img src="/images/engineering-atmosphere.svg" alt="" />
        </picture>
      </div>
      <header className="navbar">
        <button className="brand" onClick={() => scrollTo('Home')} aria-label="Back to top">
          <span className="brand-mark">N</span>
          <span className="brand-name">NAHAL<br />BINTE IMRAN</span>
        </button>
        <nav id="desktop-navigation" className="nav-links desktop-navigation" aria-label="Primary navigation">
          {navItems.map((item) => (
            <button key={item} className={activeSection === item ? 'active' : ''} aria-current={activeSection === item ? 'page' : undefined} onClick={() => scrollTo(item)}>
              {item}
            </button>
          ))}
        </nav>
        <button className="nav-cta" onClick={() => scrollTo('Contact')}>Let’s talk <ArrowUpRight /></button>
        <button className="menu-button" type="button" aria-controls="primary-navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}>
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>
      <div
        className={`mobile-menu-overlay${menuOpen ? ' is-open' : ''}`}
        aria-hidden={!menuOpen}
        inert={!menuOpen}
        onClick={(event) => {
          if (event.target === event.currentTarget) setMenuOpen(false)
        }}
      >
        <div className="mobile-menu-header">
          <button className="brand mobile-menu-brand" onClick={() => scrollTo('Home')} aria-label="Back to top">
            <span className="brand-mark">N</span>
            <span className="brand-name">NAHAL<br />BINTE IMRAN</span>
          </button>
          <button className="mobile-menu-close" type="button" onClick={() => setMenuOpen(false)} aria-label="Close navigation menu">
            <X />
          </button>
        </div>
        <nav id="primary-navigation" className="mobile-menu-links" aria-label="Primary navigation">
          {navItems.map((item, index) => (
            <button key={item} className={activeSection === item ? 'active' : ''} aria-current={activeSection === item ? 'page' : undefined} onClick={() => scrollTo(item)}>
              <span className="mobile-menu-number">{String(index + 1).padStart(2, '0')}</span>
              <span>{item}</span>
              <ArrowUpRight aria-hidden="true" />
            </button>
          ))}
        </nav>
      </div>

      <main>
        <section id="home" className="hero">
          <div className="hero-grid">
            <motion.div className="hero-copy" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
              <div className="hero-status"><Circle /><span>Available for opportunities</span></div>
              <h1 className="hero-name"><span>NAHAL BINTE</span><strong>IMRAN<span className="blue-dot">.</span></strong></h1>
              <p className="hero-role">SOFTWARE ENGINEER <span>/</span> FULL-STACK DEVELOPER</p>
              <p className="hero-tagline">Building digital products.<br /><strong>Exploring what powers them.</strong></p>
              <p className="hero-intro">Frontend and full-stack development, with a growing focus on cloud infrastructure, DevOps and cybersecurity.</p>
              <div className="hero-actions">
                <button className="primary-action" onClick={() => scrollTo('Projects')}>View projects <ArrowUpRight /></button>
                <button className="text-action" onClick={() => scrollTo('Contact')}>Contact <ChevronRight /></button>
              </div>
              <div className="hero-social">
                <a href="https://github.com/nahalmalik" target="_blank" rel="noreferrer">GitHub ↗</a>
                <a href="https://www.linkedin.com/in/nahal-malik-795029266/" target="_blank" rel="noreferrer">LinkedIn ↗</a>
              </div>
            </motion.div>

            <motion.div className="hero-object" initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.9, delay: 0.12 }}>
              <div className="orbital orbital-one" />
              <div className="orbital orbital-two" />
              <div className="engineering-cube">
                <div className="cube-face cube-front"><span>NB</span><small>ENGINEER / 01</small></div>
                <div className="cube-face cube-side" />
                <div className="cube-face cube-top" />
              </div>
              <div className="floating-terminal">
                <div className="terminal-head"><span><i /><i /><i /></span><b>nahal.system</b></div>
                <div className="terminal-lines">
                  <p><small>$</small> whoami <span>Nahal, Software Engineer</span></p>
                  <p><small>$</small> focus <span>Cloud, DevOps & Automation</span></p>
                  <p><small>$</small> status <span className="status-live">● Building something cool</span><i /></p>
                </div>
              </div>
              <div className="coordinate coordinate-a">24.8607° N</div>
              <div className="coordinate coordinate-b">DEPLOYMENT / 01</div>
            </motion.div>
          </div>
          <div className="hero-index"><span>PORTFOLIO / 2026</span><b>01</b></div>
        </section>

        <section id="about" className="about-section">
          <Reveal className="about-layout">
            <div className="about-heading">
              <span className="section-number">01 / ABOUT</span>
              <span className="about-identity">SOFTWARE ENGINEERING / DEVOPS / CYBERSECURITY</span>
              <h2>Engineering software.<br /><em>Exploring infrastructure.</em><br />Building with security in mind.</h2>
            </div>
            <div className="about-introduction">
              <p>I’m a Software Engineer with experience in frontend development, web applications, WordPress solutions and startup projects. I’ve worked with software teams, developed solutions for private and government-sector clients, and brought projects from concept to implementation.</p>
              <p>Alongside software development, I’m actively growing my skills in DevOps, cloud infrastructure, automation and cybersecurity through hands-on projects and continuous learning. I’m interested in how software is built, deployed, secured and scaled.</p>
            </div>
            <div className="about-focus">
              <article>
                <span>01</span>
                <div><h3>Software engineering</h3><p>Frontend development, React, web applications and practical software solutions.</p></div>
              </article>
              <article>
                <span>02</span>
                <div><h3>DevOps & cloud</h3><p>Linux, Docker, AWS, CI/CD, infrastructure and deployment automation.</p></div>
              </article>
              <article>
                <span>03</span>
                <div><h3>Cybersecurity</h3><p>Security fundamentals, ethical hacking, security awareness and secure infrastructure.</p></div>
              </article>
            </div>
            <div className="technical-focus" aria-label="Current technical focus">
              <span>CURRENT TECHNICAL FOCUS</span>
              <p>Linux <i>·</i> Docker <i>·</i> AWS <i>·</i> CI/CD <i>·</i> Cloud Infrastructure <i>·</i> Cybersecurity</p>
            </div>
          </Reveal>
        </section>

        <section id="skills" className="skills-section">
          <Reveal>
            <div className="ticker-heading">
              <div><span>02 / TECH STACK</span><h2>Things I build with.</h2></div>
              <p>DEVELOPMENT / INFRASTRUCTURE / TOOLS</p>
            </div>
            <TechnologyMarquee />
          </Reveal>
        </section>

        <section id="projects" className="projects-section">
          <Reveal>
            <div className="projects-masthead">
              <div>
                <span>03 / SELECTED WORK</span>
                <h2>Selected<br /><em>work.</em></h2>
              </div>
              <p>SOFTWARE / CLOUD / WEB<br />FOUR SELECTED PROJECTS</p>
            </div>
            <div className="featured-projects">
              <article className="featured-project featured-mentor">
                <ProjectPreview project={featuredProjects[0]} onDetails={setActiveProject} />
              </article>
              <article className="featured-project featured-shoplite">
                <ProjectPreview project={featuredProjects[1]} onDetails={setActiveProject} />
              </article>
              <article className="featured-project featured-invoice">
                <ProjectPreview project={featuredProjects[2]} onDetails={setActiveProject} />
              </article>
              <article className="featured-project featured-timtim">
                <ProjectPreview project={featuredProjects[3]} onDetails={setActiveProject} />
              </article>
            </div>

            <div className="all-projects-control">
              <span>THE REMAINING COLLECTION · 06 PROJECTS</span>
              <button
                type="button"
                aria-expanded={allProjectsOpen}
                aria-controls="all-projects"
                onClick={() => setAllProjectsOpen((open) => !open)}
              >
                {allProjectsOpen ? 'Show featured only' : 'View all projects'} <ArrowUpRight />
              </button>
            </div>

            <div className="project-archive" id="all-projects" hidden={!allProjectsOpen}>
                <div className="archive-heading">
                    <div>
                      <span>05—10 / THE REMAINING WORK</span>
                      <h3>Further<br /><em>projects.</em></h3>
                    </div>
                    <p>Six more projects across infrastructure, scheduling, and the web.</p>
                  </div>
                  <div className="archive-collection">
                    <article className="archive-piece archive-shipit">
                      <ProjectPreview project={shipitProject} onDetails={setActiveProject} />
                    </article>

                    <article className="archive-piece archive-meeting">
                      <ProjectPreview project={meetingProject} onDetails={setActiveProject} />
                    </article>

                    <article className="archive-piece archive-wssp">
                      <ProjectPreview project={archivedWsspProject} onDetails={setActiveProject} />
                    </article>

                    {archivedWebsites.map((site, index) => (
                      <article className={`archive-website archive-website-${index + 1}`} key={site.name}>
                        <ProjectPreview project={site} className="website-preview" onDetails={setActiveProject} />
                      </article>
                    ))}
                  </div>
                </div>
          </Reveal>
        </section>

        <section id="experience" className="experience-section">
          <Reveal>
            <div className="experience-composition">
              <header className="experience-masthead">
                <div className="experience-section-label">
                  <span>04 / EXPERIENCE</span>
                  <span>4 ROLES / 2022 — 2026</span>
                </div>
                <h2>Where I’ve built<br /><em>and contributed.</em></h2>
                <p>From product interfaces and WordPress delivery to client work and startup teams.</p>
              </header>

              <div className="experience-field" aria-label="Professional experience">
                {[
                  {
                    period: 'November 2025 — June 2026',
                    role: 'WordPress Developer Intern',
                    organization: 'PSEB Apprenticeship Program',
                    description: 'Built custom WordPress themes and WooCommerce websites, improving responsiveness, performance and user experience.',
                  },
                  {
                    period: '2023 — 2025',
                    role: 'Frontend Developer / WordPress Developer',
                    organization: 'Deviqo Software Options Pvt. Ltd. — Peshawar',
                    description: 'Developed responsive React interfaces for private and government-sector clients.',
                    featured: true,
                  },
                  {
                    period: '2023 — 2024',
                    role: 'Web Developer Intern',
                    organization: 'YoungDev Pakistan — Remote',
                    description: 'Improved component reusability and mobile interfaces across React projects; assisted with debugging, staging and deployment.',
                  },
                  {
                    period: '2022 — 2024',
                    role: 'Frontend Development Intern',
                    organization: 'SUIT Incubation Center — Peshawar',
                    description: 'Developed web layouts and startup MVP pages using HTML/CSS and participated in design discussions and user testing.',
                  },
                ].map((experience, index) => (
                  <article className={`experience-entry experience-entry-${index + 1} ${experience.featured ? 'experience-entry-featured' : ''}`} key={experience.role}>
                    <div className="experience-entry-meta">
                      <span>0{index + 1} / EXPERIENCE</span>
                      <time>{experience.period}</time>
                    </div>
                    <h3>{experience.role}</h3>
                    <p className="experience-entry-organization">{experience.organization}</p>
                    <p className="experience-entry-description">{experience.description}</p>
                  </article>
                ))}
              </div>

              <div className="leadership-composition">
                <div className="leadership-title">
                  <span>IN PARALLEL</span>
                  <h3>Leadership<br /><em>& community.</em></h3>
                </div>
                <div className="leadership-entries">
                  {[
                    {
                      period: '2023 — 2025',
                      role: 'Regional Vice President (KPK)',
                      organization: 'Artificial Intelligence Community of Pakistan',
                      description: 'Led regional campaigns, events and workshops on AI.',
                    },
                    {
                      period: '2023 — 2024',
                      role: 'GDSC Lead',
                      organization: 'Google Developer Student Clubs — Sarhad University',
                      description: 'Conducted Web, Flutter and Cloud training sessions and bootcamps.',
                    },
                  ].map((role) => (
                    <article className="leadership-entry" key={role.role}>
                      <time>{role.period}</time>
                      <h4>{role.role}</h4>
                      <p className="leadership-organization">{role.organization}</p>
                      <p>{role.description}</p>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </section>

        <section id="contact" className="contact-section">
          <Reveal className="contact-layout">
            <div className="contact-main">
              <span>05 / CONTACT</span>
              <h2>Let’s build<br /><strong>the next thing.</strong></h2>
            </div>
            <div className="contact-details">
              <div><span>EMAIL</span><button onClick={copyEmail}>{copied ? 'Copied' : 'nahalimran2001@gmail.com'} {copied ? <Check /> : <Copy />}</button></div>
              <a href="https://github.com/nahalmalik" target="_blank" rel="noreferrer"><span>GITHUB</span><b>nahalmalik ↗</b></a>
              <a href="https://www.linkedin.com/in/nahal-malik-795029266/" target="_blank" rel="noreferrer"><span>LINKEDIN</span><b>nahal-malik ↗</b></a>
              <a href="https://www.fiverr.com/s/9dN25dx" target="_blank" rel="noreferrer"><span>FIVERR</span><b>nahal-tech ↗</b></a>
            </div>
            <form className="contact-form" onSubmit={submitContact}>
              <label><span>Name</span><input name="name" placeholder="Your name" required /></label>
              <label><span>Email</span><input name="email" type="email" placeholder="you@example.com" required /></label>
              <label className="subject"><span>Subject</span><input name="subject" placeholder="Project or opportunity" required /></label>
              <label className="message"><span>Message</span><textarea name="message" placeholder="A short introduction..." required /></label>
              <div className="form-submit"><p role="status">{formStatus}</p><button type="submit">Send message <ArrowUpRight /></button></div>
            </form>
          </Reveal>
        </section>
      </main>

      {activeProject && <ProjectDetailModal key={activeProject.name} project={activeProject} onClose={closeProject} />}

      <footer>
        <button className="brand footer-brand" onClick={() => scrollTo('Home')}><span className="brand-mark">N</span><span className="brand-name">NAHAL / 2026</span></button>
        <p>Designed & built with React.</p>
        <button onClick={() => scrollTo('Home')}>Back to top <ArrowUpRight /></button>
      </footer>
    </div>
  )
}

export default App
