import { useState, useEffect, useCallback } from "react";
import "@/App.css";
import { motion } from "framer-motion";
import {
  MapPin, Phone, Mail, Linkedin, Download, Sun, Moon,
  Briefcase, GraduationCap, Code, Palette, BarChart3,
  Globe, ChevronRight, Menu, X
} from "lucide-react";
import html2pdf from "html2pdf.js";

/* ─── Data ─── */
const PROFILE_IMG = "https://customer-assets.emergentagent.com/job_digital-marketer-dev-1/artifacts/4fhdmaco_foto.png";

const skills = [
  "Marketing Digital", "RRSS", "Diseño Web", "APIs",
  "Data Analysis", "Photoshop", "Illustrator", "Premiere"
];

const experience = [
  {
    role: "Community Manager & Programadora",
    company: "LBO Abogados",
    period: "2024 – 2025",
    items: [
      "Estrategia digital y creación de contenido",
      "Optimización de procesos internos",
      "Automatización con APIs"
    ]
  },
  {
    role: "Community Manager",
    company: "Freelance",
    period: "2024",
    items: [
      "Gestión de eventos masivos",
      "Campañas de venta digital"
    ]
  },
  {
    role: "Comunicaciones Digitales",
    company: "Fundación DeporteLibre",
    period: "2021 – 2023",
    items: [
      "Crecimiento de comunidad digital",
      "Gestión completa de RRSS"
    ]
  }
];

const education = [
  { degree: "Publicidad", institution: "Universidad de Santiago de Chile", icon: Palette },
  { degree: "Programación", institution: "AIEP", icon: Code }
];

const projects = [
  {
    title: "Estrategia Digital LBO",
    desc: "Diseño e implementación de estrategia digital corporativa con automatización de flujos.",
    tags: ["Marketing", "APIs", "Automatización"]
  },
  {
    title: "Campañas Digitales",
    desc: "Gestión integral de campañas de marketing digital y venta en redes sociales.",
    tags: ["RRSS", "Diseño", "Analytics"]
  },
  {
    title: "Comunidad DeporteLibre",
    desc: "Crecimiento orgánico de comunidad digital mediante contenido y estrategia social.",
    tags: ["Community", "Contenido", "Growth"]
  }
];

const languages = [
  { name: "Español", level: "Nativo", pct: 100 },
  { name: "Inglés", level: "Intermedio", pct: 55 }
];

/* ─── Animation variants ─── */
const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
};

const stagger = {
  visible: { transition: { staggerChildren: 0.1 } }
};

/* ─── Components ─── */
const Section = ({ children, className = "", testId }) => (
  <motion.div
    data-testid={testId}
    className={`cv-section ${className}`}
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, margin: "-60px" }}
    variants={stagger}
  >
    {children}
  </motion.div>
);

const SectionTitle = ({ children }) => (
  <motion.h2
    variants={fadeUp}
    className="section-title font-outfit text-xl font-semibold tracking-tight mb-6"
    style={{ color: "var(--cv-text)" }}
  >
    {children}
  </motion.h2>
);

/* ─── Sidebar ─── */
const Sidebar = ({ isDark, toggleTheme, onDownload, mobileOpen, setMobileOpen }) => (
  <>
    {/* Mobile hamburger */}
    <button
      data-testid="mobile-menu-btn"
      className="lg:hidden fixed top-4 left-4 z-50 theme-toggle no-print"
      onClick={() => setMobileOpen(!mobileOpen)}
      style={{ background: "var(--cv-sidebar)", color: "#e2e8f0" }}
    >
      {mobileOpen ? <X size={20} /> : <Menu size={20} />}
    </button>

    {/* Overlay */}
    {mobileOpen && (
      <div
        className="lg:hidden fixed inset-0 bg-black/50 z-30 no-print"
        onClick={() => setMobileOpen(false)}
      />
    )}

    <aside
      data-testid="cv-sidebar"
      className={`cv-sidebar fixed top-0 left-0 h-screen w-[320px] z-40 overflow-y-auto
        transition-transform duration-300
        lg:translate-x-0 ${mobileOpen ? "translate-x-0" : "-translate-x-full"}`}
    >
      <div className="p-8 flex flex-col gap-8">
        {/* Theme toggle */}
        <div className="flex justify-end no-print">
          <button
            data-testid="theme-toggle-btn"
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label="Toggle theme"
          >
            <motion.div
              key={isDark ? "moon" : "sun"}
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              transition={{ duration: 0.3 }}
            >
              {isDark ? <Sun size={18} /> : <Moon size={18} />}
            </motion.div>
          </button>
        </div>

        {/* Profile */}
        <div className="flex flex-col items-center text-center gap-4">
          <img
            data-testid="profile-picture"
            src={PROFILE_IMG}
            alt="Sofía Jiménez"
            className="profile-img"
          />
          <div>
            <h1 data-testid="profile-name" className="font-outfit text-2xl font-bold tracking-tight text-white">
              Sofía Jiménez
            </h1>
            <p data-testid="profile-title" className="font-manrope text-sm mt-1" style={{ color: "var(--cv-accent-light)" }}>
              Publicista &middot; Programadora
            </p>
          </div>
        </div>

        {/* Contact */}
        <div className="flex flex-col gap-3">
          <h3 className="font-outfit text-xs font-semibold uppercase tracking-widest" style={{ color: "var(--cv-sidebar-muted)" }}>
            Contacto
          </h3>
          <div className="contact-item" data-testid="contact-location">
            <span className="contact-icon"><MapPin size={15} /></span>
            <span>Santiago, Chile</span>
          </div>
          <div className="contact-item" data-testid="contact-phone">
            <span className="contact-icon"><Phone size={15} /></span>
            <span>+56 9 3335 1852</span>
          </div>
          <a href="mailto:sofia.jimenez.c@usach.cl" className="contact-item no-underline" data-testid="contact-email">
            <span className="contact-icon"><Mail size={15} /></span>
            <span>sofia.jimenez.c@usach.cl</span>
          </a>
        </div>

        {/* Skills */}
        <div className="flex flex-col gap-3">
          <h3 className="font-outfit text-xs font-semibold uppercase tracking-widest" style={{ color: "var(--cv-sidebar-muted)" }}>
            Skills
          </h3>
          <div className="flex flex-wrap gap-2" data-testid="skills-container">
            {skills.map(s => (
              <span key={s} className="skill-tag" data-testid={`skill-${s.toLowerCase().replace(/\s/g, "-")}`}>
                {s}
              </span>
            ))}
          </div>
        </div>

        {/* Languages */}
        <div className="flex flex-col gap-3">
          <h3 className="font-outfit text-xs font-semibold uppercase tracking-widest" style={{ color: "var(--cv-sidebar-muted)" }}>
            Idiomas
          </h3>
          {languages.map(l => (
            <div key={l.name} className="flex flex-col gap-1" data-testid={`lang-${l.name.toLowerCase()}`}>
              <div className="flex justify-between text-sm">
                <span style={{ color: "var(--cv-sidebar-text)" }}>{l.name}</span>
                <span style={{ color: "var(--cv-sidebar-muted)" }}>{l.level}</span>
              </div>
              <div className="lang-bar-bg">
                <div className="lang-bar-fill" style={{ width: `${l.pct}%` }} />
              </div>
            </div>
          ))}
        </div>

        {/* Actions */}
        <div className="flex flex-col gap-3 mt-auto no-print">
          <button
            data-testid="pdf-download-button"
            className="btn-primary"
            onClick={onDownload}
          >
            <Download size={16} />
            Descargar CV
          </button>
          <a
            data-testid="linkedin-link"
            href="https://www.linkedin.com/in/sofiajimenezc/"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost"
          >
            <Linkedin size={16} />
            LinkedIn
          </a>
        </div>
      </div>
    </aside>
  </>
);

/* ─── Main Content Sections ─── */
const ProfileSection = () => (
  <Section testId="section-profile">
    <SectionTitle>Perfil Profesional</SectionTitle>
    <motion.p
      variants={fadeUp}
      className="font-manrope text-base leading-relaxed max-w-2xl"
      style={{ color: "var(--cv-muted)" }}
    >
      Publicista con formación en programación y análisis de sistemas, especializada en
      marketing digital, automatización y gestión de datos. Experiencia en entornos
      corporativos y proyectos digitales, combinando creatividad y tecnología para generar
      resultados medibles.
    </motion.p>
  </Section>
);

const ExperienceSection = () => (
  <Section testId="section-experience">
    <SectionTitle>Experiencia</SectionTitle>
    <div className="mt-2">
      {experience.map((exp, i) => (
        <motion.div
          key={i}
          variants={fadeUp}
          className="timeline-item"
          data-testid={`experience-item-${i}`}
        >
          <div className="timeline-dot" />
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1 mb-2">
            <div>
              <h3 className="font-outfit font-semibold text-base" style={{ color: "var(--cv-text)" }}>
                {exp.role}
              </h3>
              <p className="font-manrope text-sm flex items-center gap-1" style={{ color: "var(--cv-accent)" }}>
                <Briefcase size={13} /> {exp.company}
              </p>
            </div>
            <span className="font-manrope text-xs font-medium px-3 py-1 rounded-full whitespace-nowrap"
              style={{ background: "var(--cv-accent-glow)", color: "var(--cv-accent)" }}>
              {exp.period}
            </span>
          </div>
          <ul className="flex flex-col gap-1 mt-1">
            {exp.items.map((item, j) => (
              <li key={j} className="font-manrope text-sm flex items-start gap-2" style={{ color: "var(--cv-muted)" }}>
                <ChevronRight size={14} className="mt-0.5 flex-shrink-0" style={{ color: "var(--cv-accent)" }} />
                {item}
              </li>
            ))}
          </ul>
        </motion.div>
      ))}
    </div>
  </Section>
);

const PortfolioSection = () => (
  <Section testId="section-portfolio">
    <SectionTitle>Proyectos Destacados</SectionTitle>
    <motion.div variants={stagger} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
      {projects.map((p, i) => (
        <motion.div
          key={i}
          variants={fadeUp}
          className="portfolio-card"
          data-testid={`portfolio-card-${i}`}
        >
          <div className="p-5 flex flex-col gap-3">
            <div className="flex items-center justify-center w-10 h-10 rounded-xl mb-1"
              style={{ background: "var(--cv-accent-glow)" }}>
              <BarChart3 size={18} style={{ color: "var(--cv-accent)" }} />
            </div>
            <h3 className="font-outfit font-semibold text-base" style={{ color: "var(--cv-text)" }}>
              {p.title}
            </h3>
            <p className="font-manrope text-sm leading-relaxed" style={{ color: "var(--cv-muted)" }}>
              {p.desc}
            </p>
            <div className="flex flex-wrap gap-2 mt-auto">
              {p.tags.map(t => (
                <span key={t} className="font-manrope text-xs px-2.5 py-1 rounded-md"
                  style={{ background: "var(--cv-accent-glow)", color: "var(--cv-accent)" }}>
                  {t}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      ))}
    </motion.div>
  </Section>
);

const EducationSection = () => (
  <Section testId="section-education" className="border-b-0">
    <SectionTitle>Educación</SectionTitle>
    <motion.div variants={stagger} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {education.map((edu, i) => {
        const Icon = edu.icon;
        return (
          <motion.div
            key={i}
            variants={fadeUp}
            className="flex items-start gap-4 p-5 rounded-2xl"
            style={{ background: "var(--cv-card-bg)", border: "1px solid var(--cv-border)", boxShadow: "var(--cv-card-shadow)" }}
            data-testid={`education-item-${i}`}
          >
            <div className="flex items-center justify-center w-11 h-11 rounded-xl flex-shrink-0"
              style={{ background: "var(--cv-accent-glow)" }}>
              <Icon size={20} style={{ color: "var(--cv-accent)" }} />
            </div>
            <div>
              <h3 className="font-outfit font-semibold text-base" style={{ color: "var(--cv-text)" }}>
                {edu.degree}
              </h3>
              <p className="font-manrope text-sm mt-0.5" style={{ color: "var(--cv-muted)" }}>
                {edu.institution}
              </p>
            </div>
          </motion.div>
        );
      })}
    </motion.div>
  </Section>
);

/* ─── App ─── */
function App() {
  const [isDark, setIsDark] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [isDark]);

  const toggleTheme = useCallback(() => setIsDark(prev => !prev), []);

  const handleDownload = useCallback(() => {
    const el = document.getElementById("cv-printable");
    if (!el) return;
    html2pdf().set({
      margin: 0,
      filename: "Sofia_Jimenez_CV.pdf",
      image: { type: "jpeg", quality: 0.98 },
      html2canvas: { scale: 2, useCORS: true },
      jsPDF: { unit: "mm", format: "a4", orientation: "portrait" }
    }).from(el).save();
  }, []);

  return (
    <div id="cv-printable" data-testid="cv-root" className="min-h-screen" style={{ background: "var(--cv-bg)" }}>
      <Sidebar
        isDark={isDark}
        toggleTheme={toggleTheme}
        onDownload={handleDownload}
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
      />

      {/* Main content */}
      <main
        data-testid="cv-main-content"
        className="main-content lg:ml-[320px] min-h-screen"
      >
        <div className="max-w-3xl mx-auto px-6 sm:px-10 py-16 lg:py-20">
          {/* Hero greeting */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-12"
          >
            <p className="font-manrope text-sm font-medium tracking-wide uppercase mb-2" style={{ color: "var(--cv-accent)" }}>
              Portafolio &amp; CV
            </p>
            <h1 data-testid="hero-title" className="font-outfit text-4xl sm:text-5xl font-bold tracking-tighter leading-tight" style={{ color: "var(--cv-text)" }}>
              Sofía Jiménez
            </h1>
            <p className="font-manrope text-lg mt-3 max-w-xl" style={{ color: "var(--cv-muted)" }}>
              Publicista &middot; Programadora &middot; Santiago, Chile
            </p>
          </motion.div>

          <ProfileSection />
          <ExperienceSection />
          <PortfolioSection />
          <EducationSection />

          {/* Footer */}
          <motion.footer
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="pt-8 text-center"
            data-testid="cv-footer"
          >
            <p className="font-manrope text-xs" style={{ color: "var(--cv-muted)" }}>
              &copy; {new Date().getFullYear()} Sofía Jiménez &mdash; Todos los derechos reservados
            </p>
          </motion.footer>
        </div>
      </main>
    </div>
  );
}

export default App;
