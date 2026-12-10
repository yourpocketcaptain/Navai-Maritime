"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowRight, ArrowUpRight, Braces, Menu, X } from "lucide-react";
import Image from "next/image";
import { useRef, useState } from "react";
import styles from "./portfolio.module.css";

export function PortfolioHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  return (
    <header className={styles.header} data-open={menuOpen}
      onKeyDown={(event) => {
        if (event.key === "Escape" && menuOpen) {
          setMenuOpen(false);
          toggle.current?.focus();
        }
      }}
    >
      <div className={styles.headerInner}>
        <a className={styles.brand} href="#inicio" onClick={() => setMenuOpen(false)}>
          <Braces size={21} aria-hidden="true" />NavAI Tech
        </a>
        <button ref={toggle} type="button" className={styles.menu} aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={menuOpen} aria-controls="portfolio-nav" onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={23} /> : <Menu size={23} />}
        </button>
        <nav id="portfolio-nav" aria-label="Navegación principal" onClick={() => setMenuOpen(false)}>
          <a href="#proyectos">Proyectos</a>
          <a href="#servicios">Servicios</a>
          <a className={styles.navContact} href="#contacto">Contacto <ArrowUpRight size={16} aria-hidden="true" /></a>
        </nav>
      </div>
    </header>
  );
}

export function PortfolioIntro() {
  const scene = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: scene, offset: ["start start", "end end"] });
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, -72]);
  const portraitScale = useTransform(scrollYProgress, [0, 1], [1, .84]);
  const portraitRotate = useTransform(scrollYProgress, [0, 1], [0, -5]);
  const introY = useTransform(scrollYProgress, [0, 1], [18, 0]);

  return (
    <>
      <section ref={scene} className={styles.hero} aria-labelledby="titular">
        <div className={styles.heroSticky}>
          <div className={`${styles.shell} ${styles.heroGrid}`}>
            <motion.div className={styles.heroText} style={reduced ? undefined : { y: introY }}>
              <p className={styles.eyebrow}>Arnau Frigola · Desarrollo de software</p>
              <h1 id="titular">Tu idea, <em>en software.</em></h1>
              <p className={styles.intro}>Diseño y desarrollo aplicaciones a medida para lanzar tu producto o simplificar el trabajo de tu equipo.</p>
              <div className={styles.actions}>
                <a className={styles.primary} href="#contacto">Cuéntame tu proyecto <ArrowRight size={18} aria-hidden="true" /></a>
                <a className={styles.secondary} href="#proyectos">Ver mis proyectos <ArrowDown size={18} aria-hidden="true" /></a>
              </div>
            </motion.div>
            <motion.figure className={styles.portrait}
              style={reduced ? undefined : { y: portraitY, scale: portraitScale, rotate: portraitRotate }}>
              <Image src="/portfolio/arnau-retrato.webp" alt="Retrato de Arnau Frigola con gafas azules y un saludo"
                width={1254} height={1254} sizes="(max-width: 760px) 90vw, 600px" preload />
            </motion.figure>
          </div>
        </div>
      </section>

      <section className={styles.about} aria-labelledby="sobre-mi">
        <div className={styles.shell}>
          <motion.div className={styles.aboutInner}
            initial={reduced ? false : { opacity: .7, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .35 }}
            transition={{ duration: reduced ? 0 : .5 }}
          >
            <h2 id="sobre-mi">Soy Arnau.</h2>
            <p>Me gusta convertir problemas concretos en herramientas que la gente pueda usar. Empiezo por entender cómo trabajas y construyo a partir de ahí, desde el primer prototipo hasta la aplicación.</p>
          </motion.div>
        </div>
      </section>
    </>
  );
}
