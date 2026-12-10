"use client";

import { ArrowDown, ArrowRight, ArrowUpRight, Braces, Menu, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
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

const portraitPath = "/portfolio/arnau-retrato.webp";
const portraitSize = 1254;

const segment = (progress: number, start: number, end: number) =>
  Math.min(1, Math.max(0, (progress - start) / (end - start)));

const easeInOut = (value: number) =>
  value < .5 ? 4 * value ** 3 : 1 - (-2 * value + 2) ** 3 / 2;

function renderPortrait(scene: HTMLElement, progress: number) {
  // The takeoff and fade intervals use the reference's normalized scroll timeline.
  const hat = easeInOut(segment(progress, .03, .4));
  const squash = Math.sin(Math.PI * segment(progress, 0, .06)) * .025;
  const glasses = easeInOut(segment(progress, .12, .44));
  const head = easeInOut(segment(progress, .5, .8));
  const greeting = segment(progress, .005, .06);
  const title = segment(progress, .02, .16);
  const stage = easeInOut(title);
  const caption = segment(progress, .4, .48) * (1 - segment(progress, .54, .6));

  const values = {
    "--hat-transform": `translate(${5 * hat}%, ${-62 * hat}%) rotate(${-11 * hat}deg) scale(${1 + .05 * hat + .6 * squash}, ${1 + .05 * hat - squash})`,
    "--hat-opacity": 1 - segment(progress, .32, .42),
    "--glasses-transform": `translate(${-2 * glasses}%, ${-78 * glasses}%) rotate(${9 * glasses}deg) scale(${1 + .14 * glasses})`,
    "--glasses-opacity": 1 - segment(progress, .36, .44),
    "--lens-opacity": segment(glasses, .015, .35),
    "--head-transform": `translateY(${-26 * head}%) scale(${1 - .08 * head})`,
    "--head-opacity": 1 - segment(progress, .55, .74),
    "--head-blur": `${6 * segment(progress, .56, .76)}px`,
    "--greeting-transform": `translateY(${-24 * greeting}px)`,
    "--greeting-opacity": 1 - greeting,
    "--title-transform": `translateY(${-40 * title}px)`,
    "--title-opacity": 1 - title,
    "--stage-x": `${-51 * stage}%`,
    "--stage-y": `${13 * stage}%`,
    "--title-blur": `${8 * title}px`,
    "--caption-opacity": caption,
    "--caption-transform": `translateY(${30 * (1 - segment(progress, .42, .52))}px)`,
    "--original-opacity": 1 - segment(progress, .003, .035),
  };

  for (const [property, value] of Object.entries(values)) {
    scene.style.setProperty(property, String(value));
  }
}

export function PortfolioIntro() {
  const scene = useRef<HTMLElement>(null);
  const pin = useRef<HTMLDivElement>(null);
  const actions = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = scene.current;
    const sticky = pin.current;
    const links = actions.current;
    if (!section || !sticky || !links) return;

    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let progress = 0;
    let frame = 0;

    function update() {
      frame = 0;
      if (!section || !sticky || !links || motionPreference.matches) return;
      const bounds = section.getBoundingClientRect();
      const distance = Math.max(1, bounds.height - sticky.offsetHeight);
      const top = Number.parseFloat(getComputedStyle(sticky).top) || 0;
      const target = segment(top - bounds.top, 0, distance);
      progress += (target - progress) * .2;
      if (Math.abs(target - progress) < .0005) progress = target;
      renderPortrait(section, progress);
      links.inert = progress >= .16;
      if (progress !== target) frame = requestAnimationFrame(update);
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    function setMotionPreference() {
      if (!section || !links) return;
      section.dataset.animated = String(!motionPreference.matches);
      links.inert = false;
      if (!motionPreference.matches) schedule();
    }

    setMotionPreference();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    motionPreference.addEventListener("change", setMotionPreference);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      motionPreference.removeEventListener("change", setMotionPreference);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <>
      <section ref={scene} className={styles.hero} aria-labelledby="titular">
        <div className={styles.heroSticky} ref={pin}>
          <div className={`${styles.shell} ${styles.heroGrid}`}>
            <div className={styles.heroText}>
              <p className={styles.eyebrow}>Arnau Frigola · Desarrollo de software</p>
              <h1 id="titular">Tu idea, <em>en software.</em></h1>
              <p className={styles.intro}>Diseño y desarrollo aplicaciones a medida para lanzar tu producto o simplificar el trabajo de tu equipo.</p>
              <div className={styles.actions} ref={actions}>
                <a className={styles.primary} href="#contacto">Cuéntame tu proyecto <ArrowRight size={18} aria-hidden="true" /></a>
                <a className={styles.secondary} href="#proyectos">Ver mis proyectos <ArrowDown size={18} aria-hidden="true" /></a>
              </div>
            </div>
            <p className={styles.sceneCaption} aria-hidden="true">Soy Arnau.<br /><em>Así trabajo.</em></p>

            <figure className={styles.portrait}>
              <Image className={styles.portraitOriginal} src={portraitPath} alt="Retrato de Arnau Frigola con gafas azules y un saludo"
                width={portraitSize} height={portraitSize} sizes="(max-width: 760px) 90vw, 600px" preload />
              <div className={styles.portraitLayers} aria-hidden="true">
                <Image className={styles.bareHead} src="/portfolio/arnau-sin-accesorios.webp" alt="" fill
                  loading="eager" sizes="(max-width: 760px) 90vw, 600px" />
                <div className={styles.hat} />
                <div className={styles.glasses}><i /><i /></div>
                <div className={styles.greeting} />
              </div>
            </figure>
          </div>
        </div>
      </section>

      <section className={styles.about} aria-labelledby="sobre-mi">
        <div className={styles.shell}>
          <div className={styles.aboutInner}>
            <h2 id="sobre-mi">Soy Arnau.</h2>
            <p>Me gusta convertir problemas concretos en herramientas que la gente pueda usar. Empiezo por entender cómo trabajas y construyo a partir de ahí, desde el primer prototipo hasta la aplicación.</p>
          </div>
        </div>
      </section>
    </>
  );
}
