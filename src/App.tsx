import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowDown, ArrowRight, ArrowUpRight, Check, Code2, ExternalLink, Github, Instagram, Linkedin, Mail, MapPin, Menu, Moon, Network, Send, Sun, UsersRound, Workflow, X } from 'lucide-react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { portfolioData, type Project, type Social, type SocialKey } from './data/portfolioData'
import { skillItemIconMap } from './data/skillIcons'
import './index.css'

gsap.registerPlugin(ScrollTrigger)

const iconMap = { github: Github, linkedin: Linkedin, instagram: Instagram, email: Mail, whatsapp: Send }
const skillIconMap = { workflow: Workflow, code: Code2, network: Network, users: UsersRound }
const navItems = [
  { label: 'Tentang', href: '#tentang' },
  { label: 'Keahlian', href: '#keahlian' },
  { label: 'Proyek', href: '#proyek' },
  { label: 'Pengalaman', href: '#pengalaman' },
]

function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => (localStorage.getItem('azam-theme') === 'dark' ? 'dark' : 'light'))
  const [filter, setFilter] = useState('Semua')
  const [menuOpen, setMenuOpen] = useState(false)
  const [notice, setNotice] = useState<string | null>(null)
  const [activeSection, setActiveSection] = useState('')
  const { personal, socials, languages, skills, projects, experiences, projectFilters } = portfolioData

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('azam-theme', theme)
  }, [theme])

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reducedMotion) return
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true, wheelMultiplier: 0.9 })
    let frame = 0
    const raf = (time: number) => { lenis.raf(time); frame = requestAnimationFrame(raf) }
    frame = requestAnimationFrame(raf)
    lenis.on('scroll', ScrollTrigger.update)
    const ctx = gsap.context(() => {
      gsap.from('.hero-animate', { opacity: 0, y: 28, duration: 0.8, stagger: 0.12, ease: 'power3.out', delay: 0.12 })
      gsap.from('.hero-visual', { opacity: 0, y: 35, scale: 0.97, duration: 1, ease: 'power3.out', delay: 0.22 })
      gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
        gsap.from(el, { opacity: 0, y: 36, duration: 0.75, ease: 'power2.out', scrollTrigger: { trigger: el, start: 'top 88%', once: true } })
      })
      gsap.utils.toArray<HTMLElement>('[data-stagger]').forEach((group) => {
        gsap.from(group.querySelectorAll('[data-stagger-item]'), { opacity: 0, y: 28, duration: 0.65, stagger: 0.1, ease: 'power2.out', scrollTrigger: { trigger: group, start: 'top 86%', once: true } })
      })
    })
    ScrollTrigger.refresh()
    return () => { ctx.revert(); cancelAnimationFrame(frame); lenis.destroy() }
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => { if (entry.isIntersecting) setActiveSection(entry.target.id) })
    }, { rootMargin: '-30% 0px -55% 0px' })
    document.querySelectorAll('section[id]').forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  const openLink = (url: string, label: string, type: 'social' | 'project' = 'social') => {
    const trimmed = url.trim()
    if (!trimmed) {
      setNotice(type === 'project' ? `Tautan ${label} untuk proyek ini belum ditambahkan. Tambahkan URL di src/data/portfolioData.ts untuk mengaktifkannya.` : `Tautan ${label} belum ditambahkan. Tambahkan URL di src/data/portfolioData.ts untuk mengaktifkannya.`)
      return
    }
    if (trimmed.startsWith('mailto:')) {
      window.location.href = trimmed
      return
    }
    window.open(trimmed, '_blank', 'noopener,noreferrer')
  }

  const openSocial = (social: Social) => openLink(social.url, social.label)
  const emailSocial = socials.find((s) => s.icon === 'email')
  const visibleProjects = filter === 'Semua' ? projects : projects.filter((project) => project.categories.includes(filter))

  return (
    <div className="site-shell">
      <div className="top-glow" aria-hidden="true" />
      <header className="site-header">
        <div className="container nav-inner">
          <a className="brand" href="#beranda" aria-label="Kembali ke beranda"><span className="brand-mark">A<span>.</span></span><span className="brand-name">AZAM<span className="brand-surname"> MUTTAQIN</span></span></a>
          <nav className="desktop-nav" aria-label="Navigasi utama">
            {navItems.map((item) => <a className={activeSection === item.href.slice(1) ? 'nav-active' : ''} key={item.label} href={item.href}>{item.label}</a>)}
          </nav>
          <div className="nav-actions">
            <motion.button whileHover={{ scale: 1.07 }} whileTap={{ scale: 0.94 }} className="theme-toggle" type="button" onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')} aria-label={theme === 'light' ? 'Aktifkan mode gelap' : 'Aktifkan mode terang'} title={theme === 'light' ? 'Mode gelap' : 'Mode terang'}>
              <AnimatePresence mode="wait" initial={false}>{theme === 'light' ? <motion.span key="moon" initial={{ rotate: -65, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 65, opacity: 0 }} transition={{ duration: 0.2 }}><Moon size={19} strokeWidth={1.8} /></motion.span> : <motion.span key="sun" initial={{ rotate: -65, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 65, opacity: 0 }} transition={{ duration: 0.2 }}><Sun size={19} strokeWidth={1.8} /></motion.span>}</AnimatePresence>
            </motion.button>
            <a className="nav-contact" href="#kontak">Mari Terhubung <ArrowUpRight size={16} /></a>
            <button className="mobile-menu-button" type="button" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Tutup menu' : 'Buka menu'}>{menuOpen ? <X size={22} /> : <Menu size={22} />}</button>
          </div>
        </div>
        <AnimatePresence>{menuOpen && <motion.nav className="mobile-nav" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.25 }} aria-label="Navigasi seluler">{navItems.map((item) => <a key={item.label} href={item.href} onClick={() => setMenuOpen(false)}>{item.label}<ArrowUpRight size={16} /></a>)}<a href="#kontak" onClick={() => setMenuOpen(false)}>Kontak<ArrowUpRight size={16} /></a></motion.nav>}</AnimatePresence>
      </header>

      <main>
        <section id="beranda" className="hero container">
          <div className="hero-content">
            <div className="availability hero-animate"><span className="status-dot" />{personal.availability}</div>
            <p className="hero-eyebrow hero-animate">Halo, saya <span className="eyebrow-line" /></p>
            <h1 className="hero-title hero-animate">Muhammad<br /><span className="gradient-text">Azam Muttaqin.</span></h1>
            <p className="hero-role hero-animate">{personal.role} <span className="role-divider">/</span> <span>{personal.headline}</span></p>
            <p className="hero-description hero-animate">Menerjemahkan kebutuhan menjadi solusi digital yang <strong>terstruktur, berguna, dan bermakna.</strong></p>
            <div className="hero-cta hero-animate"><motion.a whileHover={{ y: -3 }} whileTap={{ scale: 0.97 }} className="button button-primary" href="#proyek">Jelajahi Proyek <ArrowUpRight size={18} /></motion.a><motion.a whileHover={{ y: -3 }} whileTap={{ scale: 0.97 }} className="button button-outline" href="#kontak">Hubungi Saya <ArrowRight size={18} /></motion.a></div>
            <div className="hero-bottom hero-animate"><div className="hero-location"><MapPin size={16} strokeWidth={1.8} /> {personal.location}</div><span className="hero-bottom-separator" /><div className="hero-socials">{socials.map((social) => { const Icon = iconMap[social.icon as SocialKey]; return <motion.button whileHover={{ y: -3, color: 'var(--accent)' }} key={social.label} type="button" title={social.label} aria-label={social.label} onClick={() => openSocial(social)}><Icon size={18} strokeWidth={1.8} /></motion.button> })}</div></div>
          </div>
          <div className="hero-visual">
            <div className="portrait-backdrop" />
            <div className="portrait-frame"><img src={personal.profileImage} alt="Foto profil Muhammad Azam Muttaqin" /><div className="portrait-shade" /><span className="portrait-corner portrait-corner-tl" /><span className="portrait-corner portrait-corner-br" /><div className="portrait-caption"><span className="caption-line" /><span>Curious mind.<br />Thoughtful work.</span></div></div>
            <div className="floating-card"><span className="floating-icon"><Code2 size={20} /></span><span><strong>IPK 3.85.</strong><small>Mahasiswa Aktif</small></span><span className="floating-spark">✳</span></div>
            <div className="visual-plus plus-one">✳</div><div className="visual-plus plus-two">+</div>
          </div>
          <a className="scroll-cue" href="#tentang"><span>SCROLL UNTUK JELAJAHI</span><ArrowDown size={15} /></a>
        </section>

        <section id="tentang" className="section about-section"><div className="container"><div className="section-topline" data-reveal><span className="section-index">01 / TENTANG SAYA</span><span className="section-rule" /></div><div className="about-grid"><div data-reveal><p className="section-kicker">SEDIKIT TENTANG SAYA</p><h2 className="section-title">Lebih dari sekadar <span className="gradient-text">baris kode.</span></h2><div className="about-accent"><span className="about-accent-symbol">✳</span><span>Berpikir sistematis.<br />Berkarya kolaboratif.</span></div></div><div className="about-right" data-reveal><p>{personal.about}</p><p>{personal.aboutSecond}</p><div className="languages"><div className="mini-heading"><span>BAHASA YANG SAYA KUASAI</span><span>03</span></div>{languages.map((language) => <div className="language-row" key={language.name}><span className="language-name">{language.name}</span><div className="language-track"><span style={{ width: `${language.percentage}%` }} /></div><span className="language-level">{language.level}</span></div>)}</div></div></div></div></section>

        <section id="keahlian" className="section skills-section"><div className="container"><div className="section-topline" data-reveal><span className="section-index">02 / KEAHLIAN</span><span className="section-rule" /></div><div className="section-heading-row" data-reveal><div><p className="section-kicker">APA YANG SAYA KERJAKAN</p><h2 className="section-title">Keahlian & <span className="gradient-text">perangkat.</span></h2></div><p className="section-aside">Perpaduan kemampuan teknis dan kolaboratif untuk membangun solusi dari berbagai sudut pandang.</p></div><div className="skills-grid" data-stagger>{skills.map((skill) => { const Icon = skillIconMap[skill.icon as keyof typeof skillIconMap]; return <motion.article whileHover={{ y: -6 }} transition={{ duration: 0.25 }} className="skill-card" key={skill.number} data-stagger-item><div className="skill-card-top"><div className="skill-icon"><Icon size={25} strokeWidth={1.6} /></div><span className="card-number">/{skill.number}</span></div><h3>{skill.title}</h3><p>{skill.description}</p><div className="skill-tags">{skill.items.map((item) => <span key={item} className="inline-flex items-center gap-1.5">{skillItemIconMap[item] ?? <Code2 size={14} strokeWidth={1.8} className="shrink-0 opacity-60" />}<span>{item}</span></span>)}</div></motion.article> })}</div></div></section>

        <section id="proyek" className="section projects-section"><div className="container"><div className="section-topline" data-reveal><span className="section-index">03 / PROYEK UNGGULAN</span><span className="section-rule" /></div><div className="section-heading-row projects-heading" data-reveal><div><p className="section-kicker">PEKERJAAN TERPILIH</p><h2 className="section-title">Dari ide menjadi <span className="gradient-text">nyata.</span></h2></div><p className="section-aside">Beberapa proyek yang mencerminkan cara saya berpikir, merancang, dan membangun.</p></div><div className="project-filters" aria-label="Filter proyek">{projectFilters.map((item) => <motion.button whileTap={{ scale: 0.96 }} className={filter === item ? 'filter-button active' : 'filter-button'} key={item} onClick={() => setFilter(item)} type="button">{item}</motion.button>)}</div><motion.div layout className="projects-grid">{visibleProjects.map((project) => <ProjectCard key={project.id} project={project} openLink={openLink} />)}</motion.div></div></section>

        <section id="pengalaman" className="section experience-section"><div className="container"><div className="section-topline" data-reveal><span className="section-index">04 / PENGALAMAN</span><span className="section-rule" /></div><div className="experience-grid"><div className="experience-intro" data-reveal><p className="section-kicker">DI LUAR LAYAR</p><h2 className="section-title">Belajar memimpin.<br /><span className="gradient-text">Tumbuh bersama.</span></h2><p>Teknologi berjalan lebih jauh ketika dibangun dengan komunikasi, tanggung jawab, dan orang-orang yang tepat.</p><div className="experience-deco">✳</div></div><div className="timeline" data-stagger>{experiences.map((experience, index) => <motion.article whileHover={{ x: 4 }} transition={{ duration: 0.2 }} className="timeline-item" key={experience.title} data-stagger-item><span className="timeline-dot" /><div className="timeline-header"><span className="experience-period">{experience.period}</span><span className="experience-index">0{index + 1}</span></div><h3>{experience.title}</h3><p className="experience-org">{experience.organization}</p><p className="experience-description">{experience.description}</p><div className="experience-tags">{experience.tags.map((tag) => <span key={tag}>{tag}</span>)}</div></motion.article>)}</div></div></div></section>

        <section id="kontak" className="contact-section"><div className="container"><div className="contact-panel" data-reveal><div className="contact-orb" /><div className="contact-content"><p className="contact-kicker"><span className="status-dot" /> TERBUKA UNTUK KOLABORASI</p><h2>Punya ide atau peluang?<br /><em>Mari kita bicarakan.</em></h2><p>Saya terbuka untuk kesempatan magang, kolaborasi proyek, atau sekadar bertukar ide tentang teknologi dan hal-hal menarik lainnya.</p><motion.button whileHover={{ y: -3 }} whileTap={{ scale: 0.97 }} className="button contact-button" type="button" onClick={() => emailSocial ? openSocial(emailSocial) : setNotice('Tautan Email belum ditambahkan. Tambahkan URL di src/data/portfolioData.ts untuk mengaktifkannya.')}>Mulai Percakapan <ArrowUpRight size={19} /></motion.button></div><div className="contact-side"><span>TERHUBUNG DENGAN SAYA</span><div className="contact-links">{socials.map((social) => { const Icon = iconMap[social.icon as SocialKey]; return <button type="button" key={social.label} onClick={() => openSocial(social)}><Icon size={19} strokeWidth={1.8} /><span>{social.label}</span><ArrowUpRight size={16} /></button> })}</div></div></div></div></section>
      </main>
      <footer className="site-footer"><div className="container footer-inner"><a className="brand footer-brand" href="#beranda"><span className="brand-mark">A<span>.</span></span><span className="brand-name">AZAM<span className="brand-surname"> MUTTAQIN</span></span></a><span>© {new Date().getFullYear()} Muhammad Azam Muttaqin. Dibuat dengan niat baik.</span><a href="#beranda">Kembali ke atas ↑</a></div></footer>
      <AnimatePresence>{notice && <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={() => setNotice(null)}><motion.div className="notice-modal" role="dialog" aria-modal="true" aria-label="Informasi tautan" initial={{ opacity: 0, y: 20, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 12, scale: 0.97 }} onMouseDown={(event) => event.stopPropagation()}><button className="modal-close" type="button" onClick={() => setNotice(null)} aria-label="Tutup"><X size={19} /></button><div className="modal-icon"><ExternalLink size={22} /></div><h3>Tautan belum tersedia</h3><p>{notice}</p><button className="button button-primary modal-action" type="button" onClick={() => setNotice(null)}>Mengerti <Check size={17} /></button></motion.div></motion.div>}</AnimatePresence>
    </div>
  )
}

function ProjectVisual({ visual }: { visual: Project['visual'] }) {
  if (visual === 'presensi') return <div className="project-art art-presensi"><div className="art-top"><span className="tiny-symbol">✳</span><span>ATTENDANCE SYSTEM <span className="art-dots">•••</span></span></div><div className="presensi-widget"><div className="widget-header"><span>Overview presensi</span><span>↗</span></div><div className="widget-stat"><strong>94<span>%</span></strong><span>Tingkat kehadiran<br />bulan ini</span></div><div className="widget-bars"><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /></div><div className="widget-bottom"><span>MON</span><span>TUE</span><span>WED</span><span>THU</span><span>FRI</span></div></div><div className="art-floating-label">01 / PRESENSI</div></div>
  if (visual === 'bookshelf' || visual === 'kkn') return <div className="project-art art-kkn"><div className="art-top"><span className="tiny-symbol">◈</span><span>MOBILE APP / KOTLIN <span className="art-dots">•••</span></span></div><div className="kkn-rings ring-a" /><div className="kkn-rings ring-b" /><div className="kkn-center"><span>▤</span><strong>Organize.<br />Read.<br />Track.</strong></div><div className="kkn-badge"><span className="kkn-badge-icon">✓</span><span>Bookshelf App<br /><strong>Android</strong></span></div><div className="art-floating-label">03 / MOBILE DEV</div></div>
  return <div className="project-art art-scantura"><div className="art-top"><span className="tiny-symbol">▧</span><span>SCANTURA / WEB AUDIT <span className="art-dots">•••</span></span></div><div className="audit-window"><div className="audit-header"><span className="audit-logo">S<span>.</span></span><span>Audit overview</span><span>↗</span></div><div className="audit-body"><div className="audit-score"><div><strong>98</strong><small>PERFORMANCE</small></div></div><div className="audit-lines"><span /><span /><span /><span /></div></div><div className="audit-footer"><span>Performance</span><span>Accessibility</span><span>SEO</span></div></div><div className="art-floating-label">02 / WEB AUDIT</div></div>
}

function ProjectCard({ project, openLink }: { project: Project; openLink: (url: string, label: string, type: 'social' | 'project') => void }) {
  const [imgError, setImgError] = useState(false)
  const imageSrc = project.image?.trim()

  return (
    <motion.article layout initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 15 }} whileHover={{ y: -6 }} transition={{ duration: 0.3 }} className="project-card">
      {imageSrc && !imgError ? (
        <div className="project-art project-image-wrap">
          <img
            src={imageSrc}
            alt={`Tampilan proyek ${project.title}`}
            loading="lazy"
            onError={() => setImgError(true)}
            className="h-full w-full object-cover"
          />
        </div>
      ) : (
        <ProjectVisual visual={project.visual} />
      )}
      <div className="project-body">
        <div className="project-category"><span>{project.categories.join(' / ')}</span><span>/{project.number}</span></div>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <div className="project-tools">{project.tools.map((tool) => <span key={tool}>{tool}</span>)}</div>
        <div className="project-actions">
          <button onClick={() => openLink(project.demoUrl, `Demo ${project.title}`, 'project')} type="button">Lihat Demo <ArrowUpRight size={17} /></button>
          <button onClick={() => openLink(project.githubUrl, `GitHub ${project.title}`, 'project')} type="button">GitHub <Github size={17} /></button>
        </div>
      </div>
    </motion.article>
  )
}

export default App