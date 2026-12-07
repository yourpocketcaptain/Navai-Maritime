"use client";

import { motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, ArrowUpRight, Code2, Menu, X } from "lucide-react";
import { useRef, useState, type ReactNode } from "react";
import styles from "./portfolio.module.css";

export function PortfolioHeader() {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  useMotionValueEvent(scrollY, "change", (value) => setScrolled(value > 20));

  return (
    <header className={styles.header} data-scrolled={scrolled} data-open={menuOpen}
      onKeyDown={(event) => {
        if (event.key === "Escape" && menuOpen) {
          setMenuOpen(false);
          toggle.current?.focus();
        }
      }}
    >
      <div className={styles.headerInner}>
        <a className={styles.brand} href="#inicio" onClick={() => setMenuOpen(false)}>
          <Code2 size={32} aria-hidden="true" />NavAI Tech
        </a>
        <button ref={toggle} type="button" className={styles.menu} aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={menuOpen} aria-controls="portfolio-nav" onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={23} /> : <Menu size={23} />}
        </button>
        <nav id="portfolio-nav" aria-label="Navegación principal" onClick={() => setMenuOpen(false)}>
          <a href="#proyectos">Proyectos</a>
          <a href="#servicios">Servicios</a>
          <a className={styles.navContact} href="#contacto">Contacto <ArrowUpRight size={15} aria-hidden="true" /></a>
        </nav>
      </div>
    </header>
  );
}

type PreviewProject = {
  key: string;
  title: string;
  category: string;
  description: string;
  visual: ReactNode;
};

export function PortfolioPreview({ projects }: { projects: PreviewProject[] }) {
  const [active, setActive] = useState(projects[0]);
  const frame = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: frame, offset: ["start end", "start start"] });
  const tilt = useTransform(scrollYProgress, [0, 0.75], [5, 0]);
  const lift = useTransform(scrollYProgress, [0, 1], [0, -26]);

  return (
    <div className={styles.previewSpace} ref={frame}>
      <motion.div className={styles.previewFrame} style={reduced ? undefined : { rotateX: tilt, y: lift }}>
        <div className={styles.previewWindow}>
          <div className={styles.previewSidebar}>
            <p><Code2 size={20} aria-hidden="true" /> NavAI Tech</p>
            <div role="group" aria-label="Vista previa de proyectos">
              {projects.map((project) => (
                <button key={project.key} type="button" aria-pressed={project.key === active.key}
                  aria-controls="portfolio-preview" onClick={() => setActive(project)}>
                  {project.title}
                </button>
              ))}
            </div>
          </div>
          <div className={styles.previewMain} id="portfolio-preview">
            <div className={styles.previewToolbar}>Mis proyectos</div>
            <motion.div key={active.key} className={styles.previewContent}
              initial={reduced ? false : { opacity: 0, y: 7 }}
              animate={{ opacity: 1, y: 0 }} transition={{ duration: reduced ? 0 : 0.24 }}
            >
              <div>
                <p className={styles.eyebrow}>{active.category}</p>
                <h2>{active.title}</h2>
                <p>{active.description}</p>
                <a href={`#proyecto-${active.key}`}>Ver proyecto <ArrowRight size={15} aria-hidden="true" /></a>
              </div>
              {active.visual}
            </motion.div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
