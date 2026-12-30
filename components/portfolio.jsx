"use client";

import { useEffect, useState } from "react";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Award,
  ArrowDown,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  Check,
  ChevronDown,
  Code2,
  Download,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Moon,
  Sun,
  X,
  Globe,
} from "lucide-react";
import {
  certificates,
  education,
  experience,
  navigation,
  profile,
  projects,
  skillGroups,
  training,
} from "@/data/portfolio";

const ease = [0.22, 1, 0.36, 1];


function Reveal({ children, className = "", delay = 0, once = true }) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y: 24 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once, amount: 0.16 }}
      transition={{ duration: 0.7, delay, ease }}
    >
      {children}
    </motion.div>
  );
}

function SectionHeading({ eyebrow, title, number, description }) {
  return (
    <div className="section-heading">
      <div className="section-heading-top">
        <span className="eyebrow"><span className="eyebrow-dot" />{eyebrow}</span>
        <span className="section-number">{number}</span>
      </div>
      <h2>{title}</h2>
      {description ? <p>{description}</p> : null}
    </div>
  );
}

function ProjectVisual({ project }) {
  if (project.visual === "saku") {
    return (
      <div className="visual visual-saku">
        <div className="visual-window">
          <div className="window-bar"><span /><span /><span /><b>SAKU assistant</b></div>
          <div className="chat-row user-chat">How can I improve pond water quality?</div>
          <div className="chat-row bot-chat"><span className="bot-avatar">S</span><span>Start by monitoring pH, dissolved oxygen, salinity, and temperature consistently.</span></div>
          <div className="chat-input"><span>Ask about shrimp farming...</span><ArrowUpRight size={15} /></div>
        </div>
        <span className="visual-orbit orbit-one" /><span className="visual-orbit orbit-two" />
        <span className="visual-caption">INTELLIGENT RETRIEVAL</span>
      </div>
    );
  }

  if (project.visual === "simpel") {
    return (
      <div className="visual visual-simpel">
        <div className="dashboard-window">
          <div className="dash-top"><span className="dash-mark">S</span><span>Overtime overview</span><i>•••</i></div>
          <div className="dash-cards"><div><small>Requests</small><b>24</b><em>THIS MONTH</em></div><div><small>Pending</small><b>06</b><em>NEEDS REVIEW</em></div><div><small>Approved</small><b>18</b><em>THIS MONTH</em></div></div>
          <div className="calendar-head"><b>Monthly schedule</b><span>June 2026⌄</span></div>
          <div className="calendar-grid">{["M","T","W","T","F","S","S", "1","2","3","4","5","6","7","8","9","10","11","12","13","14","15","16","17","18","19","20","21"].map((d, i) => <span className={i === 17 || i === 22 ? "calendar-active" : ""} key={`${d}-${i}`}>{d}</span>)}</div>
        </div>
        <span className="visual-caption">OVERTIME WORKFLOW</span>
      </div>
    );
  }

  if (project.visual === "attendance") {
    return (
      <div className="visual visual-attendance">
        <div className="phone-frame">
          <div className="phone-notch" />
          <div className="phone-top"><span>09:41</span><span>•••</span></div>
          <div className="phone-title">Daily attendance</div>
          <div className="face-scan"><div className="scan-corner tl"/><div className="scan-corner tr"/><div className="scan-corner bl"/><div className="scan-corner br"/><div className="face-placeholder"><span /></div><i /></div>
          <b className="verified"><Check size={13} /> Identity verified</b>
          <div className="phone-location"><MapPin size={12} /> BPS Kota Kendari</div>
        </div>
        <span className="geo-tag"><MapPin size={13}/> GPS validated</span>
        <span className="visual-caption">LOCATION + FACE VERIFICATION</span>
      </div>
    );
  }

  return (
    <div className="visual visual-nutri">
      <div className="food-app">
        <div className="food-app-top"><span>NutriCheck</span><span>•••</span></div>
        <div className="food-bowl"><div className="food-rice"/><div className="food-leaf leaf-a"/><div className="food-leaf leaf-b"/><div className="food-protein"/><div className="food-tomato"/></div>
        <div className="food-result"><div><small>FOOD RECOGNITION</small><b>Balanced meal</b></div><span>82%</span></div>
        <div className="food-bars"><i/><i/><i/></div>
      </div>
      <span className="visual-caption">COMPUTER VISION · MOBILENETV2</span>
    </div>
  );
}

function ProjectCard({ project, index }) {
  return (
    <Reveal className={`project-card project-${project.visual}`} delay={index * 0.07}>
      <div className="project-visual-wrap"><ProjectVisual project={project} /><span className="project-index">{project.number}</span></div>
      <div className="project-content">
        <div className="project-meta"><span>{project.category}</span><span>{project.metric}</span></div>
        <h3>{project.name}</h3>
        <h4>{project.subtitle}</h4>
        <p className="project-description">{project.description}</p>
        <ul className="project-highlights">{project.highlights.map((item) => <li key={item}>{item}</li>)}</ul>
        <div className="tag-list">{project.stack.map((item) => <span key={item}>{item}</span>)}</div>
        <div className="project-footer">
  {project.link ? (
    <a
      href={project.link}
      target="_blank"
      rel="noopener noreferrer"
      className="project-link"
    >
      {project.kind === "github" ? (
        <Github size={16} />
      ) : (
        <Globe size={16} />
      )}

      {project.linkLabel}
      <ArrowUpRight size={16} />
    </a>
  ) : (
    <span className="internal-label">
      <span />
      Internal Project
    </span>
  )}

  <span className="metric-label">
    {project.metricLabel}
  </span>
</div>
      </div>
    </Reveal>
  );
}

export default function Portfolio() {
  const [active, setActive] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState("dark");
  const [copied, setCopied] = useState(false);
  const reduceMotion = useReducedMotion();
  const [showFormal, setShowFormal] = useState(false);

  useEffect(() => {
    const saved = window.localStorage.getItem("dwi-portfolio-theme");
    if (saved === "light" || saved === "dark") setTheme(saved);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem("dwi-portfolio-theme", theme);
  }, [theme]);

  useEffect(() => {
    const sections = navigation.map((item) => document.querySelector(item.href)).filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-28% 0px -52% 0px", threshold: [0.05, 0.2, 0.45, 0.7] }
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const closeMenu = () => setMenuOpen(false);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  }

  return (
    <main className="site-shell">
      <div className="ambient ambient-one"/><div className="ambient ambient-two"/>
      <header className="site-header">
        <a href="#home" className="brand" aria-label="Dwi Pratiwi home"><span>DP</span><i /></a>
        <nav className="desktop-nav" aria-label="Main navigation">
          {navigation.map((item) => <a key={item.href} href={item.href} className={active === item.href.slice(1) ? "active" : ""}>{item.label}</a>)}
        </nav>
        <div className="header-actions">
          <button className="icon-button theme-button" onClick={() => setTheme(theme === "dark" ? "light" : "dark")} aria-label="Toggle color theme">{theme === "dark" ? <Sun size={17}/> : <Moon size={17}/>}</button>

          <button className="icon-button menu-button" onClick={() => setMenuOpen((v) => !v)} aria-label="Toggle menu">{menuOpen ? <X size={19}/> : <Menu size={19}/>}</button>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && <motion.nav className="mobile-nav" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.2 }}>
          {navigation.map((item) => <a key={item.href} href={item.href} onClick={closeMenu}>{item.label}<ArrowUpRight size={15}/></a>)}
        </motion.nav>}
      </AnimatePresence>

      <aside className="side-index" aria-label="Section index"><span>SCROLL TO EXPLORE</span><i/><b>01 — 07</b></aside>

      <section className="hero section-wrap" id="home">
        <div className="hero-copy">
          <motion.div className="availability" initial={reduceMotion ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}><span className="status-dot"/>{profile.availability}</motion.div>
          <motion.p className="hero-kicker" initial={reduceMotion ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }}>HELLO, I'M</motion.p>
          <motion.h1 initial={reduceMotion ? false : { opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.15, ease }}>
            Dwi Pratiwi<br/><em>Aprilya Wahid</em><span className="hero-period">.</span>
          </motion.h1>
          <motion.div className="hero-role" initial={reduceMotion ? false : { opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.7 }}><span/>{profile.role}</motion.div>
          <motion.p className="hero-summary" initial={reduceMotion ? false : { opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4, duration: 0.7 }}>{profile.summary}</motion.p>
          <motion.div className="hero-actions" initial={reduceMotion ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 0.7 }}>
            <a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={16}/></a>
            <a
  className="button button-ghost"
  href="/dwi_pratiwi_aprilya_cv.pdf"
  download="CV-Dwi-Pratiwi-Aprilya-Wahid.pdf"
>
  Download CV <Download size={16} />
</a>
          </motion.div>
          <motion.div className="hero-bottomline" initial={reduceMotion ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }}><span><MapPin size={14}/>{profile.location}</span><span>INFORMATICS ENGINEERING · UHO '26</span></motion.div>
        </div>

        <motion.div className="hero-art" initial={reduceMotion ? false : { opacity: 0, scale: 0.94, rotate: 2 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ duration: 1, delay: 0.25, ease }}>
          <button type="button" className="photo-toggle" aria-label="Show formal portrait" aria-pressed={showFormal} onClick={()=>setShowFormal(v=>!v)}>
            <img className="portrait-img" src="/images/foto-biasa.jpg" alt="Dwi Pratiwi Aprilya Wahid" aria-hidden={showFormal}/>
            <img className="portrait-img formal" src="/images/foto-formal.jpg" alt="Dwi in formal attire" aria-hidden={!showFormal}/>
            <span className="switch-photo"><span aria-hidden="true">↻</span> {showFormal ? "View casual photo" : "View formal photo"}</span>
          </button>
        </motion.div>
        <a href="#about" className="scroll-cue"><span>SCROLL TO DISCOVER</span><ArrowDown size={15}/></a>
      </section>

      <section className="intro-strip"><div className="strip-label">A LITTLE ABOUT MY WORK</div><p>Turning ideas and requirements into <em>reliable digital products.</em></p><span className="strip-index">01 / 07</span></section>

      <section className="section-wrap content-section about-section" id="about">
        <SectionHeading eyebrow="ABOUT ME" title={<>A developer who values<br/><em>clarity and impact.</em></>} number="02 / 07" description="A little context about my background, mindset, and the work I enjoy doing."/>
        <div className="about-grid">
          <Reveal className="about-note"><span className="note-mark">“</span><p>I enjoy working across the development process — understanding a problem, shaping its workflow, building the system, and making sure it works as intended.</p><div className="note-signature">DWI PRATIWI APRILYA WAHID</div></Reveal>
          <Reveal className="about-details" delay={0.12}>
            <p className="about-lead">{profile.summary}</p>
            <div className="about-facts">
              <div><span>EDUCATION</span><b>Informatics Engineering</b><small>Halu Oleo University</small></div>
              <div><span>ACADEMIC RECORD</span><b>{profile.gpa}</b><small>Grade Point Average</small></div>
              <div><span>LOCATION</span><b>Kendari</b><small>Southeast Sulawesi, Indonesia</small></div>
              <div><span>CORE INTEREST</span><b>Software Development</b><small>Web apps · Backend · Applied AI</small></div>
            </div>
          </Reveal>
        </div>
        <div className="stats-row">
          <Reveal className="stat-block"><b>02</b><span>Web applications independently developed and deployed</span></Reveal>
          <Reveal className="stat-block" delay={0.08}><b>45</b><span>Employees supported by the SIMPEL application</span></Reveal>
          <Reveal className="stat-block" delay={0.16}><b>15</b><span>Internship participants supported by MagangHub</span></Reveal>
          <Reveal className="stat-block" delay={0.24}><b>3.99</b><span>GPA out of 4.00 at Halu Oleo University</span></Reveal>
        </div>
      </section>

      <section className="section-wrap content-section experience-section" id="experience">
        <SectionHeading eyebrow="EXPERIENCE & EDUCATION" title={<>Learning by doing.<br/><em>Growing through practice.</em></>} number="03 / 07" description="Professional experience, academic work, and training that shaped my development journey."/>
        <div className="timeline">
          {experience.map((item, index) => <Reveal className="timeline-item" key={item.role} delay={index * 0.08}>
            <div className="timeline-marker"><span>{String(index + 1).padStart(2, "0")}</span></div>
            <div className="timeline-main"><div className="timeline-top"><span className="timeline-period">{item.period}</span><span className="timeline-type"><BriefcaseBusiness size={13}/> EXPERIENCE</span></div><h3>{item.role}</h3><h4>{item.organization}</h4><p>{item.description}</p><ul>{item.details.map((detail) => <li key={detail}>{detail}</li>)}</ul><div className="tag-list">{item.tags.map((tag) => <span key={tag}>{tag}</span>)}</div></div>
          </Reveal>)}
        </div>
        <div className="education-grid">
          <Reveal className="education-card"><div className="edu-icon"><GraduationCap size={20}/></div><span className="timeline-period">{education.period}</span><span className="timeline-type">EDUCATION</span><h3>{education.degree}</h3><h4>{education.institution}</h4><div className="edu-gpa"><span>FINAL GPA</span><b>{education.gpa}</b></div></Reveal>
          <Reveal className="education-card training-card" delay={0.1}><div className="edu-icon"><Code2 size={20}/></div><span className="timeline-period">{training.period}</span><span className="timeline-type">PROFESSIONAL TRAINING</span><h3>{training.name}</h3><h4>{training.role}</h4><p className="training-organizers">{training.organizers}</p><p>{training.description}</p></Reveal>
        </div>
      </section>
      <section
  className="section-wrap content-section certificates-section"
  id="certificates"
>
  <SectionHeading
    eyebrow="CERTIFICATES & ACHIEVEMENTS"
    title={
      <>
        Certificates 
        <em>& awards.</em>
      </>
    }
    number="04 / 07"
    description="Select a certificate to open the original PDF."
  />

  <a className="button button-ghost all-pdf" href="/certificates/sertifikat2.pdf" download="Dwi-Certificates.pdf">Download all 9 certificates <Download size={16}/></a>
  <div className="certificates-grid">
    {certificates.map((certificate, index) => (
      <Reveal
        className="certificate-card"
        key={certificate.name}
        delay={index * 0.07}
      >
        <a
          href={certificate.pdf}
          target="_blank"
          rel="noreferrer"
          className="certificate-image"
          aria-label={`View ${certificate.name}`}
        >
          <img
            src={certificate.image}
            alt={`Certificate: ${certificate.name}`}
            loading="lazy"
            sizes="(max-width: 768px) 90vw, 400px"
          />
          <span className="certificate-view">
            View certificate <ArrowUpRight size={15} />
          </span>
        </a>

        <div className="certificate-info">
          <span className="certificate-number">
            {String(index + 1).padStart(2, "0")}
          </span>
          <div>
            <h3>{certificate.name}</h3>
            <p>{certificate.issuer}</p>
            {certificate.date ? (
              <span className="certificate-date">{certificate.date}</span>
            ) : null}
          </div>
          <Award size={20} />
        </div>
      </Reveal>
    ))}
  </div>
</section>

      <section className="section-wrap content-section projects-section" id="projects">
        <SectionHeading eyebrow="SELECTED WORK" title={<>A few things I've<br/><em>built and contributed to.</em></>} number="05 / 07" description="A selection of web applications and machine learning projects from professional and academic experiences."/>
        <div className="projects-grid">{projects.map((project, index) => <ProjectCard key={project.number} project={project} index={index}/>)}</div>
        <div className="projects-footnote">
  <span className="internal-dot" />
  SIMPEL and Absensi MagangHub are institutional applications.
  Source code and application access are restricted
  to authorized users.
</div>
      </section>

      <section className="section-wrap content-section skills-section" id="skills">
        <SectionHeading eyebrow="TOOLKIT" title={<>The tools behind<br/><em>the process.</em></>} number="06 / 07" description="Technologies and practices listed in my professional profile and project experience."/>
        <div className="skills-layout">
          <Reveal className="skills-intro"><span className="skills-large">SKILLS<br/><em>& STACK</em></span><p>From frontend interfaces to backend services, database workflows, testing, and deployment.</p><div className="skills-stamp"><Code2 size={17}/><span>ALWAYS<br/>LEARNING</span></div></Reveal>
          <div className="skills-groups">{skillGroups.map((group, index) => <Reveal className="skill-group" key={group.title} delay={index * 0.04}><div className="skill-group-head"><span>{String(index + 1).padStart(2, "0")}</span><h3>{group.title}</h3><ArrowDownRight size={17}/></div><div className="skill-pills">{group.items.map((item) => <span key={item}>{item}</span>)}</div></Reveal>)}</div>
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="contact-bg-word">LET'S TALK</div>
        <div className="section-wrap contact-inner">
          <div className="contact-heading"><span className="eyebrow"><span className="eyebrow-dot"/> CONTACT · 07 / 07</span><h2>Have a project<br/>in <em>mind?</em></h2><p>I'm open to opportunities, collaborations, and conversations about software development. Let's connect.</p><a className="button button-light" href={`mailto:${profile.email}`}>Start a conversation <ArrowUpRight size={17}/></a></div>
          <div className="contact-links">
            <button className="contact-link" onClick={copyEmail}><span className="contact-icon"><Mail size={18}/></span><span><small>EMAIL</small><b>{profile.email}</b></span><span className="contact-action">{copied ? <Check size={17}/> : <ArrowUpRight size={17}/>}</span></button>
            <a className="contact-link" href={`https://wa.me/${profile.whatsapp}`} target="_blank" rel="noreferrer"><span className="contact-icon">WA</span><span><small>WHATSAPP</small><b>+62 852-5710-8399</b></span><span className="contact-action"><ArrowUpRight size={17}/></span></a>
            <a className="contact-link" href={profile.github} target="_blank" rel="noreferrer"><span className="contact-icon"><Github size={18}/></span><span><small>GITHUB</small><b>github.com/dwipratiwiy</b></span><span className="contact-action"><ArrowUpRight size={17}/></span></a>
            {profile.linkedin ? <a className="contact-link" href={profile.linkedin} target="_blank" rel="noreferrer"><span className="contact-icon"><Linkedin size={18}/></span><span><small>LINKEDIN</small><b>Connect with me</b></span><span className="contact-action"><ArrowUpRight size={17}/></span></a> : null}
            <div className="contact-location"><MapPin size={15}/> Based in {profile.location}</div>
          </div>
        </div>
      </section>

      <footer className="site-footer section-wrap"><a href="#home" className="footer-brand">DP<span>.</span></a><span>Designed & developed with care.</span><span>© {new Date().getFullYear()} Dwi Pratiwi Aprilya Wahid</span><a href="#home" className="back-top">BACK TO TOP <ArrowUpRight size={13}/></a></footer>
    </main>
  );
}
